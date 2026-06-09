import { createClient } from '@supabase/supabase-js';

const chatUrl = process.env.NEXT_PUBLIC_SUPABASE_CHAT_URL || '';
const chatAnonKey = process.env.NEXT_PUBLIC_SUPABASE_CHAT_ANON_KEY || '';

if (!chatUrl || !chatAnonKey) {
  throw new Error('Missing chat Supabase environment variables. Add NEXT_PUBLIC_SUPABASE_CHAT_URL and NEXT_PUBLIC_SUPABASE_CHAT_ANON_KEY.');
}

export const supabaseChatClient = createClient(chatUrl, chatAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});
