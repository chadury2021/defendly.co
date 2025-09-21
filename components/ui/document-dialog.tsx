"use client";

import {X} from "lucide-react";
import {Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger,} from "@/components/ui/dialog";
import PDFViewer from "./pdf-viewer";

export function DocumentPopup({
                                trigger,
                                url,
                              }: {
  trigger: React.ReactNode;
  url: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-5xl h-[85vh] p-0 bg-white/95 backdrop-blur-md">
        <DialogHeader className="flex justify-between items-center px-4 py-2 border-b">
          <DialogTitle className="text-lg font-medium">Document Viewer</DialogTitle>
          <DialogClose asChild>
            <button className="rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none">
              <X size={18}/>
            </button>
          </DialogClose>
        </DialogHeader>

        <PDFViewer url={url}/>
      </DialogContent>
    </Dialog>
  );
}
