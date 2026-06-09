import { supabaseChatClient } from './supabaseChatClient';

export interface ChatMessagePayload {
  thread_id: string;
  sender_uid: string;
  sender_name: string;
  recipient_uid?: string;
  recipient_name?: string;
  message: string;
  created_at?: string;
}

export async function sendChatMessage(payload: ChatMessagePayload) {
  const { data, error } = await supabaseChatClient.from('chat_messages').insert([
    {
      thread_id: payload.thread_id,
      sender_uid: payload.sender_uid,
      sender_name: payload.sender_name,
      recipient_uid: payload.recipient_uid,
      recipient_name: payload.recipient_name,
      message: payload.message,
      created_at: new Date().toISOString()
    }
  ]);

  if (error) {
    throw error;
  }

  return data;
}

export async function fetchRecentChatMessages(threadId: string) {
  const { data, error } = await supabaseChatClient
    .from('chat_messages')
    .select('*')
    .eq('thread_id', threadId)
    .order('created_at', { ascending: true })
    .limit(200);

  if (error) {
    throw error;
  }

  return data;
}
