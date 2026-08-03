'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Category } from '@/types/database';

const FALLBACK_CATEGORIES = [
  { id: '1', name_en: 'Hair Care Oils', name_ur: 'والوں کے تیل', slug_en: 'hair-care-oils', image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80', product_count_display: 12 },
  { id: '2', name_en: 'Carrier & Base Oils', name_ur: 'کیریئر آئلز', slug_en: 'carrier-oils', image_url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=400&q=80', product_count_display: 15 },
  { id: '3', name_en: 'Essential Oils', name_ur: 'خالص اسینشل آئلز', slug_en: 'essential-oils', image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80', product_count_display: 8 },
  { id: '4', name_en: 'Natural Skincare & Balms', name_ur: 'قدرتی سکن کیئر', slug_en: 'natural-skincare', image_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80', product_count_display: 10 },
  { id: '5', name_en: 'Wellness & Attars', name_ur: 'ویلنس اور عطر', slug_en: 'wellness-attars', image_url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=400&q=80', product_count_display: 6 },
];

interface CategoryGridProps {
  initialCategories?: Category[];
}

export function CategoryGrid({ initialCategories }: CategoryGridProps) {
  const { locale } = useLocale();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [categories, setCategories] = useState<any[]>(
    initialCategories && initialCategories.length > 0 ? initialCategories : FALLBACK_CATEGORIES
  );

  // Background Sync to ensure any real-time DB changes are loaded
  useEffect(() => {
    async function syncFromDb() {
      try {
        const res = await fetch('/api/admin/data');
        const data = await res.json();
        if (data.success && data.categories && data.categories.length > 0) {
          setCategories(data.categories);
        }
      } catch (e) {
        console.error('Category sync error:', e);
      }
    }
    syncFromDb();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Duplicate items for continuous 100% infinite marquee loop
  const marqueeItems = [...categories, ...categories];

  return (
    <section className="py-8 sm:py-10 bg-[#FAF6EF] border-b border-[#C07A46]/20 overflow-hidden notranslate" translate="no">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold text-[#C07A46] uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Cold-Pressed Organic Manufactory</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1E3A2B]">
              All Categories
            </h2>
          </div>

          {/* Desktop Left/Right Manual Navigation Arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="bg-white hover:bg-[#1E3A2B] hover:text-white text-[#1E3A2B] p-2.5 rounded-full border border-[#C07A46]/30 shadow-md transition-all cursor-pointer"
              title="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="bg-white hover:bg-[#1E3A2B] hover:text-white text-[#1E3A2B] p-2.5 rounded-full border border-[#C07A46]/30 shadow-md transition-all cursor-pointer"
              title="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 0ms INSTANT RENDER & CONTINUOUS INFINITE GLIDE MARQUEE */}
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto no-scrollbar py-2 px-1 touch-pan-x"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <div className="animate-marquee-continuous flex items-center gap-3 sm:gap-5">
            {marqueeItems.map((cat, idx) => (
              <Link
                key={`${cat.id}-${idx}`}
                href={`/shop?category=${cat.slug_en || cat.slug}`}
                className="group shrink-0 w-[135px] sm:w-[170px] md:w-[185px] bg-white rounded-2xl p-3 sm:p-3.5 border border-[#C07A46]/20 shadow-sm hover:shadow-xl hover:border-[#C07A46] transition-all transform hover:-translate-y-1 text-center space-y-2 cursor-pointer"
              >
                <div className="relative aspect-square w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full overflow-hidden border-2 border-[#C07A46]/40 p-1 bg-[#FAF6EF] group-hover:scale-105 transition-transform">
                  <img
                    src={cat.image_url || 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'}
                    alt={cat.name_en}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                <div>
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-[#1E3A2B] group-hover:text-[#C07A46] transition-colors truncate">
                    {locale === 'ur' ? (cat.name_ur || cat.name_en) : cat.name_en}
                  </h3>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">
                    100% Pure Organic
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
