'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Factory, Leaf, Building2, ExternalLink, MapPin, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const { locale } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-14 px-4 sm:px-8 border-b border-[#E5EAF2] text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 shadow-xs">
            <Building2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            BOTANICAL MANUFACTORY & REGISTERED CORPORATE HISTORY
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#0F172A] tracking-tight">
            {isUrdu ? 'آفرین آرگینک آئلز - ہماری کہانی اور مقصد' : 'About AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
            Pakistan&apos;s trusted producer of 100% pure, unrefined cold-pressed botanical oils, natural skincare extracts, and herbal wellness solutions.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 space-y-10">
        
        {/* Verification & Registration Banner */}
        <div className="bg-gradient-to-r from-[#EEF6FF] via-white to-[#EEF6FF] rounded-3xl p-6 sm:p-8 border border-[#DCEBFF] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-[#2563EB] font-extrabold text-xs">
              <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
              <span>Certified Single Member Company (SMC-Pvt Ltd)</span>
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-extrabold text-[#0F172A]">
              AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED
            </h2>
            <p className="text-slate-600 text-xs font-medium">
              Registered with official trade registries for domestic and global B2B supply.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href="https://www.pakistantradeportal.gov.pk/company/afrin-organic-oils-smc-private-limited-2286"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F2F8FF] text-[#2563EB] border border-[#DCEBFF] px-4 py-2.5 rounded-2xl font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
            >
              <span>Pakistan Trade Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://freshdi.com/supplier/Afrin-Organic-Oils-Smc-private-Limited"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F2F8FF] text-[#2563EB] border border-[#DCEBFF] px-4 py-2.5 rounded-2xl font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
            >
              <span>Fresh Global B2B Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Company Overview Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5EAF2] shadow-xs space-y-8 text-slate-700 leading-relaxed text-xs sm:text-sm">
          
          <div className="space-y-4">
            <h2 className="text-xl sm:text-3xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-3">
              Our Organic Crafting & Cold-Press Philosophy
            </h2>
            <p>
              Founded in Pakistan, <strong>AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</strong> was established with a clear mandate: to make 100% pure, chemical-free cold-pressed oils accessible directly from local botanical seed extractions without high-heat processing, mineral oil adulteration, or synthetic additives.
            </p>
            <p>
              Operating directly from our dedicated manufacturing unit, we specialize in small-batch cold pressing. By maintaining low extraction temperatures, our oils retain their natural bioactive compounds, essential fatty acids (Omega-3, 6, 9), vitamin E, and natural herbal aromas essential for hair regrowth, skin hydration, and therapeutic body wellness.
            </p>
          </div>

          {/* 3 Core Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
            
            <div className="p-6 bg-[#F8FAFC] rounded-3xl border border-[#E5EAF2] text-center space-y-3 hover:border-[#DCEBFF] transition-colors">
              <div className="w-12 h-12 bg-[#EEF6FF] rounded-2xl flex items-center justify-center mx-auto text-[#2563EB]">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-extrabold text-slate-900 text-sm">Direct Factory Manufactory</h3>
              <p className="text-[11px] text-slate-600 leading-normal font-medium">
                Fresh small-batch mechanical pressing, quality testing, and direct factory dispatch.
              </p>
            </div>

            <div className="p-6 bg-[#F8FAFC] rounded-3xl border border-[#E5EAF2] text-center space-y-3 hover:border-[#DCEBFF] transition-colors">
              <div className="w-12 h-12 bg-[#EEF6FF] rounded-2xl flex items-center justify-center mx-auto text-[#2563EB]">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-extrabold text-slate-900 text-sm">100% Plant-Based Purity</h3>
              <p className="text-[11px] text-slate-600 leading-normal font-medium">
                Vegan-friendly, hexane-free, mineral oil-free, and synthetic chemical-free extractions.
              </p>
            </div>

            <div className="p-6 bg-[#F8FAFC] rounded-3xl border border-[#E5EAF2] text-center space-y-3 hover:border-[#DCEBFF] transition-colors">
              <div className="w-12 h-12 bg-[#EEF6FF] rounded-2xl flex items-center justify-center mx-auto text-[#2563EB]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-extrabold text-slate-900 text-sm">Registered SMC-Pvt Ltd</h3>
              <p className="text-[11px] text-slate-600 leading-normal font-medium">
                Officially registered corporate entity with physical retail branches in Pakistan.
              </p>
            </div>

          </div>

          {/* Detailed Product Spectrum */}
          <div className="space-y-4 pt-4 border-t border-[#E5EAF2]">
            <h3 className="text-lg sm:text-2xl font-serif font-extrabold text-[#0F172A]">
              Our Signature Product Lineup
            </h3>
            <p className="text-slate-600">
              We manufacture a complete range of cold-pressed oils and natural wellness formulations tailored for everyday health, hair nourish, and botanical skincare:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-800 pt-1">
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-3 rounded-2xl border border-[#E5EAF2]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Sweet Almond Oil & Pure Coconut Oil</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-3 rounded-2xl border border-[#E5EAF2]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Kalonji (Black Seed) & Pure Mustard Oils</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-3 rounded-2xl border border-[#E5EAF2]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Pure Rose Water & Natural Botanical Hydrosols</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-3 rounded-2xl border border-[#E5EAF2]">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>Herbal Hair Regrowth & Massage Formulations</span>
              </div>
            </div>
          </div>

          {/* Locations CTA Box */}
          <div className="pt-6 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F2F8FF] p-6 rounded-2xl border border-[#DCEBFF]">
            <div className="space-y-1 text-center sm:text-left">
              <span className="font-extrabold text-sm text-[#0F172A] block">
                Want to visit our physical outlets?
              </span>
              <span className="text-xs text-slate-600">
                Explore our main factory outlet and regional retail branch.
              </span>
            </div>
            <Link
              href="/locations"
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md shadow-blue-500/15 transition-all shrink-0 flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              <span>View Physical Outlets & Pins</span>
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
