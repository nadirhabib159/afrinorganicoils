'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { Category } from '@/types/database';

interface CategoryGridProps {
  categories: Category[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  const { locale } = useLocale();

  return (
    <section className="py-12 px-4 sm:px-8 bg-white border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Heading with Decorative Lines */}
        <div className="flex items-center justify-center gap-4 text-center">
          <div className="h-0.5 w-16 bg-[#e1ad24]" />
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#163c22]">
            {locale === 'ur' ? 'امراض کے لحاظ سے علاج تلاش کریں' : 'Shop By Health Categories'}
          </h2>
          <div className="h-0.5 w-16 bg-[#e1ad24]" />
        </div>

        {/* Categories Circular Row / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
          {categories.map((cat) => {
            const name = locale === 'ur' ? cat.name_ur : cat.name_en;
            const slug = locale === 'ur' ? cat.slug_ur : cat.slug_en;

            return (
              <Link
                key={cat.id}
                href={`/shop?category=${slug}`}
                className="group flex flex-col items-center text-center space-y-2.5 transition-transform hover:-translate-y-1"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1.5 bg-gradient-to-br from-[#e1ad24] to-[#456f1c] shadow-md group-hover:shadow-lg transition-shadow">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white border-2 border-white">
                    <img
                      src={cat.image_url || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80'}
                      alt={name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  {cat.product_count_display > 0 && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#244f17] text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-full shadow border border-amber-300/40">
                      {cat.product_count_display}
                    </span>
                  )}
                </div>

                <span className="text-xs sm:text-sm font-bold text-gray-800 group-hover:text-[#244f17] line-clamp-2 leading-tight">
                  {name}
                </span>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};
