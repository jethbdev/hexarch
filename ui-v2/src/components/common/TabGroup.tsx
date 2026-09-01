import React from 'react';
import { motion } from 'motion/react';
import { soundEngine } from '../../tokens/theme';

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabGroupProps<T extends string = string> {
  tabs: TabOption<T>[];
  activeTab: T;
  onChange: (tabId: T) => void;
  variant?: 'pill' | 'angled' | 'compact';
  className?: string;
}

export function TabGroup<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  variant = 'pill',
  className = '',
}: TabGroupProps<T>) {
  const handleSelect = (tabId: T) => {
    soundEngine.playClick();
    onChange(tabId);
  };

  return (
    <div
      className={`
        inline-flex items-center gap-1.5 p-1.5
        bg-[#131B27] border-2 border-[#2B3B52]
        ${variant === 'pill' ? 'rounded-full' : 'clip-chamfer-md'}
        shadow-[0_4px_16px_rgba(13,20,31,0.25)] select-none
        ${className}
      `}
    >
      {tabs.map((tab) => {
        const isActive不易 = activeTab === tab.id;
        return (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect(tab.id)}
            className={`
              relative flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2
              text-xs sm:text-sm font-bold font-display uppercase tracking-wider
              transition-colors duration-150 cursor-pointer
              ${variant === 'pill' ? 'rounded-full' : 'clip-chamfer-sm'}
              ${
                isActive不易
                  ? 'text-[#4DD9FF] shadow-[0_0_15px_rgba(77,217,255,0.4)]'
                  : 'text-[#BAC9D6] hover:text-white hover:bg-[#1A2332]/60'
              }
            `}
          >
            {isActive不易 && (
              <motion.div
                layoutId="activeTabGlow"
                className={`
                  absolute inset-0 bg-[#1A2332] border border-[#4DD9FF]
                  ${variant === 'pill' ? 'rounded-full' : 'clip-chamfer-sm'}
                `}
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}

            {tab.icon && <span className="relative z-10">{tab.icon}</span>}
            <span className="relative z-10 whitespace-nowrap">{tab.label}</span>

            {tab.count !== undefined && (
              <span
                className={`
                  relative z-10 px-1.5 py-0.2 rounded-full text-[10px] font-tech
                  ${isActive不易 ? 'bg-[#4DD9FF] text-[#131B27]' : 'bg-[#2B3B52] text-[#CBD5E1]'}
                `}
              >
                {tab.count}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
