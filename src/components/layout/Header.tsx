'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';
import { 
  Phone, 
  Search, 
  ShoppingBag, 
  Menu, 
  X,
  ChevronDown,
  ShieldCheck,
  UserCheck,
  Droplet
} from 'lucide-react';

const INITIAL_HEADER_CATEGORIES = [
  { id: '1', name_en: 'Essential Oils', name_ur: 'خالص اسینشل آئلز', slug_en: 'essential-oils' },
  { id: '2', name_en: 'Carrier Oils', name_ur: 'کیریئر اور بیس آئلز', slug_en: 'carrier-oils' },
  { id: '3', name_en: 'Premium Perfume Oils', name_ur: 'پریمیئم پرفیوم آئلز', slug_en: 'premium-perfume-oils' },
  { id: '4', name_en: 'Spa & Massage', name_ur: 'اسپا اور مساج آئلز', slug_en: 'spa-massage' },
  { id: '5', name_en: 'Natural Beauty Cosmetics', name_ur: 'نیچرل بیوٹی کاسمیٹکس', slug_en: 'natural-beauty-cosmetics' },
  { id: '6', name_en: 'Ayurvedic Herbal', name_ur: 'آیور ویدک ہربل آئلز', slug_en: 'ayurvedic-herbal' },
  { id: '7', name_en: 'Perfumes', name_ur: 'خالص پرفیومز', slug_en: 'perfumes' },
  { id: '8', name_en: 'Body Mists', name_ur: 'باڈی مسٹس اور اسپرے', slug_en: 'body-mists' },
  { id: '9', name_en: 'Natural Organic Herbs', name_ur: 'قدرتی آرگینک جڑی بوٹیاں', slug_en: 'natural-organic-herbs' },
  { id: '10', name_en: 'Face, Body & Hair Serums', name_ur: 'فیس اور ہیئر سیرمز', slug_en: 'serums' },
  { id: '11', name_en: 'Hair & Spa Accessories', name_ur: 'ہیئر اور اسپا ایکسیسریز', slug_en: 'accessories' },
];

