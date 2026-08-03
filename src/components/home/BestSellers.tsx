'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Product } from '@/types/database';
import { Star, Heart, ShoppingBag, Sparkles } from 'lucide-react';

interface BestSellersProps {
  products: Product[];
}

export const BestSellers: React.FC<BestSellersProps> = ({ products }) => {
  const { locale } = useLocale();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Filter bestsellers or featured, fallback to top products
  const displayProducts = products.filter(p => p.is_bestseller || p.is_featured || p.is_best_seller);
  const finalProducts = displayProducts.length >= 4 ? displayProducts.slice(0, 4) : products.slice(0, 4);

  return (
    <section className="py-12 px-4 sm:px-8 bg-[#FAF6EF] border-b border-[#C07A46]/20 notranslate" translate="no">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C07A46] flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Cold-Pressed Organic Manufactory</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#1E3A2B]">
              Best Sellers & Featured Oils
            </h2>
          </div>

          <Link
            href="/shop"
            className="text-xs font-bold text-[#1E3A2B] hover:text-[#C07A46] underline underline-offset-4"
          >
            View All Products →
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {finalProducts.map((product) => {
            const name = locale === 'ur' ? (product.name_ur || product.name_en) : product.name_en;
            const shortDesc = locale === 'ur' ? (product.short_description_ur || product.short_description_en) : product.short_description_en;
            const slug = product.slug_en || product.slug_ur || 'product';
            const inWishlist = isInWishlist(product.id);

            const hasSale = product.sale_price && product.sale_price < product.regular_price;

            return (
              <div 
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-[#C07A46]/20 transition-all flex flex-col justify-between group"
              >
                {/* Image & Badges */}
                <div className="relative aspect-square bg-[#FAF6EF] overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.is_bestseller && (
                      <span className="bg-amber-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase shadow">
                        Best Seller
                      </span>
                    )}
                    {hasSale && (
                      <span className="bg-[#1E3A2B] text-[#D4A373] text-[9px] font-black px-2 py-0.5 rounded-full uppercase shadow border border-[#C07A46]/30">
                        Sale
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 hover:bg-white text-rose-500 shadow transition-colors cursor-pointer"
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
                      <span className="font-bold text-gray-800">{product.rating_avg || 5.0}</span>
                      <span className="text-gray-400 text-[10px]">({product.rating_count || 12})</span>
                    </div>

                    <Link href={`/shop/${slug}`} className="block">
                      <h3 className="font-serif font-bold text-sm text-[#1E3A2B] group-hover:text-[#C07A46] line-clamp-2 leading-snug transition-colors">
                        {name}
                      </h3>
                    </Link>

                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                      {shortDesc || '100% Pure Cold-Pressed Botanical Oil'}
                    </p>
                  </div>

                  {/* Price & CTA */}
                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-extrabold font-serif text-[#1E3A2B]">
                        PKR {(product.sale_price || product.regular_price).toLocaleString()}
                      </span>
                      {hasSale && (
                        <span className="text-xs text-gray-400 line-through">
                          PKR {product.regular_price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-[#1E3A2B] hover:bg-[#2E4F3E] text-white py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#D4A373]" />
                      <span>{locale === 'ur' ? 'کارٹ میں شامل کریں' : 'Add to Cart'}</span>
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
