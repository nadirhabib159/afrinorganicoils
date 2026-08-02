'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Product } from '@/types/database';
import { Star, Heart, ShoppingBag, Check } from 'lucide-react';

interface BestSellersProps {
  products: Product[];
}

export const BestSellers: React.FC<BestSellersProps> = ({ products }) => {
  const { locale, t } = useLocale();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  return (
    <section className="py-14 px-4 sm:px-8 bg-[#f4edde] border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#456f1c]">
              {locale === 'ur' ? 'کلاسیکی قانون مفرد اعضاء ادویات' : 'Classical Qanoon Mufrad Azaa Medicine'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#163c22]">
              {t('best_sellers')}
            </h2>
          </div>

          <Link
            href="/shop"
            className="text-xs font-bold text-[#244f17] hover:text-[#456f1c] underline decoration-[#e1ad24] underline-offset-4"
          >
            {locale === 'ur' ? 'تمام ادویات دیکھیں →' : 'View All Products →'}
          </Link>
        </div>

        {/* Products Grid - Strictly 4 Products Max */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.slice(0, 4).map((product) => {
            const name = locale === 'ur' ? product.name_ur : product.name_en;
            const shortDesc = locale === 'ur' ? product.short_description_ur : product.short_description_en;
            const slug = locale === 'ur' ? product.slug_ur : product.slug_en;
            const inWishlist = isInWishlist(product.id);

            const hasSale = product.sale_price && product.sale_price < product.regular_price;

            return (
              <div 
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-[#e8e2d4] transition-all flex flex-col justify-between group"
              >
                {/* Image & Badges */}
                <div className="relative aspect-square bg-[#f8f2e5] overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* HOT / SALE Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.is_hot && (
                      <span className="bg-[#df2d2d] text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow">
                        {t('hot')}
                      </span>
                    )}
                    {hasSale && (
                      <span className="bg-[#244f17] text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded shadow">
                        {t('sale')}
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-rose-500 shadow transition-colors cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Star Rating */}
                    <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold text-gray-800">{product.rating_avg}</span>
                      <span className="text-gray-400 text-[10px]">({product.rating_count})</span>
                    </div>

                    <Link href={`/shop/${slug}`} className="block">
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-[#244f17] line-clamp-2 leading-snug">
                        {name}
                      </h3>
                    </Link>

                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                      {shortDesc}
                    </p>
                  </div>

                  {/* Price & CTA */}
                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-extrabold font-serif text-[#244f17]">
                        Rs. {(product.sale_price || product.regular_price).toLocaleString()}
                      </span>
                      {hasSale && (
                        <span className="text-xs text-gray-400 line-through">
                          Rs. {product.regular_price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-[#244f17] hover:bg-[#456f1c] text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow cursor-pointer"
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

      </div>
    </section>
  );
};
