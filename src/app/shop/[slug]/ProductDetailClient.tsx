'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Product, ProductVariant } from '@/types/database';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, ChevronRight, AlertCircle, Plus, Minus, CheckCircle, Sparkles, Check } from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export const ProductDetailClient: React.FC<ProductDetailClientProps> = ({ product, relatedProducts }) => {
  const { locale, t } = useLocale();
  const { addToCart, setIsOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'benefits' | 'usage' | 'ingredients'>('desc');

  // Multi-Image Gallery State
  const images = (product.images && product.images.length > 0)
    ? product.images
    : (product.gallery_urls && product.gallery_urls.length > 0)
      ? product.gallery_urls
      : [product.image_url];

  const [selectedImage, setSelectedImage] = useState<string>(images[0] || product.image_url);

  // Variant State
  const variants = product.variants && product.variants.length > 0 ? product.variants : [];
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    variants.length > 0 ? variants[0] : null
  );

  const name = (locale === 'ur' ? product.name_ur : product.name_en) || product.name_en || '';

  const fullDesc = (locale === 'ur'
    ? (product.full_description_ur || product.description_ur || product.short_description_ur || product.full_description_en)
    : (product.full_description_en || product.description_en || product.short_description_en)) || '';

  const benefits = (locale === 'ur'
    ? (product.benefits_ur || product.benefits_en)
    : (product.benefits_en || product.benefits_ur)) || '';

  const usage = (locale === 'ur'
    ? (product.usage_instructions_ur || product.usage_ur || product.usage_instructions_en || product.usage_en)
    : (product.usage_instructions_en || product.usage_en || product.usage_instructions_ur || product.usage_ur)) || '';

  const ingredients = (locale === 'ur'
    ? (product.ingredients_ur || product.ingredients_text_ur || product.ingredients_en || product.ingredients_text_en)
    : (product.ingredients_en || product.ingredients_text_en || product.ingredients_ur || product.ingredients_text_ur)) || '';

  // Pricing calculation based on selected size variant
  const currentPrice = selectedVariant
    ? Number(selectedVariant.sale_price || selectedVariant.price)
    : Number(product.sale_price || product.regular_price);

  const currentRegularPrice = selectedVariant
    ? Number(selectedVariant.price)
    : Number(product.regular_price);

  const hasSale = currentPrice < currentRegularPrice;
  const inWishlist = isInWishlist(product.id);

  // Stock status based on variant or product
  const isOutOfStock = selectedVariant
    ? selectedVariant.status === 'out_of_stock'
    : (product.stock_status === 'outofstock' || product.status === 'out_of_stock');

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedVariant || undefined);
    setIsOpen(false); // Close mini cart drawer so Buy Now proceeds directly to Checkout
    router.push('/checkout');
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Breadcrumbs */}
      <div className="bg-white text-slate-700 text-xs py-3 px-4 sm:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:underline">{t('nav_home')}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
          <Link href="/shop" className="hover:underline">{t('nav_shop')}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-blue-600 font-bold truncate">{name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-10">
        
        {/* Product Main Showcase Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Multi-Photo Gallery & Thumbnails */}
          <div className="space-y-4">
            <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-inner relative group">
              <img
                src={selectedImage || product.image_url}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                {product.is_bestseller && (
                  <span className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    Best Seller
                  </span>
                )}
                {product.is_featured && (
                  <span className="bg-[#EEF6FF] text-[#2563EB] font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-xs border border-[#E6F1FF]">
                    100% Pure Organic
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === imgUrl ? 'border-[#3B82F6] scale-105 shadow-xs' : 'border-[#E5EAF2] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs mb-1">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-[#0F172A] text-sm">
                    {product.rating_avg || 5.0}
                  </span>
                  <span className="text-slate-400 text-xs">
                    ({product.rating_count || 24} Verified Reviews)
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                  {name}
                </h1>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E5EAF2] flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-serif font-extrabold text-[#3B82F6]">
                  PKR {currentPrice.toLocaleString()}
                </span>
                {selectedVariant ? (
                  selectedVariant.sale_price && selectedVariant.price && (
                    <span className="text-sm text-slate-400 line-through">
                      PKR {Number(selectedVariant.price).toLocaleString()}
                    </span>
                  )
                ) : (
                  product.regular_price && product.sale_price && (
                    <span className="text-sm text-slate-400 line-through">
                      PKR {product.regular_price.toLocaleString()}
                    </span>
                  )
                )}
                {isOutOfStock ? (
                  <span className="bg-rose-100 text-rose-700 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase ml-auto">
                    Out of Stock
                  </span>
                ) : (
                  <span className="bg-[#EEF6FF] text-[#2563EB] font-bold text-[10px] px-2.5 py-1 rounded-full uppercase ml-auto border border-[#E6F1FF]">
                    In Stock (Factory Direct)
                  </span>
                )}
              </div>

              {variants.length > 0 && (
                <div className="space-y-2 pt-1">
                  <label className="font-bold text-xs text-[#0F172A] block uppercase tracking-wider">
                    Select Packaging Size:
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {variants.map((v, idx) => {
                      const isSelected = selectedVariant
                        ? (selectedVariant.id && v.id ? selectedVariant.id === v.id : selectedVariant.size === v.size)
                        : idx === 0;
                      const vOutStock = v.status === 'out_of_stock';
                      const vPrice = Number(v.sale_price || v.price);

                      return (
                        <button
                          key={v.id || v.size || idx}
                          type="button"
                          disabled={vOutStock}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all border cursor-pointer flex items-center gap-2 ${
                            isSelected
                              ? 'bg-[#2563EB] text-white border-2 border-[#1D4ED8] shadow-md shadow-blue-500/20 scale-[1.04] ring-2 ring-blue-300'
                              : vOutStock
                                ? 'bg-slate-100 text-slate-400 border-slate-200 line-through opacity-60 cursor-not-allowed'
                                : 'bg-white hover:bg-[#F0F6FF] text-slate-800 border border-[#CBD5E1] shadow-2xs'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                          <span>{v.size}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            isSelected ? 'bg-white text-[#2563EB] font-black shadow-2xs' : 'bg-[#F1F5F9] text-slate-600'
                          }`}>
                            PKR {vPrice.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-b border-[#E5EAF2] py-3 font-medium">
                {product.short_description_en || product.short_description_ur || '100% Pure Cold-Pressed Organic Botanical Oil.'}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <label className="font-bold text-xs text-slate-700">Quantity:</label>
                <div className="flex items-center border border-[#E5EAF2] rounded-xl overflow-hidden bg-white shadow-xs">
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-2 text-slate-600 hover:bg-[#F2F8FF] disabled:opacity-30 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#0F172A]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-2 text-slate-600 hover:bg-[#F2F8FF] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product, quantity, selectedVariant || undefined)}
                  className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 text-blue-100" />
                  <span>{t('add_to_cart')}</span>
                </button>

                <button
                  disabled={isOutOfStock}
                  onClick={handleBuyNow}
                  className="bg-white hover:bg-[#F2F8FF] text-[#0F172A] border border-[#E5EAF2] py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <span>{locale === 'ur' ? 'ابھی خریدیں (Buy Now)' : 'Buy Now'}</span>
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-rose-600 font-semibold cursor-pointer pt-1"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{inWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            <div className="bg-[#F2F8FF] p-4 rounded-2xl border border-[#E6F1FF] text-xs space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-[#0F172A] font-bold">
                <Truck className="w-4 h-4 text-[#3B82F6]" />
                <span>Nationwide Express COD Courier (2-4 Business Days)</span>
              </div>
              <div className="flex items-center gap-2 text-[#0F172A] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>100% Cold-Pressed Organic Oils Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EAF2] shadow-xs space-y-6">
          <div className="flex border-b border-[#E5EAF2] space-x-6 text-sm font-bold overflow-x-auto">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'desc' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('benefits')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'benefits' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Benefits
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'usage' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Usage Instructions
            </button>
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'ingredients' ? 'border-[#3B82F6] text-[#3B82F6]' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Botanical Ingredients
            </button>
          </div>

          <div className="text-sm text-slate-700 leading-relaxed pt-2 font-medium">
            {activeTab === 'desc' && (
              fullDesc ? <p className="whitespace-pre-line">{fullDesc}</p> : <p className="text-slate-400 italic">Certified 100% pure organic cold-pressed botanical oil.</p>
            )}

            {activeTab === 'benefits' && (
              benefits ? <p className="whitespace-pre-line">{benefits}</p> : <p className="text-slate-400 italic">Promotes scalp nourishment, skin hydration, and natural botanical wellness.</p>
            )}

            {activeTab === 'usage' && (
              usage ? <p className="whitespace-pre-line">{usage}</p> : <p className="text-slate-400 italic">Apply 4-5 drops directly onto hair, scalp, or skin and massage gently.</p>
            )}

            {activeTab === 'ingredients' && (
              ingredients ? <p className="whitespace-pre-line">{ingredients}</p> : <p className="text-slate-400 italic">100% Cold-Pressed Organic Botanical Seeds / Nuts Extract.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
