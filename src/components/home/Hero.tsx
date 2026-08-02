'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Award, Sparkles, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const { locale, t } = useLocale();

  return (
    <section className="relative bg-gradient-to-r from-[#244f17] via-[#2f6f05] to-[#456f1c] text-white py-8 lg:py-20 px-4 sm:px-8 overflow-hidden font-sans border-b-4 border-[#e1ad24] notranslate" translate="no">
      <div className="absolute inset-0 opacity-10 bg-[radial-[#e1ad24]_1px,transparent_1px] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center relative z-10">
        
        <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 bg-[#e1ad24] text-emerald-950 font-extrabold px-3 py-1 rounded-full text-[11px] shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-950" />
            <span>{locale === 'ur' ? 'یٰسین دواخانہ دنیا پور - قانون مفرد اعضاء' : 'Yaseen Dawa Khana Dunyapur'}</span>
          </div>

          <h1 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-tight text-white drop-shadow">
            {locale === 'ur' ? (
              <>
                قدرتی توانائی بحال کریں، <br />
                <span className="text-amber-300 underline decoration-[#e1ad24]">ہر سانس شاداب بنائیں۔</span>
              </>
            ) : (
              <>
                Refresh Naturally. <br />
                <span className="text-amber-300 underline decoration-[#e1ad24]">Revive Every Sip.</span>
              </>
            )}
          </h1>

          <p className="text-emerald-100 text-xs sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {locale === 'ur' 
              ? 'یٰسین دواخانہ دنیا پور 1957 سے خالص بیری کا شہد، مقویِ اعصاب معجونات، خمیرہ جات اور قانون مفرد اعضاء کتبِ حکمت کا ضامن۔ پورے پاکستان میں ہوم ڈلیوری۔'
              : 'Pure Qanoon Mufrad Azaa herbal medicines, wild Sidr honey, brain & heart tonics, and classical Hikmat literature crafted since 1957.'
            }
          </p>

          <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5 justify-center lg:justify-start pt-1">
            <Link
              href="/shop"
              className="bg-[#e1ad24] hover:bg-amber-400 text-emerald-950 px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{locale === 'ur' ? 'ابھی آن لائن آرڈر کریں' : 'Shop Remedies'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/medical-consultation"
              className="bg-emerald-900/80 hover:bg-emerald-900 text-amber-300 border border-amber-400/60 px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{t('contact_hakeem')}</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[10px] sm:text-xs font-semibold text-emerald-100">
            <div className="bg-emerald-900/50 backdrop-blur border border-emerald-700/60 py-2 px-2.5 rounded-full flex items-center justify-center gap-1 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{locale === 'ur' ? '100% خالص قدرتی اجزاء' : '100% Natural'}</span>
            </div>
            <div className="bg-emerald-900/50 backdrop-blur border border-emerald-700/60 py-2 px-2.5 rounded-full flex items-center justify-center gap-1 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{locale === 'ur' ? 'قانون مفرد اعضاء نسخے' : 'Qanoon Mufrad Azaa'}</span>
            </div>
            <div className="bg-emerald-900/50 backdrop-blur border border-emerald-700/60 py-2 px-2.5 rounded-full flex items-center justify-center gap-1 col-span-2 sm:col-span-1 shadow-sm">
              <Award className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{locale === 'ur' ? '1957 سے قائم شدہ' : 'Since 1957'}</span>
            </div>
          </div>

        </div>

        <div className="relative flex justify-center hidden sm:flex">
          <div className="relative w-full max-w-md aspect-square bg-gradient-to-tr from-amber-400/20 to-emerald-500/20 rounded-3xl p-6 border-2 border-amber-300/40 shadow-2xl flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80"
              alt="Yaseen Dawa Khana Dunyapur Remedies"
              className="w-full h-full object-cover rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-4 -left-4 bg-[#e1ad24] text-emerald-950 p-3 rounded-2xl shadow-xl font-serif font-extrabold text-center border-2 border-emerald-900">
              <span className="block text-2xl leading-none">nearly 70</span>
              <span className="text-[10px] tracking-wider uppercase">{locale === 'ur' ? 'سالہ اعتمادی تاریخ (1957)' : 'Years of Trust (1957)'}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
