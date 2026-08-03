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
      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
        <h3 className="font-serif font-bold text-base text-[#163c22] flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#456f1c]" />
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
        <label className="text-xs font-bold text-gray-700 block">
          {locale === 'ur' ? 'تلاش کریں:' : 'Search:'}
        </label>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search_placeholder')}
          className="w-full text-xs p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#456f1c]"
        />
      </div>

      {/* Category Filter With Dynamic Live Product Counts */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
          {t('browse_categories')}
        </h4>
        <div className="space-y-1 text-xs max-h-60 overflow-y-auto pr-1">
          <button
            onClick={() => {
              setSelectedCategory('all');
              if (isMobile) setMobileFilterOpen(false);
            }}
            className={`w-full text-left p-2 rounded-lg flex justify-between font-semibold transition-colors cursor-pointer ${selectedCategory === 'all' ? 'bg-[#e7eddc] text-[#244f17]' : 'hover:bg-gray-50 text-gray-700'}`}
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
                className={`w-full text-left p-2 rounded-lg flex justify-between font-semibold transition-colors cursor-pointer ${isSelected ? 'bg-[#e7eddc] text-[#244f17]' : 'hover:bg-gray-50 text-gray-700'}`}
              >
                <span className="line-clamp-1">{name}</span>
                <span className="text-gray-500 font-bold">({liveCount})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-2 pt-3 border-t border-gray-100">
        <div className="flex justify-between items-center text-xs font-bold text-gray-800">
          <span>{locale === 'ur' ? 'زیادہ سے زیادہ قیمت:' : 'Max Price:'}</span>
          <span className="text-[#244f17]">Rs. {maxPrice.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="500"
          max="5000"
          step="250"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#244f17]"
        />
      </div>

      {/* Help Contact Card (BOUND TO GENERAL SETTINGS!) */}
      <div className="bg-[#f4edde] p-3.5 rounded-xl space-y-2 text-xs border border-amber-300 shadow-sm">
        <h5 className="font-bold text-gray-900 flex items-center gap-1.5 text-xs">
          <PhoneCall className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{locale === 'ur' ? 'طبی مشورہ و ہیلپ لائن' : 'Need Expert Help?'}</span>
        </h5>
        <p className="text-gray-600 text-[11px] leading-tight">
          {locale === 'ur'
            ? 'حکیم محمد طاہر یاسین سے براہِ راست دوا کے انتخاب کے لیے رابطہ کریں۔'
            : 'Speak directly with Hakeem Muhammad Tahir Yaseen for medical guidance.'
          }
        </p>
        <div className="pt-1 space-y-1 font-mono font-bold text-[#244f17] text-xs">
          <a href="tel:03014185965" className="block hover:underline flex items-center gap-1">
            <span>0301-4185965</span>
            <span className="text-[10px] text-gray-500 font-sans font-normal">(Hakeem Tahir Yaseen)</span>
          </a>
          <a href={`tel:${settings.company_phone || '03447014392'}`} className="block hover:underline flex items-center gap-1">
            <span>{settings.company_phone || '0344-7014392'}</span>
            <span className="text-[10px] text-gray-500 font-sans font-normal">(Order Helpline)</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* 1. Shop Banner */}
      <div className="bg-gradient-to-r from-[#244f17] via-[#2f6f05] to-[#456f1c] text-white py-10 px-4 sm:px-8 border-b-4 border-[#e1ad24] relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2 text-xs text-amber-300">
            <Link href="/" className="hover:underline">{t('nav_home')}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{t('nav_shop')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            {locale === 'ur' ? 'یٰسین دواخانہ دنیا پور - دکان' : 'Yaseen Dawa Khana Store'}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
            {locale === 'ur' 
              ? '100% خالص قدرتی اجزاء سے تیار کردہ قانون مفرد اعضاء معجونات، خمیرہ جات، اور بیری کا شہد پورے پاکستان میں۔'
              : 'Browse our complete catalog of classical Qanoon Mufrad Azaa herbal medicines, Sidr honey, and natural health tonics.'
            }
          </p>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar (Only visible on large screens lg:block) */}
        <aside className="hidden lg:block bg-white p-5 rounded-2xl border border-emerald-900/10 shadow-sm h-fit sticky top-24">
          {renderFilterInner(false)}
        </aside>

        {/* Mobile Filter Modal Drawer (Only visible when mobileFilterOpen is true) */}
        {mobileFilterOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl border border-emerald-900/20 max-h-[90vh] overflow-y-auto">
              {renderFilterInner(true)}
            </div>
          </div>
        )}

        {/* Right Products Area */}
        <main className="lg:col-span-3 space-y-6">
          
          <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-gray-700">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden bg-[#244f17] text-amber-300 px-3 py-2 rounded-xl flex items-center gap-1.5 font-bold shadow cursor-pointer"
              >
                <Filter className="w-4 h-4 text-amber-300" />
                <span>{locale === 'ur' ? 'فلٹرز' : 'Filter Products'}</span>
              </button>
              <span>{locale === 'ur' ? `کل ${filteredProducts.length} ادویات دستیاب ہیں` : `Showing ${filteredProducts.length} items`}</span>
            </div>

            <div className="flex items-center gap-2">
              <label>{locale === 'ur' ? 'ترتیب دیں:' : 'Sort By:'}</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border border-gray-300 rounded-lg p-2 focus:outline-none text-xs font-bold"
              >
                <option value="default">{locale === 'ur' ? 'ڈیفالٹ (مقبولیت)' : 'Default Sorting'}</option>
                <option value="price-low">{locale === 'ur' ? 'قیمت: کم سے زیادہ' : 'Price: Low to High'}</option>
                <option value="price-high">{locale === 'ur' ? 'قیمت: زیادہ سے کم' : 'Price: High to Low'}</option>
                <option value="rating">{locale === 'ur' ? 'اعلیٰ درجہ بندی (Rating)' : 'Top Rated'}</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center space-y-3 border border-gray-200">
              <ShieldCheck className="w-12 h-12 text-gray-300 mx-auto" />
              <h3 className="text-base font-bold text-gray-800">
                {locale === 'ur' ? 'کوئی دوا نہیں ملی' : 'No products found'}
              </h3>
              <p className="text-xs text-gray-500">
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
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-200 transition-all flex flex-col justify-between group"
                    >
                      <div className="relative aspect-square bg-[#f8f2e5] overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-rose-500 shadow transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span className="font-bold text-gray-800">{product.rating_avg}</span>
                          </div>

                          <Link href={`/shop/${slug}`} className="block">
                            <h3 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-[#244f17] line-clamp-2 leading-snug">
                              {name}
                            </h3>
                          </Link>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-gray-100">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold font-serif text-[#244f17]">
                              Rs. {(product.sale_price || product.regular_price).toLocaleString()}
                            </span>
                            {hasSale && (
                              <span className="text-[10px] text-gray-400 line-through">
                                Rs. {product.regular_price.toLocaleString()}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => addToCart(product)}
                            className="w-full bg-[#244f17] hover:bg-[#456f1c] text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-colors shadow cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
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
                    className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-sm"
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
                        className={`px-3 py-1.5 rounded-lg font-bold shadow-sm transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#244f17] text-amber-300 border border-emerald-800 scale-105'
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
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
                    className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-sm"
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
