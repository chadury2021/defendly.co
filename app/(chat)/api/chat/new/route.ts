import {auth} from '@/app/(auth)/auth';
import {generateUUID} from '@/lib/utils';
import {getChatById, saveChat} from '@/lib/db/queries';
import {ChatSDKError} from '@/lib/errors';

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return new ChatSDKError('unauthorized:chat').toResponse();

  const {chatId} = await request.json().catch(() => ({}));
  const id = chatId ?? generateUUID();

  const existing = await getChatById({id});
  if (!existing) {
    await saveChat({
      id,
      userId: session.user.id,
      title: 'Untitled',
      visibility: 'private',
    });
  }

  return Response.json({chatId: id}, {status: 200});
}
