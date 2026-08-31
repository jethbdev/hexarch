import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TopBar } from './components/layout/TopBar';
import { SideNav } from './components/layout/SideNav';
import { ViewportFrame } from './components/layout/ViewportFrame';
import { MainMenuScreen } from './components/screens/MainMenuScreen';
import { CommandersScreen } from './components/screens/CommandersScreen';
import { FleetScreen } from './components/screens/FleetScreen';
import { ShopScreen } from './components/screens/ShopScreen';
import { CustomizeScreen } from './components/screens/CustomizeScreen';
import { LeaderboardScreen } from './components/screens/LeaderboardScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { InboxScreen } from './components/screens/InboxScreen';
import { GameBattleScreen } from './components/screens/GameBattleScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import { TutorialScreen } from './components/screens/TutorialScreen';
import { AdminScreen } from './components/screens/AdminScreen';
import { DesignSystemScreen } from './components/screens/DesignSystemScreen';
import { MatchmakingModal } from './components/modals/MatchmakingModal';
import { PurchaseModal } from './components/modals/PurchaseModal';
import { RechargeModal } from './components/modals/RechargeModal';
import { ModeSelectModal } from './components/modals/ModeSelectModal';
import { soundEngine } from './tokens/theme';
import {
  CurrencyBalance,
  CurrencyType,
  GameModeType,
  HeroModel,
  PlayerProfile,
  ScreenType,
  ShopItem,
} from './types';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { INITIAL_HEROES, INITIAL_PLAYER, INITIAL_SHOP_ITEMS } from './data/mockData';

