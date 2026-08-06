'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export const PurityComparison: React.FC = () => {
  const { locale } = useLocale();

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 bg-[#FCFCFD] border-b border-[#E5EAF2] font-sans">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-[#3B82F6] uppercase tracking-widest">
            PURITY & INTEGRITY
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#0F172A]">
            Why Choose Afrin Organic Oils?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare our 100% pure cold-pressed botanical oils with ordinary refined commercial oils.
          </p>
        </div>

        {/* 3 Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* Card 1: Afrin Organic Oils */}
          <div className="bg-white p-6 rounded-2xl border-2 border-[#DCEBFF] shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#E8F2FF] text-[#2563EB] flex items-center justify-center font-bold text-base">
                💧
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0F172A] leading-tight">
                Afrin Pure Cold-Pressed Oils
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-800 font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>100% Unrefined & Heat-Free Cold-Pressed</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>Zero Hexane, Paraben, or Mineral Oils</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>Direct Cold-Pressed Factory Fresh Batches</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] p-3 rounded-xl text-xs font-bold text-center">
              100% Guaranteed Organic Purity
            </div>
          </div>

          {/* Card 2: Visual Center Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#E5EAF2] min-h-[250px] hidden md:flex items-center justify-center p-6 text-center text-white">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
              alt="Natural Seeds & Cold Press"
              className="absolute inset-0 w-full h-full object-cover brightness-50"
            />
            <div className="relative z-10 space-y-3">
              <Sparkles className="w-10 h-10 text-blue-400 mx-auto" />
              <h4 className="text-2xl font-serif font-bold text-blue-400">
                Nature’s Purest Extract
              </h4>
              <p className="text-xs text-slate-200 max-w-xs mx-auto leading-relaxed">
                Cold-pressing preserves all natural vitamins, anti-oxidants, and essential fatty acids for hair & skin health.
              </p>
            </div>
          </div>

          {/* Card 3: Refined Commercial Oils */}
          <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-200 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-base">
                ⚠️
              </div>
              <h3 className="text-lg font-serif font-bold text-rose-900 leading-tight">
                Ordinary Commercial Oils
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>High-heat processed & bleached with chemicals</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Diluted with cheap mineral oil & petroleum</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Artificial synthetic fragrances & preservatives</span>
                </li>
              </ul>
            </div>

            <div className="bg-rose-200 text-rose-900 p-3 rounded-xl text-xs font-bold text-center">
              Loss of Nutrients & Synthetic Additives
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
