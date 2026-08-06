'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { fetchCategoriesClient } from '@/lib/categoriesClient';
import { 
  Phone, 
  Search, 
  ShoppingBag, 
  Menu, 
  X,
  ChevronDown,
  ShieldCheck,
  UserCheck,
  Droplet,
  MapPin,
  FileText,
  Home,
  Info,
  Mail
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

  const [categories, setCategories] = useState<any[]>(INITIAL_HEADER_CATEGORIES);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Fast client-side category fetch
  useEffect(() => {
    fetchCategoriesClient().then(data => {
      if (data && data.length > 0) {
        setCategories(data);
      }
    });
  }, []);

  const toggleCategories = () => {
    if (!categoriesOpen) {
      fetchCategoriesClient();
    }
    setCategoriesOpen(!categoriesOpen);
  };

  const displayCategories = categories && categories.length > 0 ? categories : INITIAL_HEADER_CATEGORIES;

  return (
    <header className="w-full font-sans shadow-xs notranslate" translate="no" dir={dir}>
      
      {/* 1. TOP ANNOUNCEMENT BAR (With Smooth Left-to-Right Continuous Infinite Marquee & Hidden Admin on Mobile) */}
      <div className="bg-[#F3F6FA] text-slate-700 text-xs font-semibold border-b border-[#E5EAF2] w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-8 py-1.5 flex items-center justify-between gap-2 overflow-hidden">
          
          {/* Left: 60fps Smooth Left-to-Right Continuous Infinite Marquee Track */}
          <div className="flex-1 min-w-0 overflow-hidden relative">
            <div className="animate-marquee-ltr flex items-center gap-4 sm:gap-6 text-[10px] sm:text-[11px] font-bold text-[#2563EB]">
              <span className="flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="text-slate-800">100% Pure Organic Cold-Pressed Oils (SMC-Pvt Ltd)</span>
              </span>
              <span className="text-slate-300 font-normal">|</span>
              <span className="flex items-center gap-1 shrink-0">
                <Phone className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="text-slate-700">Wholesale Helpline: <strong>0307-7771368</strong></span>
              </span>
              <span className="text-slate-300 font-normal">•</span>
              
              {/* Duplicate track for seamless infinite left-to-right loop */}
              <span className="flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="text-slate-800">100% Pure Organic Cold-Pressed Oils (SMC-Pvt Ltd)</span>
              </span>
              <span className="text-slate-300 font-normal">|</span>
              <span className="flex items-center gap-1 shrink-0">
                <Phone className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="text-slate-700">Wholesale Helpline: <strong>0307-7771368</strong></span>
              </span>
            </div>
          </div>

          {/* Right: Language Switcher & Hidden Admin Button on Mobile */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 text-[11px] z-10">
            <div className="flex items-center bg-white p-0.5 rounded-lg border border-[#E5EAF2] shadow-2xs">
              <button
                onClick={() => setLocale('ur')}
                className={`px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                  locale === 'ur'
                    ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                اردو
              </button>
              <button
                onClick={() => setLocale('en')}
                className={`px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                  locale === 'en'
                    ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>

            {/* Hidden Completely on Mobile (< 640px), Visible ONLY on Desktop */}
            <Link
              href="/admin/login"
              className="hidden sm:flex text-[#3B82F6] hover:text-[#2563EB] font-extrabold text-[10px] uppercase tracking-wider underline items-center gap-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>

        </div>
      </div>

      {/* 2. MAIN HEADER (Zero Horizontal Split or Overflow on Mobile View) */}
      <div className="bg-[#EEF4FB]/95 backdrop-blur-md text-slate-900 py-2.5 sm:py-4 px-2.5 sm:px-8 flex items-center justify-between gap-1.5 sm:gap-3 border-b border-[#E5EAF2] w-full overflow-hidden">
        
        {/* Light Blue Compact Logo for Mobile */}
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 group shrink min-w-0">
          <div className="p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[#EEF6FF] border border-[#E6F1FF] shadow-xs flex items-center justify-center shrink-0">
            <img 
              src="/afrin-logo-header.png" 
              alt="AFRIN Organic Oils & Perfumes" 
              className="h-8 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
              style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(85%) saturate(1634%) hue-rotate(207deg) brightness(99%) contrast(93%)' }}
            />
          </div>
          <div className="flex flex-col justify-center leading-tight min-w-0">
            <span className="text-[10px] sm:text-xs text-[#2563EB] font-serif font-extrabold tracking-tight sm:tracking-wider uppercase truncate max-w-[130px] sm:max-w-none">
              ORGANIC OILS & PERFUMES
            </span>
            <span className="hidden sm:block text-[9px] sm:text-[10px] text-[#64748B] font-sans font-bold tracking-widest uppercase">
              PURE & NATURAL
            </span>
          </div>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-md mx-6">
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
              className="w-full bg-white text-slate-900 placeholder-slate-400 text-xs px-4 py-2.5 rounded-full border border-[#E5EAF2] focus:outline-none focus:border-[#4F86F7] shadow-xs"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white p-1.5 rounded-full transition-all shadow-xs cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right Header Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          
          <a
            href="https://wa.me/923077771368"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 bg-[#EEF6FF] text-[#2563EB] px-3 py-1.5 rounded-xl font-bold text-xs border border-[#E6F1FF] hover:bg-[#E0F0FF] transition-colors"
          >
            <Droplet className="w-4 h-4 text-[#3B82F6] fill-[#3B82F6]" />
            <span>WhatsApp: 0307-7771368</span>
          </a>

          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative bg-[#E8F2FF] border border-[#DCEBFF] p-2 sm:p-2.5 rounded-full text-[#2563EB] hover:bg-[#DCEBFF] transition-colors shadow-xs flex items-center justify-center min-w-[38px] sm:min-w-[44px] min-h-[38px] sm:min-h-[44px] shrink-0"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white font-bold text-[10px] w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden bg-white text-slate-800 p-2 sm:p-2.5 rounded-xl border border-[#E5EAF2] cursor-pointer shadow-xs min-w-[38px] sm:min-w-[44px] min-h-[38px] sm:min-h-[44px] flex items-center justify-center shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-slate-800" />}
          </button>

        </div>

      </div>

      {/* 3. DESKTOP NAVIGATION BAR */}
      <nav className="bg-white text-slate-800 text-xs font-bold border-b border-[#E5EAF2] hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6">
          
          <div className="relative shrink-0 py-2">
            <button
              onClick={toggleCategories}
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-5 py-2.5 rounded-xl font-extrabold flex items-center gap-2 transition-all shadow-sm shadow-blue-500/15 cursor-pointer uppercase min-h-[44px]"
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

      {/* 4. PREMIUM NATIVE MOBILE FULL-SCREEN SLIDE DRAWER WITH SCROLL LOCK */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between font-sans animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div className="p-4 bg-[#EEF4FB] border-b border-[#E5EAF2] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src="/afrin-logo-header.png" 
                  alt="AFRIN" 
                  className="h-8 w-auto object-contain"
                  style={{ filter: 'brightness(0) saturate(100%) invert(32%) sepia(85%) saturate(1634%) hue-rotate(207deg) brightness(99%) contrast(93%)' }}
                />
                <span className="font-serif font-extrabold text-xs text-[#2563EB] uppercase">Navigation</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl bg-white text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              
              {/* Search Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    setMobileMenuOpen(false);
                    window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
                  }
                }}
                className="relative w-full"
              >
                <input
                  type="text"
                  placeholder="Search Almond Oil, Rose Water..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F8FAFC] text-slate-900 placeholder-slate-400 text-xs px-4 py-3 rounded-xl border border-[#E5EAF2] focus:outline-none focus:border-[#4F86F7] shadow-xs"
                />
                <button 
                  type="submit" 
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white p-2 rounded-lg shadow-xs min-w-[36px] min-h-[36px] flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Main Quick Links */}
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block px-2 mb-1">
                  Main Navigation
                </span>
                
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-800 hover:bg-[#EEF6FF] hover:text-[#2563EB] transition-colors min-h-[44px]"
                >
                  <Home className="w-4 h-4 text-[#3B82F6]" />
                  <span>Home Page</span>
                </Link>

                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-800 hover:bg-[#EEF6FF] hover:text-[#2563EB] transition-colors min-h-[44px]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#3B82F6]" />
                  <span>Shop All Products</span>
                </Link>

                <Link
                  href="/locations"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-[#2563EB] bg-[#EEF6FF] border border-[#DCEBFF] min-h-[44px]"
                >
                  <MapPin className="w-4 h-4 text-[#3B82F6]" />
                  <span>Physical Outlets & Pins</span>
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-800 hover:bg-[#EEF6FF] hover:text-[#2563EB] transition-colors min-h-[44px]"
                >
                  <Info className="w-4 h-4 text-[#3B82F6]" />
                  <span>About Afrin Oils</span>
                </Link>

                <Link
                  href="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-800 hover:bg-[#EEF6FF] hover:text-[#2563EB] transition-colors min-h-[44px]"
                >
                  <FileText className="w-4 h-4 text-[#3B82F6]" />
                  <span>Terms & Conditions</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-800 hover:bg-[#EEF6FF] hover:text-[#2563EB] transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4 text-[#3B82F6]" />
                  <span>Contact Us</span>
                </Link>
              </div>

              {/* Product Categories Section */}
              <div className="space-y-1 pt-2 border-t border-[#E5EAF2]">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block px-2 mb-1">
                  Product Categories
                </span>
                <div className="space-y-0.5">
                  {displayCategories.map((cat, idx) => (
                    <Link
                      key={cat.id || idx}
                      href={`/shop?category=${cat.slug_en || cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-[#F8FAFC] rounded-lg transition-colors min-h-[40px] flex items-center"
                    >
                      {locale === 'ur' ? (cat.name_ur || cat.name_en) : cat.name_en}
                    </Link>
                  ))}
                </div>
              </div>

            </div>

            {/* Drawer Footer Helpline */}
            <div className="p-4 bg-[#F8FAFC] border-t border-[#E5EAF2] text-xs space-y-2">
              <a
                href="tel:03077771368"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white p-3 rounded-xl font-bold shadow-xs min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span>Helpline: 0307-7771368</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </header>
  );
}
