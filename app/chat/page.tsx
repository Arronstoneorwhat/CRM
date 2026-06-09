'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSession } from '@supabase/auth-helpers-react';
import { PageShell } from '../../components/layout/page-shell';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { sendChatMessage, fetchRecentChatMessages } from '../../lib/chat-service';
import { supabaseChatClient } from '../../lib/supabaseChatClient';

const threadId = 'team-operations';

export default function ChatPage() {
  const session = useSession();
  const [messages, setMessages] = useState<Array<{ sender_name: string; message: string; created_at: string }>>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMessages() {
      const data = await fetchRecentChatMessages(threadId);
      setMessages(data ?? []);
    }

    loadMessages();

    const channel = supabaseChatClient
      .channel('chat-messages-channel')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `thread_id=eq.${threadId}` }, (payload) => {
        setMessages((current) => [...current, payload.new as any]);
      })
      .subscribe();

    return () => {
      supabaseChatClient.removeChannel(channel);
    };
  }, []);

  const senderName = session?.user?.email?.split('@')[0] ?? 'Employee';
  const senderUid = session?.user?.id ?? 'anonymous';

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    setSending(true);
    setError('');

    try {
      await sendChatMessage({
        thread_id: threadId,
        sender_uid: senderUid,
        sender_name: senderName,
        message: newMessage.trim()
      });
      setNewMessage('');
    } catch (sendError) {
      setError((sendError as Error).message || 'Unable to send message.');
    }

    setSending(false);
  };

  const messageList = useMemo(
    () => [...messages].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()),
    [messages]
  );

  return (
    <PageShell title="Internal conversations" subtitle="Chat">
      <div className="grid gap-6 lg:grid-cols-[0.72fr_0.28fr]">
        <Card className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Team chat</h2>
              <p className="text-sm text-slate-400">Realtime chat powered by a dedicated Supabase account with 30-day retention.</p>
            </div>
            <Button variant="secondary" onClick={handleSend} disabled={sending || !newMessage.trim()}>
              {sending ? 'Sending...' : 'Send'}
            </Button>
          </div>
          <div className="space-y-4">
            {messageList.map((message, index) => (
              <div key={`${message.created_at}-${index}`} className="rounded-3xl border border-white/10 bg-slate-950/90 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{message.sender_name}</p>
                  <span className="text-xs text-slate-500">{new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">{message.message}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-3">
            <Input
              type="text"
              placeholder="Write a message to the team..."
              value={newMessage}
              onChange={(event) => setNewMessage(event.target.value)}
            />
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </div>
        </Card>
        <Card className="space-y-5">
          <h2 className="text-lg font-semibold text-white">Quick actions</h2>
          <div className="space-y-3 text-sm text-slate-300">
            <p>Use the dedicated chat account for secure employee communication, manager alerts, and team coordination.</p>
            <p>This channel is integrated with a separate Supabase instance so chat data is isolated and can be retained for 30 days.</p>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
