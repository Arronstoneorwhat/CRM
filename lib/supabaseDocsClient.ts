import { createClient } from '@supabase/supabase-js';

const docsUrl = process.env.NEXT_PUBLIC_SUPABASE_DOCS_URL || '';
const docsAnonKey = process.env.NEXT_PUBLIC_SUPABASE_DOCS_ANON_KEY || '';

if (!docsUrl || !docsAnonKey) {
  throw new Error('Missing docs Supabase environment variables. Add NEXT_PUBLIC_SUPABASE_DOCS_URL and NEXT_PUBLIC_SUPABASE_DOCS_ANON_KEY.');
}

export const supabaseDocsClient = createClient(docsUrl, docsAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});
