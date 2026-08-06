'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useSettings } from '@/context/SettingsContext';
import { Product, Category } from '@/types/database';
import { Star, Heart, ShoppingBag, Filter, ChevronRight, PhoneCall, ShieldCheck, X } from 'lucide-react';

interface ShopClientProps {
  initialProducts: Product[];
  categories: Category[];
}

function ShopContent({ initialProducts, categories }: ShopClientProps) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';

  const { locale, t } = useLocale();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { settings } = useSettings();

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState<string>('default');
  const [searchQuery, setSearchQuery] = useState<string>(searchParam);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
    if (searchParam) setSearchQuery(searchParam);
  }, [categoryParam, searchParam]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, maxPrice, sortBy]);

  // Lock body scroll on mobile when filter drawer modal is open
  useEffect(() => {
    if (mobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileFilterOpen]);

  // Dynamically compute actual product counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    initialProducts.forEach((p) => {
      const slug = (p as any).category_slug || 'general-wellness';
      counts[slug] = (counts[slug] || 0) + 1;
    });
    return counts;
  }, [initialProducts]);

  // Filter products cleanly
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      // Price filter
      const price = product.sale_price || product.regular_price;
      if (price > maxPrice) return false;

      // Category filter matching
      if (selectedCategory !== 'all') {
        const prodCatSlug = (product as any).category_slug || product.slug_en || product.slug_ur;
        const catMatch = 
          prodCatSlug === selectedCategory ||
          product.slug_en === selectedCategory ||
          product.slug_ur === selectedCategory;
        
        if (!catMatch) return false;
      }

      // Search filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const nameMatch = product.name_en.toLowerCase().includes(q) || (product.name_ur && product.name_ur.includes(q));
        if (!nameMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      const pA = a.sale_price || a.regular_price;
      const pB = b.sale_price || b.regular_price;
      if (sortBy === 'price-low') return pA - pB;
      if (sortBy === 'price-high') return pB - pA;
      if (sortBy === 'rating') return (b.rating_avg || 0) - (a.rating_avg || 0);
      return 0;
    });
  }, [initialProducts, selectedCategory, maxPrice, sortBy, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Shared Filter Controls Component
  const renderFilterInner = (isMobile: boolean = false) => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
        <h3 className="font-serif font-bold text-base text-[#0F172A] flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-600" />
          <span>{locale === 'ur' ? 'فلٹرز (تلاش کریں)' : 'Filter Products'}</span>
        </h3>
        <div className="flex items-center gap-2">
          {selectedCategory !== 'all' && (
            <button 
              onClick={() => {
                setSelectedCategory('all');
                if (isMobile) setMobileFilterOpen(false);
              }} 
              className="text-xs text-rose-600 font-semibold hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
          {/* Prominent Red Cancel/Close (X) Button for Mobile Drawer */}
          {isMobile && (
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="p-1.5 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
              title="Close Filter"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Search Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 block">
          {locale === 'ur' ? 'تلاش کریں:' : 'Search:'}
        </label>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search_placeholder')}
          className="w-full text-xs p-2.5 rounded-xl border border-[#E5EAF2] focus:outline-none focus:border-[#4F86F7] shadow-xs"
        />
      </div>

      {/* Category Filter With Dynamic Live Product Counts */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
          {t('browse_categories')}
        </h4>
        <div className="space-y-1 text-xs max-h-60 overflow-y-auto pr-1">
          <button
            onClick={() => {
              setSelectedCategory('all');
              if (isMobile) setMobileFilterOpen(false);
            }}
            className={`w-full text-left p-2 rounded-xl flex justify-between font-semibold transition-colors cursor-pointer ${selectedCategory === 'all' ? 'bg-[#EEF6FF] text-[#2563EB] border-l-4 border-[#3B82F6]' : 'hover:bg-[#F2F4F7] text-slate-700'}`}
          >
            <span>{locale === 'ur' ? 'تمام شعبہ جات' : 'All Categories'}</span>
            <span className="font-bold">({initialProducts.length})</span>
          </button>

          {categories.map((cat) => {
            const name = locale === 'ur' ? cat.name_ur : cat.name_en;
            const slug = cat.slug_en;
            const isSelected = selectedCategory === slug;
            const liveCount = categoryCounts[slug] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(slug);
                  if (isMobile) setMobileFilterOpen(false);
                }}
                className={`w-full text-left p-2 rounded-xl flex justify-between font-semibold transition-colors cursor-pointer ${isSelected ? 'bg-[#EEF6FF] text-[#2563EB] border-l-4 border-[#3B82F6]' : 'hover:bg-[#F2F4F7] text-slate-700'}`}
              >
                <span className="line-clamp-1">{name}</span>
                <span className="text-slate-500 font-bold">({liveCount})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-2 pt-3 border-t border-[#E5EAF2]">
        <div className="flex justify-between items-center text-xs font-bold text-slate-800">
          <span>{locale === 'ur' ? 'زیادہ سے زیادہ قیمت:' : 'Max Price:'}</span>
          <span className="text-[#3B82F6]">Rs. {maxPrice.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="500"
          max="5000"
          step="250"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#3B82F6]"
        />
      </div>

      {/* Help Contact Card (BOUND TO GENERAL SETTINGS!) */}
      <div className="bg-[#F2F8FF] p-3.5 rounded-2xl space-y-2 text-xs border border-[#E5EAF2] shadow-xs">
        <h5 className="font-bold text-[#0F172A] flex items-center gap-1.5 text-xs">
          <PhoneCall className="w-4 h-4 text-[#3B82F6] shrink-0" />
          <span>{locale === 'ur' ? 'طبی مشورہ و ہیلپ لائن' : 'Need Expert Help?'}</span>
        </h5>
        <p className="text-slate-600 text-[11px] leading-tight font-medium">
          {locale === 'ur'
            ? 'حکیم محمد طاہر یاسین سے براہِ راست دوا کے انتخاب کے لیے رابطہ کریں۔'
            : 'Speak directly with Hakeem Muhammad Tahir Yaseen for medical guidance.'
          }
        </p>
        <div className="pt-1 space-y-1 font-mono font-bold text-[#3B82F6] text-xs">
          <a href="tel:03014185965" className="block hover:underline flex items-center gap-1">
            <span>0301-4185965</span>
            <span className="text-[10px] text-slate-500 font-sans font-normal">(Hakeem Tahir Yaseen)</span>
          </a>
          <a href={`tel:${settings.company_phone || '03447014392'}`} className="block hover:underline flex items-center gap-1">
            <span>{settings.company_phone || '0344-7014392'}</span>
            <span className="text-[10px] text-slate-500 font-sans font-normal">(Order Helpline)</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* 1. Shop Banner */}
      <div className="bg-white text-slate-900 py-10 px-4 sm:px-8 border-b border-[#E5EAF2] relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
            <Link href="/" className="hover:underline">{t('nav_home')}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{t('nav_shop')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A]">
            {locale === 'ur' ? 'آفرین آرگینک آئلز سٹوئیر' : 'Afrin Organic Oils Store'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium">
            {locale === 'ur' 
              ? '100% خالص قدرتی اجزاء سے تیار کردہ کولڈ پریسڈ آئلز اور آرگینک پروڈکٹس۔'
              : 'Browse our complete catalog of 100% pure cold-pressed botanical oils, hair growth serums, and natural skincare.'
            }
          </p>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar (Only visible on large screens lg:block) */}
        <aside className="hidden lg:block bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-xs h-fit sticky top-24">
          {renderFilterInner(false)}
        </aside>

        {/* Mobile Filter Modal Drawer (Only visible when mobileFilterOpen is true) */}
        {mobileFilterOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl border border-[#E5EAF2] max-h-[90vh] overflow-y-auto">
              {renderFilterInner(true)}
            </div>
          </div>
        )}

        {/* Right Products Area */}
        <main className="lg:col-span-3 space-y-6">
          
          <div className="bg-white p-4 rounded-2xl border border-[#E5EAF2] shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-3.5 py-2 rounded-xl flex items-center gap-1.5 font-bold shadow-xs shadow-blue-500/15 cursor-pointer"
              >
                <Filter className="w-4 h-4 text-white" />
                <span>{locale === 'ur' ? 'فلٹرز' : 'Filter Products'}</span>
              </button>
              <span>{locale === 'ur' ? `کل ${filteredProducts.length} ادویات دستیاب ہیں` : `Showing ${filteredProducts.length} items`}</span>
            </div>

            <div className="flex items-center gap-2">
              <label>{locale === 'ur' ? 'ترتیب دیں:' : 'Sort By:'}</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-[#E5EAF2] rounded-xl p-2 focus:outline-none text-xs font-bold text-[#0F172A] shadow-xs"
              >
                <option value="default">{locale === 'ur' ? 'ڈیفالٹ (مقبولیت)' : 'Default Sorting'}</option>
                <option value="price-low">{locale === 'ur' ? 'قیمت: کم سے زیادہ' : 'Price: Low to High'}</option>
                <option value="price-high">{locale === 'ur' ? 'قیمت: زیادہ سے کم' : 'Price: High to Low'}</option>
                <option value="rating">{locale === 'ur' ? 'اعلیٰ درجہ بندی (Rating)' : 'Top Rated'}</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center space-y-3 border border-[#E5EAF2]">
              <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-[#0F172A]">
                {locale === 'ur' ? 'کوئی دوا نہیں ملی' : 'No products found'}
              </h3>
              <p className="text-xs text-slate-500">
                {locale === 'ur' ? 'براہِ کرم دوسرے فلٹرز یا نام سے تلاش کرنے کی کوشش کریں۔' : 'Try adjusting your search criteria or price range filters.'}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginatedProducts.map((product) => {
                  const name = locale === 'ur' ? product.name_ur : product.name_en;
                  const slug = locale === 'ur' ? product.slug_ur : product.slug_en;
                  const inWishlist = isInWishlist(product.id);
                  const hasSale = product.sale_price && product.sale_price < product.regular_price;

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-md border border-[#E5EAF2] hover:border-[#DCEBFF] transition-all flex flex-col justify-between group"
                    >
                      <div className="relative aspect-square bg-[#F8FAFC] overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-rose-500 shadow-xs transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span className="font-bold text-slate-800">{product.rating_avg}</span>
                          </div>

                          <Link href={`/shop/${slug}`} className="block">
                            <h3 className="font-bold text-xs sm:text-sm text-[#0F172A] group-hover:text-[#3B82F6] line-clamp-2 leading-snug transition-colors">
                              {name}
                            </h3>
                          </Link>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-[#E5EAF2]">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold font-serif text-[#3B82F6]">
                              Rs. {(product.sale_price || product.regular_price).toLocaleString()}
                            </span>
                            {hasSale && (
                              <span className="text-[10px] text-slate-400 line-through">
                                Rs. {product.regular_price.toLocaleString()}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => addToCart(product)}
                            className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs shadow-blue-500/15 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-blue-100" />
                            <span>{t('add_to_cart')}</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* 10-Item Pagination Bar */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1.5 pt-6 text-xs font-bold">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage(p => p - 1);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="px-3.5 py-2 rounded-xl border border-[#E5EAF2] bg-white hover:bg-[#F2F8FF] text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-xs"
                  >
                    {locale === 'ur' ? 'سابقہ' : 'Previous'}
                  </button>

                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    const isActive = currentPage === pageNum;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setCurrentPage(pageNum);
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                        className={`px-3.5 py-2 rounded-xl font-bold shadow-xs transition-all cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white border border-[#3B82F6] scale-105 shadow-xs shadow-blue-500/15'
                            : 'bg-white text-slate-700 border border-[#E5EAF2] hover:bg-[#F2F8FF]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage(p => p + 1);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="px-3.5 py-2 rounded-xl border border-[#E5EAF2] bg-white hover:bg-[#F2F8FF] text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-xs"
                  >
                    {locale === 'ur' ? 'اگلا' : 'Next'}
                  </button>
                </div>
              )}
            </div>
          )}

        </main>

      </div>
    </div>
  );
}

export function ShopClient({ initialProducts, categories }: ShopClientProps) {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-bold">Loading Store...</div>}>
      <ShopContent initialProducts={initialProducts} categories={categories} />
    </Suspense>
  );
}
