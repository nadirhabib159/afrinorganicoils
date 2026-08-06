'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { BookOpen, UserCheck, CheckCircle, ArrowRight } from 'lucide-react';

export const HikmatBooksPromo: React.FC = () => {
  const { locale, t } = useLocale();

  return (
    <section className="py-14 px-4 sm:px-8 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Hikmat Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600">
                  {locale === 'ur' ? 'طبی مشورہ' : 'Medical Consultation'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                  {locale === 'ur' ? 'مجرباتِ حکمت و آن لائن کلینک' : 'Traditional Hikmat & Clinical Consultation'}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {locale === 'ur'
                ? 'اپنے امراض کے لیے سینئر معالج قانون مفرد اعضاء سے گھر بیٹھے آن لائن مشورہ حاصل کریں اور تجویز کردہ ادویات پارسل کے ذریعے منگوائیں۔'
                : 'Consult senior Qanoon Mufrad Azaa physicians online or via phone/WhatsApp to receive personalized herbal treatment plans delivered directly to your doorstep.'
              }
            </p>

            <ul className="space-y-2 text-xs font-medium text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'قانون مفرد اعضاء اصولِ علاج کے مطابق تشخیص' : 'Principles of Qanoon Mufrad Azaa Diagnosis'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'کلاسیکی کتبِ طب سے تصدیق شدہ نسخے' : 'Prescriptions from Classical Pharmacopoeia'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'پرہیز اور غذائی رہنمائی' : 'Dietary & Lifestyle Guidance'}</span>
              </li>
            </ul>
          </div>

          <Link
            href="/medical-consultation"
            className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/15"
          >
            <span>{t('contact_hakeem')}</span>
            <ArrowRight className="w-4 h-4 text-blue-100" />
          </Link>
        </div>

        {/* Books Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-sky-50 text-blue-600 rounded-xl">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600">
                  {locale === 'ur' ? 'کتبِ طب' : 'Hikmat Literature'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A]">
                  {locale === 'ur' ? 'بیاضِ سلیمانی و طبی کتب' : 'Hikmat Books & Treatment Guides'}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {locale === 'ur'
                ? 'حکیم سلیمانیؒ کی تصنیف کردہ بیاضِ سلیمانی اور دیگر نایاب کتبِ طب جن میں ہزاروں مجرب نسخے درج ہیں۔'
                : 'Explore classical medical literature written by Hakeem Suleman containing decades of clinical wisdom, remedies, and formulations.'
              }
            </p>

            <ul className="space-y-2 text-xs font-medium text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'امراض اور ان کے مفصل مجربات' : 'Detailed Prescriptions for Complex Ailments'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'جڑی بوٹیوں کی شناخت اور فوائد' : 'Identification & Therapeutic Benefits of Herbs'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span>{locale === 'ur' ? 'پرنٹڈ کتب اور آن لائن PDF' : 'Hardcover Printed Books & Digital PDFs'}</span>
              </li>
            </ul>
          </div>

          <Link
            href="/books"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow cursor-pointer"
          >
            <span>{t('explore_books')}</span>
            <ArrowRight className="w-4 h-4 text-blue-200" />
          </Link>
        </div>

      </div>
    </section>
  );
};
