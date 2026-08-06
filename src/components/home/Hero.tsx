'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Sparkles, ArrowRight, Droplet, Truck } from 'lucide-react';

export const Hero: React.FC = () => {
  const { locale } = useLocale();

  return (
    <section className="relative bg-[#FCFCFD] text-slate-900 py-12 lg:py-24 px-4 sm:px-8 overflow-hidden font-sans border-b border-[#E5EAF2] notranslate" translate="no">
      <div className="absolute inset-0 opacity-20 bg-[radial-[#4F86F7]_1px,transparent_1px] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left Column: Text & CTAs */}
        <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] font-extrabold px-3.5 py-1 rounded-full text-[11px] shadow-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>AFRIN ORGANIC OILS (SMC-PVT LTD)</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-tight text-[#0F172A]">
            {locale === 'ur' ? (
              <>
                خالص اورقدرتی کولڈ پریسڈ آئلز <br />
                <span className="text-[#3B82F6] underline decoration-[#7DA8FF]/60">بالوں اور جلد کی مکمل شادابی۔</span>
              </>
            ) : (
              <>
                100% Pure Cold-Pressed <br />
                <span className="text-[#3B82F6] underline decoration-[#7DA8FF]/60">Organic Botanical Oils.</span>
              </>
            )}
          </h1>

          <p className="text-slate-600 text-xs sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Handcrafted in small batches from 100% pure plant-based seeds. 
            Free from synthetic chemicals, hexane, mineral oil, and artificial fragrances.
          </p>

          <div className="grid grid-cols-1 sm:flex sm:flex-row gap-3 justify-center lg:justify-start pt-2">
            <Link
              href="/shop"
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-md shadow-blue-500/15 flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>Explore Organic Oils</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/locations"
              className="bg-white hover:bg-[#F2F8FF] text-slate-800 border border-[#E5EAF2] px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Physical Outlets & Locations</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3 text-[10px] sm:text-xs font-bold text-slate-700">
            <div className="bg-white border border-[#E5EAF2] py-2 px-3 rounded-full flex items-center justify-center gap-1.5 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span className="truncate">100% Pure Cold-Pressed</span>
            </div>
            <div className="bg-white border border-[#E5EAF2] py-2 px-3 rounded-full flex items-center justify-center gap-1.5 shadow-xs">
              <Droplet className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span className="truncate">Vegan & Chemical-Free</span>
            </div>
            <div className="bg-white border border-[#E5EAF2] py-2 px-3 rounded-full flex items-center justify-center gap-1.5 col-span-2 sm:col-span-1 shadow-xs">
              <Truck className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span className="truncate">COD Across Pakistan</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Product Showcase */}
        <div className="relative flex justify-center w-full mt-4 lg:mt-0">
          <div className="relative w-full max-w-sm sm:max-w-md aspect-square bg-gradient-to-tr from-[#E8F2FF] to-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E5EAF2] shadow-xl flex items-center justify-center">
            <img
              src="/afrin-home-store.jpg"
              alt="Afrin Organic Oils Physical Store & Manufactory"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-3 -left-2 sm:-bottom-4 sm:-left-4 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white p-2.5 sm:p-3.5 rounded-2xl shadow-xl font-serif font-black text-center border-2 border-white">
              <span className="block text-base sm:text-xl leading-none font-bold">100% PURE</span>
              <span className="text-[8px] sm:text-[9px] tracking-widest uppercase text-blue-100">Botanical Manufactory</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
