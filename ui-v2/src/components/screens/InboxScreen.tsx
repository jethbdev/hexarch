import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Gift,
  CheckCheck,
  Trash2,
  Sparkles,
  Zap,
  Clock,
  ChevronRight,
  ShieldAlert,
  Inbox,
  Check,
} from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { MailMessage, CurrencyType } from '../../types';
import { INBOX_MESSAGES_DATA } from '../../data/mockData';

export interface InboxScreenProps {
  onClaimReward?: (type: CurrencyType, amount: number) => void;
}

export const InboxScreen: React.FC<InboxScreenProps> = ({ onClaimReward }) => {
  const [messages, setMessages] = useState<MailMessage[]>(INBOX_MESSAGES_DATA);
  const [selectedId, setSelectedId] = useState<string>(INBOX_MESSAGES_DATA[0].id);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const selectedMessage =
    messages.find((m) => m.id === selectedId) || messages[0];

  const filteredMessages = messages.filter((m) =>
    filterCategory === 'all' ? true : m.category === filterCategory
  );

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const handleSelectMessage = (msg: MailMessage) => {
    soundEngine.playClick();
    setSelectedId(msg.id);
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, isRead: true } : m))
    );
  };

  const handleClaimSingle = (msg: MailMessage) => {
    if (msg.isClaimed || !msg.reward) return;
    soundEngine.playPurchase();
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, isClaimed: true, isRead: true } : m))
    );
    if (onClaimReward && msg.reward.amount) {
      onClaimReward((msg.reward.type as CurrencyType) || 'nanite', msg.reward.amount);
    }
  };

  const handleClaimAll = () => {
    soundEngine.playPurchase();
    messages.forEach((m) => {
      if (!m.isClaimed && m.reward && m.reward.amount && onClaimReward) {
        onClaimReward((m.reward.type as CurrencyType) || 'nanite', m.reward.amount);
      }
    });
    setMessages((prev) =>
      prev.map((m) => ({ ...m, isClaimed: true, isRead: true }))
    );
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header & Batch Actions */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
              HIGH COMMAND // COMMS & DISPATCH
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
            TACTICAL DISPATCHES, SEASONAL AIRDROPS & COMBAT LOG NOTICES
          </p>
        </div>

        {/* Claim All CTA */}
        <HudButton
          variant="cta"
          size="md"
          glow
          onClick={handleClaimAll}
          leftIcon={<Gift className="w-4 h-4 text-[#4DD9FF]" />}
        >
          CLAIM ALL REWARDS
        </HudButton>
      </div>

      {/* Main Inbox Viewport */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Messages List */}
        <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[750px] overflow-y-auto pr-1 custom-scrollbar">
          <div className="flex items-center justify-between text-xs font-tech font-bold text-slate-500 uppercase px-1">
            <span>DISPATCH LOG ({filteredMessages.length})</span>
            <span>{unreadCount} UNREAD</span>
          </div>

          <div className="flex flex-col gap-2">
            {filteredMessages.map((msg) => {
              const isSelected = msg.id === selectedMessage.id;
              const hasReward = !!msg.reward && !msg.isClaimed;

              return (
                <motion.div
                  key={msg.id}
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleSelectMessage(msg)}
                  className={`
                    p-3.5 flex items-start justify-between cursor-pointer
                    clip-diagonal-tr border-2 transition-all duration-150
                    ${
                      isSelected
                        ? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_18px_rgba(77,217,255,0.35)]'
                        : 'bg-[#E8ECF0] text-[#1A2332] border-[#CBD5E1] hover:bg-white hover:border-[#4DD9FF]'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    {/* Mail Status Icon */}
                    <div
                      className={`w-9 h-9 rounded clip-chamfer-sm flex items-center justify-center shrink-0 mt-0.5 ${
                        hasReward
                          ? 'bg-[#F59E0B] text-black shadow-[0_0_8px_#F59E0B]'
                          : isSelected
                          ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF]'
                          : 'bg-[#CBD5E1] text-[#1A2332]'
                      }`}
                    >
                      {hasReward ? <Gift className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-display font-bold text-sm uppercase tracking-wide leading-tight ${
                            isSelected ? 'text-[#4DD9FF]' : 'text-[#1A2332]'
                          }`}
                        >
                          {msg.title}
                        </span>
                        {!msg.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
                        )}
                      </div>
                      <p className="text-[11px] font-tech font-bold text-slate-400 mt-0.5">
                        {msg.sender}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[9px] font-tech text-slate-400 font-bold uppercase">
                      {msg.date}
                    </span>
                    {msg.reward && (
                      <span
                        className={`block text-[9px] font-tech font-extrabold uppercase mt-1 ${
                          msg.isClaimed ? 'text-slate-400' : 'text-[#10b981]'
                        }`}
                      >
                        {msg.isClaimed ? 'CLAIMED' : 'ATTACHMENT'}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Message Reader */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-[0_16px_36px_rgba(13,20,31,0.2)] flex flex-col justify-between min-h-[460px]">
            <div>
              {/* Message Header */}
              <div className="border-b border-[#1A2332]/10 pb-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-extrabold uppercase clip-chamfer-sm">
                    CATEGORY // {selectedMessage.category.toUpperCase()}
                  </span>
                  <span className="text-xs font-tech font-bold text-slate-500">
                    DISPATCH TIME: {selectedMessage.date}
                  </span>
                </div>

                <h3 className="text-2xl font-black font-display uppercase text-[#1A2332]">
                  {selectedMessage.title}
                </h3>
                <p className="text-xs font-tech font-bold text-[#0284C7] uppercase mt-0.5">
                  ORIGIN: {selectedMessage.sender}
                </p>
              </div>

              {/* Message Body */}
              <div className="p-4 bg-white border border-[#CBD5E1] clip-chamfer-sm mb-4 text-xs font-tech text-slate-700 leading-relaxed min-h-[140px]">
                {selectedMessage.body}
              </div>

              {/* Reward Attachment Box if any */}
              {selectedMessage.reward && (
                <div className="p-4 bg-[#131B27] text-white border-2 border-[#F59E0B] clip-diagonal-tr flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#1A2332] border border-[#F59E0B] flex items-center justify-center text-lg">
                      🎁
                    </div>
                    <div>
                      <span className="text-[10px] font-tech font-bold text-[#F59E0B] uppercase block">
                        DISPATCH ATTACHMENT
                      </span>
                      <h4 className="font-display font-extrabold text-sm uppercase text-white">
                        {selectedMessage.reward.name}
                      </h4>
                    </div>
                  </div>

                  <HudButton
                    variant={selectedMessage.isClaimed ? 'ghost' : 'cta'}
                    size="sm"
                    glow={!selectedMessage.isClaimed}
                    disabled={selectedMessage.isClaimed}
                    onClick={() => handleClaimSingle(selectedMessage)}
                    leftIcon={selectedMessage.isClaimed ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : undefined}
                  >
                    {selectedMessage.isClaimed ? 'ATTACHMENT CLAIMED' : 'CLAIM ATTACHMENT'}
                  </HudButton>
                </div>
              )}
            </div>

            {/* Bottom Status */}
            <div className="mt-4 pt-3 border-t border-[#1A2332]/10 flex items-center justify-between text-xs font-tech text-slate-500 uppercase">
              <span>DISPATCH ID: {selectedMessage.id}</span>
              <span>VERIFIED SECURE CHANNEL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
