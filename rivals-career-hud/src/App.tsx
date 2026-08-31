import React, { useState, useEffect } from 'react';
import {
  CareerTab,
  PlayerProfile,
  PlayerStats,
  InboxMessage,
  PlayerLoadout,
  GameSettings,
} from './types';
import { INITIAL_INBOX_MESSAGES } from './data/inboxData';
import { INITIAL_LOADOUT } from './data/loadoutData';
import { DEFAULT_SETTINGS } from './data/settingsData';

import { HeaderNav } from './components/HeaderNav';
import { MainMenuView } from './components/MainMenuView';
import { ProfileView } from './components/ProfileView';
import { LeaderboardView } from './components/LeaderboardView';
import { ShopView } from './components/ShopView';
import { LoadoutView } from './components/LoadoutView';
import { CommandersView } from './components/CommandersView';
import { AuthPage } from './components/AuthPage';
import { OtherTabsView } from './components/OtherTabsView';
import { BottomHudBar } from './components/BottomHudBar';
import { EditProfileModal } from './components/EditProfileModal';
import { BadgeSelectionModal } from './components/BadgeSelectionModal';
import { GameChatDrawer } from './components/GameChatDrawer';
import { RankProgressionModal } from './components/RankProgressionModal';
import { InboxModal } from './components/InboxModal';
import { SettingsModal } from './components/SettingsModal';
import { BattlePassView } from './components/BattlePassView';
import { VSLoadingScreen, AICommanderOpponent } from './components/VSLoadingScreen';
import { MatchView } from './components/MatchView';

