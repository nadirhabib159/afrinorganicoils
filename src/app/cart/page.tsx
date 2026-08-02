'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useLocale } from '@/context/LocaleContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const { locale, t } = useLocale();

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-300 pb-4">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#163c22]">
            {t('cart')} ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </h1>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
            >
              {locale === 'ur' ? 'ٹوکری خالی کریں' : 'Clear Cart'}
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl text-center space-y-4 border border-gray-200 shadow-sm">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
            <h3 className="text-lg font-serif font-bold text-gray-800">
              {locale === 'ur' ? 'آپ کی ٹوکری فی الحال خالی ہے' : 'Your shopping cart is currently empty.'}
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              {locale === 'ur' ? 'ہماری 100% خالص قدرتی یونانی ادویات دیکھنے کے لیے شاپ پر جائیں۔' : 'Explore our authentic Unani medicines and pure Sidr honey.'}
            </p>
            <Link
              href="/shop"
              className="inline-block bg-[#244f17] hover:bg-[#456f1c] text-white px-6 py-3 rounded-xl font-bold text-xs shadow transition-colors"
            >
              {t('nav_shop')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const name = locale === 'ur' ? item.product.name_ur : item.product.name_en;
                return (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center gap-4 justify-between"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={item.product.image_url}
                        alt={name}
                        className="w-20 h-20 object-cover rounded-xl border border-gray-100 shrink-0"
                      />
                      <div className="space-y-1">
                        <h3 className="font-bold text-sm text-gray-900 line-clamp-1">
                          {name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          Rs. {item.selected_price.toLocaleString()} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-0.5 text-xs font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-base text-[#244f17]">
                        Rs. {(item.selected_price * item.quantity).toLocaleString()}
                      </span>

                      <button
                        onClick={() => removeFromCart(item.product_id)}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-fit space-y-4">
              <h3 className="font-serif font-bold text-lg text-gray-900 border-b border-gray-100 pb-3">
                {locale === 'ur' ? 'خلاصہ آرڈر' : 'Order Summary'}
              </h3>

              <div className="space-y-2 text-xs text-gray-700">
                <div className="flex justify-between">
                  <span>{t('subtotal')}:</span>
                  <span className="font-bold text-gray-900">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span>{locale === 'ur' ? 'ڈلیوری چارجز (شہر کے مطابق):' : 'Delivery Charges:'}</span>
                  <span className="font-bold text-emerald-800 text-[11px]">
                    {locale === 'ur' ? 'چیک آؤٹ پر شہر کا انتخاب کریں' : 'Calculated at Checkout'}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline font-serif font-bold text-lg text-[#244f17]">
                <span>{locale === 'ur' ? 'اشیاء کی کل رقم:' : 'Products Subtotal:'}</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-[#e1ad24] hover:bg-amber-400 text-emerald-950 py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-colors shadow"
              >
                <span>{t('checkout')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
