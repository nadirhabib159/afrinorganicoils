'use client';

import React, { useState, useEffect } from 'react';

export function InitialSplashLoader() {
  const [showSplash, setShowSplash] = useState<boolean>(false);
  const [fadingOut, setFadingOut] = useState<boolean>(false);

  useEffect(() => {
    try {
      const visited = sessionStorage.getItem('afrin_first_visited');
      if (!visited) {
        setShowSplash(true);
        
        const timer1 = setTimeout(() => {
          setFadingOut(true);
        }, 1000);

        const timer2 = setTimeout(() => {
          setShowSplash(false);
          sessionStorage.setItem('afrin_first_visited', 'true');
        }, 1400);

        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
        };
      }
    } catch (e) {
      // Fallback
    }
  }, []);

  if (!showSplash) return null;

  return (
    <div 
      className={`fixed inset-0 z-[99999] bg-[#F8FAFC] flex flex-col items-center justify-center p-4 transition-opacity duration-400 ease-in-out notranslate ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      translate="no"
    >
      <div className="top-progress-bar w-full" />

      <div className="text-center space-y-5 max-w-xs">
        {/* Animated Outer Ring + Floating Transparent Logo Container */}
        <div className="relative flex items-center justify-center mx-auto">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-3 border-[#EEF6FF] border-t-[#3B82F6] border-r-[#2563EB] animate-spin" />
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

        <div className="space-y-1">
          <h2 className="font-serif font-extrabold text-base sm:text-lg text-[#2563EB] tracking-wider uppercase">
            AFRIN ORGANIC OILS & PERFUMES
          </h2>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block">
            100% Pure Cold-Pressed Manufactory
          </span>
        </div>
      </div>
    </div>
  );
}
