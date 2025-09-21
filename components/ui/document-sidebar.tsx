'use client';

import useSWR, {useSWRConfig} from 'swr';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {Button} from '@/components/ui/button';
import {PlusIcon} from 'lucide-react';

import {cn, fetcher} from '@/lib/utils';
import {useDocumentSidebar} from '@/components/ui/document-sidebar-context';
import {toast} from 'sonner';
import {useRef} from 'react';
import {unstable_serialize} from "swr/infinite";
import {getChatHistoryPaginationKey} from "@/components/sidebar-history";
import {DocumentPopup} from "@/components/ui/document-dialog";
import {IngestedFileContent} from "@/lib/db/schema";

type Document = {
  id: string;
  originalName: string;
  createdAt: string;
  content: IngestedFileContent[];
  url: string;
};

export function DocumentSidebar({chatId}: { chatId: string }) {
  const {open} = useDocumentSidebar();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {data: documents, error, isLoading, mutate} = useSWR<Document[]>(
    open ? `/api/files/list?chatId=${chatId}` : null,
    fetcher
  );

  function useEnsureChatId() {
    const {mutate} = useSWRConfig();

    return async function ensureChatId(currentChatId?: string): Promise<string | null> {
      const res = await fetch('/api/chat/new', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({chatId: currentChatId})
      });

      if (!res.ok) return null;

      const {chatId: newId} = await res.json();

      window.history.replaceState({}, '', `/chat/${newId}`);

      await mutate(unstable_serialize(getChatHistoryPaginationKey));

      return newId;
    };
  }

  const ensureChatId = useEnsureChatId();

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);


    let currentChatId = await ensureChatId(chatId);
    if (!currentChatId) return;

    formData.append('chatId', currentChatId);

    try {
      const res = await fetch('/api/files/upload', {method: 'POST', body: formData});
      if (!res.ok) {
        const {error} = await res.json();
        toast.error(error ?? 'Upload failed');
        return;
      }
      toast.success('File uploaded');
      mutate();
    } catch (err) {
      toast.error('Failed to upload file');
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed');
      return;
    }
    handleUpload(file);
    e.target.value = ''; // reset input
  };


  return (
    <div
      className={cn(
        'group/document-sidebar peer hidden md:block text-sidebar-foreground',
        open ? 'w-64' : 'w-0',
        'transition-[width] duration-200 ease-linear'
      )}
      data-side="right"
      data-state={open ? 'expanded' : 'collapsed'}
    >
      <div
        className={cn(
          'relative h-svh bg-transparent transition-[width] duration-200 ease-linear',
          open ? 'w-64' : 'w-0'
        )}
      />
      <div
        className={cn(
          'fixed inset-y-0 z-10 hidden h-svh transition-[right,width] duration-200 ease-linear md:flex border-l bg-sidebar',
          open ? 'right-0 w-64' : 'right-[-16rem] w-64'
        )}
      >
        <div className="flex h-full w-full flex-col">
          <SidebarContent>
            <SidebarGroup>
              <div className="flex items-center justify-between pr-2">
                <SidebarGroupLabel>Documents</SidebarGroupLabel>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-6 w-6"
                >
                  <PlusIcon size={14}/>
                </Button>
              </div>
              <input
                type="file"
                accept="application/pdf"
                ref={fileInputRef}
                onChange={onFileChange}
                className="hidden"
              />


              <SidebarMenu>
                {isLoading && (
                  <p className="text-sm text-muted-foreground">Loading…</p>
                )}
                {error && <p className="text-sm text-red-500">Failed to load</p>}
                {documents?.map((doc) => (
                  <SidebarMenuItem key={doc.id}>
                    <DocumentPopup
                      url={doc.url}
                      trigger={
                        <SidebarMenuButton className="cursor-pointer">
                          {doc.originalName}
                        </SidebarMenuButton>
                      }
                    />
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </div>
      </div>
    </div>
  );
}
