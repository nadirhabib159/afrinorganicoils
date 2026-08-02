'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { CheckCircle2, XCircle, ShieldCheck, Sparkles } from 'lucide-react';

export const PurityComparison: React.FC = () => {
  const { locale, t } = useLocale();

  return (
    <section className="py-8 sm:py-14 px-3 sm:px-8 bg-white border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-[10px] sm:text-xs font-bold text-[#456f1c] uppercase tracking-widest">
            {locale === 'ur' ? 'معیار اور انفرادیت' : 'Quality & Integrity'}
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#163c22]">
            {t('purity_comparison')}
          </h2>
          <p className="text-[11px] sm:text-sm text-gray-600">
            {t('purity_subtitle')}
          </p>
        </div>

        {/* 2 Promotional Cards on Mobile / 3 on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          
          {/* Card 1: Idara Sulemani Pure Products */}
          <div className="bg-[#e7eddc] p-3.5 sm:p-6 rounded-2xl border-2 border-[#456f1c] shadow-md flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#244f17] text-amber-300 flex items-center justify-center font-bold text-sm">
                🌿
              </div>
              <h3 className="text-sm sm:text-xl font-serif font-bold text-[#244f17] leading-tight">
                {locale === 'ur' ? 'یٰسین دواخانہ خالص ادویات' : 'Yaseen Pure Formulations'}
              </h3>
              <ul className="space-y-2 text-[11px] sm:text-sm text-gray-800">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? '100% قدرتی بیری کا شہد اور جڑی بوٹیاں' : '100% Wild Sidr Honey & Herbs'}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? 'کوئی کیمیائی ملاوٹ نہیں' : 'Zero Synthetic Preservatives'}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? '1957 سے آزمودہ قانون مفرد اعضاء نسخے' : 'Time-tested Qanoon Mufrad Azaa since 1957'}</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#244f17] text-amber-300 p-2 sm:p-3 rounded-xl text-[10px] sm:text-xs font-bold text-center">
              {locale === 'ur' ? '100% شفابخش اور قدرتی' : '100% Safe & Wholesome'}
            </div>
          </div>

          {/* Card 2: Botanical Visual Center Card (Hidden on small mobile screens to keep layout super compact) */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-amber-300 min-h-[250px] hidden md:flex items-center justify-center p-6 text-center text-white">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
              alt="Natural Botanical Herbs"
              className="absolute inset-0 w-full h-full object-cover brightness-50"
            />
            <div className="relative z-10 space-y-3">
              <Sparkles className="w-10 h-10 text-amber-300 mx-auto" />
              <h4 className="text-2xl font-serif font-bold text-amber-300">
                {locale === 'ur' ? 'قانون مفرد اعضاء کا قدیم راز' : 'The Essence of Qanoon Mufrad Azaa'}
              </h4>
              <p className="text-xs text-emerald-100 max-w-xs mx-auto">
                {locale === 'ur' 
                  ? 'اعضائے مفردہ کے قدرتی توازن سے جسم کی اصل توانائی بحال ہوتی ہے۔'
                  : 'Natural organ-system herbs restore bodily equilibrium without side effects.'
                }
              </p>
            </div>
          </div>

          {/* Card 3: Artificial Commercial Products */}
          <div className="bg-rose-50 p-3.5 sm:p-6 rounded-2xl border-2 border-rose-200 shadow-sm flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm">
                ⚠️
              </div>
              <h3 className="text-sm sm:text-xl font-serif font-bold text-rose-900 leading-tight">
                {locale === 'ur' ? 'بازاری و کیمیائی ادویات' : 'Commercial Products'}
              </h3>
              <ul className="space-y-2 text-[11px] sm:text-sm text-gray-700">
                <li className="flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? 'مصنوعی رنگ اور فلیورز کی ملاوٹ' : 'Synthetic colors and flavors'}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? 'عارضی افاقہ اور نقصان دہ تاثرات' : 'Temporary relief with risk'}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{locale === 'ur' ? 'غیر مصدقہ اور سستی ترکیب' : 'Unverified generic formulation'}</span>
                </li>
              </ul>
            </div>

            <div className="bg-rose-200 text-rose-900 p-2 sm:p-3 rounded-xl text-[10px] sm:text-xs font-bold text-center">
              {locale === 'ur' ? 'سائیڈ ایفیکٹس کا خطرہ' : 'Risk of Side Effects'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
