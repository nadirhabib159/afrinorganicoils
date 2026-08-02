'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useSettings } from '@/context/SettingsContext';
import { 
  Phone, 
  Search, 
  ShoppingBag, 
  Globe, 
  Stethoscope, 
  BookOpen, 
  Menu, 
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export function Header() {
  const { locale, setLocale, t, dir } = useLocale();
  const { totalItems } = useCart();
  const { settings } = useSettings();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const categories = [
    { name_en: 'General Wellness', name_ur: 'مقوی اعصاب و عمومی کمزوری', slug: 'general-wellness' },
    { name_en: 'Women Health', name_ur: 'خواتین کے امراض', slug: 'women-health' },
    { name_en: 'Men Health', name_ur: 'مردانہ امراض و مقوی باہ', slug: 'men-health' },
    { name_en: 'Digestive Health', name_ur: 'معدہ و جگر کے امراض', slug: 'digestive-health' },
    { name_en: 'Respiratory & Cold', name_ur: 'نزلہ زکام و سانس کی بیماریاں', slug: 'respiratory-cold' },
    { name_en: 'Pure Syrups & Sharbat', name_ur: 'خالص یونانی شربت و جوارش', slug: 'pure-syrups' },
    { name_en: 'Herbal Oils & Tilla', name_ur: 'روغنیات و طلاء جات', slug: 'herbal-oils' },
    { name_en: 'Biaz-e-Sulemani Books', name_ur: 'بیاضِ سلیمانی نایاب کتب', slug: 'books' },
  ];

  return (
    <header className="w-full font-sans shadow-md notranslate" translate="no" dir={dir}>
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#1a3c10] text-[#e1ad24] text-xs font-semibold py-2 px-4 sm:px-8 border-b border-[#e1ad24]/30 flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Guarantee Badge & Calling Helpline */}
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 font-bold text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('guarantee')}</span>
          </span>
          <span className="hidden md:inline text-[#e1ad24]/40">|</span>
          <a
            href={`tel:${settings.company_phone}`}
            className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Helpline: <strong className="font-mono">{settings.company_phone}</strong></span>
          </a>
        </div>

        {/* Right: Language Switcher & Admin Link */}
        <div className="flex items-center gap-3 ml-auto text-[11px]">
          {/* Language Switcher */}
          <div className="flex items-center bg-[#244f17] p-0.5 rounded-lg border border-[#e1ad24]/40">
            <button
              onClick={() => setLocale('ur')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold transition-all ${
                locale === 'ur'
                  ? 'bg-[#e1ad24] text-emerald-950 shadow-sm'
                  : 'text-amber-200 hover:text-white'
              }`}
            >
              اردو
            </button>
            <button
              onClick={() => setLocale('en')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold transition-all ${
                locale === 'en'
                  ? 'bg-[#e1ad24] text-emerald-950 shadow-sm'
                  : 'text-amber-200 hover:text-white'
              }`}
            >
              English
            </button>
          </div>

          <Link
            href="/admin/login"
            className="text-[#e1ad24] hover:text-white font-extrabold text-[10px] uppercase tracking-wider underline flex items-center gap-1"
          >
            <UserCheck className="w-3 h-3 text-[#e1ad24]" />
            <span>Admin Portal</span>
          </Link>
        </div>

      </div>

      {/* 2. MAIN HEADER (Logo, Search, Actions) */}
      <div className="bg-[#244f17] text-white py-4 px-4 sm:px-8 flex items-center justify-between gap-4 border-b-2 border-[#e1ad24]">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center font-serif text-2xl font-bold shadow-md transition-transform group-hover:scale-105">
            🌿
          </div>
          <div>
            <div className="font-serif text-xl sm:text-2xl font-extrabold text-amber-300 leading-tight">
              {locale === 'ur' ? 'یٰسین دواخانہ دنیا پور' : 'Yaseen Dawa Khana'}
            </div>
            <div className="text-[10px] text-emerald-200 font-sans tracking-widest uppercase">
              {locale === 'ur' ? '1957 سے قائم شدہ قانون مفرد اعضاء دواخانہ' : 'Dunyapur Qanoon Mufrad Azaa Remedies'}
            </div>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
              }
            }}
            className="relative w-full"
          >
            <input
              type="text"
              placeholder={t('search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1a3c10] text-white placeholder-emerald-200 text-xs px-4 py-2.5 rounded-full border border-[#e1ad24]/50 focus:outline-none focus:border-[#e1ad24] focus:ring-1 focus:ring-[#e1ad24]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#e1ad24] text-emerald-950 p-1.5 rounded-full hover:bg-amber-400 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Actions (WhatsApp Helpline & Cart) */}
        <div className="flex items-center gap-3">
          
          {/* Medical Consultation Button */}
          <a
            href={`https://wa.me/${settings.whatsapp_number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#e1ad24] text-emerald-950 hover:bg-amber-400 font-extrabold text-xs px-4 py-2.5 rounded-full shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-emerald-950" />
            <span>{t('nav_consultation')}</span>
          </a>

          {/* Cart Icon */}
          <Link
            href="/cart"
            className="relative bg-[#1a3c10] border border-[#e1ad24]/40 p-2.5 rounded-full text-[#e1ad24] hover:text-white hover:border-[#e1ad24] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden bg-[#1a3c10] text-[#e1ad24] p-2 rounded-lg border border-[#e1ad24]/40 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

      </div>

      {/* 3. DESKTOP NAVIGATION BAR (Perfectly Aligned Next to Browse Categories!) */}
      <nav className="bg-[#1a3c10] text-amber-100 text-xs font-bold border-b border-[#e1ad24]/20 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6">
          
          {/* Browse Categories Dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="bg-[#e1ad24] text-emerald-950 px-5 py-3 font-extrabold flex items-center gap-2 hover:bg-amber-400 transition-colors shadow cursor-pointer"
            >
              <span>{t('browse_categories')}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full w-64 bg-white text-gray-800 shadow-2xl rounded-b-2xl border-x border-b border-[#e1ad24] py-2 z-50 animate-in fade-in slide-in-from-top-2">
                {categories.map((cat, idx) => (
                  <Link
                    key={idx}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setCategoriesOpen(false)}
                    className="px-4 py-2.5 hover:bg-[#f8f2e5] hover:text-[#244f17] flex items-center justify-between text-xs border-b border-gray-100 last:border-0 transition-colors font-medium"
                  >
                    <span>{locale === 'ur' ? cat.name_ur : cat.name_en}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Main Navigation Links (Cleanly Aligned right after Browse Categories!) */}
          <div className="flex items-center gap-5 py-3">
            <Link href="/" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_home')}</Link>
            <Link href="/shop" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_shop')}</Link>
            <Link href="/books" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_books')}</Link>
            <Link href="/medical-consultation" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_consultation')}</Link>
            <Link href="/blogs" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_blogs')}</Link>
            <Link href="/videos" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_videos')}</Link>
            <Link href="/about" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_about')}</Link>
            <Link href="/contact" className="hover:text-amber-300 transition-colors whitespace-nowrap">{t('nav_contact')}</Link>
          </div>

        </div>
      </nav>

      {/* 4. MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1a3c10] border-t border-[#e1ad24]/30 text-amber-100 text-xs font-bold p-4 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                setMobileMenuOpen(false);
                window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
              }
            }}
            className="relative w-full mb-3"
          >
            <input
              type="text"
              placeholder={t('search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#244f17] text-white placeholder-emerald-200 text-xs px-4 py-2 rounded-full border border-[#e1ad24]/50 focus:outline-none"
            />
            <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#e1ad24] text-emerald-950 p-1 rounded-full">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 border-b border-[#e1ad24]/20 pb-3">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_home')}</Link>
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_shop')}</Link>
            <Link href="/books" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_books')}</Link>
            <Link href="/medical-consultation" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_consultation')}</Link>
            <Link href="/blogs" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_blogs')}</Link>
            <Link href="/videos" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_videos')}</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_about')}</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-[#244f17] p-2.5 rounded-xl hover:bg-emerald-900">{t('nav_contact')}</Link>
          </div>
        </div>
      )}

    </header>
  );
}
