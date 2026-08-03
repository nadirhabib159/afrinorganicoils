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
    <header className="w-full font-sans shadow-md notranslate" translate="no" dir={dir}>
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#1E3A2B] text-[#F4EFE6] text-xs font-semibold py-2 px-3 sm:px-8 border-b border-[#C07A46]/30 flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Quality & Helpline */}
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 font-bold text-[#D4A373]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C07A46]" />
            <span className="truncate max-w-[260px] sm:max-w-none">100% Pure Organic Cold-Pressed Oils (SMC-Pvt Ltd)</span>
          </span>
          <span className="hidden md:inline text-white/30">|</span>
          <a
            href="tel:03077771368"
            className="hidden md:flex items-center gap-1.5 hover:text-[#D4A373] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C07A46]" />
            <span>Okara HQ Helpline: <strong className="font-mono text-white">0307-7771368</strong></span>
          </a>
        </div>

        {/* Right: Language & Admin Access */}
        <div className="flex items-center gap-2.5 ml-auto text-[11px]">
          <div className="flex items-center bg-[#2E4F3E] p-0.5 rounded-lg border border-[#C07A46]/30">
            <button
              onClick={() => setLocale('ur')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                locale === 'ur'
                  ? 'bg-[#C07A46] text-white shadow-sm'
                  : 'text-amber-100 hover:text-white'
              }`}
            >
              اردو
            </button>
            <button
              onClick={() => setLocale('en')}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                locale === 'en'
                  ? 'bg-[#C07A46] text-white shadow-sm'
                  : 'text-amber-100 hover:text-white'
              }`}
            >
              English
            </button>
          </div>

          <Link
            href="/admin/login"
            className="text-[#D4A373] hover:text-white font-extrabold text-[10px] uppercase tracking-wider underline flex items-center gap-1"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>

      </div>

      {/* 2. MAIN HEADER */}
      <div className="bg-[#2E4F3E] text-white py-3.5 sm:py-4 px-4 sm:px-8 flex items-center justify-between gap-3 border-b-2 border-[#C07A46]">
        
        {/* Transparent High-DPI Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img 
            src="/afrin-logo-header.png" 
            alt="AFRIN Organic Oils" 
            className="h-11 sm:h-16 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="hidden sm:block">
            <div className="text-[12px] text-[#D4A373] font-sans font-extrabold tracking-widest uppercase">
              {locale === 'ur' ? '100% خالص اور آرگینک آئلز' : 'ORGANIC OILS • OKARA'}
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
              placeholder="Search Sweet Almond Oil, Coconut Oil, Rose Water, Kalonji..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1E3A2B] text-white placeholder-emerald-200/70 text-xs px-4 py-2.5 rounded-full border border-[#C07A46]/40 focus:outline-none focus:border-[#D4A373] focus:ring-1 focus:ring-[#D4A373]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#C07A46] text-white p-1.5 rounded-full hover:bg-amber-600 transition-colors cursor-pointer"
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
            className="hidden sm:flex items-center gap-2 bg-[#C07A46] text-white hover:bg-amber-600 font-extrabold text-xs px-4 py-2.5 rounded-full shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Droplet className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>WhatsApp: 0307-7771368</span>
          </a>

          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative bg-[#1E3A2B] border border-[#C07A46]/40 p-2.5 rounded-full text-[#D4A373] hover:text-white hover:border-[#D4A373] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C07A46] text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden bg-[#1E3A2B] text-[#D4A373] p-2.5 rounded-xl border border-[#C07A46]/40 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

      </div>

      {/* 3. DESKTOP NAVIGATION BAR (Direct Supabase Real-Time Category Dropdown) */}
      <nav className="bg-[#1E3A2B] text-amber-100 text-xs font-bold border-b border-[#C07A46]/20 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6">
          
          {/* Real-time Direct Supabase Category Dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={toggleCategories}
              className="bg-[#C07A46] text-white px-5 py-3 font-extrabold flex items-center gap-2 hover:bg-amber-600 transition-colors shadow cursor-pointer uppercase"
            >
              <span>BROWSE CATEGORY</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full w-64 bg-[#FAF6EF] text-gray-800 shadow-2xl rounded-b-2xl border border-[#C07A46]/30 py-2 z-50 animate-in fade-in slide-in-from-top-2 max-h-96 overflow-y-auto">
                {displayCategories.map((cat, idx) => (
                  <Link
                    key={cat.id || idx}
                    href={`/shop?category=${cat.slug_en || cat.slug}`}
                    onClick={() => setCategoriesOpen(false)}
                    className="px-4 py-2.5 hover:bg-[#2E4F3E] hover:text-white flex items-center justify-between text-xs border-b border-gray-200/60 last:border-0 transition-colors font-semibold"
                  >
                    <span>{locale === 'ur' ? (cat.name_ur || cat.name_en) : cat.name_en}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6 py-3 uppercase tracking-wider font-extrabold text-[11px]">
            <Link href="/" className="hover:text-[#D4A373] transition-colors">Home</Link>
            <Link href="/shop" className="hover:text-[#D4A373] transition-colors">Shop All Products</Link>
            <Link href="/distributors" className="hover:text-[#D4A373] transition-colors text-amber-300">Distributors & Traders</Link>
            <Link href="/about" className="hover:text-[#D4A373] transition-colors">About Afrin Oils</Link>
            <Link href="/contact" className="hover:text-[#D4A373] transition-colors">Contact & Location</Link>
          </div>

        </div>
      </nav>

      {/* 4. MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1E3A2B] border-t border-[#C07A46]/30 text-amber-100 text-xs font-bold p-4 space-y-3">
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
              className="w-full bg-[#2E4F3E] text-white placeholder-emerald-200 text-xs px-4 py-2 rounded-full border border-[#C07A46]/50 focus:outline-none"
            />
            <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#C07A46] text-white p-1 rounded-full">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 border-b border-[#C07A46]/20 pb-3">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="bg-[#2E4F3E] p-2.5 rounded-xl hover:bg-emerald-900">Home</Link>
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="bg-[#2E4F3E] p-2.5 rounded-xl hover:bg-emerald-900">Shop Oils</Link>
            <Link href="/distributors" onClick={() => setMobileMenuOpen(false)} className="bg-[#2E4F3E] p-2.5 rounded-xl hover:bg-emerald-900 text-amber-300">Distributors</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="bg-[#2E4F3E] p-2.5 rounded-xl hover:bg-emerald-900">About Us</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-[#2E4F3E] p-2.5 rounded-xl hover:bg-emerald-900">Contact</Link>
          </div>
        </div>
      )}

    </header>
  );
}
