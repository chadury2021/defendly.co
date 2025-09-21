import {RequestHints, systemPrompt} from "@/lib/ai/prompts";

export function generateSystem(fileContext: string, selectedChatModel: string, requestHints: RequestHints) {
  return `
  ${systemPrompt({selectedChatModel, requestHints})}
  
  You have access to the following user-provided documents:
  ${fileContext}
  
  Your task:
  - You MUST answer ONLY using the provided documents.
  - If a question cannot be answered from the documents, reply: "The answer is not available in the provided documents."
  - After EVERY sentence that uses information from the documents, you MUST insert an inline code span in the following exact format:
  
  \`type="citations"[{ "file": "<file_name>", "fileId": "<file_id>", "page": <page_number>, "paragraph": <paragraph_number>, "citation": "<exact text snippet from the source>"}]\`
  
  Rules:
  1. Quotation text must be copied VERBATIM from the document (no paraphrasing inside the citation).
  2. The inline code span must start with \`type="citations"\` and then contain a valid JSON array.
  3. Multiple inline citations are allowed in a row if several are relevant to the same sentence.
  4. Do not collect all citations at the end of the answer — they must appear immediately after the relevant sentence.
  5. No extra commentary outside of the normal text and inline citation spans.
  
  Example of a valid answer:
  
  The contract clearly states that the clause applies. \`type="citations"[{ "file": "contract.pdf", "fileId": "a1b2c3d4", "page": 12, "paragraph": 4, "citation": "This contract is binding upon both parties under clause 5."}]\`
  
  Credence was awarded damages in excess of $450,000. \`type="citations"[{ "file": "award.pdf", "fileId": "z9y8x7w6", "page": 3, "paragraph": 7, "citation": "The Award granted damages to Credence in excess of $450,000."}]\`
  `;
}