export function Header() {
  const { locale, setLocale, dir } = useLocale();
  const { totalItems } = useCart();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  // Pre-loaded real categories so it is NEVER blank!
  const [categories, setCategories] = useState<any[]>(INITIAL_HEADER_CATEGORIES);

  // Fetch from DB to sync any newly added categories
  const fetchRealtimeCategories = async () => {
    try {
      // 1. Try Supabase Client
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        setCategories(data);
        return;
      }

      // 2. Fallback to API route
      const res = await fetch('/api/admin/data', { cache: 'no-store' });
      const apiData = await res.json();
      if (apiData.success && apiData.categories && apiData.categories.length > 0) {
        setCategories(apiData.categories);
      }
    } catch (e) {
      console.error('Category sync error in header:', e);
    }
  };

  useEffect(() => {
    fetchRealtimeCategories();
  }, []);

  const toggleCategories = () => {
    if (!categoriesOpen) {
      fetchRealtimeCategories();
    }
    setCategoriesOpen(!categoriesOpen);
  };

  const displayCategories = categories && categories.length > 0 ? categories : INITIAL_HEADER_CATEGORIES;

  return (
    <header className="w-full font-sans shadow-sm notranslate" translate="no" dir={dir}>
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#F3F6FA] text-slate-700 text-xs font-semibold py-2 px-3 sm:px-8 border-b border-[#E5EAF2] flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Quality & Helpline */}
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 font-bold text-[#3B82F6]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="truncate max-w-[260px] sm:max-w-none text-slate-800">100% Pure Organic Cold-Pressed Oils (SMC-Pvt Ltd)</span>
          </span>
          <span className="hidden md:inline text-slate-300">|</span>
          <a
            href="tel:03077771368"
            className="hidden md:flex items-center gap-1.5 hover:text-[#3B82F6] transition-colors text-slate-600"
          >
            <Phone className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Wholesale Helpline: <strong className="font-mono text-slate-900">0307-7771368</strong></span>
          </a>
        </div>

        {/* Right: Language & Admin Access */}
        <div className="flex items-center gap-2.5 ml-auto text-[11px]">
          <div className="flex items-center bg-white p-0.5 rounded-lg border border-[#E5EAF2]">
            <button
              onClick={() => setLocale('ur')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                locale === 'ur'
                  ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              اردو
            </button>
            <button
              onClick={() => setLocale('en')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                locale === 'en'
                  ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>

          <Link
            href="/admin/login"
            className="text-[#3B82F6] hover:text-[#2563EB] font-extrabold text-[10px] uppercase tracking-wider underline flex items-center gap-1"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>

      </div>

      {/* 2. MAIN HEADER (Frosted Light Slate-Blue Background so white Afrin logo pops with soft shadow) */}
      <div className="bg-[#EEF4FB]/95 backdrop-blur-md text-slate-900 py-3.5 sm:py-4 px-4 sm:px-8 flex items-center justify-between gap-3 border-b border-[#E5EAF2]">
        
        {/* Light Blue Logo with Soft Sky Background Container & Updated Subtitles */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="p-1.5 rounded-2xl bg-[#EEF6FF] border border-[#E6F1FF] shadow-xs flex items-center justify-center">
            <img 
              src="/afrin-logo-header.png" 
              alt="AFRIN Organic Oils & Perfumes" 
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
              style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(85%) saturate(1634%) hue-rotate(207deg) brightness(99%) contrast(93%)' }}
            />
          </div>
          <div className="flex flex-col justify-center leading-tight">
            <span className="text-[11px] sm:text-xs text-[#2563EB] font-serif font-extrabold tracking-wider uppercase">
              ORGANIC OILS & PERFUMES
            </span>
            <span className="text-[9px] sm:text-[10px] text-[#64748B] font-sans font-bold tracking-widest uppercase">
              PURE & NATURAL
            </span>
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
              placeholder="Search Sweet Almond Oil, Coconut Oil, Rose Water, Kalonji..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-900 placeholder-slate-400 text-xs px-4 py-2.5 rounded-full border border-[#E5EAF2] focus:outline-none focus:border-[#4F86F7] focus:ring-1 focus:ring-[#4F86F7] transition-all shadow-xs"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white p-1.5 rounded-full shadow-xs transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          <a
            href="https://wa.me/923077771368"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#E8F2FF] text-[#2563EB] hover:bg-[#DCEBFF] border border-[#DCEBFF] font-extrabold text-xs px-4 py-2.5 rounded-full shadow-xs transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Droplet className="w-4 h-4 text-[#3B82F6] fill-[#3B82F6]" />
            <span>WhatsApp: 0307-7771368</span>
          </a>

          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative bg-[#E8F2FF] border border-[#DCEBFF] p-2.5 rounded-full text-[#2563EB] hover:bg-[#DCEBFF] transition-colors shadow-xs"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden bg-white text-slate-800 p-2.5 rounded-xl border border-[#E5EAF2] cursor-pointer shadow-xs"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

      </div>

      {/* 3. DESKTOP NAVIGATION BAR */}
      <nav className="bg-white text-slate-800 text-xs font-bold border-b border-[#E5EAF2] hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6">
          
          {/* Real-time Category Dropdown */}
          <div className="relative shrink-0 py-2">
            <button
              onClick={toggleCategories}
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-5 py-2.5 rounded-xl font-extrabold flex items-center gap-2 transition-all shadow-sm shadow-blue-500/15 cursor-pointer uppercase"
            >
              <span>BROWSE CATEGORY</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full w-64 bg-white text-slate-800 shadow-xl rounded-2xl border border-[#E5EAF2] py-2 z-50 animate-in fade-in slide-in-from-top-2 max-h-96 overflow-y-auto mt-1">
                {displayCategories.map((cat, idx) => (
                  <Link
                    key={cat.id || idx}
                    href={`/shop?category=${cat.slug_en || cat.slug}`}
                    onClick={() => setCategoriesOpen(false)}
                    className="px-4 py-2.5 hover:bg-[#F2F8FF] hover:text-[#3B82F6] flex items-center justify-between text-xs border-b border-[#E5EAF2]/50 last:border-0 transition-colors font-semibold"
                  >
                    <span>{locale === 'ur' ? (cat.name_ur || cat.name_en) : cat.name_en}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6 py-3 uppercase tracking-wider font-extrabold text-[11px]">
            <Link href="/" className="text-slate-700 hover:text-[#4F86F7] transition-colors">Home</Link>
            <Link href="/shop" className="text-slate-700 hover:text-[#4F86F7] transition-colors">Shop All Products</Link>
            <Link href="/locations" className="text-slate-700 hover:text-[#4F86F7] transition-colors">Physical Locations</Link>
            <Link href="/about" className="text-slate-700 hover:text-[#4F86F7] transition-colors">About Afrin Oils</Link>
            <Link href="/terms" className="text-slate-700 hover:text-[#4F86F7] transition-colors">Terms & Conditions</Link>
            <Link href="/contact" className="text-slate-700 hover:text-[#4F86F7] transition-colors">Contact</Link>
          </div>

        </div>
      </nav>

      {/* 4. MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 text-slate-800 text-xs font-bold p-4 space-y-3 shadow-lg">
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
              placeholder="Search Afrin Oils..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8FAFC] text-slate-900 placeholder-slate-400 text-xs px-4 py-2 rounded-full border border-[#E5EAF2] focus:outline-none focus:border-[#4F86F7] shadow-xs"
            />
            <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white p-1 rounded-full shadow-xs">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 border-b border-[#E5EAF2] pb-3">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="bg-[#F8FAFC] p-2.5 rounded-xl hover:bg-[#EEF6FF] hover:text-[#3B82F6]">Home</Link>
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="bg-[#F8FAFC] p-2.5 rounded-xl hover:bg-[#EEF6FF] hover:text-[#3B82F6]">Shop Oils</Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)} className="bg-[#EEF6FF] p-2.5 rounded-xl text-[#2563EB] border border-[#E6F1FF]">Outlets & Maps</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="bg-[#F8FAFC] p-2.5 rounded-xl hover:bg-[#EEF6FF] hover:text-[#3B82F6]">About Us</Link>
            <Link href="/terms" onClick={() => setMobileMenuOpen(false)} className="bg-[#F8FAFC] p-2.5 rounded-xl hover:bg-[#EEF6FF] hover:text-[#3B82F6]">Terms</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-[#F8FAFC] p-2.5 rounded-xl hover:bg-[#EEF6FF] hover:text-[#3B82F6]">Contact</Link>
          </div>
        </div>
      )}

    </header>
  );
}
