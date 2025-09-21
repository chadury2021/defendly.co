import {NextResponse} from 'next/server';
import {auth} from '@/app/(auth)/auth';
import {getIngestedFilesByChatId} from '@/lib/db/queries';
import {supabase} from "@/lib/db/s3";

const BUCKET = process.env.SUPABASE_BUCKET!;

export async function GET(req: Request) {
  const {searchParams} = new URL(req.url);
  const chatId = searchParams.get('chatId');

  if (!chatId) {
    return NextResponse.json({error: 'chatId is required'}, {status: 400});
  }

  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({error: 'Unauthorized'}, {status: 401});
  }

  const files = await getIngestedFilesByChatId({chatId});

  const enriched = await Promise.all(
    files.map(async (f) => {
      const {data, error} = await supabase
        .storage
        .from(BUCKET)
        .createSignedUrl(`${f.id}.pdf`, 60 * 60);

      return {
        id: f.id,
        originalName: f.originalName,
        createdAt: f.createdAt,
        content: f.content,
        url: data?.signedUrl ?? null,
      };
    })
  );

  return NextResponse.json(enriched);
}
