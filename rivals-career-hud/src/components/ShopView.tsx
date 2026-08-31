import React, { useState } from 'react';
import { ShopItem, ShopCategory, ItemRarity, PlayerProfile, PlayerLoadout } from '../types';
import { INITIAL_SHOP_ITEMS } from '../data/shopData';
import { CurrencyTokenIcon } from './HudIcons';
import {
  ShoppingCart,
  Zap,
  Shield,
  Sparkles,
  Award,
  Check,
  Tag,
  AlertCircle,
  Eye,
  ArrowRight,
  Flame,
  X,
  Plus,
  Coins,
  Gift,
  CheckCircle2,
  Package,
} from 'lucide-react';

interface ShopViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  loadout: PlayerLoadout;
  onUpdateLoadout: (updates: Partial<PlayerLoadout>) => void;
  onOpenLoadout: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  profile,
  onUpdateProfile,
  loadout,
  onUpdateLoadout,
  onOpenLoadout,
}) => {
  const [shopItems, setShopItems] = useState<ShopItem[]>(INITIAL_SHOP_ITEMS);
  const [activeCategory, setActiveCategory] = useState<ShopCategory>('ALL');
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(INITIAL_SHOP_ITEMS[0]);
  const [purchaseModalItem, setPurchaseModalItem] = useState<ShopItem | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'SUCCESS' | 'ERROR'; text: string } | null>(null);

  const filteredItems = shopItems.filter((item) => {
    if (activeCategory === 'ALL') return true;
    if (activeCategory === 'FEATURED') return item.featured;
    return item.category === activeCategory;
  });

  const getRarityBadge = (rarity: ItemRarity) => {
    switch (rarity) {
      case 'MYTHIC':
        return 'bg-gradient-to-r from-amber-500 to-rose-600 text-white border-yellow-300 font-black';
      case 'LEGENDARY':
        return 'bg-amber-500 text-black border-amber-300 font-black';
      case 'EPIC':
        return 'bg-purple-600 text-white border-purple-400 font-bold';
      case 'RARE':
        return 'bg-blue-600 text-white border-blue-400 font-bold';
      default:
        return 'bg-slate-700 text-slate-200 border-slate-500';
    }
  };

  const handleBuyItem = (item: ShopItem) => {
    if (item.owned) {
      setFeedback({ type: 'SUCCESS', text: `Item already in inventory. Equipped in Loadout!` });
      return;
    }

    if (profile.currency < item.price) {
      setFeedback({
        type: 'ERROR',
        text: `Insufficient Requisition Credits! You need ${item.price - profile.currency} more CR. Claim free credits from daily supply drop!`,
      });
      return;
    }

    // Deduct currency & mark as owned
    onUpdateProfile({ currency: profile.currency - item.price });
    setShopItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, owned: true } : i))
    );

    if (selectedItem?.id === item.id) {
      setSelectedItem({ ...item, owned: true });
    }

    setFeedback({
      type: 'SUCCESS',
      text: `REQUISITION APPROVED! [${item.name}] acquired and added to your Armory.`,
    });

    setPurchaseModalItem(null);
  };

  const handleDirectEquip = (item: ShopItem) => {
    switch (item.itemType) {
      case 'WEAPON':
        onUpdateLoadout({ primaryWeapon: item.id });
        break;
      case 'HULL':
        onUpdateLoadout({ hullSkin: item.id });
        break;
      case 'TRAIL':
        onUpdateLoadout({ thrusterTrail: item.id });
        break;
      case 'EMOTE':
        onUpdateLoadout({ tacticalEmote: item.id });
        break;
    }
    setFeedback({ type: 'SUCCESS', text: `[${item.name}] is now actively equipped in your Loadout!` });
  };

  const handleClaimFreeSupplies = () => {
    onUpdateProfile({ currency: profile.currency + 500 });
    setFeedback({ type: 'SUCCESS', text: `+500 REQUISITION CREDITS GRANTED FROM DAILY FLEET RE-SUPPLY!` });
  };

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-hidden px-4 sm:px-6 py-3 select-none">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-radial-gradient from-[#141c2c]/50 via-transparent to-transparent pointer-events-none" />

      {/* TOP HEADER: Store Title & Requisition Balance Bar */}
      <div className="relative z-10 flex flex-col gap-2 mb-2 border-b border-[#1c283d] pb-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-400 flex items-center justify-center text-black font-black font-hud text-sm shadow-[0_0_15px_rgba(245,197,24,0.5)]">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black italic tracking-wide text-white font-hud uppercase">
                FLEET REQUISITIONS & ARMORY SHOP
              </h2>
              <span className="text-[10px] font-mono text-cyan-400">
                SEASON 2 REQUISITIONS ◈ REFRESHES IN 18 HOURS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Credit Balance Card */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0e1625] border border-[#22334a] shadow-inner">
              <span className="text-[10px] font-mono text-slate-400">AVAILABLE FUNDS:</span>
              <div className="flex items-center gap-1.5">
                <CurrencyTokenIcon className="w-4 h-4" />
                <span className="text-sm font-black font-mono text-amber-300">
                  {profile.currency.toLocaleString()} <span className="text-[10px] text-slate-400">CR</span>
                </span>
              </div>
            </div>

            {/* Quick Free Supply Drop Button */}
            <button
              onClick={handleClaimFreeSupplies}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 text-black font-black font-hud text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_12px_rgba(16,185,129,0.4)]"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>CLAIM +500 CR FREE</span>
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-2 text-xs font-mono flex items-center justify-between border ${
              feedback.type === 'SUCCESS'
                ? 'bg-emerald-950/90 border-emerald-500/80 text-emerald-300'
                : 'bg-rose-950/90 border-rose-500/80 text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'SUCCESS' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{feedback.text}</span>
            </div>
            <button onClick={() => setFeedback(null)} className="text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Category Tabs Switcher */}
        <div className="flex items-center gap-1 overflow-x-auto py-1">
          {[
            { id: 'ALL' as ShopCategory, label: 'ALL REQUISITIONS' },
            { id: 'FEATURED' as ShopCategory, label: 'FEATURED BUNDLES' },
            { id: 'WEAPONS' as ShopCategory, label: 'WEAPON ARSENAL' },
            { id: 'SKINS' as ShopCategory, label: 'HULLS & PATTERNS' },
            { id: 'EFFECTS' as ShopCategory, label: 'THRUSTER TRAILS' },
            { id: 'EMOTES' as ShopCategory, label: 'HOLO-EMOTES' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1 text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-black shadow-md'
                  : 'bg-[#101724] hover:bg-[#192334] text-slate-400 hover:text-white border border-[#212f42]'
              }`}
              style={{ transform: 'skewX(-8deg)' }}
            >
              <span style={{ transform: 'skewX(8deg)' }}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* MAIN SHOP BODY: Item Grid (Cols 1-8) + Selected Item Inspector Panel (Cols 9-12) */}
      <div className="relative z-10 flex-1 grid grid-cols-12 gap-4 items-stretch min-h-0 overflow-hidden">
        {/* Left Side: Store Item Cards Grid */}
        <div className="col-span-12 lg:col-span-8 overflow-y-auto min-h-0 pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`relative flex flex-col justify-between p-3 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#152033] border-amber-400 shadow-[0_0_20px_rgba(245,197,24,0.3)] scale-[1.01]'
                      : 'bg-[#0c121e]/90 border-[#1f2d42] hover:bg-[#131c2c] hover:border-slate-500'
                  }`}
                  style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
                >
                  {/* Top Item Card Tags */}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-1.5 py-0.5 text-[8px] uppercase tracking-wider border ${getRarityBadge(item.rarity)}`}>
                      {item.rarity}
                    </span>

                    {item.discountPercentage && (
                      <span className="px-1.5 py-0.5 bg-rose-600 text-white font-hud font-black text-[9px]">
                        -{item.discountPercentage}%
                      </span>
                    )}
                  </div>

                  {/* Visual Preview Graphic */}
                  <div
                    className="w-full h-24 flex items-center justify-center relative my-1 overflow-hidden"
                    style={{ backgroundColor: item.colorHex || '#1e293b' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <span className="relative z-10 text-xs font-hud font-black text-white text-center px-2 drop-shadow">
                      {item.name}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-2">
                    <h4 className="text-xs font-hud font-black text-white uppercase truncate">{item.name}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{item.description}</p>
                  </div>

                  {/* Price / Owned Status Footer */}
                  <div className="mt-3 pt-2 border-t border-[#1c283a] flex items-center justify-between text-xs font-mono">
                    {item.owned ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>OWNED</span>
                      </span>
                    ) : (
                      <div className="flex items-center gap-1 text-amber-300 font-black">
                        <CurrencyTokenIcon className="w-3.5 h-3.5" />
                        <span>{item.price} CR</span>
                      </div>
                    )}

                    <span className={`text-[10px] font-hud font-bold ${isSelected ? 'text-amber-400' : 'text-slate-500'}`}>
                      {isSelected ? 'INSPECTING' : 'INSPECT'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Requisition Inspection & Purchase Terminal */}
        {selectedItem && (
          <div className="col-span-12 lg:col-span-4 bg-[#0a0f19]/95 border border-[#1e2a3c] p-4 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-[#1b283a] pb-2 mb-3">
                <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>ARMORY DOSSIER</span>
                </span>
                <span className={`px-2 py-0.5 text-[9px] uppercase border ${getRarityBadge(selectedItem.rarity)}`}>
                  {selectedItem.rarity}
                </span>
              </div>

              {/* Large Holographic Inspection Turntable */}
              <div
                className="w-full h-36 flex flex-col items-center justify-center p-4 relative shadow-inner overflow-hidden border border-white/10"
                style={{ backgroundColor: selectedItem.colorHex || '#1e293b' }}
              >
                <div className="absolute inset-0 bg-radial-gradient from-black/40 to-black/90 pointer-events-none" />
                <span className="relative z-10 text-base font-hud font-black italic text-white uppercase text-center drop-shadow-md">
                  {selectedItem.name}
                </span>
                <span className="relative z-10 text-[10px] font-mono text-amber-300 mt-1 uppercase">
                  CATEGORY: {selectedItem.category}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="text-base font-black italic font-hud text-white uppercase">{selectedItem.name}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{selectedItem.description}</p>
              </div>

              {/* Tactical Bonuses */}
              <div className="mt-4 space-y-1.5 bg-[#060a10] p-2.5 border border-[#172233] font-mono text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>ITEM CLASSIFICATION:</span>
                  <span className="text-cyan-400 font-bold">{selectedItem.itemType}</span>
                </div>
                <div className="flex justify-between">
                  <span>SPECIAL EFFECT:</span>
                  <span className="text-amber-300">DIMENSIONAL HARMONIZATION</span>
                </div>
                <div className="flex justify-between">
                  <span>STATUS:</span>
                  <span className={selectedItem.owned ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                    {selectedItem.owned ? 'ACQUIRED (IN ARMORY)' : 'AVAILABLE FOR REQUISITION'}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-3 border-t border-[#1a2638] flex flex-col gap-2">
              {selectedItem.owned ? (
                <button
                  onClick={() => handleDirectEquip(selectedItem)}
                  className="w-full py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-hud font-black italic uppercase text-sm tracking-wider cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
                  style={{ transform: 'skewX(-8deg)' }}
                >
                  <span style={{ transform: 'skewX(8deg)' }} className="flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>EQUIP TO LOADOUT NOW</span>
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => handleBuyItem(selectedItem)}
                  className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 hover:brightness-110 text-black font-hud font-black italic uppercase text-sm tracking-wider cursor-pointer shadow-[0_0_20px_rgba(245,197,24,0.4)] transition-all"
                  style={{ transform: 'skewX(-8deg)' }}
                >
                  <span style={{ transform: 'skewX(8deg)' }} className="flex items-center justify-center gap-2">
                    <CurrencyTokenIcon className="w-4 h-4" />
                    <span>REQUISITION FOR {selectedItem.price} CR</span>
                  </span>
                </button>
              )}

              <button
                onClick={onOpenLoadout}
                className="w-full py-2 bg-[#121926] hover:bg-[#1a2538] text-slate-300 hover:text-white font-hud font-bold text-xs uppercase tracking-wider border border-[#233145] cursor-pointer"
              >
                OPEN COMPLETE LOADOUT ARMORY ➔
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
