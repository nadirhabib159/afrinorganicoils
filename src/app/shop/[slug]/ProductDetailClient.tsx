'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Product, ProductVariant } from '@/types/database';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, ChevronRight, AlertCircle, Plus, Minus, CheckCircle, Sparkles } from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export const ProductDetailClient: React.FC<ProductDetailClientProps> = ({ product, relatedProducts }) => {
  const { locale, t } = useLocale();
  const { addToCart } = useCart();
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
    router.push('/checkout');
  };

  return (
    <div className="bg-[#FAF6EF] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Breadcrumbs */}
      <div className="bg-[#1E3A2B] text-emerald-100 text-xs py-3 px-4 sm:px-8 border-b border-[#C07A46]/30">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:underline">{t('nav_home')}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#C07A46]" />
          <Link href="/shop" className="hover:underline">{t('nav_shop')}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#C07A46]" />
          <span className="text-[#D4A373] font-bold truncate">{name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-10">
        
        {/* Product Main Showcase Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#C07A46]/20 shadow-md grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Multi-Photo Gallery & Thumbnails */}
          <div className="space-y-4">
            <div className="aspect-square bg-[#FAF6EF] rounded-2xl overflow-hidden border-2 border-[#C07A46]/30 shadow-inner relative group">
              <img
                src={selectedImage || product.image_url}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Display Badges Overlay */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                {product.is_bestseller && (
                  <span className="bg-amber-500 text-white font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    Best Seller
                  </span>
                )}
                {product.is_featured && (
                  <span className="bg-[#1E3A2B] text-[#D4A373] font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow border border-[#C07A46]/40">
                    100% Pure Organic
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Pickers */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto py-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      selectedImage === img
                        ? 'border-[#C07A46] ring-2 ring-[#C07A46]/30 scale-105'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Purchase Actions & Variant Selector */}
          <div className="space-y-6 flex flex-col justify-between">
            
            <div className="space-y-3.5">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#FAF6EF] text-[#C07A46] text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-[#C07A46]/30 uppercase">
                  {product.category_slug || 'Organic Oil'}
                </span>
                <span className="text-[11px] font-mono text-gray-500 font-semibold">
                  SKU: {selectedVariant?.sku || product.sku || 'AFR-OIL'}
                </span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  isOutOfStock ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {isOutOfStock ? (locale === 'ur' ? 'آؤٹ آف اسٹاک (Out of Stock)' : 'Out of Stock') : (locale === 'ur' ? 'دستیاب ہے (In Stock)' : 'In Stock')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E3A2B] leading-snug">
                {name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 text-amber-400 text-sm">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-gray-800">{product.rating_avg || 5.0}</span>
                <span className="text-gray-500 text-xs font-semibold">({product.rating_count || 28} verified reviews)</span>
              </div>

              {/* Dynamic Price Display */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-serif font-bold text-[#1E3A2B]">
                  PKR {currentPrice.toLocaleString()}
                </span>
                {hasSale && (
                  <span className="text-base text-gray-400 line-through font-semibold">
                    PKR {currentRegularPrice.toLocaleString()}
                  </span>
                )}
                {hasSale && (
                  <span className="bg-[#C07A46] text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">
                    SAVE PKR {(currentRegularPrice - currentPrice).toLocaleString()}
                  </span>
                )}
              </div>

              {/* SIZE / VOLUME VARIANT SELECTOR */}
              {variants.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-gray-100">
                  <label className="font-serif font-bold text-xs text-[#1E3A2B] flex items-center justify-between">
                    <span>{locale === 'ur' ? 'سائز یا وزن منتخب کریں (Select Size/Volume):' : 'Select Bottle Size / Volume:'}</span>
                    {selectedVariant && (
                      <span className="text-[#C07A46] font-mono text-[11px] font-bold">Selected: {selectedVariant.size}</span>
                    )}
                  </label>

                  <div className="flex flex-wrap gap-2.5">
                    {variants.map((v, idx) => {
                      const isSelected = selectedVariant?.size === v.size || (selectedVariant === null && idx === 0);
                      const vPrice = Number(v.sale_price || v.price);
                      const vOutStock = v.status === 'out_of_stock';

                      return (
                        <button
                          key={v.id || idx}
                          type="button"
                          disabled={vOutStock}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all border cursor-pointer flex items-center gap-2 ${
                            isSelected
                              ? 'bg-[#1E3A2B] text-[#FAF6EF] border-[#1E3A2B] shadow-md scale-[1.02]'
                              : vOutStock
                                ? 'bg-gray-100 text-gray-400 border-gray-200 line-through opacity-60 cursor-not-allowed'
                                : 'bg-[#FAF6EF] hover:bg-[#FAF6EF]/80 text-[#1E3A2B] border-[#C07A46]/30'
                          }`}
                        >
                          <span>{v.size}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            isSelected ? 'bg-[#C07A46] text-white' : 'bg-emerald-100 text-emerald-900'
                          }`}>
                            PKR {vPrice.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-b border-gray-100 py-3 font-medium">
                {product.short_description_en || product.short_description_ur || '100% Pure Cold-Pressed Organic Manufactory from Okara Cantt.'}
              </p>

            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-4 pt-2">
              
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-gray-700">
                  {locale === 'ur' ? 'مقدار:' : 'Quantity:'}
                </span>
                <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-gray-600 hover:bg-gray-200 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-gray-600 hover:bg-gray-200 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product, quantity, selectedVariant || undefined)}
                  className="bg-[#1E3A2B] hover:bg-[#2E4F3E] text-white py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow cursor-pointer disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                  <span>{t('add_to_cart')}</span>
                </button>

                <button
                  disabled={isOutOfStock}
                  onClick={handleBuyNow}
                  className="bg-[#C07A46] hover:bg-amber-600 text-white py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow cursor-pointer disabled:opacity-50"
                >
                  <span>{locale === 'ur' ? 'ابھی خریدیں (Buy Now)' : 'Buy Now'}</span>
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-rose-600 font-semibold cursor-pointer pt-1"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{inWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Quality Reassurance Badge */}
            <div className="bg-[#FAF6EF] p-4 rounded-2xl border border-[#C07A46]/30 text-xs space-y-2">
              <div className="flex items-center gap-2 text-[#1E3A2B] font-bold">
                <Truck className="w-4 h-4 text-[#C07A46]" />
                <span>Nationwide Express COD Courier (2-4 Business Days)</span>
              </div>
              <div className="flex items-center gap-2 text-[#1E3A2B] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#C07A46]" />
                <span>100% Cold-Pressed Organic Oils Guaranteed</span>
              </div>
            </div>

          </div>

        </div>

        {/* Accordion Tabs for Benefits, Usage, Ingredients */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C07A46]/20 shadow-sm space-y-6">
          <div className="flex border-b border-gray-200 space-x-6 text-sm font-bold overflow-x-auto">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'desc' ? 'border-[#C07A46] text-[#C07A46]' : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Description
            </button>

            <button
              onClick={() => setActiveTab('benefits')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'benefits' ? 'border-[#C07A46] text-[#C07A46]' : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Benefits
            </button>

            <button
              onClick={() => setActiveTab('usage')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'usage' ? 'border-[#C07A46] text-[#C07A46]' : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Usage Instructions
            </button>

            <button
              onClick={() => setActiveTab('ingredients')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'ingredients' ? 'border-[#C07A46] text-[#C07A46]' : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Botanical Ingredients
            </button>
          </div>

          <div className="text-sm text-gray-700 leading-relaxed pt-2 font-medium">
            {activeTab === 'desc' && (
              fullDesc ? <p className="whitespace-pre-line">{fullDesc}</p> : <p className="text-gray-400 italic">Certified 100% pure organic cold-pressed oil produced at Okara Cantt manufactory.</p>
            )}

            {activeTab === 'benefits' && (
              benefits ? <p className="whitespace-pre-line">{benefits}</p> : <p className="text-gray-400 italic">Promotes scalp nourishment, skin hydration, and natural botanical wellness.</p>
            )}

            {activeTab === 'usage' && (
              usage ? <p className="whitespace-pre-line">{usage}</p> : <p className="text-gray-400 italic">Apply 4-5 drops directly onto hair, scalp, or skin and massage gently.</p>
            )}

            {activeTab === 'ingredients' && (
              ingredients ? <p className="whitespace-pre-line">{ingredients}</p> : <p className="text-gray-400 italic">100% Cold-Pressed Organic Botanical Seeds / Nuts Extract.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
