import React, { useState } from 'react';
import { PlayerProfile, PlayerStats } from '../types';
import { X, Check, RotateCcw, User } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PlayerProfile;
  stats: PlayerStats;
  onSave: (newProfile: PlayerProfile, newStats: PlayerStats) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  stats,
  onSave,
}) => {
  const [formData, setFormData] = useState({ ...profile });
  const [statsData, setStatsData] = useState({ ...stats });

  if (!isOpen) return null;

  const handleResetToDefaults = () => {
    setFormData({
      name: 'Crunchwrap',
      uid: '100004135',
      level: 1,
      currentXp: 0,
      maxXp: 1000,
      avatarIcon: 'default',
      honorRank: 'Reliable',
      currency: 0,
      selectedSeason: 'ALL SEASONS',
      selectedMode: 'ALL MODES',
      equippedBadges: [null, null],
      rankRating: 180, // Default Ensign
    });
    setStatsData({
      timePlayedMins: 0,
      matchesPlayed: 0,
      wins: 0,
      kos: 0,
      assists: 0,
      bestKoStreak: 0,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData, statsData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-lg bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                CUSTOMIZE CAREER PROFILE
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Operative Credentials & Combat Telemetry Sync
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

        <form onSubmit={handleSave}>
          <div className="p-6 bg-[#0d131f] space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Identity Fields */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1">
                  Player Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#090e17] border border-[#1b283b] px-3 py-2 text-sm text-white font-bold font-hud focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1">
                  UID
                </label>
                <input
                  type="text"
                  value={formData.uid}
                  onChange={(e) => setFormData({ ...formData, uid: e.target.value })}
                  className="w-full bg-[#090e17] border border-[#1b283b] px-3 py-2 text-sm text-slate-300 font-mono focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1">
                  Level
                </label>
                <input
                  type="number"
                  min={1}
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 1 })}
                  className="w-full bg-[#090e17] border border-[#1b283b] px-3 py-2 text-sm text-white font-bold font-hud focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1">
                  Current XP
                </label>
                <input
                  type="number"
                  min={0}
                  value={formData.currentXp}
                  onChange={(e) => setFormData({ ...formData, currentXp: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#090e17] border border-[#1b283b] px-3 py-2 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1">
                  Rank Rating (RR)
                </label>
                <input
                  type="number"
                  min={0}
                  max={4000}
                  value={formData.rankRating ?? 180}
                  onChange={(e) => setFormData({ ...formData, rankRating: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#090e17] border border-[#1b283b] px-3 py-2 text-sm text-amber-300 font-mono font-bold focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Stats Fields */}
            <div className="pt-2 border-t border-[#1b283b]">
              <h3 className="text-xs font-black uppercase text-cyan-400 font-hud mb-2 tracking-wider">
                Basic Stats Counters
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Time (Mins)</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.timePlayedMins}
                    onChange={(e) => setStatsData({ ...statsData, timePlayedMins: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Matches</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.matchesPlayed}
                    onChange={(e) => setStatsData({ ...statsData, matchesPlayed: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Wins</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.wins}
                    onChange={(e) => setStatsData({ ...statsData, wins: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Total KOs</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.kos}
                    onChange={(e) => setStatsData({ ...statsData, kos: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Assists</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.assists}
                    onChange={(e) => setStatsData({ ...statsData, assists: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 font-hud">Best Streak</label>
                  <input
                    type="number"
                    min={0}
                    value={statsData.bestKoStreak}
                    onChange={(e) => setStatsData({ ...statsData, bestKoStreak: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#090e17] border border-[#1b283b] px-2 py-1.5 text-xs text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-between">
            <button
              type="button"
              onClick={handleResetToDefaults}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 font-hud uppercase cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 bg-[#f5c518] hover:bg-[#eab308] text-black font-black uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer shadow"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>SAVE PROFILE</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
