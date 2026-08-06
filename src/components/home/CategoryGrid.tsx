'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Category } from '@/types/database';

const FALLBACK_CATEGORIES = [
  { id: '1', name_en: 'Hair Care Oils', name_ur: 'والوں کے تیل', slug_en: 'hair-care-oils', image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name_en: 'Carrier & Base Oils', name_ur: 'کیریئر آئلز', slug_en: 'carrier-oils', image_url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=400&q=80' },
  { id: '3', name_en: 'Essential Oils', name_ur: 'خالص اسینشل آئلز', slug_en: 'essential-oils', image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80' },
  { id: '4', name_en: 'Natural Skincare & Balms', name_ur: 'قدرتی سکن کیئر', slug_en: 'natural-skincare', image_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80' },
  { id: '5', name_en: 'Wellness & Attars', name_ur: 'ویلنس اور عطر', slug_en: 'wellness-attars', image_url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=400&q=80' },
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

  // Background Sync
  useEffect(() => {
    async function syncFromDb() {
      try {
        const res = await fetch('/api/admin/data');
        const data = await res.json();
        if (data.success && data.categories && data.categories.length > 0) {
          setCategories(data.categories);
        }
      } catch (e) {
        // Keep initial categories
      }
    }
    syncFromDb();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = direction === 'left' ? -280 : 280;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Quadruplicate items for 100% continuous infinite smooth glide with zero gaps
  const marqueeItems = [...categories, ...categories, ...categories, ...categories];

  return (
    <section className="py-6 sm:py-10 bg-[#FCFCFD] border-b border-[#E5EAF2] overflow-hidden notranslate" translate="no">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-[11px] font-extrabold text-[#3B82F6] uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% COLD-PRESSED ORGANIC MANUFACTORY</span>
            </span>
            <h2 className="font-serif text-xl sm:text-3xl font-extrabold text-[#0F172A]">
              All Categories
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => scroll('left')}
              className="bg-white hover:bg-[#EEF6FF] text-[#0F172A] hover:text-[#2563EB] p-2 sm:p-2.5 rounded-full border border-[#E5EAF2] hover:border-[#DCEBFF] shadow-xs transition-colors cursor-pointer active:scale-95"
              title="Previous Category"
              aria-label="Previous Category"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="bg-white hover:bg-[#EEF6FF] text-[#0F172A] hover:text-[#2563EB] p-2 sm:p-2.5 rounded-full border border-[#E5EAF2] hover:border-[#DCEBFF] shadow-xs transition-colors cursor-pointer active:scale-95"
              title="Next Category"
              aria-label="Next Category"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* FAST, CONTINUOUS & SMOOTH INFINITE MARQUEE GLIDE (Pauses on Hover / Touch) */}
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto no-scrollbar py-2 px-0.5 touch-pan-x"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <div className="animate-marquee-continuous flex items-center gap-3 sm:gap-5">
            {marqueeItems.map((cat, idx) => (
              <Link
                key={`${cat.id || idx}-${idx}`}
                href={`/shop?category=${cat.slug_en || cat.slug}`}
                className="group shrink-0 w-[130px] sm:w-[170px] md:w-[185px] bg-white rounded-2xl p-3 sm:p-4 border border-[#E5EAF2] shadow-xs hover:shadow-md hover:border-[#DCEBFF] transition-all text-center space-y-2 cursor-pointer transform hover:-translate-y-1"
              >
                <div className="relative aspect-square w-18 h-18 sm:w-24 sm:h-24 mx-auto rounded-full overflow-hidden border-2 border-[#DCEBFF] p-1 bg-[#F2F8FF] group-hover:scale-105 transition-transform">
                  <img
                    src={cat.image_url || 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'}
                    alt={cat.name_en}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                <div>
                  <h3 className="font-serif font-bold text-[11px] sm:text-xs text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                    {locale === 'ur' ? (cat.name_ur || cat.name_en) : cat.name_en}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] text-slate-500 font-semibold mt-0.5">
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
