'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Product } from '@/types/database';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, CheckCircle2, ChevronRight, AlertCircle, Plus, Minus } from 'lucide-react';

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
  const [activeTab, setActiveTab] = useState<'desc' | 'benefits' | 'usage' | 'precautions'>('desc');

  const name = locale === 'ur' ? product.name_ur : product.name_en;
  const desc = locale === 'ur' ? product.description_ur : product.description_en;
  const benefits = locale === 'ur' ? product.benefits_ur : product.benefits_en;
  const usage = locale === 'ur' ? product.usage_ur : product.usage_en;
  const precautions = locale === 'ur' ? product.precautions_ur : product.precautions_en;

  const price = product.sale_price || product.regular_price;
  const hasSale = product.sale_price && product.sale_price < product.regular_price;
  const inWishlist = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push('/checkout');
  };

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16">
      
      {/* Breadcrumbs */}
      <div className="bg-[#244f17] text-emerald-100 text-xs py-3 px-4 sm:px-8 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:underline">{t('nav_home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:underline">{t('nav_shop')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-amber-300 font-bold truncate">{name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-10">
        
        {/* Product Top Detail Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-md grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Product Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-[#f8f2e5] rounded-2xl overflow-hidden border-2 border-emerald-900/10 shadow-inner">
              <img
                src={product.image_url}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info & Purchase Form */}
          <div className="space-y-6 flex flex-col justify-between">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-[#e7eddc] text-[#244f17] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                  SKU: {product.sku}
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  {product.stock_status === 'instock' ? (locale === 'ur' ? 'دستیاب ہے (In Stock)' : 'In Stock') : 'Out of Stock'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 leading-snug">
                {name}
              </h1>

              {/* Star Rating */}
              <div className="flex items-center gap-2 text-amber-400 text-sm">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-gray-800">{product.rating_avg}</span>
                <span className="text-gray-500 text-xs">({product.rating_count} customer reviews)</span>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-3xl font-serif font-bold text-[#244f17]">
                  Rs. {price.toLocaleString()}
                </span>
                {hasSale && (
                  <span className="text-sm text-gray-400 line-through font-semibold">
                    Rs. {product.regular_price.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-b border-gray-100 py-3">
                {product.short_description_ur || product.short_description_en}
              </p>
            </div>

            {/* Quantity & Action CTAs */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-gray-700">
                  {locale === 'ur' ? 'مقدار:' : 'Quantity:'}
                </span>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-gray-600 hover:bg-gray-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-gray-600 hover:bg-gray-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="bg-[#244f17] hover:bg-[#456f1c] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>{t('add_to_cart')}</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="bg-[#e1ad24] hover:bg-amber-400 text-emerald-950 py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-colors shadow cursor-pointer"
                >
                  <span>{locale === 'ur' ? 'ابھی خریدیں (Buy Now)' : 'Buy Now'}</span>
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-rose-600 font-semibold cursor-pointer pt-1"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{inWishlist ? (locale === 'ur' ? 'خواہشات کی فہرست میں شامل ہے' : 'In Wishlist') : (locale === 'ur' ? 'خواہشات کی فہرست میں شامل کریں' : 'Add to Wishlist')}</span>
              </button>
            </div>

            {/* Delivery Reassurance */}
            <div className="bg-[#f4edde] p-3.5 rounded-xl border border-amber-300 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-900 font-bold">
                <Truck className="w-4 h-4 text-emerald-700" />
                <span>{locale === 'ur' ? 'پاکستان بھر میں کیش آن ڈلیوری (2-4 دن)' : 'Nationwide COD Available (2-4 Days)'}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>{locale === 'ur' ? '100% خالص اور تصدیق شدہ یونانی نسخہ' : '100% Guaranteed Pure Unani Formulation'}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tabbed Product Details (Description, Benefits, Usage, Precautions) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-sm space-y-6">
          <div className="flex border-b border-gray-200 space-x-6 text-sm font-bold overflow-x-auto">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${activeTab === 'desc' ? 'border-[#244f17] text-[#244f17]' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              {locale === 'ur' ? 'تفصیلات (Description)' : 'Description'}
            </button>
            <button
              onClick={() => setActiveTab('benefits')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${activeTab === 'benefits' ? 'border-[#244f17] text-[#244f17]' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              {locale === 'ur' ? 'فوائد (Health Benefits)' : 'Benefits'}
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${activeTab === 'usage' ? 'border-[#244f17] text-[#244f17]' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              {locale === 'ur' ? 'طریقہ استعمال (Usage)' : 'Usage Instructions'}
            </button>
          </div>

          <div className="text-sm text-gray-700 leading-relaxed pt-2">
            {activeTab === 'desc' && <p>{desc || 'Pure Unani herbal medicine crafted with authentic traditional procedures.'}</p>}
            {activeTab === 'benefits' && <p>{benefits || 'Promotes physical energy, nervous system strength, and overall vitality.'}</p>}
            {activeTab === 'usage' && <p>{usage || 'Take as recommended by physician, usually twice daily with warm milk or water.'}</p>}
          </div>

          {/* Medical Disclaimer Banner */}
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">{locale === 'ur' ? 'طبی تنبیہ (Medical Disclaimer):' : 'Medical Disclaimer:'}</span>
              <span>
                {locale === 'ur'
                  ? 'یہ معلومات صرف تعلیمی اور آگاہی کی غرض سے ہیں۔ کسی بھی دائمی مرض کی صورت میں معالج سے مشورہ ضروری ہے۔'
                  : 'The information provided is for educational purposes. Consult a licensed physician before starting any herbal regimen for chronic conditions.'
                }
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
