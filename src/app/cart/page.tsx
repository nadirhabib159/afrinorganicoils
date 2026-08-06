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
    <div className="bg-[#F8FAFC] min-h-screen font-sans py-10 px-4 sm:px-8 notranslate" translate="no">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#E5EAF2] pb-4">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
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
          <div className="bg-white p-12 rounded-3xl text-center space-y-4 border border-[#E5EAF2] shadow-xs">
            <ShoppingBag className="w-16 h-16 text-[#3B82F6] mx-auto opacity-70" />
            <h3 className="text-lg font-serif font-bold text-[#0F172A]">
              {locale === 'ur' ? 'آپ کی ٹوکری فی الحال خالی ہے' : 'Your shopping cart is currently empty.'}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              {locale === 'ur' ? 'ہماری 100% خالص آرگینک آئلز دیکھنے کے لیے شاپ پر جائیں۔' : 'Explore our 100% pure cold-pressed organic oils.'}
            </p>
            <Link
              href="/shop"
              className="inline-block bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md shadow-blue-500/15 transition-all"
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
                    className="bg-white p-4 rounded-2xl border border-[#E5EAF2] shadow-xs flex flex-col sm:flex-row items-center gap-4 justify-between"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={item.product.image_url}
                        alt={name}
                        className="w-16 h-16 object-cover rounded-xl border border-[#E5EAF2]"
                      />
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#0F172A]">
                          {name}
                        </h4>
                        <p className="text-xs text-[#3B82F6] font-bold">
                          PKR {item.selected_price.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                      <div className="flex items-center border border-[#E5EAF2] rounded-lg overflow-hidden bg-[#F8FAFC]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-200"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#0F172A]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-slate-600 hover:bg-slate-200"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-serif font-extrabold text-[#3B82F6] block">
                          PKR {(item.selected_price * item.quantity).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[11px] text-rose-500 hover:underline flex items-center gap-1 justify-end mt-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary Sidebox */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5EAF2] shadow-xs space-y-4 h-fit">
              <h3 className="font-serif font-bold text-lg text-[#0F172A] border-b border-[#E5EAF2] pb-3">
                Order Summary
              </h3>

              <div className="space-y-2 text-xs text-slate-700 font-semibold">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-[#0F172A]">PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span>Delivery Charges:</span>
                  <span className="font-bold text-[#3B82F6] text-[11px]">
                    Calculated at Checkout
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E5EAF2] pt-3 flex justify-between items-baseline font-serif font-bold text-lg text-[#0F172A]">
                <span>Products Subtotal:</span>
                <span className="text-[#3B82F6]">PKR {subtotal.toLocaleString()}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3.5 rounded-xl font-serif font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/15"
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
