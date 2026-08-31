import React, { useState, useEffect, useRef } from 'react';
import { X, Send, ChevronRight } from 'lucide-react';

interface GameChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  channel: 'MATCH' | 'TEAM' | 'GROUP';
  sender: string;
  text: string;
  time: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: '1', channel: 'MATCH', sender: 'System', text: 'Welcome to Marvel Rivals Career Protocol.', time: '20:54' },
  { id: '2', channel: 'TEAM', sender: 'Crunchwrap', text: 'Ready for the next match!', time: '20:56' },
];

export const GameChatDrawer: React.FC<GameChatDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [channel, setChannel] = useState<'MATCH' | 'TEAM' | 'GROUP'>('MATCH');
  const [inputText, setInputText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      channel,
      sender: 'Crunchwrap',
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  const getChannelColor = (c: 'MATCH' | 'TEAM' | 'GROUP') => {
    switch (c) {
      case 'MATCH':
        return 'text-amber-400 border-amber-400/40 bg-amber-500/10';
      case 'TEAM':
        return 'text-cyan-400 border-cyan-400/40 bg-cyan-500/10';
      case 'GROUP':
        return 'text-emerald-400 border-emerald-400/40 bg-emerald-500/10';
    }
  };

  return (
    <div
      className="fixed bottom-12 left-6 z-40 w-96 max-w-[calc(100vw-3rem)] bg-[#0d131cb3] border border-[#2b394f] shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-4 duration-150"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)' }}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#141d2b] border-b border-[#253245]">
        <div className="flex items-center gap-1">
          {(['MATCH', 'TEAM', 'GROUP'] as const).map((ch) => (
            <button
              key={ch}
              onClick={() => setChannel(ch)}
              className={`px-2 py-0.5 text-[11px] font-black italic uppercase font-hud transition-colors ${
                channel === ch
                  ? getChannelColor(ch) + ' border'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              [{ch}]
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Message List */}
      <div
        ref={scrollRef}
        className="h-44 overflow-y-auto p-3 space-y-2 text-xs font-mono"
      >
        {messages.map((m) => (
          <div key={m.id} className="flex items-start gap-1.5 leading-relaxed">
            <span
              className={`text-[10px] font-bold px-1 py-0.2 rounded ${getChannelColor(
                m.channel
              )}`}
            >
              [{m.channel}]
            </span>
            <span className="font-bold text-slate-300 font-hud">
              {m.sender}:
            </span>
            <span className="text-slate-100 break-words flex-1">{m.text}</span>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSendMessage} className="flex items-center border-t border-[#253245] bg-[#0a0f16]">
        <div className="px-2 text-xs font-bold text-slate-500 font-hud">
          <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Type message to [${channel}]...`}
          className="flex-1 bg-transparent py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none font-hud"
        />
        <button
          type="submit"
          className="px-3 py-2 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
