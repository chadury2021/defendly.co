import pdf from "pdf-parse";

export type Paragraph = {
  page: number;
  paragraph: number;
  text: string;
};

export async function extractPdfContent(buffer: Buffer): Promise<Paragraph[]> {
  const result: Paragraph[] = [];

  const options = {
    pagerender: (pageData: any): string => {
      return pageData.getTextContent().then((textContent: any) => {
        return textContent.items.map((item: any) => item.str).join(" ") + "\f";
      });
    },
  };

  const data = await pdf(buffer, options);

  const pages = data.text.split(/\f/);

  pages.forEach((pageText, pageIdx) => {
    const paragraphs = pageText
      .split(/\n\s*\n|(?<=[.!?])\s+(?=[A-Z])/)
      .map((p) => p.trim())
      .filter(Boolean);

    paragraphs.forEach((text, paragraphIdx) => {
      result.push({
        page: pageIdx + 1,
        paragraph: paragraphIdx + 1,
        text,
      });
    });
  });

  return result;
}
