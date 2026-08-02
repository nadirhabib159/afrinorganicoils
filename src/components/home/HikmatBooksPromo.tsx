'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { BookOpen, UserCheck, CheckCircle, ArrowRight } from 'lucide-react';

export const HikmatBooksPromo: React.FC = () => {
  const { locale, t } = useLocale();

  return (
    <section className="py-14 px-4 sm:px-8 bg-[#f8f2e5] border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Hikmat Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-emerald-900/15 shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#e7eddc] text-[#244f17] rounded-xl">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-[#456f1c]">
                  {locale === 'ur' ? 'طبی مشورہ' : 'Medical Consultation'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#163c22]">
                  {locale === 'ur' ? 'مجرباتِ حکمت و آن لائن کلینک' : 'Traditional Hikmat & Clinical Consultation'}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {locale === 'ur'
                ? 'اپنے امراض کے لیے سینئر معالج قانون مفرد اعضاء سے گھر بیٹھے آن لائن مشورہ حاصل کریں اور تجویز کردہ ادویات پارسل کے ذریعے منگوائیں۔'
                : 'Consult senior Qanoon Mufrad Azaa physicians online or via phone/WhatsApp to receive personalized herbal treatment plans delivered directly to your doorstep.'
              }
            </p>

            <ul className="space-y-2 text-xs font-medium text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>{locale === 'ur' ? 'قانون مفرد اعضاء اصولِ علاج کے مطابق تشخیص' : 'Principles of Qanoon Mufrad Azaa Diagnosis'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>{locale === 'ur' ? 'کلاسیکی کتبِ طب سے تصدیق شدہ نسخے' : 'Prescriptions from Classical Pharmacopoeia'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>{locale === 'ur' ? 'پرہیز اور غذائی رہنمائی' : 'Dietary & Lifestyle Guidance'}</span>
              </li>
            </ul>
          </div>

          <Link
            href="/medical-consultation"
            className="w-full bg-[#244f17] hover:bg-[#456f1c] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow"
          >
            <span>{t('contact_hakeem')}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </Link>
        </div>

        {/* Books Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-emerald-900/15 shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-[#456f1c]">
                  {locale === 'ur' ? 'کتبِ طب' : 'Hikmat Literature'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#163c22]">
                  {locale === 'ur' ? 'بیاضِ سلیمانی و طبی کتب' : 'Hikmat Books & Treatment Guides'}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {locale === 'ur'
                ? 'حکیم سلیمانیؒ کی تصنیف کردہ بیاضِ سلیمانی اور دیگر نایاب کتبِ طب جن میں ہزاروں مجرب نسخے درج ہیں۔'
                : 'Explore classical medical literature written by Hakeem Suleman containing decades of clinical wisdom, remedies, and formulations.'
              }
            </p>

            <ul className="space-y-2 text-xs font-medium text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600" />
                <span>{locale === 'ur' ? 'امراض اور ان کے مفصل مجربات' : 'Detailed Prescriptions for Complex Ailments'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600" />
                <span>{locale === 'ur' ? 'جڑی بوٹیوں کی شناخت اور فوائد' : 'Identification & Therapeutic Benefits of Herbs'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-600" />
                <span>{locale === 'ur' ? 'پرنٹڈ کتب اور آن لائن PDF' : 'Hardcover Printed Books & Digital PDFs'}</span>
              </li>
            </ul>
          </div>

          <Link
            href="/books"
            className="w-full bg-[#e1ad24] hover:bg-amber-400 text-emerald-950 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow"
          >
            <span>{t('explore_books')}</span>
            <ArrowRight className="w-4 h-4 text-emerald-950" />
          </Link>
        </div>

      </div>
    </section>
  );
};
