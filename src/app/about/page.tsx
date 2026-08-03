'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Award, Factory, Leaf } from 'lucide-react';

export default function AboutPage() {
  const { locale } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#FAF6EF] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#1E3A2B] text-white py-14 px-4 sm:px-8 border-b-4 border-[#C07A46] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-[#C07A46] text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            OKARA MANUFACTORY & BRAND HISTORY
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#FAF6EF]">
            {isUrdu ? 'آفرین آرگینک آئلز کے بارے میں' : 'About Afrin Organic Oils'}
          </h1>
          <p className="text-emerald-100/90 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
            Afrin Organic Oils (SMC-Private) Limited is a family-owned botanical wellness company based in Okara, Punjab, Pakistan.
          </p>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#2E4F3E]/10 shadow-xl space-y-6 text-gray-800 leading-relaxed text-xs sm:text-sm">
          
          <div className="space-y-4">
            <h2 className="text-xl sm:text-3xl font-serif font-extrabold text-[#1E3A2B] border-b border-gray-100 pb-3">
              Our Organic Mission & Philosophy
            </h2>
            <p>
              Afrin Pakistan was founded with a single mission: to deliver 100% pure, unrefined cold-pressed oils and natural beauty care made directly from botanical seeds without any synthetic heat processing, mineral oil dilution, or artificial fragrance.
            </p>
            <p>
              Operating from our dedicated manufacturing unit in Okara Cantt, we take pride in small-batch production that preserves maximum natural vitamins, minerals, and essential fatty acids for hair regrowth, face hydration, and baby skin massage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
            <div className="p-5 bg-[#FAF6EF] rounded-2xl border border-[#C07A46]/30 text-center space-y-2.5">
              <Factory className="w-8 h-8 text-[#C07A46] mx-auto" />
              <h3 className="font-bold text-gray-900 text-sm">Direct Okara Factory</h3>
              <p className="text-[11px] text-gray-600">
                Fresh small-batch cold-pressing and quality testing.
              </p>
            </div>

            <div className="p-5 bg-[#FAF6EF] rounded-2xl border border-[#C07A46]/30 text-center space-y-2.5">
              <Leaf className="w-8 h-8 text-[#C07A46] mx-auto" />
              <h3 className="font-bold text-gray-900 text-sm">100% Plant Based</h3>
              <p className="text-[11px] text-gray-600">
                Vegan-friendly, hexane-free & chemical-free.
              </p>
            </div>

            <div className="p-5 bg-[#FAF6EF] rounded-2xl border border-[#C07A46]/30 text-center space-y-2.5">
              <ShieldCheck className="w-8 h-8 text-[#C07A46] mx-auto" />
              <h3 className="font-bold text-gray-900 text-sm">SMC-Pvt Ltd Registered</h3>
              <p className="text-[11px] text-gray-600">
                Certified company based in Okara, Punjab.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-bold text-sm text-[#1E3A2B] block">Have questions or need wholesale supply?</span>
              <span className="text-xs text-gray-500">Contact our Okara team at 0307-7771368</span>
            </div>
            <Link
              href="/distributors"
              className="bg-[#C07A46] hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md transition-colors"
            >
              View Distributor Network
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
