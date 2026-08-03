'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Sparkles, ArrowRight, Droplet, Award, Truck } from 'lucide-react';

export const Hero: React.FC = () => {
  const { locale } = useLocale();

  return (
    <section className="relative bg-gradient-to-r from-[#1E3A2B] via-[#2E4F3E] to-[#1E3A2B] text-white py-12 lg:py-24 px-4 sm:px-8 overflow-hidden font-sans border-b-4 border-[#C07A46] notranslate" translate="no">
      <div className="absolute inset-0 opacity-10 bg-[radial-[#C07A46]_1px,transparent_1px] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left Column: Text & CTAs */}
        <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 bg-[#C07A46] text-white font-extrabold px-3.5 py-1 rounded-full text-[11px] shadow-md uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>AFRIN ORGANIC OILS (SMC-PVT LTD) • OKARA</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-tight text-[#FAF6EF]">
            {locale === 'ur' ? (
              <>
                خالص اورقدرتی کولڈ پریسڈ آئلز <br />
                <span className="text-[#D4A373] underline decoration-[#C07A46]">بالوں اور جلد کی مکمل شادابی۔</span>
              </>
            ) : (
              <>
                100% Pure Cold-Pressed <br />
                <span className="text-[#D4A373] underline decoration-[#C07A46]">Organic Botanical Oils.</span>
              </>
            )}
          </h1>

          <p className="text-emerald-100/90 text-xs sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Handcrafted in small batches from plant-based seeds in Okara, Pakistan. 
            Free from synthetic chemicals, hexane, mineral oil, and artificial fragrances.
          </p>

          <div className="grid grid-cols-1 sm:flex sm:flex-row gap-3 justify-center lg:justify-start pt-2">
            <Link
              href="/shop"
              className="bg-[#C07A46] hover:bg-amber-600 text-white px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>Explore Organic Oils</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/distributors"
              className="bg-[#2E4F3E] hover:bg-emerald-900 text-[#D4A373] border border-[#C07A46]/60 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Distributors & Wholesale</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3 text-[10px] sm:text-xs font-bold text-emerald-100">
            <div className="bg-[#1E3A2B]/80 backdrop-blur border border-[#C07A46]/30 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <span className="truncate">100% Pure Cold-Pressed</span>
            </div>
            <div className="bg-[#1E3A2B]/80 backdrop-blur border border-[#C07A46]/30 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 shadow-sm">
              <Droplet className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <span className="truncate">Vegan & Chemical-Free</span>
            </div>
            <div className="bg-[#1E3A2B]/80 backdrop-blur border border-[#C07A46]/30 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 col-span-2 sm:col-span-1 shadow-sm">
              <Truck className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <span className="truncate">COD Across Pakistan</span>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Product Showcase */}
        <div className="relative flex justify-center hidden sm:flex">
          <div className="relative w-full max-w-md aspect-square bg-gradient-to-tr from-[#C07A46]/30 to-emerald-500/20 rounded-3xl p-6 border-2 border-[#C07A46]/50 shadow-2xl flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80"
              alt="Afrin Organic Oils Bottle Showcase"
              className="w-full h-full object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-4 -left-4 bg-[#C07A46] text-white p-3.5 rounded-2xl shadow-2xl font-serif font-black text-center border-2 border-[#1E3A2B]">
              <span className="block text-xl leading-none font-bold">100% PURE</span>
              <span className="text-[9px] tracking-widest uppercase text-amber-200">Okara Manufactory</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
