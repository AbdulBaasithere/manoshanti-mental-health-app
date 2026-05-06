'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Send, Sparkles, Brain } from 'lucide-react';
import { aiChatWellnessSupport } from '@/ai/flows/ai-chat-wellness-support';
import { detectCrisis } from '@/ai/flows/crisis-detection-escalation';
import { createClient } from '@/utils/supabase/client';

type Message = {
  role: 'user' | 'ai' | 'system';
  content: string;
  time: string;
};

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function initChat() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        
        // Load history
        const { data: history } = await supabase
          .from('messages')
          .select('*')
          .eq('user_id', user.id)
          .is('therapist_id', null)
          .order('created_at', { ascending: true });
        
        if (history && history.length > 0) {
          setMessages(history.map(m => ({
            role: m.role as any,
            content: m.content,
            time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          })));
        } else {
          setMessages([
            { role: 'ai', content: "Namaste! I'm Shanti, your AI companion. I'm here to listen and help you work through any stress or anxiety. How are you feeling today?", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          ]);
        }
      }
    }
    initChat();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const saveMessage = async (role: string, content: string) => {
    if (!userId) return;
    await supabase.from('messages').insert({
      user_id: userId,
      role,
      content
    });
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || !userId) return;

    const userMsg: Message = { 
      role: 'user', 
      content: input, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    await saveMessage('user', input);

    try {
      // Crisis Check
      const crisisRes = await detectCrisis({ message: input });
      if (crisisRes.isCrisis) {
        const systemMsg = "I'm concerned about what you're saying. It sounds like you might be in crisis. Would you like me to connect you with an emergency human therapist right now?";
        setMessages(prev => [...prev, {
          role: 'system',
          content: systemMsg,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        await saveMessage('system', systemMsg);
      } else {
        // Normal CBT Response
        const lang = (localStorage.getItem('i18nextLng') as any) || 'en';
        const res = await aiChatWellnessSupport({ userMessage: input, language: lang });
        
        setMessages(prev => [...prev, {
          role: 'ai',
          content: res.aiResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        
        await saveMessage('ai', res.aiResponse);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F0F2F5] dark:bg-zinc-950">
      <header className="bg-primary text-primary-foreground p-4 flex items-center gap-4 shadow-md sticky top-0 z-50">
        <button onClick={() => router.back()} className="p-1 hover:bg-white/10 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center border-2 border-white/20">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold leading-tight">Shanti AI</h1>
            <p className="text-[10px] text-white/70 flex items-center gap-1">
              <Sparkles className="w-2 h-2" /> Online Companion
            </p>
          </div>
        </div>
      </header>

      <ScrollArea className="flex-1 p-4 space-y-4">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="text-center py-2">
            <span className="bg-white/50 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full text-muted-foreground font-bold">
              Today
            </span>
          </div>
          
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
            >
              <div 
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl shadow-sm relative ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-none' 
                    : msg.role === 'system'
                    ? 'bg-destructive/10 text-destructive border border-destructive/20 w-full rounded-lg text-sm text-center font-medium'
                    : 'bg-white dark:bg-zinc-900 rounded-tl-none'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p className={`text-[10px] mt-1 text-right opacity-60`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-zinc-900 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <footer className="p-4 bg-white dark:bg-zinc-900 sticky bottom-0 border-t">
        <div className="max-w-2xl mx-auto flex gap-2">
          <Input 
            placeholder="Type your message..." 
            className="rounded-2xl h-12 border-none bg-secondary/50 focus-visible:ring-primary"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button 
            className="rounded-2xl w-12 h-12 p-0 shadow-lg"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
