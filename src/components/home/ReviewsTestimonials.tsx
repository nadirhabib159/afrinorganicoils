'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Star, CheckCircle, Quote } from 'lucide-react';

export const ReviewsTestimonials: React.FC = () => {
  const { locale, t } = useLocale();

  const reviews = [
    {
      name_en: 'Chaudhry Tanveer Ahmed',
      name_ur: 'چوہدری تنویر احمد',
      location_en: 'Multan',
      location_ur: 'ملتان',
      rating: 5,
      comment_en: 'Majun Shabab Awar has completely restored my physical energy and stamina. Truly genuine Unani formulation without any side effects!',
      comment_ur: 'معجون شباب آور استعمال کرنے کے بعد اعصابی کمزوری اور جسمانی تھکاوٹ دور ہو گئی۔ 100% خالص یونانی دوا ہے، کوئی سائیڈ ایفیکٹ نہیں۔'
    },
    {
      name_en: 'Malik Mohammad Rafiq',
      name_ur: 'ملک محمد رفیق',
      location_en: 'Lahore',
      location_ur: 'لاہور',
      rating: 5,
      comment_en: 'The Sidr Honey is 100% pure wild honey. Delivery reached Lahore in 2 days via courier with perfect packaging.',
      comment_ur: 'ادارہ سلیمانی کا بیری کا شہد انتہائی خالص اور لازواب ذائقے کا حامل ہے۔ 2 دن میں پارسل لاہور موصول ہو گیا۔'
    },
    {
      name_en: 'Hajra Begum',
      name_ur: 'ہاجرہ بیگم',
      location_en: 'Rawalpindi',
      location_ur: 'راولپنڈی',
      rating: 5,
      comment_en: 'Khamira Marwareed helped immensely with heart anxiety and weakness. Hakeem Sahib’s consultation guidance is unmatched.',
      comment_ur: 'خمیرہ مروارید سے دل کی دھڑکن اور گھبراہٹ میں فلاح ملی۔ حکیم صاحب کا طبی مشورہ بہترین اور شفابخش رہا۔'
    }
  ];

  return (
    <section className="py-14 px-4 sm:px-8 bg-[#f4edde] border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto space-y-10">
        
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#456f1c] uppercase tracking-widest">
            {t('reviews')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#163c22]">
            {t('what_customers_say')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => {
            const name = locale === 'ur' ? rev.name_ur : rev.name_en;
            const location = locale === 'ur' ? rev.location_ur : rev.location_en;
            const comment = locale === 'ur' ? rev.comment_ur : rev.comment_en;

            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-900/10 flex flex-col justify-between space-y-4 relative"
              >
                <Quote className="w-8 h-8 text-amber-200 absolute top-4 right-4" />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                    "{comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#456f1c] text-white flex items-center justify-center font-bold text-sm">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                      <span>{name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </h4>
                    <span className="text-[10px] text-gray-500">{location}, Pakistan</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
