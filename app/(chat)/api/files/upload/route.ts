import {NextResponse} from 'next/server';
import {z} from 'zod';

import {auth} from '@/app/(auth)/auth';
import {extractPdfContent} from "@/app/(chat)/api/files/upload/parser";
import {saveIngestedFile} from "@/lib/db/queries";

// Use Blob instead of File since File is not available in Node.js environment
const FileSchema = z.object({
  file: z
    .instanceof(Blob)
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: 'File size should be less than 5MB',
    })
    // Update the file type based on the kind of files you want to accept
    .refine((file) => file.type === 'application/pdf', {
      message: 'File type should be PDF',
    })
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({error: "Unauthorized"}, {status: 401});
  }

  const formData = await request.formData();

  const chatId = formData.get("chatId") as string;

  if (!chatId) {
    return NextResponse.json({error: "chatId is required"}, {status: 400});
  }

  const file = formData.get("file") as File;
  if (!file) {
    return NextResponse.json({error: "No file uploaded"}, {status: 400});
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({error: "Only PDF allowed"}, {status: 400});
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  const structured = await extractPdfContent(buffer);

  const doc = await saveIngestedFile({
    id: crypto.randomUUID(),
    userId: session.user.id,
    chatId: chatId,
    originalName: file.name,
    mimeType: file.type,
    content: structured,
    buffer: buffer,
  });

  return NextResponse.json(doc);
}
