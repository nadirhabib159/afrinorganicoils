'use client';

import React from 'react';

interface AfrinLogoLoaderProps {
  label?: string;
  fullScreen?: boolean;
}

export function AfrinLogoLoader({ label = 'Loading...', fullScreen = true }: AfrinLogoLoaderProps) {
  const content = (
    <div className="flex flex-col items-center justify-center p-6 space-y-5 text-center font-sans notranslate" translate="no">
      {/* Top Thin Blue Loading Bar */}
      <div className="top-progress-bar w-full" />

      {/* Animated Outer Ring + Floating Transparent Logo Container */}
      <div className="relative flex items-center justify-center">
        {/* Spinning Soft Blue Halo Ring */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-3 border-[#EEF6FF] border-t-[#3B82F6] border-r-[#2563EB] animate-spin" />

        {/* Floating Transparent AFRIN Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#E6F1FF] shadow-lg flex items-center justify-center p-2.5 animate-logo-float">
            <img
              src="/afrin-logo-transparent.png"
              alt="AFRIN Organic Oils Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Brand Text */}
      <div className="space-y-1">
        <h3 className="font-serif font-extrabold text-sm sm:text-base text-[#2563EB] tracking-wider uppercase">
          AFRIN ORGANIC OILS & PERFUMES
        </h3>
        <p className="text-[10px] sm:text-[11px] text-slate-500 font-bold tracking-widest uppercase">
          100% Pure Cold-Pressed Manufactory
        </p>
      </div>

      {/* Loading Dot Indicators */}
      <div className="flex items-center gap-1.5 pt-1">
        <div className="w-2 h-2 rounded-full bg-[#2563EB] animate-ping" />
        <span className="text-xs font-bold text-[#3B82F6]">{label}</span>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[9999] bg-[#F8FAFC] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
}
