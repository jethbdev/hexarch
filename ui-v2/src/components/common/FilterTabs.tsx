import React from 'react';
import { motion } from 'motion/react';
import { soundEngine } from '../../tokens/theme';

export interface TabItem<T extends string = string> {
  key: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  badge?: string;
}

export interface FilterTabsProps<T extends string = string> {
  tabs: TabItem<T>[];
  active: T;
  onChange: (key: T) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export function FilterTabs<T extends string = string>({
  tabs,
  active,
  onChange,
  className = '',
  size = 'md',
  variant = 'light',
}: FilterTabsProps<T>) {
  const handleSelect = (key: T) => {
    soundEngine.playClick();
    onChange(key);
  };

  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-xs sm:text-sm',
    lg: 'px-5 py-2 text-sm sm:text-base',
  }[size];

  return (
    <div className={`flex items-center gap-4 sm:gap-6 select-none overflow-x-auto py-1 max-w-full custom-scrollbar ${className}`}>
      {tabs.map((tab) => {
        const isActive = active === tab.key;

        return (
          <button
            key={tab.key}
            onClick={() => handleSelect(tab.key)}
            className={`
              group relative flex items-center gap-2 ${sizeClasses}
              font-display uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap
              ${
                isActive
                  ? variant === 'light'
                    ? 'skew-x-[-12deg] border border-[#0284C7] bg-[#0284C7]/10 text-[#0284C7] shadow-[0_0_12px_rgba(2,132,199,0.35)] font-black italic z-10'
                    : 'skew-x-[-12deg] border border-[#4DD9FF] bg-[#4DD9FF]/10 text-[#4DD9FF] shadow-[0_0_14px_rgba(77,217,255,0.45)] font-black italic z-10'
                  : variant === 'light'
                  ? 'text-slate-600 hover:text-[#1A2332] font-extrabold'
                  : 'text-slate-400 hover:text-white font-extrabold'
              }
            `}
          >
            <span className={`flex items-center gap-1.5 ${isActive ? 'skew-x-[12deg]' : ''}`}>
              {tab.icon && (
                <span className={isActive ? (variant === 'light' ? 'text-[#0284C7]' : 'text-[#4DD9FF]') : 'text-slate-500 group-hover:text-slate-800'}>
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>

              {tab.count !== undefined && (
                <span
                  className={`ml-1 px-1.5 py-0.2 rounded text-[10px] font-tech font-extrabold ${
                    isActive
                      ? variant === 'light'
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-[#4DD9FF] text-[#131B27]'
                      : 'bg-[#CBD5E1] text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              )}

              {tab.badge && (
                <span
                  className={`ml-1 px-1.5 py-0.2 rounded-full text-[9px] font-tech font-extrabold border ${
                    isActive
                      ? variant === 'light'
                        ? 'border-[#0284C7] text-[#0284C7]'
                        : 'border-[#4DD9FF] text-[#4DD9FF]'
                      : 'border-slate-400 text-slate-500 group-hover:border-slate-700 group-hover:text-slate-800'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
