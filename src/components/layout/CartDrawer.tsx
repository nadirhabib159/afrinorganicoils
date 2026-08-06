'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useLocale } from '@/context/LocaleContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, isOpen, setIsOpen } = useCart();
  const { locale, t } = useLocale();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col font-sans">
          
          {/* Header */}
          <div className="bg-white text-slate-900 p-4 flex items-center justify-between border-b border-[#E5EAF2]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#3B82F6]" />
              <h3 className="text-lg font-serif font-bold text-[#0F172A]">
                {t('cart')} ({cart.reduce((sum, item) => sum + item.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto" />
                <p className="text-slate-500 font-medium text-sm">
                  {locale === 'ur' ? 'آپ کی ٹوکری فی الحال خالی ہے' : 'Your shopping cart is empty.'}
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white px-5 py-2 rounded-xl font-semibold text-xs shadow-md shadow-blue-500/15"
                >
                  {t('nav_shop')}
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const name = locale === 'ur' ? item.product.name_ur : item.product.name_en;
                return (
                  <div 
                    key={item.id}
                    className="flex gap-3 bg-[#F2F8FF] p-3 rounded-2xl border border-[#E5EAF2] shadow-xs"
                  >
                    <img
                      src={item.product.image_url}
                      alt={name}
                      className="w-16 h-16 object-cover rounded-xl border border-[#E5EAF2]"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-[#0F172A] line-clamp-2">
                          {name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-1 bg-white border border-[#E5EAF2] rounded-lg px-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-slate-600 hover:text-black cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-2 text-[#0F172A]">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-slate-600 hover:text-black cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-extrabold text-[#3B82F6]">
                          Rs. {(item.selected_price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-4 bg-[#F8FAFC] border-t border-[#E5EAF2] space-y-3">
              <div className="flex justify-between items-center text-sm font-bold text-[#0F172A]">
                <span>{t('subtotal')}:</span>
                <span className="text-lg text-[#3B82F6] font-serif font-extrabold">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {locale === 'ur' ? 'ڈلیوری فیس چیک آؤٹ کے وقت شامل کی جائے گی۔' : 'Taxes and shipping calculated at checkout.'}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="bg-white hover:bg-[#F2F8FF] text-[#2563EB] border border-[#DCEBFF] py-2.5 rounded-xl text-xs font-bold text-center transition-colors shadow-xs"
                >
                  {t('view_cart')}
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-2.5 rounded-xl text-xs font-extrabold text-center flex items-center justify-center gap-1 transition-all shadow-md shadow-blue-500/15"
                >
                  <span>{t('checkout')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
