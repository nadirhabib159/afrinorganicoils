'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { MapPin, Phone, Mail, ArrowUp, ShieldCheck, ExternalLink } from 'lucide-react';

export function Footer() {
  const { locale, dir } = useLocale();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E3A2B] text-[#F4EFE6] font-sans border-t-4 border-[#C07A46] notranslate" translate="no" dir={dir}>
      
      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-xs">
        
        {/* Column 1: Brand Profile */}
        <div className="col-span-2 md:col-span-1 space-y-3">
          <div className="flex items-center gap-3">
            <img 
              src="/afrin-logo-header.png" 
              alt="AFRIN Organic Oils" 
              className="h-9 w-auto object-contain"
            />
            <div>
              <p className="text-[11px] text-amber-200/90 font-extrabold uppercase tracking-wider">
                (SMC-Private) Limited
              </p>
            </div>
          </div>

          <p className="text-emerald-100/80 text-[11px] sm:text-xs leading-relaxed">
            Manufacturer and distributor of 100% pure, cold-pressed plant oils, herbal skincare & natural wellness formulations. Vegan-friendly, small-batch, and chemical-free.
          </p>

          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 bg-[#2E4F3E] text-[#D4A373] px-3 py-1 rounded-full font-bold text-[10px] sm:text-[11px] border border-[#C07A46]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <span>Certified Organic Cold-Pressed Oils</span>
            </span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="col-span-1 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#D4A373] border-b border-emerald-800 pb-1.5">
            Quick Navigation
          </h4>
          <ul className="space-y-1.5 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <li><Link href="/shop" className="hover:text-[#D4A373] transition-colors">Shop All Oils</Link></li>
            <li><Link href="/shop?category=hair-care-oils" className="hover:text-[#D4A373] transition-colors">Hair Care Oils</Link></li>
            <li><Link href="/shop?category=carrier-oils" className="hover:text-[#D4A373] transition-colors">Carrier & Base Oils</Link></li>
            <li><Link href="/shop?category=natural-skincare" className="hover:text-[#D4A373] transition-colors">Rose Water & Gel</Link></li>
            <li><Link href="/distributors" className="hover:text-[#D4A373] transition-colors text-amber-300 font-bold">Distributors & Traders</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Care & Trade */}
        <div className="col-span-1 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#D4A373] border-b border-emerald-800 pb-1.5">
            Trade & Support
          </h4>
          <ul className="space-y-1.5 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <li><Link href="/faq" className="hover:text-[#D4A373] transition-colors">Frequently Asked Questions</Link></li>
            <li><Link href="/contact" className="hover:text-[#D4A373] transition-colors">Okara Office Location</Link></li>
            <li><a href="https://wa.me/923077771368" target="_blank" rel="noreferrer" className="hover:text-[#D4A373] transition-colors font-bold text-emerald-300">WhatsApp Wholesale Helpline</a></li>
            <li><a href="https://share.google/Cb6lPhOkW05fW7ICv" target="_blank" rel="noreferrer" className="hover:text-[#D4A373] transition-colors inline-flex items-center gap-1">Google Maps Pin <ExternalLink className="w-3 h-3"/></a></li>
          </ul>
        </div>

        {/* Column 4: Contact & Factory Address */}
        <div className="col-span-2 md:col-span-1 space-y-2.5">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#D4A373] border-b border-emerald-800 pb-1.5">
            Okara Factory & HQ
          </h4>
          
          <div className="space-y-2 text-emerald-100/90 text-[11px] sm:text-xs font-medium">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C07A46] shrink-0 mt-0.5" />
              <span>Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan</span>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <Phone className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <a href="tel:03077771368" className="hover:underline">0307-7771368 (Call / WhatsApp)</a>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <Mail className="w-3.5 h-3.5 text-[#C07A46] shrink-0" />
              <a href="mailto:afrinpakistan@hotmail.com" className="hover:underline">afrinpakistan@hotmail.com</a>
            </div>
          </div>

          {/* Payment Options */}
          <div className="pt-1 space-y-1">
            <span className="text-[10px] text-emerald-100/60 block">We Deliver COD Across Pakistan:</span>
            <div className="flex gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-950">
              <span className="bg-[#D4A373] px-1.5 py-0.5 rounded text-white">Cash on Delivery</span>
              <span className="bg-[#D4A373] px-1.5 py-0.5 rounded text-white">Bank Transfer</span>
              <span className="bg-[#D4A373] px-1.5 py-0.5 rounded text-white">EasyPaisa</span>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER BAR */}
      <div className="bg-[#14261C] text-emerald-100/70 py-3 px-4 sm:px-6 text-[10px] sm:text-[11px] border-t border-emerald-900/60 flex flex-wrap items-center justify-between gap-3">
        <div>
          © {new Date().getFullYear()} Afrin Organic Oils (SMC-Private) Limited. All Rights Reserved.
        </div>

        <button
          onClick={scrollToTop}
          className="bg-[#2E4F3E] hover:bg-[#3D6650] text-[#D4A373] px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold shadow cursor-pointer transition-colors"
        >
          <ArrowUp className="w-3 h-3" />
          <span>Top</span>
        </button>
      </div>

    </footer>
  );
}
