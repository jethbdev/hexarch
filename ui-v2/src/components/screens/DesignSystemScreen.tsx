import React, { useState } from 'react';
import { Layers, Shield, Sparkles, Zap, Copy, Check, Eye, Palette, Type, Box } from 'lucide-react';
import { THEME_TOKENS, soundEngine } from '../../tokens/theme';
import { HudButton } from '../common/HudButton';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { CurrencyBadge } from '../common/CurrencyBadge';
import { TabGroup } from '../common/TabGroup';
import { LimitedTimeRibbon } from '../common/LimitedTimeRibbon';
import { RankIcon } from '../common/RankIcon';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';

export const DesignSystemScreen: React.FC = () => {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [testTab, setTestTab] = useState<'a' | 'b' | 'c'>('a');

  const copyToClipboard = (tokenName: string, value: string) => {
    soundEngine.playClick();
    navigator.clipboard.writeText(value);
    setCopiedToken(tokenName);
    setTimeout(() => setCopiedToken(null), 1800);
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 mb-6">
        <div className="flex items-center gap-2">
          <DiamondEmblem size="sm" variant="cyan" />
          <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
            DESIGN SYSTEM & COMPONENT TOKENS
          </h2>
        </div>
        <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
          CENTRALIZED SPECIFICATION: ASPIRANT LAYOUT ENERGY + PALWORLD FUTURISTIC PALETTE
        </p>

        {/* Scope Note Banner */}
        <div className="mt-3 p-3 bg-[#131B27] text-white border-l-4 border-[#4DD9FF] clip-chamfer-sm">
          <span className="text-xs font-display font-bold text-[#4DD9FF] uppercase tracking-wider block">
            ARCHITECTURE NOTICE // LIGHT SILVER/WHITE/NAVY BASE
          </span>
          <p className="text-xs font-tech text-slate-300 mt-0.5">
            This UI system uses a clean, light-toned polymer/metal surface (#E8ECF0) with navy-blue structural framing (#1A2332) and exclusive cyan-teal (#4DD9FF) accents — strictly adhering to zero pink/purple/gold. All tokens are reusable across any future game screens.
          </p>
        </div>
      </div>

      {/* Grid of Token Sections */}
      <div className="relative z-20 space-y-6 pb-12">
        {/* 1. Color Palette Tokens */}
        <DiagonalPanel
          variant="silver"
          cut="chamfer_md"
          title="1. COLOR PALETTE TOKENS"
          subtitle="EXACT PALWORLD FUTURISTIC STRUCTURE SET HARMONY"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Base Silver', hex: '#E8ECF0', role: 'Main Polymer Surface' },
              { name: 'Silver Light', hex: '#F4F7FA', role: 'Card Highlight' },
              { name: 'Silver Muted', hex: '#CBD5E1', role: 'Panel Dividers' },
              { name: 'Navy Base', hex: '#1A2332', role: 'Structural Framing' },
              { name: 'Navy Deep', hex: '#0D141F', role: 'Contrast Backdrop' },
              { name: 'Cyan-Teal Glow', hex: '#4DD9FF', role: 'ONLY Glow / Accent' },
            ].map((col) => (
              <div
                key={col.name}
                onClick={() => copyToClipboard(col.name, col.hex)}
                className="p-3 bg-white border border-[#CBD5E1] rounded hover:border-[#4DD9FF] cursor-pointer transition-all hover:scale-102"
              >
                <div
                  className="w-full h-12 rounded border border-black/10 mb-2 flex items-center justify-center font-mono text-xs font-bold"
                  style={{
                    backgroundColor: col.hex,
                    color: col.hex.startsWith('#1') || col.hex.startsWith('#0') ? '#FFFFFF' : '#1A2332',
                  }}
                >
                  {col.hex}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-xs uppercase text-[#1A2332]">
                    {col.name}
                  </span>
                  {copiedToken === col.name ? (
                    <Check className="w-3 h-3 text-[#4DD9FF]" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-400" />
                  )}
                </div>
                <span className="text-[10px] font-tech text-slate-500 block mt-0.5">{col.role}</span>
              </div>
            ))}
          </div>
        </DiagonalPanel>

        {/* 2. Button Component Matrix */}
        <DiagonalPanel
          variant="silver"
          cut="chamfer_md"
          title="2. HUD BUTTON VARIANTS & SIZES"
          subtitle="ANGLED & SKEWED CHUNKY CTA BUTTONS WITH AUDIO HAPTICS"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <HudButton variant="cta" size="lg" glow skew>
                CTA SKEWED GLOW
              </HudButton>
              <HudButton variant="primary" size="md">
                PRIMARY NAVY
              </HudButton>
              <HudButton variant="secondary" size="md">
                SECONDARY SILVER
              </HudButton>
              <HudButton variant="outline" size="md">
                OUTLINE HOVER
              </HudButton>
              <HudButton variant="icon" size="md">
                <Sparkles className="w-4 h-4 text-[#0284C7]" />
              </HudButton>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#1A2332]/10">
              <HudButton variant="cta" size="sm">
                SMALL (SM)
              </HudButton>
              <HudButton variant="cta" size="md">
                MEDIUM (MD)
              </HudButton>
              <HudButton variant="cta" size="lg">
                LARGE (LG)
              </HudButton>
              <HudButton variant="cta" size="xl">
                EXTRA LARGE (XL)
              </HudButton>
            </div>
          </div>
        </DiagonalPanel>

        {/* 3. Badges, Tabs & Emblems */}
        <DiagonalPanel
          variant="silver"
          cut="chamfer_md"
          title="3. ATOMIC REUSABLE MODULES"
          subtitle="BADGES, TAB GROUPS, RIBBONS, AND DIAMOND EMBLEMS"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Currency Badges */}
            <div className="p-3 bg-white rounded border border-[#CBD5E1]">
              <span className="text-xs font-display font-bold uppercase text-slate-600 block mb-2">
                Currency Badges with Recharge Triggers:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <CurrencyBadge type="nanite" amount={18400} />
                <CurrencyBadge type="nanite" amount={3450} onRecharge={() => {}} />
              </div>
            </div>

            {/* Tab Group */}
            <div className="p-3 bg-white rounded border border-[#CBD5E1]">
              <span className="text-xs font-display font-bold uppercase text-slate-600 block mb-2">
                Pill-Shaped / Angled Tab Groups:
              </span>
              <TabGroup
                tabs={[
                  { id: 'a', label: 'SKINS (4)' },
                  { id: 'b', label: 'BUNDLES' },
                  { id: 'c', label: 'CRATES' },
                ]}
                activeTab={testTab}
                onChange={(id) => setTestTab(id as 'a' | 'b' | 'c')}
              />
            </div>

            {/* Limited Time Ribbon */}
            <div className="p-3 bg-white rounded border border-[#CBD5E1]">
              <span className="text-xs font-display font-bold uppercase text-slate-600 block mb-2">
                Limited Time Countdown Ribbon (Navy + Cyan Glow):
              </span>
              <LimitedTimeRibbon label="LIMITED TIME DROP" />
            </div>

            {/* Diamond Emblems */}
            <div className="p-3 bg-white rounded border border-[#CBD5E1]">
              <span className="text-xs font-display font-bold uppercase text-slate-600 block mb-2">
                Diamond Motif Emblems (Aspirant Visual Accent):
              </span>
              <div className="flex items-center gap-4">
                <DiamondEmblem size="sm" variant="cyan" />
                <DiamondEmblem size="md" variant="navy" />
                <DiamondEmblem size="lg" variant="layered" icon={<Zap className="w-4 h-4 text-[#131B27]" />} />
              </div>
            </div>

            {/* Aspirant Anime Cyber-Seraph Wing Rank Emblems */}
            <div className="col-span-full p-3.5 bg-[#131B27] rounded border border-[#4DD9FF] shadow-[0_0_15px_rgba(77,217,255,0.2)]">
              <span className="text-xs font-display font-black uppercase text-[#4DD9FF] block mb-2 tracking-wider">
                Aspirant Neural Halo & Cyber-Seraph Wing Rank Matrix (8 Tiers):
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 items-center text-center">
                {[
                  { key: 'initiate', name: 'Initiate', wings: 'Single Prism' },
                  { key: 'vanguard', name: 'Vanguard', wings: 'Dual Wings' },
                  { key: 'striker', name: 'Striker', wings: 'Tri-Delta' },
                  { key: 'sentinel', name: 'Sentinel', wings: 'Quad Barrier' },
                  { key: 'archon', name: 'Archon', wings: '5-Pt Corona' },
                  { key: 'ascendant', name: 'Ascendant', wings: '4-Wing Seraph' },
                  { key: 'sovereign', name: 'Sovereign', wings: '6-Wing Nova' },
                  { key: 'apex', name: 'Apex', wings: '8-Wing Archon' },
                ].map((tier) => (
                  <div key={tier.key} className="flex flex-col items-center p-2 bg-[#0E141E] rounded border border-[#243044]">
                    <RankIcon rank={tier.key} size="md" />
                    <span className="text-[10px] font-display font-black uppercase text-white mt-1">
                      {tier.name}
                    </span>
                    <span className="text-[8px] font-tech text-[#4DD9FF] uppercase">
                      {tier.wings}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DiagonalPanel>

        {/* 4. Clip Paths & Diagonal Shapes */}
        <DiagonalPanel
          variant="silver"
          cut="chamfer_md"
          title="4. DIAGONAL CLIP PATH SHAPES"
          subtitle="ANGLED EDGES, CORNER CHAMFERS & SKEWED GEOMETRY"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-display font-bold uppercase">
            <div className="p-4 bg-[#131B27] text-[#4DD9FF] clip-chamfer-md border border-[#4DD9FF]">
              .clip-chamfer-md
            </div>
            <div className="p-4 bg-[#131B27] text-[#4DD9FF] clip-diagonal-tr border border-[#4DD9FF]">
              .clip-diagonal-tr
            </div>
            <div className="p-4 bg-[#131B27] text-[#4DD9FF] clip-diagonal-dual border border-[#4DD9FF]">
              .clip-diagonal-dual
            </div>
            <div className="p-4 bg-[#131B27] text-[#4DD9FF] clip-skew-cta border border-[#4DD9FF]">
              .clip-skew-cta
            </div>
          </div>
        </DiagonalPanel>
      </div>
    </div>
  );
};
