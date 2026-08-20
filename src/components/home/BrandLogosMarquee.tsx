'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Award } from 'lucide-react';

const LOGOS = [
  { id: 1, src: '/brand-logos/logo-1.jpeg', alt: 'The Cold Pressed Oil Company' },
  { id: 2, src: '/brand-logos/logo-2.jpeg', alt: 'Afrin Organic Oils Handmade' },
  { id: 3, src: '/brand-logos/logo-3.jpeg', alt: 'Afrin Herbs Organic' },
  { id: 4, src: '/brand-logos/logo-4.jpeg', alt: 'Afrin Handmade Desi Products' },
  { id: 5, src: '/brand-logos/logo-5.jpeg', alt: 'Process Manufacturing' },
  { id: 6, src: '/brand-logos/logo-6.jpeg', alt: 'Blending Combination' },
  { id: 7, src: '/brand-logos/logo-7.jpeg', alt: 'Afrin Pakistan Botanical Oils' },
  { id: 8, src: '/brand-logos/logo-8.jpeg', alt: '100% Natural Product' },
  { id: 9, src: '/brand-logos/logo-9.jpeg', alt: 'SECP Registered Incorporated' },
  { id: 10, src: '/brand-logos/logo-10.jpeg', alt: 'CeHA Halal Assurance' },
  { id: 11, src: '/brand-logos/logo-11.jpeg', alt: 'Natural Beauty Skincare' },
  { id: 12, src: '/brand-logos/logo-12.jpeg', alt: 'Traditional Extraction Kolhu' },
  { id: 13, src: '/brand-logos/logo-13.jpeg', alt: 'Cold-Pressed Extraction Unit' },
  { id: 14, src: '/brand-logos/logo-14.jpeg', alt: 'Pure Organic Certified' },
  { id: 15, src: '/brand-logos/logo-15.jpeg', alt: 'Afrin Corporate Partner' },
  { id: 16, src: '/brand-logos/logo-16.jpeg', alt: 'Wholesale & Retail Distributor' },
  { id: 17, src: '/brand-logos/logo-17.jpeg', alt: 'Certified Manufactory Seal' },
];

export function BrandLogosMarquee() {
  const { locale } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF]/30 to-[#F8FAFC] border-t border-b border-[#E5EAF2] overflow-hidden notranslate" translate="no">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] text-xs font-extrabold uppercase tracking-wider shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
          <span>{isUrdu ? 'تصدیق شدہ لوگوز اور ڈسٹری بیوٹرز' : 'TRUSTED DISTRIBUTORS & CERTIFIED LOGOS'}</span>
        </span>

        <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#0F172A] tracking-tight">
          {isUrdu ? 'ہمارے بااعتماد ڈسٹری بیوٹرز اور کارپوریٹ ممبرشپ' : 'Our Distributors & Certification Network'}
        </h2>

        <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-xl mx-auto">
          {isUrdu 
            ? 'پاکستان اور بین الاقوامی سطح پر ہمارے رجسٹرڈ سپلائرز، ہلال سرٹیفکیٹس اور کولڈ پریسڈ مینوفیکچرنگ پارٹنرز' 
            : 'Explore our registered trade partners, Halal certifications, SECP incorporation, and cold-pressed manufactory seals.'}
        </p>
      </div>

      {/* Infinite Smooth 60fps Marquee Slider */}
      <div className="relative w-full overflow-hidden py-2">
        {/* Left & Right Gradient Shadows for Seamless Fade Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-continuous flex items-center gap-4 sm:gap-6">
          {/* First Track Loop */}
          {LOGOS.map((logo) => (
            <div
              key={`track1-${logo.id}`}
              className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E5EAF2] shadow-xs flex items-center justify-center h-24 sm:h-28 w-36 sm:w-48 shrink-0 hover:scale-105 hover:border-[#3B82F6] hover:shadow-md transition-all group"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-16 sm:max-h-20 max-w-full object-contain filter group-hover:brightness-105 transition-all"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}

          {/* Duplicate Track Loop for Seamless Infinite Glide */}
          {LOGOS.map((logo) => (
            <div
              key={`track2-${logo.id}`}
              className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E5EAF2] shadow-xs flex items-center justify-center h-24 sm:h-28 w-36 sm:w-48 shrink-0 hover:scale-105 hover:border-[#3B82F6] hover:shadow-md transition-all group"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-16 sm:max-h-20 max-w-full object-contain filter group-hover:brightness-105 transition-all"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
