'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Book, Product } from '@/types/database';
import { useLocale } from '@/context/LocaleContext';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  Heart, 
  Share2, 
  Minus, 
  Plus, 
  Star, 
  BookOpen, 
  CheckCircle2
} from 'lucide-react';

interface BookDetailClientProps {
  book: Book;
  relatedBooks?: Book[];
}

export function BookDetailClient({ book }: BookDetailClientProps) {
  const router = useRouter();
  const { locale, t, dir } = useLocale();
  const { addToCart } = useCart();
  const isUrdu = locale === 'ur';

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'benefits' | 'usage'>('description');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Collect all available gallery images
  const allImages = [book.image_url, ...((book as any).gallery_urls || [])].filter(Boolean);

  const handleAddToCart = () => {
    const fakeProduct: Product = {
      id: book.id,
      sku: `IS-BOK-${(book.id || '01').slice(0, 4).toUpperCase()}`,
      type: 'book',
      status: 'published',
      name_en: book.title_en,
      name_ur: book.title_ur,
      slug_en: (book as any).slug || 'book',
      slug_ur: (book as any).slug || 'book',
      regular_price: Number(book.price) + 400,
      sale_price: Number(book.price),
      currency: 'PKR',
      stock_quantity: 10,
      manage_stock: true,
      stock_status: 'instock',
      low_stock_threshold: 2,
      is_featured: true,
      is_best_seller: true,
      is_hot: false,
      rating_avg: 5.0,
      rating_count: 1,
      image_url: book.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      gallery_urls: (book as any).gallery_urls || [],
      short_description_en: book.description_ur || '',
      short_description_ur: book.description_ur || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    addToCart(fakeProduct, quantity);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  const getCleanText = (str?: string | null) => {
    if (!str) return null;
    const trimmed = str.trim();
    return trimmed.length > 0 ? trimmed : null;
  };

  const bookDesc = getCleanText(isUrdu ? book.description_ur : book.description_en) || getCleanText(book.description_ur) || getCleanText(book.description_en);
  const bookHighlights = getCleanText(isUrdu ? book.highlights_ur : book.highlights_en) || getCleanText(book.highlights_ur) || getCleanText(book.highlights_en);
  const bookDelivery = getCleanText(isUrdu ? book.delivery_notes_ur : book.delivery_notes_en) || getCleanText(book.delivery_notes_ur) || getCleanText(book.delivery_notes_en);

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no" dir={dir}>
      
      {/* Top Header Spacing */}
      <div className="pt-6 max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Main Product / Book Showcase Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Book Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-4/3 sm:aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
              <img
                src={allImages[selectedImageIndex] || book.image_url}
                alt={book.title_en}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow">
                {book.format || 'Physical Hardcover'}
              </span>
            </div>

            {/* Gallery Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl border-2 overflow-hidden shrink-0 transition-all cursor-pointer ${
                      selectedImageIndex === idx ? 'border-blue-600 scale-105 shadow' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Book Details & Buying Action Controls */}
          <div className="space-y-6 text-xs font-sans">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-slate-100 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md font-mono">
                  SKU: IS-BOK-{(book.id || '01').slice(0, 4).toUpperCase()}
                </span>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">
                  In Stock
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#0F172A] leading-tight">
                {isUrdu ? book.title_ur : book.title_en}
              </h1>
              <p className="text-slate-500 font-medium">Author: {isUrdu ? book.author_ur : book.author_en}</p>

              {/* Ratings */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex text-blue-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-slate-700 text-[11px]">5.0 (1 customer reviews)</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 border-y border-slate-100 py-3">
              <div className="text-3xl font-serif font-extrabold text-blue-600">
                Rs. {Number(book.price).toLocaleString()}
              </div>
              <div className="text-sm font-bold text-slate-400 line-through">
                Rs. {(Number(book.price) + 400).toLocaleString()}
              </div>
            </div>

            {/* Short Summary */}
            {bookDesc && (
              <p className="text-slate-600 leading-relaxed font-medium">
                {bookDesc}
              </p>
            )}

            {/* Quantity Selector Counter */}
            <div className="flex items-center gap-3 pt-2">
              <span className="font-bold text-slate-700">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 font-bold text-sm text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3.5 rounded-2xl font-serif font-bold text-xs shadow-md shadow-blue-500/15 flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-4 h-4 text-blue-100" />
                <span>{t('add_to_cart')}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full bg-white hover:bg-[#F2F8FF] text-[#0F172A] border border-[#E5EAF2] py-3.5 rounded-2xl font-serif font-extrabold text-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all transform hover:-translate-y-0.5"
              >
                <span>{t('buy_now')}</span>
              </button>
            </div>

            {/* Trust & Shipping Badges */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-[11px] text-slate-800 font-medium">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Nationwide Cash on Delivery Available (2-4 Days)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>100% Authentic Printed Hardcopy Delivery Across Pakistan</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tabbed Descriptions Card */}
        <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 space-y-6">
          <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-3 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'description' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Description & Summary
            </button>
            <button
              onClick={() => setActiveTab('benefits')}
              className={`pb-3 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'benefits' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Key Literature Highlights
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              className={`pb-3 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'usage' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Delivery & Hardcopy Notes
            </button>
          </div>

          <div className="text-xs text-gray-700 leading-relaxed font-medium">
            {activeTab === 'description' && (
              <div className="space-y-3">
                {bookDesc ? (
                  <p className="font-serif font-bold text-gray-900 text-sm">{bookDesc}</p>
                ) : (
                  <p className="text-gray-400 italic font-medium">{isUrdu ? 'تفصیلات درج نہیں کی گئیں۔' : 'No description provided.'}</p>
                )}
              </div>
            )}

            {activeTab === 'benefits' && (
              <div className="space-y-3">
                {bookHighlights ? (
                  <p className="font-serif font-bold text-gray-900 text-sm">{bookHighlights}</p>
                ) : (
                  <p className="text-gray-400 italic font-medium">{isUrdu ? 'کتاب کے نمایاں نکات درج نہیں کیے گئے۔' : 'No literature highlights specified.'}</p>
                )}
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-3">
                {bookDelivery ? (
                  <p className="font-serif font-bold text-gray-900 text-sm">{bookDelivery}</p>
                ) : (
                  <p className="text-gray-400 italic font-medium">{isUrdu ? 'ڈلیوری کی تفصیلات درج نہیں کی گئیں۔' : 'No delivery notes specified.'}</p>
                )}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
