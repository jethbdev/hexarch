import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ShoppingBag,
  Shield,
  Zap,
  Search,
  Clock,
  ChevronRight,
  Award,
  Layers,
  Package,
  Palette,
} from 'lucide-react';
import { LimitedTimeRibbon } from '../common/LimitedTimeRibbon';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { ShopItem, CurrencyBalance, CurrencyType } from '../../types';

export interface ShopScreenProps {
  items: ShopItem[];
  currencies: CurrencyBalance;
  onSelectItem: (item: ShopItem) => void;
  onRecharge: (type: CurrencyType) => void;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({
  items,
  currencies,
  onSelectItem,
  onRecharge,
}) => {
  const featuredItem = items.find((i) => i.isLimitedTime || i.rarity === 'aspirant_legendary') || items[0];
  const bundleItems = items.filter((i) => i.category === 'bundles');
  const individualSkins = items.filter((i) => i.category === 'skins' || (i.category !== 'bundles' && i.id !== featuredItem.id));

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[#CBD5E1]">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Page Header (Matching Current App) */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332]">
              SUPPLY & COMMISSARY DEPOT
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 uppercase tracking-widest mt-0.5">
            BLACK MARKET & MUNITIONS REQUISITIONS
          </p>
        </div>

        <button
          onClick={() => onRecharge('nanite')}
          className="px-3.5 py-1.5 bg-[#131B27] hover:bg-[#1A2332] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase tracking-wider clip-chamfer-sm border border-[#2B3B52] transition-colors cursor-pointer"
        >
          + RECHARGE NANITES
        </button>
      </div>

      {/* Top Tactical Currency Status Banner (Matching Current App shop-status-banner) */}
      <div className="relative z-20 flex items-center justify-between p-3 sm:p-4 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-tr shadow-sm mb-6">
        <div className="flex flex-col">
          <span className="font-tech text-xs font-black text-[#0284C7] uppercase tracking-wider">
            // COMMISSARY TERMINAL
          </span>
          <span className="font-display font-black text-sm sm:text-base italic uppercase text-[#1A2332]">
            SECTOR 04 DEPOT REQUISITIONS
          </span>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 bg-white border-2 border-[#CBD5E1] skew-x-[-10deg] shadow-sm">
          <span className="font-tech text-[10px] font-bold text-slate-500 uppercase tracking-wider skew-x-[10deg]">
            TACTICAL RESERVES
          </span>
          <span className="font-display font-black text-lg sm:text-xl text-[#0284C7] skew-x-[10deg]">
            ◈ {currencies.nanite.toLocaleString()} NANITES
          </span>
        </div>
      </div>

      <div className="relative z-20 flex-1 flex flex-col gap-8 pb-10">
        {/* SECTION 1: FEATURED SUPPLY DROPS */}
        {featuredItem && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b-2 border-[#CBD5E1] pb-2">
              <span className="text-[#0284C7] font-black">★</span>
              <h3 className="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332]">
                FEATURED SUPPLY DROPS
              </h3>
            </div>

            <div className="p-5 sm:p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_12px_32px_rgba(13,20,31,0.15),0_0_24px_rgba(77,217,255,0.3)]">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                {/* Left Info */}
                <div className="flex-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <LimitedTimeRibbon initialSeconds={86400 * 3 + 14200} />
                    <span className="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm border border-[#4DD9FF]">
                      {featuredItem.rarity.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display uppercase italic text-[#1A2332] leading-tight">
                    {featuredItem.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-tech font-bold text-slate-600 uppercase mt-1">
                    BATTLEFRAME // {featuredItem.hero} — {featuredItem.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm font-tech text-slate-700 mt-3 leading-relaxed">
                    {featuredItem.description}
                  </p>

                  {/* Perks List */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {featuredItem.perks.map((perk, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 px-3 py-1 bg-white border border-[#CBD5E1] rounded text-xs font-tech font-bold text-[#1A2332] shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Requisition Box */}
                <div className="flex flex-col items-center gap-3 shrink-0 w-full sm:w-auto">
                  <div className="p-4 bg-white text-center border-2 border-[#CBD5E1] clip-diagonal-tr min-w-[220px] shadow-sm">
                    <span className="text-[10px] font-tech font-bold text-slate-500 uppercase block">
                      REQUISITION COST
                    </span>
                    <div className="font-display font-black text-2xl sm:text-3xl text-[#0284C7] mt-1">
                      {featuredItem.price.toLocaleString()} NANITES
                    </div>
                    {featuredItem.originalPrice && (
                      <span className="text-xs font-tech text-slate-400 line-through block mt-0.5">
                        ORIGINAL: {featuredItem.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <HudButton
                    variant="cta"
                    size="lg"
                    glow
                    onClick={() => onSelectItem(featuredItem)}
                    className="w-full min-w-[220px] text-base"
                  >
                    REQUISITION NOW
                  </HudButton>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 2: FLEET BUNDLE PACKS (Matching bundles-grid in current app) */}
        {bundleItems.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b-2 border-[#CBD5E1] pb-2">
              <span className="text-[#0284C7] font-black">◈</span>
              <h3 className="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332]">
                FLEET BUNDLE PACKS
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {bundleItems.map((bundle) => (
                <motion.div
                  key={bundle.id}
                  whileHover={{ y: -4, scale: 1.01 }}
                  onClick={() => onSelectItem(bundle)}
                  className="p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] hover:border-[#0284C7] clip-diagonal-tr shadow-md flex flex-col justify-between cursor-pointer transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[9px] font-tech font-bold uppercase rounded">
                        MEGA BUNDLE
                      </span>
                      {bundle.discountPercent && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-600 border border-red-300 text-[10px] font-display font-black rounded">
                          -{bundle.discountPercent}% OFF
                        </span>
                      )}
                    </div>

                    <div className="h-32 bg-white border border-[#CBD5E1] rounded-lg flex items-center justify-center mb-3 shadow-inner">
                      <Package className="w-12 h-12 text-[#0284C7]" />
                    </div>

                    <h4 className="font-display font-black text-lg uppercase italic text-[#1A2332] leading-tight">
                      {bundle.name}
                    </h4>
                    <p className="text-xs font-tech text-slate-600 mt-1">
                      {bundle.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#CBD5E1] flex items-center justify-between">
                    <div>
                      <span className="font-display font-black text-xl text-[#0284C7]">
                        {bundle.price.toLocaleString()} NANITES
                      </span>
                    </div>

                    <span className="px-3 py-1 bg-[#131B27] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm">
                      INSPECT ›
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 3: INDIVIDUAL LIVERY & CASINGS (Matching skins-grid in current app) */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2 border-b-2 border-[#CBD5E1] pb-2">
            <span className="text-[#0284C7] font-black">⬡</span>
            <h3 className="font-display font-black text-lg uppercase italic tracking-wider text-[#1A2332]">
              INDIVIDUAL LIVERY & CASINGS
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {individualSkins.map((skin) => (
              <motion.div
                key={skin.id}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectItem(skin)}
                className="bg-[#E8ECF0] border-2 border-[#CBD5E1] hover:border-[#0284C7] hover:bg-white clip-chamfer-md shadow-md flex flex-col justify-between cursor-pointer transition-all overflow-hidden"
              >
                {/* Banner Stage with Unit Icon */}
                <div className="h-28 bg-[#DFE5EC] border-b border-[#CBD5E1] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-speed-lines opacity-20 pointer-events-none" />
                  <div className="w-14 h-14 bg-white border border-[#CBD5E1] rounded-xl flex items-center justify-center shadow-sm">
                    <Palette className="w-7 h-7 text-[#0284C7]" />
                  </div>
                </div>

                {/* Skin Info */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="font-display font-black text-sm uppercase italic text-[#1A2332] truncate">
                      {skin.name}
                    </h4>
                    <span className="font-tech text-[10px] font-bold text-[#0284C7] uppercase block mt-0.5">
                      {skin.hero}
                    </span>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#CBD5E1] flex items-center justify-between">
                    <span className="font-display font-black text-base text-[#0284C7]">
                      {skin.price.toLocaleString()} NANITES
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[9px] font-tech font-bold uppercase rounded ${
                        skin.rarity === 'aspirant_legendary'
                          ? 'bg-amber-100 text-amber-700 border border-amber-300'
                          : skin.rarity === 'epic'
                          ? 'bg-purple-100 text-purple-700 border border-purple-300'
                          : 'bg-sky-100 text-sky-700 border border-sky-300'
                      }`}
                    >
                      {skin.rarity.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