export default function App() {
  // Main view state: 'PLAY' | 'PROFILE' | 'LOADOUT' | 'SHOP' | 'LEADERBOARD'
  const [activeTab, setActiveTab] = useState<CareerTab>('PLAY');
  const [isAuthPageOpen, setIsAuthPageOpen] = useState(false);

  // Match State: 'IDLE' | 'LOADING' | 'IN_MATCH'
  const [matchState, setMatchState] = useState<'IDLE' | 'LOADING' | 'IN_MATCH'>('IDLE');
  const [currentOpponent, setCurrentOpponent] = useState<AICommanderOpponent | null>(null);

  // Player profile state matching HUD theme with initial rank
  const [profile, setProfile] = useState<PlayerProfile>({
    name: 'Crunchwrap',
    uid: '100004135',
    level: 14,
    currentXp: 740,
    maxXp: 1000,
    avatarIcon: 'default',
    honorRank: 'Reliable',
    currency: 2450, // Initial balance with starting requisition bonus
    selectedSeason: 'SEASON 2',
    selectedMode: 'COMPETITIVE',
    equippedBadges: ['Combat Ace', 'Fleet Admiral'],
    rankRating: 350, // Lieutenant rank (300-699 RR)
    email: 'crunchwrap.command@fleet.net',
    isLoggedIn: true,
    activeCommanderId: 'cmd-douglas',
  });

  // Core stats
  const [stats, setStats] = useState<PlayerStats>({
    timePlayedMins: 1420,
    matchesPlayed: 88,
    wins: 55,
    kos: 412,
    assists: 290,
    bestKoStreak: 16,
  });

  // Active Loadout State
  const [loadout, setLoadout] = useState<PlayerLoadout>(INITIAL_LOADOUT);

  // Tactical Comms Inbox Messages
  const [inboxMessages, setInboxMessages] = useState<InboxMessage[]>(INITIAL_INBOX_MESSAGES);

  // Game & HUD Settings State
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  // Modals & Drawers state
  const [isInboxModalOpen, setIsInboxModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRankModalOpen, setIsRankModalOpen] = useState(false);
  const [badgeModalSlot, setBadgeModalSlot] = useState<number | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Calculate unread inbox count
  const unreadInboxCount = inboxMessages.filter((msg) => !msg.isRead).length;

  // Keyboard shortcut listener for Enter (Chat) and ESC (Close/Back)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Enter' &&
        !isChatOpen &&
        !isAuthPageOpen &&
        !isInboxModalOpen &&
        !isSettingsModalOpen &&
        !isEditModalOpen &&
        !isRankModalOpen &&
        badgeModalSlot === null
      ) {
        e.preventDefault();
        setIsChatOpen(true);
      } else if (e.key === 'Escape') {
        if (isAuthPageOpen) setIsAuthPageOpen(false);
        else if (isInboxModalOpen) setIsInboxModalOpen(false);
        else if (isSettingsModalOpen) setIsSettingsModalOpen(false);
        else if (isChatOpen) setIsChatOpen(false);
        else if (isRankModalOpen) setIsRankModalOpen(false);
        else if (isEditModalOpen) setIsEditModalOpen(false);
        else if (badgeModalSlot !== null) setBadgeModalSlot(null);
        else if (activeTab !== 'PLAY') setActiveTab('PLAY');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isAuthPageOpen,
    isInboxModalOpen,
    isSettingsModalOpen,
    isChatOpen,
    isEditModalOpen,
    isRankModalOpen,
    badgeModalSlot,
    activeTab,
  ]);

  const handleUpdateProfile = (updates: Partial<PlayerProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const handleSaveProfileAndStats = (newProfile: PlayerProfile, newStats: PlayerStats) => {
    setProfile(newProfile);
    setStats(newStats);
  };

  const handleSelectBadge = (slotIndex: number, badgeName: string | null) => {
    const updatedBadges = [...profile.equippedBadges];
    updatedBadges[slotIndex] = badgeName;
    setProfile((prev) => ({ ...prev, equippedBadges: updatedBadges }));
  };

  const handleUpdateLoadout = (updates: Partial<PlayerLoadout>) => {
    setLoadout((prev) => ({ ...prev, ...updates }));
  };

  // Inbox operations
  const handleClaimInboxReward = (messageId: string) => {
    setInboxMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId && msg.reward && !msg.isClaimed) {
          const rewardCurrency = msg.reward.currency || 0;
          const rewardXp = msg.reward.xp || 0;
          setProfile((p) => ({
            ...p,
            currency: p.currency + rewardCurrency,
            currentXp: p.currentXp + rewardXp,
          }));
          return { ...msg, isClaimed: true, isRead: true };
        }
        return msg;
      })
    );
  };

  const handleClaimAllInboxRewards = () => {
    let totalCurrency = 0;
    let totalXp = 0;

    setInboxMessages((prev) =>
      prev.map((msg) => {
        if (msg.reward && !msg.isClaimed) {
          totalCurrency += msg.reward.currency || 0;
          totalXp += msg.reward.xp || 0;
          return { ...msg, isClaimed: true, isRead: true };
        }
        return msg;
      })
    );

    if (totalCurrency > 0 || totalXp > 0) {
      setProfile((p) => ({
        ...p,
        currency: p.currency + totalCurrency,
        currentXp: p.currentXp + totalXp,
      }));
    }
  };

  const handleMarkAllInboxAsRead = () => {
    setInboxMessages((prev) => prev.map((msg) => ({ ...msg, isRead: true })));
  };

  const handleDeleteInboxMessage = (messageId: string) => {
    setInboxMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  };

  // If user opened the dedicated Authentication Page (Separate View)
  if (isAuthPageOpen) {
    return (
      <main className="w-screen h-screen overflow-hidden bg-[#070a10]">
        <AuthPage
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          onReturnToGame={() => setIsAuthPageOpen(false)}
        />
      </main>
    );
  }

  return (
    <main className="relative w-screen h-screen min-h-[640px] flex flex-col justify-between overflow-hidden bg-[#0c1017]">
      {/* 
        ========================================================================
        DYNAMIC SPLIT-CANVAS BACKGROUND (EXACT 1:1 RECREATION)
        ========================================================================
      */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Left/Center Canvas: Light Clean Mint/Cyan Gradient with Comic Halftone */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#d4e4f0] via-[#e2edf5] to-[#c8dceb] bg-halftone"
          style={{
            clipPath: 'polygon(0 0, 68% 0, 56% 100%, 0 100%)',
          }}
        />

        {/* Right Stage: Vibrant Emerald Green Cell-Shaded Gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#38a169] via-[#2f855a] to-[#1e5a3c]"
          style={{
            clipPath: 'polygon(68% 0, 100% 0, 100% 100%, 56% 100%)',
          }}
        >
          {/* Halftone texture overlay in green area */}
          <div className="absolute inset-0 bg-halftone opacity-20" />

          {/* Dark geometric comic shapes in top right corner */}
          <div
            className="absolute top-0 right-0 w-80 h-44 bg-[#14231b]/80"
            style={{ clipPath: 'polygon(100% 0, 30% 0, 0 100%, 100% 100%)' }}
          />
        </div>

        {/* Comic Speed Line Decal Elements across the Left/Center Canvas */}
        <div
          className="absolute top-24 left-10 w-4 h-8 bg-slate-900/10"
          style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
        />
        <div
          className="absolute bottom-28 left-6 w-5 h-10 bg-cyan-500/80"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 0 0)' }}
        />
        <div
          className="absolute top-36 right-[38%] w-4 h-12 bg-white/60"
          style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}
        />
      </div>

      {/* Top Section: Header Bar with Player Profile on Top-Left + Unified Navigation Ribbon */}
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        profile={profile}
        unreadInboxCount={unreadInboxCount}
        onOpenInbox={() => setIsInboxModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenAuth={() => setIsAuthPageOpen(true)}
        onOpenEditProfile={() => setIsEditModalOpen(true)}
        onOpenRankingModal={() => setIsRankModalOpen(true)}
      />

      {/* VS LOADING SCREEN MODAL */}
      {matchState === 'LOADING' && currentOpponent && (
        <VSLoadingScreen
          profile={profile}
          loadout={loadout}
          opponent={currentOpponent}
          onLoadingComplete={() => setMatchState('IN_MATCH')}
        />
      )}

      {/* FULL-SCREEN TACTICAL MATCH LAYOUT */}
      {matchState === 'IN_MATCH' && currentOpponent && (
        <div className="fixed inset-0 z-50 bg-[#050810]">
          <MatchView
            profile={profile}
            loadout={loadout}
            opponent={currentOpponent}
            onExitMatch={() => {
              setMatchState('IDLE');
              setCurrentOpponent(null);
            }}
            onMatchFinished={(won, score) => {
              if (won) {
                setProfile((prev) => ({
                  ...prev,
                  rankRating: prev.rankRating + 35,
                  currency: prev.currency + 500,
                  currentXp: prev.currentXp + 300,
                }));
                setStats((prev) => ({
                  ...prev,
                  matchesPlayed: prev.matchesPlayed + 1,
                  wins: prev.wins + 1,
                }));
              } else {
                setStats((prev) => ({
                  ...prev,
                  matchesPlayed: prev.matchesPlayed + 1,
                }));
              }
              setMatchState('IDLE');
              setCurrentOpponent(null);
            }}
          />
        </div>
      )}

      {/* Main HUD Body Content - Rendered by activeTab */}
      {activeTab === 'PLAY' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <MainMenuView
            profile={profile}
            loadout={loadout}
            onUpdateProfile={handleUpdateProfile}
            onNavigateToProfile={() => setActiveTab('PROFILE')}
            onNavigateToShop={() => setActiveTab('SHOP')}
            onNavigateToCommanders={() => setActiveTab('COMMANDERS')}
            onNavigateToLoadout={() => setActiveTab('LOADOUT')}
            onLaunchMatch={(opponent) => {
              setCurrentOpponent(opponent);
              setMatchState('LOADING');
            }}
          />
        </div>
      ) : activeTab === 'COMMANDERS' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <CommandersView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onNavigateToLoadout={() => setActiveTab('LOADOUT')}
            onNavigateToPlay={() => setActiveTab('PLAY')}
          />
        </div>
      ) : activeTab === 'PROFILE' || activeTab === 'OVERVIEW' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <ProfileView
            profile={profile}
            stats={stats}
            onUpdateProfile={handleUpdateProfile}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            onOpenRankingModal={() => setIsRankModalOpen(true)}
            onSelectBadgeSlot={(idx) => setBadgeModalSlot(idx)}
          />
        </div>
      ) : activeTab === 'LOADOUT' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <LoadoutView
            loadout={loadout}
            onUpdateLoadout={handleUpdateLoadout}
            onOpenShop={() => setActiveTab('SHOP')}
            onOpenCommanders={() => setActiveTab('COMMANDERS')}
          />
        </div>
      ) : activeTab === 'BATTLEPASS' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <BattlePassView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onNavigateToShop={() => setActiveTab('SHOP')}
            onNavigateToPlay={() => setActiveTab('PLAY')}
          />
        </div>
      ) : activeTab === 'SHOP' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <ShopView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            loadout={loadout}
            onUpdateLoadout={handleUpdateLoadout}
            onOpenLoadout={() => setActiveTab('LOADOUT')}
          />
        </div>
      ) : activeTab === 'LEADERBOARD' ? (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <LeaderboardView
            profile={profile}
            onOpenRankingModal={() => setIsRankModalOpen(true)}
          />
        </div>
      ) : (
        <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden">
          <OtherTabsView
            activeTab={activeTab}
            onBackToOverview={() => setActiveTab('PLAY')}
            profile={profile}
            stats={stats}
            onOpenRankingModal={() => setIsRankModalOpen(true)}
          />
        </div>
      )}

      {/* Bottom HUD Bar: Chat prompt and ESC Back button */}
      <BottomHudBar
        onOpenChat={() => setIsChatOpen(true)}
        onBack={() => {
          if (activeTab !== 'PLAY') {
            setActiveTab('PLAY');
          } else {
            setIsRankModalOpen(true);
          }
        }}
      />

      {/* Tactical Comms & Inbox Rewards Modal */}
      <InboxModal
        isOpen={isInboxModalOpen}
        onClose={() => setIsInboxModalOpen(false)}
        messages={inboxMessages}
        onClaimReward={handleClaimInboxReward}
        onClaimAllRewards={handleClaimAllInboxRewards}
        onMarkAllAsRead={handleMarkAllInboxAsRead}
        onDeleteMessage={handleDeleteInboxMessage}
      />

      {/* System Settings & Keybinds Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
      />

      {/* Rank Progression Ladder Modal */}
      <RankProgressionModal
        isOpen={isRankModalOpen}
        onClose={() => setIsRankModalOpen(false)}
        currentRr={profile.rankRating}
        onUpdateRr={(newRr) => handleUpdateProfile({ rankRating: newRr })}
      />

      {/* Edit Profile & Stats Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profile={profile}
        stats={stats}
        onSave={handleSaveProfileAndStats}
      />

      {/* Badge Selection Modal */}
      <BadgeSelectionModal
        isOpen={badgeModalSlot !== null}
        onClose={() => setBadgeModalSlot(null)}
        slotIndex={badgeModalSlot ?? 0}
        equippedBadges={profile.equippedBadges}
        onSelectBadge={handleSelectBadge}
      />

      {/* In-Game Quick Chat Drawer */}
      <GameChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </main>
  );
}
