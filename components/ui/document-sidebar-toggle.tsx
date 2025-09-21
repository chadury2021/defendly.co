'use client';

import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';
import { useDocumentSidebar } from '@/components/ui/document-sidebar-context';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';

export function DocumentSidebarToggle() {
  const { toggle } = useDocumentSidebar();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          className="h-8 px-2 md:h-fit md:px-2"
          onClick={toggle}
        >
          <BookOpen size={16} />
          <span className="sr-only">Toggle Documents</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent align="end" side="bottom">
        Toggle Document Sidebar
      </TooltipContent>
    </Tooltip>
  );
}
