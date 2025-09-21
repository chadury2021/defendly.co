"use client";

import dynamic from "next/dynamic";

const PDFViewerClient = dynamic<{ url: string }>(
  () => import("./pdf-viewer-client").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="p-8 text-center text-gray-500">Loading PDF Viewer...</div>
    ),
  }
);

export default function PDFViewer({url}: { url: string }) {
  return <PDFViewerClient url={url}/>;
}
