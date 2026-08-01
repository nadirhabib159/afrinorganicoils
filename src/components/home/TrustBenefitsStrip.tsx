'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Leaf, ShieldCheck, Truck, Lock } from 'lucide-react';

export const TrustBenefitsStrip: React.FC = () => {
  const { locale } = useLocale();

  const benefits = [
    {
      icon: Leaf,
      title_en: '1400+ Pure Herbs',
      title_ur: '1400+ خالص یونانی ادویہ',
      desc_en: 'Sourced from natural mountain habitats',
      desc_ur: 'قدرتی پہاڑی اور جنگلی ذخائر سے حاصل شدہ'
    },
    {
      icon: ShieldCheck,
      title_en: 'Quality Assured',
      title_ur: 'ضمانتِ معیار و خلوص',
      desc_en: '100% genuine Unani pharmacopoeia',
      desc_ur: 'ہر نسخہ طبی اصولوں کے عین مطابق'
    },
    {
      icon: Truck,
      title_en: 'Fast Delivery',
      title_ur: 'پاکستان بھر میں تیز ڈلیوری',
      desc_en: 'Delivered safely in 2-4 business days',
      desc_ur: 'محفوظ طریقے سے 2 تا 4 کاری دنوں میں'
    },
    {
      icon: Lock,
      title_en: 'Secure Payments',
      title_ur: 'کیش آن ڈلیوری کی سہولت',
      desc_en: 'COD and easy online transfers',
      desc_ur: 'پارسل وصول کرتے وقت نقد ادائیگی'
    }
  ];

  return (
    <section className="bg-[#f8f2e5] py-8 px-4 sm:px-8 border-b border-[#e8e2d4]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((item, idx) => {
          const Icon = item.icon;
          const title = locale === 'ur' ? item.title_ur : item.title_en;
          const desc = locale === 'ur' ? item.desc_ur : item.desc_en;

          return (
            <div 
              key={idx}
              className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-emerald-900/10 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-[#e7eddc] text-[#244f17] flex items-center justify-center shrink-0 border border-emerald-300">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-gray-900 text-sm">
                  {title}
                </h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  {desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
