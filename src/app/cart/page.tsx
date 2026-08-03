'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useLocale } from '@/context/LocaleContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const { locale, t } = useLocale();

  return (
    <div className="bg-[#FAF6EF] min-h-screen font-sans py-10 px-4 sm:px-8 notranslate" translate="no">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-300 pb-4">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1E3A2B]">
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
          <div className="bg-white p-12 rounded-3xl text-center space-y-4 border border-[#C07A46]/20 shadow-sm">
            <ShoppingBag className="w-16 h-16 text-[#C07A46] mx-auto opacity-70" />
            <h3 className="text-lg font-serif font-bold text-[#1E3A2B]">
              {locale === 'ur' ? 'آپ کی ٹوکری فی الحال خالی ہے' : 'Your shopping cart is currently empty.'}
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
              {locale === 'ur' ? 'ہماری 100% خالص آرگینک آئلز دیکھنے کے لیے شاپ پر جائیں۔' : 'Explore our 100% pure cold-pressed organic oils.'}
            </p>
            <Link
              href="/shop"
              className="inline-block bg-[#1E3A2B] hover:bg-[#2E4F3E] text-white px-6 py-3 rounded-xl font-bold text-xs shadow transition-colors"
            >
              {t('nav_shop')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const name = locale === 'ur' ? (item.product.name_ur || item.product.name_en) : item.product.name_en;
                return (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-2xl border border-[#C07A46]/20 shadow-sm flex flex-col sm:flex-row items-center gap-4 justify-between"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={item.product.image_url}
                        alt={name}
                        className="w-20 h-20 object-cover rounded-xl border border-gray-100 shrink-0"
                      />
                      <div className="space-y-1">
                        <h3 className="font-serif font-bold text-sm text-[#1E3A2B]">
                          {name}
                        </h3>
                        {item.selected_size && (
                          <span className="bg-[#FAF6EF] text-[#C07A46] text-[10px] font-extrabold px-2 py-0.5 rounded border border-[#C07A46]/30 inline-block font-mono">
                            Size: {item.selected_size}
                          </span>
                        )}
                        <p className="text-xs text-gray-500 font-semibold">
                          PKR {item.selected_price.toLocaleString()} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-0.5 text-xs font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-base text-[#1E3A2B]">
                        PKR {(item.selected_price * item.quantity).toLocaleString()}
                      </span>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-2xl border border-[#C07A46]/20 shadow-sm h-fit space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#1E3A2B] border-b border-gray-100 pb-3">
                {locale === 'ur' ? 'خلاصہ آرڈر' : 'Order Summary'}
              </h3>

              <div className="space-y-2 text-xs text-gray-700 font-semibold">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-[#1E3A2B]">PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span>Delivery Charges:</span>
                  <span className="font-bold text-[#C07A46] text-[11px]">
                    Calculated at Checkout
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline font-serif font-bold text-lg text-[#1E3A2B]">
                <span>Products Subtotal:</span>
                <span className="text-[#C07A46]">PKR {subtotal.toLocaleString()}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-[#C07A46] hover:bg-amber-600 text-white py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow"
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
