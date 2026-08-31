import React, { useState } from 'react';
import { InboxMessage } from '../types';
import { CurrencyTokenIcon } from './HudIcons';
import {
  X,
  Mail,
  MailOpen,
  Gift,
  Radio,
  Bell,
  Award,
  CheckCircle,
  Sparkles,
  Trash2,
  CheckCheck,
  ShieldAlert,
} from 'lucide-react';

interface InboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages: InboxMessage[];
  onClaimReward: (messageId: string) => void;
  onClaimAllRewards: () => void;
  onMarkAllAsRead: () => void;
  onDeleteMessage: (messageId: string) => void;
}

export const InboxModal: React.FC<InboxModalProps> = ({
  isOpen,
  onClose,
  messages,
  onClaimReward,
  onClaimAllRewards,
  onMarkAllAsRead,
  onDeleteMessage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'REWARD' | 'DISPATCH' | 'ANNOUNCEMENT' | 'COMMENDATION'>('ALL');
  const [selectedMessageId, setSelectedMessageId] = useState<string>(messages[0]?.id || '');
  const [claimCelebration, setClaimCelebration] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredMessages = messages.filter((msg) => {
    if (selectedCategory === 'ALL') return true;
    return msg.category === selectedCategory;
  });

  const selectedMsg = messages.find((m) => m.id === selectedMessageId) || filteredMessages[0];
  const unreadCount = messages.filter((m) => !m.isRead).length;
  const uncalimedCount = messages.filter((m) => m.reward && !m.isClaimed).length;

  const getCategoryIcon = (cat: InboxMessage['category']) => {
    switch (cat) {
      case 'REWARD':
        return <Gift className="w-4 h-4 text-amber-400" />;
      case 'DISPATCH':
        return <Radio className="w-4 h-4 text-cyan-400" />;
      case 'ANNOUNCEMENT':
        return <Bell className="w-4 h-4 text-emerald-400" />;
      case 'COMMENDATION':
        return <Award className="w-4 h-4 text-purple-400" />;
    }
  };

  const handleClaim = (msg: InboxMessage) => {
    if (!msg.reward || msg.isClaimed) return;
    onClaimReward(msg.id);
    setClaimCelebration(`CLAIMED +${msg.reward.currency || 0} CREDITS!`);
    setTimeout(() => setClaimCelebration(null), 2500);
  };

  const handleClaimAll = () => {
    if (uncalimedCount === 0) return;
    onClaimAllRewards();
    setClaimCelebration(`ALL SUPPLIES & CREDITS REQUISITIONED!`);
    setTimeout(() => setClaimCelebration(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-5xl max-h-[90vh] bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))',
        }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                  TACTICAL COMMS DISPATCH & INBOX
                </h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.2 bg-amber-500 text-black text-[10px] font-black font-hud">
                    {unreadCount} NEW
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Admiralty Requisitions, Fleet Intel & Seasonal Rewards
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Claim Celebration Toast */}
        {claimCelebration && (
          <div className="bg-[#f5c518] px-6 py-2 text-black font-black uppercase text-xs font-hud flex items-center justify-center gap-2 shadow animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>{claimCelebration}</span>
          </div>
        )}

        {/* Category Filters Bar & Global Actions */}
        <div className="px-6 py-2.5 bg-[#0e1522] border-b border-[#1f2d42] flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALL', 'REWARD', 'DISPATCH', 'ANNOUNCEMENT', 'COMMENDATION'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-black uppercase tracking-wider font-hud transition-colors cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#f5c518] text-black border-yellow-300 shadow'
                    : 'bg-[#151f2e] text-slate-300 hover:bg-[#1f2b3e] border-[#25364e]'
                }`}
              >
                {cat === 'ALL' ? 'ALL MESSAGES' : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {uncalimedCount > 0 && (
              <button
                onClick={handleClaimAll}
                className="flex items-center gap-1.5 px-3 py-1 bg-[#f5c518] hover:bg-[#eab308] text-black text-xs font-black font-hud uppercase tracking-wider shadow-sm cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>CLAIM ALL ({uncalimedCount})</span>
              </button>
            )}

            <button
              onClick={onMarkAllAsRead}
              title="Mark all as read"
              className="flex items-center gap-1 px-2.5 py-1 bg-[#172233] hover:bg-[#233147] border border-[#2b3c54] text-[11px] font-bold text-slate-300 font-hud uppercase transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>READ ALL</span>
            </button>
          </div>
        </div>

        {/* Two Column Message View: Message List (Left) & Inspector Pane (Right) */}
        <div className="flex-1 grid grid-cols-12 overflow-hidden min-h-0">
          {/* Left Column: Message List */}
          <div className="col-span-12 md:col-span-5 border-b md:border-b-0 md:border-r border-[#1f2d42] bg-[#080d15] overflow-y-auto p-3 space-y-2">
            {filteredMessages.length === 0 ? (
              <div className="p-8 text-center text-slate-500 font-hud">
                <MailOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs uppercase">No Comms in this Category</p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = selectedMsg?.id === msg.id;
                const hasUnclaimed = msg.reward && !msg.isClaimed;

                return (
                  <div
                    key={msg.id}
                    onClick={() => setSelectedMessageId(msg.id)}
                    className={`p-3 border transition-all cursor-pointer flex flex-col gap-1.5 relative ${
                      isSelected
                        ? 'bg-[#152236] border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                        : !msg.isRead
                        ? 'bg-[#101928] border-amber-500/60'
                        : 'bg-[#0b111c] hover:bg-[#101724] border-[#1b2738] opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Top row: Sender & Date */}
                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5">
                        {getCategoryIcon(msg.category)}
                        <span className="font-mono font-bold text-slate-300 truncate max-w-[140px]">
                          {msg.sender}
                        </span>
                      </div>
                      <span className="font-mono text-slate-500">{msg.date}</span>
                    </div>

                    {/* Title */}
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`text-xs font-black uppercase font-hud truncate ${
                          isSelected ? 'text-cyan-300' : !msg.isRead ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {msg.title}
                      </h4>
                      {!msg.isRead && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0 animate-pulse" />
                      )}
                    </div>

                    {/* Preview text */}
                    <p className="text-[11px] text-slate-400 font-mono truncate">{msg.preview}</p>

                    {/* Reward Pill */}
                    {hasUnclaimed && (
                      <div className="mt-1 flex items-center justify-between pt-1 border-t border-white/5">
                        <span className="text-[10px] font-bold text-amber-300 font-hud flex items-center gap-1">
                          <Gift className="w-3 h-3 text-amber-400" />
                          UNCLAIMED SUPPLY ({msg.reward?.currency} CR)
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/20 text-amber-300 font-mono font-bold border border-amber-500/40">
                          READY
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Message Detail Pane */}
          <div className="col-span-12 md:col-span-7 bg-[#0d131f] flex flex-col justify-between p-6 overflow-y-auto">
            {selectedMsg ? (
              <div className="space-y-4 flex-1">
                {/* Header of message */}
                <div className="border-b border-[#22334a] pb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#1a2638] text-cyan-400 text-[10px] font-mono font-bold border border-cyan-500/30">
                        {selectedMsg.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{selectedMsg.date}</span>
                    </div>

                    <button
                      onClick={() => onDeleteMessage(selectedMsg.id)}
                      title="Archive / Delete dispatch"
                      className="p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h2 className="text-lg sm:text-xl font-black uppercase text-white font-hud tracking-wide">
                    {selectedMsg.title}
                  </h2>
                  <p className="text-xs font-mono text-amber-400 mt-1">
                    FROM: {selectedMsg.sender}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-4 bg-[#090e17] border border-[#1b283b] text-slate-300 text-sm font-hud leading-relaxed">
                  {selectedMsg.content}
                </div>

                {/* Reward Attachment Box */}
                {selectedMsg.reward && (
                  <div className="p-4 bg-[#090e17] border border-amber-500/40 shadow space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase text-amber-400 font-hud flex items-center gap-1.5">
                        <Gift className="w-4 h-4" /> ATTACHED REQUISITION PACKAGE
                      </span>
                      {selectedMsg.isClaimed ? (
                        <span className="text-[10px] font-bold text-emerald-400 font-hud flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" /> CLAIMED
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-amber-400 font-hud">
                          CLAIMABLE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between bg-black/40 p-3 border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
                          <CurrencyTokenIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-white font-hud">
                            {selectedMsg.reward.itemTitle || `${selectedMsg.reward.currency} Credits`}
                          </h4>
                          {selectedMsg.reward.xp && (
                            <p className="text-xs font-mono text-slate-400">
                              + {selectedMsg.reward.xp} Pilot XP
                            </p>
                          )}
                        </div>
                      </div>

                      {!selectedMsg.isClaimed ? (
                        <button
                          onClick={() => handleClaim(selectedMsg)}
                          className="px-5 py-2 bg-[#f5c518] hover:bg-[#eab308] text-black font-black uppercase text-xs font-hud tracking-wider shadow transition-all cursor-pointer"
                        >
                          CLAIM NOW
                        </button>
                      ) : (
                        <div className="px-4 py-1.5 bg-slate-800 text-slate-500 text-xs font-bold font-hud uppercase">
                          ACQUIRED
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                <Mail className="w-10 h-10 mb-2 opacity-40" />
                <p className="font-hud uppercase text-xs">Select a dispatch message to inspect</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="px-6 py-2.5 bg-[#090e17] border-t border-[#223249] flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono">
            SECURE ADMIRALTY COMMS NODE #784
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud transition-colors cursor-pointer"
          >
            CLOSE DISPATCH
          </button>
        </div>
      </div>
    </div>
  );
};
