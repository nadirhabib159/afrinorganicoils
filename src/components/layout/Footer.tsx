'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useSettings } from '@/context/SettingsContext';
import { MapPin, Phone, Mail, Clock, ArrowUp, ShieldCheck, Heart } from 'lucide-react';

export function Footer() {
  const { locale, t, dir } = useLocale();
  const { settings } = useSettings();
  const isUrdu = locale === 'ur';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a3c10] text-amber-100 font-sans border-t-4 border-[#e1ad24] notranslate" translate="no" dir={dir}>
      
      {/* MAIN FOOTER CONTENT: 2-Column Grid on Mobile / 4-Column on Desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-xs">
        
        {/* Column 1: Brand Info */}
        <div className="col-span-2 md:col-span-1 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center font-bold text-lg shadow shrink-0">
              🌿
            </div>
            <div>
              <h3 className="font-serif text-sm sm:text-base font-extrabold text-amber-300">
                {isUrdu ? 'یٰسین دواخانہ دنیا پور' : 'Yaseen Dawa Khana Dunyapur'}
              </h3>
              <p className="text-[10px] text-emerald-200">
                {isUrdu ? '1957 سے قائم شدہ قانون مفرد اعضاء دواخانہ' : 'Qanoon Mufrad Azaa Remedies Since 1957'}
              </p>
            </div>
          </div>

          <p className="text-emerald-100/80 text-[11px] sm:text-xs leading-relaxed">
            {isUrdu
              ? '1957 سے قائم شدہ دنیا پور، پنجاب کا معتبر ترین قانون مفرد اعضاء دواخانہ۔ ہم 100% خالص قدرتی جڑی بوٹیوں سے تیار کردہ ادویات فراہم کرتے ہیں۔'
              : 'Established in 1957, Dunyapur’s premier Qanoon Mufrad Azaa medicine institution providing pure organic herbal formulations nationwide.'}
          </p>

          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 bg-[#244f17] text-[#e1ad24] px-2.5 py-1 rounded-full font-bold text-[10px] sm:text-[11px] border border-[#e1ad24]/40">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>GMP Certified Natural Formulations (1957)</span>
            </span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="col-span-1 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-amber-300 border-b border-emerald-800 pb-1.5">
            {isUrdu ? 'اہم لنکس' : 'Important Links'}
          </h4>
          <ul className="space-y-1.5 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <li><Link href="/shop" className="hover:text-amber-300 transition-colors">{t('nav_shop')}</Link></li>
            <li><Link href="/medical-consultation" className="hover:text-amber-300 transition-colors">{t('nav_consultation')}</Link></li>
            <li><Link href="/books" className="hover:text-amber-300 transition-colors">{t('nav_books')}</Link></li>
            <li><Link href="/blogs" className="hover:text-amber-300 transition-colors">{t('nav_blogs')}</Link></li>
            <li><Link href="/about" className="hover:text-amber-300 transition-colors">{t('nav_about')}</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div className="col-span-1 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-amber-300 border-b border-emerald-800 pb-1.5">
            {isUrdu ? 'کسٹمر سپورٹ' : 'Customer Support'}
          </h4>
          <ul className="space-y-1.5 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <li><Link href="/faq" className="hover:text-amber-300 transition-colors">{t('nav_faq')}</Link></li>
            <li><Link href="/contact" className="hover:text-amber-300 transition-colors">{t('nav_contact')}</Link></li>
            <li><a href={`https://wa.me/923447014392`} target="_blank" rel="noreferrer" className="hover:text-amber-300 transition-colors">WhatsApp Helpdesk</a></li>
            <li><span className="text-emerald-100/60">Shipping Policy</span></li>
            <li><span className="text-emerald-100/60">Terms & Conditions</span></li>
          </ul>
        </div>

        {/* Column 4: Contact Details */}
        <div className="col-span-2 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-amber-300 border-b border-emerald-800 pb-1.5">
            {isUrdu ? 'رابطہ کی تفصیلات' : 'Contact Details'}
          </h4>
          
          <div className="space-y-2 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#e1ad24] shrink-0 mt-0.5" />
              <span>Main Bazar, Dunyapur, District Lodhran, Punjab, Pakistan</span>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <Phone className="w-3.5 h-3.5 text-[#e1ad24] shrink-0" />
              <a href="tel:03447014392" className="hover:underline">0344-7014392</a>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <Phone className="w-3.5 h-3.5 text-[#e1ad24] shrink-0" />
              <a href="tel:03014185965" className="hover:underline">0301-4185965 (Hakeem Tahir Yaseen)</a>
            </div>
          </div>

          {/* Payment Badges */}
          <div className="pt-1 space-y-1">
            <span className="text-[10px] text-emerald-100/60 block">We Accept:</span>
            <div className="flex gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-950">
              <span className="bg-amber-300 px-1.5 py-0.5 rounded">Bank</span>
              <span className="bg-amber-300 px-1.5 py-0.5 rounded">EasyPaisa</span>
              <span className="bg-amber-300 px-1.5 py-0.5 rounded">JazzCash</span>
              <span className="bg-amber-300 px-1.5 py-0.5 rounded">COD</span>
            </div>
          </div>
        </div>

      </div>

      {/* COPYRIGHT & BACK TO TOP BAR */}
      <div className="bg-[#122c0b] text-emerald-100/70 py-3 px-4 sm:px-6 text-[10px] sm:text-[11px] border-t border-emerald-900 flex flex-wrap items-center justify-between gap-3">
        
        <div>
          © {new Date().getFullYear()} {settings.company_name || 'Yaseen Dawa Khana Dunyapur'}. All Rights Reserved (Since 1957).
        </div>

        <button
          onClick={scrollToTop}
          className="bg-[#244f17] hover:bg-[#356d22] text-amber-300 px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold shadow cursor-pointer transition-colors"
        >
          <ArrowUp className="w-3 h-3" />
          <span>Top</span>
        </button>

      </div>

    </footer>
  );
}
