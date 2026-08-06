'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { MapPin, Phone, Mail, ArrowUp, ShieldCheck, ExternalLink, Globe } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const DEFAULT_FOOTER_CATEGORIES = [
  { id: '1', name_en: 'Essential Oils', slug: 'essential-oils' },
  { id: '2', name_en: 'Carrier Oils', slug: 'carrier-oils' },
  { id: '3', name_en: 'Premium Perfume Oils', slug: 'premium-perfume-oils' },
  { id: '4', name_en: 'Spa & Massage Oils', slug: 'spa-massage' },
  { id: '5', name_en: 'Natural Beauty Cosmetics', slug: 'natural-beauty-cosmetics' },
  { id: '6', name_en: 'Ayurvedic Herbal Oils', slug: 'ayurvedic-herbal' },
  { id: '7', name_en: 'Pure Perfumes', slug: 'perfumes' },
  { id: '8', name_en: 'Body Mists & Sprays', slug: 'body-mists' },
  { id: '9', name_en: 'Natural Organic Herbs', slug: 'natural-organic-herbs' },
  { id: '10', name_en: 'Face & Hair Serums', slug: 'serums' },
  { id: '11', name_en: 'Hair & Spa Accessories', slug: 'accessories' }
];

export function Footer() {
  const { locale, dir } = useLocale();
  const [categories, setCategories] = useState<any[]>(DEFAULT_FOOTER_CATEGORIES);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          setCategories(data);
          return;
        }

        const res = await fetch('/api/admin/data', { cache: 'no-store' });
        const apiData = await res.json();
        if (apiData.success && apiData.categories && apiData.categories.length > 0) {
          setCategories(apiData.categories);
        }
      } catch (e) {
        // Fallback to default real categories
      }
    };

    fetchCategories();
  }, []);

  const displayCategories = categories && categories.length > 0 ? categories : DEFAULT_FOOTER_CATEGORIES;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F8FAFC] text-slate-700 font-sans border-t border-[#E5EAF2] notranslate" translate="no" dir={dir}>
      
      {/* MAIN FOOTER CONTENT - Responsive Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        
        {/* Column 1: Brand Profile & Verification Links */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-2xl bg-[#EEF6FF] border border-[#E6F1FF] shadow-xs flex items-center justify-center">
              <img 
                src="/afrin-logo-header.png" 
                alt="AFRIN Organic Oils & Perfumes" 
                className="h-8 w-auto object-contain"
                style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(85%) saturate(1634%) hue-rotate(207deg) brightness(99%) contrast(93%)' }}
              />
            </div>
            <div className="flex flex-col justify-center leading-tight">
              <span className="text-[11px] text-[#2563EB] font-serif font-extrabold tracking-wider uppercase">
                ORGANIC OILS & PERFUMES
              </span>
              <span className="text-[9px] text-[#64748B] font-sans font-bold tracking-widest uppercase">
                SMC-PRIVATE LIMITED
              </span>
            </div>
          </div>

          <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed font-medium">
            AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED is a certified manufacturer of 100% pure cold-pressed botanical oils, essential oils & natural wellness formulations.
          </p>

          {/* Social Icons & Official Trade Links */}
          <div className="space-y-2 pt-1">
            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">
              Social & Trade Verification
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://www.instagram.com/afrinorganicoils/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-[#EEF6FF] text-[#2563EB] p-2.5 sm:p-2 rounded-xl border border-[#E5EAF2] hover:border-[#DCEBFF] shadow-xs transition-colors flex items-center gap-1.5 text-[11px] font-bold"
              >
                <svg className="w-4 h-4 fill-current text-[#E1306C]" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/afrinpakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-[#EEF6FF] text-[#2563EB] p-2.5 sm:p-2 rounded-xl border border-[#E5EAF2] hover:border-[#DCEBFF] shadow-xs transition-colors flex items-center gap-1.5 text-[11px] font-bold"
              >
                <svg className="w-4 h-4 fill-current text-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>

            <div className="flex flex-col gap-1.5 pt-1 text-[11px]">
              <a
                href="https://www.pakistantradeportal.gov.pk/company/afrin-organic-oils-smc-private-limited-2286"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] hover:underline font-semibold inline-flex items-center gap-1 leading-snug"
              >
                <Globe className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                <span>Pakistan Trade Portal Verification</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>

              <a
                href="https://freshdi.com/supplier/Afrin-Organic-Oils-Smc-private-Limited"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] hover:underline font-semibold inline-flex items-center gap-1 leading-snug"
              >
                <Globe className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                <span>Fresh Global B2B Marketplace Profile</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Product Categories (Left of Quick Navigation, 11 on Desktop, 7 on Mobile, NO SCROLL) */}
        <div className="space-y-3">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#0F172A] border-b border-[#E5EAF2] pb-2">
            Product Categories
          </h4>
          <ul className="space-y-2 text-slate-600 text-[11px] sm:text-xs font-semibold">
            {displayCategories.slice(0, 11).map((cat, idx) => {
              const catSlug = cat.slug_en || cat.slug || 'all';
              const catName = locale === 'ur' ? (cat.name_ur || cat.name_en) : (cat.name_en || cat.name);

              return (
                <li key={cat.id || idx} className={idx >= 7 ? 'hidden sm:block' : ''}>
                  <Link 
                    href={`/shop?category=${catSlug}`}
                    className="hover:text-[#2563EB] transition-colors py-0.5 block"
                  >
                    {catName}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 bg-[#EEF6FF] text-[#2563EB] px-3 py-1.5 rounded-xl font-bold text-[10px] sm:text-[11px] border border-[#DCEBFF]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span>100% Pure Cold-Pressed</span>
            </span>
          </div>
        </div>

        {/* Column 3: Quick Navigation (Right of Product Categories) */}
        <div className="space-y-3">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#0F172A] border-b border-[#E5EAF2] pb-2">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-slate-700 text-[11px] sm:text-xs font-semibold">
            <li>
              <Link href="/" className="hover:text-[#2563EB] transition-colors py-0.5 block">
                Home Page
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-[#2563EB] transition-colors py-0.5 block">
                Shop All Products
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#2563EB] transition-colors py-0.5 block">
                About Afrin Oils
              </Link>
            </li>
            <li>
              <Link href="/locations" className="hover:text-[#2563EB] transition-colors text-[#2563EB] font-bold py-0.5 block">
                Physical Outlets & Pins
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#2563EB] transition-colors text-slate-600 py-0.5 block">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#2563EB] transition-colors text-slate-600 py-0.5 block">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Physical Outlets & Google Maps Pins */}
        <div className="space-y-3">
          <h4 className="font-serif font-extrabold text-xs sm:text-sm text-[#0F172A] border-b border-[#E5EAF2] pb-2">
            Physical Outlets & Google Maps
          </h4>
          
          <div className="space-y-3 text-slate-700 text-[11px] sm:text-xs font-semibold">
            
            {/* Okara Location */}
            <div className="p-3 bg-white rounded-2xl border border-[#E5EAF2] space-y-1 shadow-xs">
              <span className="text-[#2563EB] font-bold block text-[11px]">
                Okara HQ & Factory Outlet:
              </span>
              <p className="text-slate-700 text-[10px] sm:text-[11px] leading-tight font-normal">
                PLOT NO 108-D, Civil area cantt, Okara, 56410, Pakistan
              </p>
              <a
                href="https://maps.app.goo.gl/ZKwEKRE4Uq8ZDrVG8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-bold text-[11px] pt-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Open Okara Map Pin</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Sahiwal Location */}
            <div className="p-3 bg-white rounded-2xl border border-[#E5EAF2] space-y-1 shadow-xs">
              <span className="text-[#2563EB] font-bold block text-[11px]">
                Sahiwal Retail Branch:
              </span>
              <p className="text-slate-700 text-[10px] sm:text-[11px] leading-tight font-normal">
                Near Imtiaz Mall, Sahiwal, 57000, Pakistan
              </p>
              <a
                href="https://maps.app.goo.gl/6SsG2KECFWUoP6mF6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-bold text-[11px] pt-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Open Sahiwal Map Pin</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px]">
              <Phone className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <a href="tel:03077771368" className="hover:underline">0307-7771368</a>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px]">
              <Mail className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <a href="mailto:afrinpakistan@hotmail.com" className="hover:underline">afrinpakistan@hotmail.com</a>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="bg-[#0F172A] text-slate-400 py-3.5 px-4 sm:px-6 text-[10px] sm:text-[11px] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div>
          © {new Date().getFullYear()} AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED. All Rights Reserved.
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          <span>•</span>
          <Link href="/locations" className="hover:text-white transition-colors">Physical Locations</Link>
          <button
            onClick={scrollToTop}
            className="bg-slate-800 hover:bg-slate-700 text-blue-400 px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold shadow-xs cursor-pointer transition-colors border border-slate-700 ml-1"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Top</span>
          </button>
        </div>
      </div>

    </footer>
  );
}
