'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Star, CheckCircle, Quote } from 'lucide-react';

export const ReviewsTestimonials: React.FC = () => {
  const { locale } = useLocale();

  const reviews = [
    {
      name_en: 'Chaudhry Tanveer Ahmed',
      name_ur: 'چوہدری تنویر احمد',
      location_en: 'Multan',
      location_ur: 'ملتان',
      rating: 5,
      comment_en: 'Afrin Sweet Almond Oil has completely restored my hair texture and scalp dryness. 100% cold-pressed and pure botanical oil!',
      comment_ur: 'آفرین سویٹ بادام کے روغن نے بالوں کی روکھا پن اور خشکی ختم کر دی۔ 100% خالص اور قدرتی روغن ہے!'
    },
    {
      name_en: 'Malik Mohammad Rafiq',
      name_ur: 'ملک محمد رفیق',
      location_en: 'Lahore',
      location_ur: 'لاہور',
      rating: 5,
      comment_en: 'The Cold-Pressed Black Seed (Kalonji) Oil is unmatched in quality. Delivered to Lahore in 2 days with factory-fresh aroma.',
      comment_ur: 'آفرین کا خالص کلونجی کا روغن بے حد عمدہ اور معیاری ہے۔ 2 دن میں زبردست پیکنگ کے ساتھ لاہور پارسل موصول ہو گیا۔'
    },
    {
      name_en: 'Hajra Begum',
      name_ur: 'ہاجرہ بیگم',
      location_en: 'Rawalpindi',
      location_ur: 'راولپنڈی',
      rating: 5,
      comment_en: 'Pure Extra Virgin Coconut Oil & Rose Water Spray are daily essentials for my skin. Verified pure botanical manufacturing in Pakistan!',
      comment_ur: 'ایکسٹرا ورجن کوکونٹ آئل اور عرق گلاب میری سکن کیئر کا مستقل حصہ بن چکے ہیں۔ 100% آرگینک مینوفیکچرنگ پر مکمل اعتماد ہے۔'
    }
  ];

  return (
    <section className="py-14 px-4 sm:px-8 bg-[#F8FAFC] border-b border-slate-200 notranslate" translate="no">
      <div className="max-w-7xl mx-auto space-y-10">
        
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">
            {locale === 'ur' ? 'کسٹمرز کے تاثرات' : 'VERIFIED CUSTOMER REVIEWS'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
            {locale === 'ur' ? 'ہمارے گاہک کیا کہتے ہیں' : 'What Our Customers Say'}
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
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-4 relative hover:shadow-md transition-shadow"
              >
                <Quote className="w-8 h-8 text-blue-100 absolute top-4 right-4" />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic font-serif">
                    "{comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-[#EAF3FF] text-blue-700 border border-blue-200 flex items-center justify-center font-bold text-sm">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] flex items-center gap-1">
                      <span>{name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600" />
                    </h4>
                    <span className="text-[10px] text-slate-500 font-semibold">{location}, Pakistan</span>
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
