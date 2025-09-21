"use client";

import {useState} from "react";
import {Document, Page, pdfjs} from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PDFViewerClient({url}: { url: string }) {
  const [numPages, setNumPages] = useState<number>();

  return (
    <div className="flex-1 overflow-auto p-4">
      <Document file={url} onLoadSuccess={({numPages}) => setNumPages(numPages)}>
        <div className="pdf-container">
          {Array.from(new Array(numPages), (_, index) => (
            <div key={index} className="pdf-page">
              <Page
                pageNumber={index + 1}
                width={800}
                renderTextLayer
                renderAnnotationLayer={false}
              />
            </div>
          ))}
        </div>
      </Document>
    </div>
  );
}