function MainApp() {
  const { theme, toggleTheme, setTheme } = useTheme();

  // Navigation & Screen State
  const [activeScreen, setActiveScreen] = useState<ScreenType>('main_menu');

  // Player & Data State
  const [player, setPlayer] = useState<PlayerProfile>(INITIAL_PLAYER);
  const [heroes, setHeroes] = useState<HeroModel[]>(INITIAL_HEROES);
  const [activeHeroIndex, setActiveHeroIndex] = useState<number>(0);
  const [shopItems, setShopItems] = useState<ShopItem[]>(INITIAL_SHOP_ITEMS);
  const [activeCommanderId, setActiveCommanderId] = useState<string>('blitz');

  // Persistent Single Currency (Nanites)
  const [currencies, setCurrencies] = useState<CurrencyBalance>({
    nanite: 3450,
  });

  // Game Mode & Queue State
  const [selectedMode, setSelectedMode] = useState<GameModeType>('ranked');
  const [isMatchmakingOpen, setIsMatchmakingOpen] = useState(false);
  const [isModeSelectOpen, setIsModeSelectOpen] = useState(false);

  // Modals & Recharging
  const [selectedPurchaseItem, setSelectedPurchaseItem] = useState<ShopItem | null>(null);
  const [rechargeCurrencyType, setRechargeCurrencyType] = useState<CurrencyType | null>(null);

  // Audio & Viewport Mode
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());
  const [deviceViewportMode, setDeviceViewportMode] = useState<'desktop' | 'mobile_landscape' | 'tablet'>('desktop');

  // Handler: Currency Recharge
  const handleOpenRecharge = (type: CurrencyType) => {
    setRechargeCurrencyType(type);
  };

  const handleAddCurrency = (_type: CurrencyType, amount: number) => {
    setCurrencies((prev) => ({
      nanite: prev.nanite + amount,
    }));
  };

  // Handler: Purchase Item Confirmation
  const handleConfirmPurchase = (item: ShopItem): boolean => {
    if (currencies.nanite < item.price) {
      return false;
    }

    // Deduct currency
    setCurrencies((prev) => ({
      nanite: prev.nanite - item.price,
    }));

    return true;
  };

  // Handler: Audio Toggle
  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  // Handler: Auth login
  const handleAuthSuccess = (callsign: string) => {
    setPlayer((prev) => ({ ...prev, name: callsign }));
    setActiveScreen('main_menu');
  };

  // Check if initial route is /admin
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/admin') {
      setActiveScreen('admin');
    }
  }, []);

  return (
    <ViewportFrame
      mode={deviceViewportMode}
      onModeChange={setDeviceViewportMode}
    >
      <div className="relative w-full h-full min-h-screen flex flex-col justify-between bg-[var(--app-bg)] text-[var(--text-primary)] font-sans select-none overflow-x-hidden transition-colors duration-200">
        {/* Top Bar (Persistent Currency, Avatar, Level, Ribbon Navigation, Theme Toggle) */}
        <TopBar
          player={player}
          currencies={currencies}
          activeScreen={activeScreen}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={setActiveScreen}
          onRecharge={handleOpenRecharge}
          onOpenSettings={() => setActiveScreen('settings')}
          onOpenMail={() => setActiveScreen('inbox')}
        />

        {/* Main Interactive Stage with Animated Screen Transitions (Full Width, Matching Current App) */}
        <div className="relative flex-1 w-full flex overflow-hidden">
          {/* Active Screen Area (100% Width) */}
          <main className="relative flex-1 w-full h-full overflow-y-auto">
            <AnimatePresence mode="wait">
              {activeScreen === 'main_menu' && (
                <motion.div
                  key="main_menu"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <MainMenuScreen
                    player={player}
                    heroes={heroes}
                    activeHeroIndex={activeHeroIndex}
                    onHeroChange={setActiveHeroIndex}
                    onNavigate={setActiveScreen}
                    onOpenMatchmaking={() => setIsMatchmakingOpen(true)}
                    onOpenModeSelect={() => setIsModeSelectOpen(true)}
                    selectedMode={selectedMode}
                  />
                </motion.div>
              )}

              {activeScreen === 'commanders' && (
                <motion.div
                  key="commanders"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <CommandersScreen
                    activeCommanderId={activeCommanderId}
                    onSelectCommander={(c) => setActiveCommanderId(c.id)}
                  />
                </motion.div>
              )}

              {activeScreen === 'fleet' && (
                <motion.div
                  key="fleet"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <FleetScreen />
                </motion.div>
              )}

              {activeScreen === 'shop' && (
                <motion.div
                  key="shop"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <ShopScreen
                    items={shopItems}
                    currencies={currencies}
                    onSelectItem={(item) => setSelectedPurchaseItem(item)}
                    onRecharge={handleOpenRecharge}
                  />
                </motion.div>
              )}

              {activeScreen === 'customize' && (
                <motion.div
                  key="customize"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <CustomizeScreen />
                </motion.div>
              )}

              {activeScreen === 'leaderboard' && (
                <motion.div
                  key="leaderboard"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <LeaderboardScreen />
                </motion.div>
              )}

              {activeScreen === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <ProfileScreen player={player} />
                </motion.div>
              )}

              {activeScreen === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <SettingsScreen
                    player={player}
                    isMuted={isMuted}
                    theme={theme}
                    onSetTheme={setTheme}
                    onToggleMute={handleToggleMute}
                    onNavigate={setActiveScreen}
                    onSignOut={() => setActiveScreen('auth')}
                    onOpenAdmin={() => setActiveScreen('admin')}
                  />
                </motion.div>
              )}

              {activeScreen === 'inbox' && (
                <motion.div
                  key="inbox"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <InboxScreen onClaimReward={handleAddCurrency} />
                </motion.div>
              )}

              {activeScreen === 'game' && (
                <motion.div
                  key="game"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <GameBattleScreen onReturnToLobby={() => setActiveScreen('main_menu')} />
                </motion.div>
              )}

              {activeScreen === 'tutorial' && (
                <motion.div
                  key="tutorial"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <TutorialScreen onStartSimulation={() => setActiveScreen('game')} />
                </motion.div>
              )}

              {activeScreen === 'admin' && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <AdminScreen />
                </motion.div>
              )}

              {activeScreen === 'auth' && (
                <motion.div
                  key="auth"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <AuthScreen onAuthenticate={handleAuthSuccess} />
                </motion.div>
              )}

              {activeScreen === 'design_system' && (
                <motion.div
                  key="design_system"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <DesignSystemScreen />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div className="lg:hidden relative z-30 w-full p-2 bg-[#090D14]/95 border-t border-[#1E2738] flex items-center justify-center">
          <SideNav
            activeScreen={activeScreen}
            onNavigate={setActiveScreen}
            orientation="horizontal"
          />
        </div>

        {/* Interactive Modals */}
        <MatchmakingModal
          isOpen={isMatchmakingOpen}
          onClose={() => setIsMatchmakingOpen(false)}
          gameMode={selectedMode}
        />

        <PurchaseModal
          item={selectedPurchaseItem}
          isOpen={!!selectedPurchaseItem}
          onClose={() => setSelectedPurchaseItem(null)}
          currencies={currencies}
          onConfirmPurchase={handleConfirmPurchase}
        />

        <RechargeModal
          isOpen={!!rechargeCurrencyType}
          onClose={() => setRechargeCurrencyType(null)}
          currencyType={rechargeCurrencyType || 'nanite'}
          onAddCurrency={handleAddCurrency}
        />

        <ModeSelectModal
          isOpen={isModeSelectOpen}
          onClose={() => setIsModeSelectOpen(false)}
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
          onStartQueue={() => setIsMatchmakingOpen(true)}
        />
      </div>
    </ViewportFrame>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
