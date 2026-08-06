'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Droplet, ShieldCheck, Truck, Factory } from 'lucide-react';

export const TrustBenefitsStrip: React.FC = () => {
  const { locale } = useLocale();

  const benefits = [
    {
      icon: Droplet,
      title_en: '100% Cold-Pressed',
      title_ur: 'سو فیصد خالص کولڈ پریسڈ',
      desc_en: 'Extracted without heat or harsh solvents',
      desc_ur: 'بنا گرم کیے خالص بیجوں سے نچوڑا گیا'
    },
    {
      icon: ShieldCheck,
      title_en: 'Zero Synthetic Chemicals',
      title_ur: 'کیمیکل اور ملاوٹ سے پاک',
      desc_en: 'Free from hexane, mineral oil & parabens',
      desc_ur: 'مصنوعی کیمیکل اور منرل آئل سے بالکل پاک'
    },
    {
      icon: Factory,
      title_en: 'Direct Factory Fresh',
      title_ur: 'مرکزی فیکٹری سے ڈائریکٹ',
      desc_en: 'Small batch production ensuring max freshness',
      desc_ur: 'تازه ہربل آئلز کی مینوفیکچرنگ'
    },
    {
      icon: Truck,
      title_en: 'Nationwide Fast COD',
      title_ur: 'پاکستان بھر میں کیش آن ڈلیوری',
      desc_en: 'Delivered in 2-3 business days',
      desc_ur: 'پارسل وصول کرتے وقت نقد ادائیگی'
    }
  ];

  return (
    <section className="bg-[#F8FAFC] py-8 px-4 sm:px-8 border-b border-[#E5EAF2]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {benefits.map((item, idx) => {
          const Icon = item.icon;
          const title = locale === 'ur' ? item.title_ur : item.title_en;
          const desc = locale === 'ur' ? item.desc_ur : item.desc_en;

          return (
            <div 
              key={idx}
              className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-xs border border-[#E5EAF2] hover:shadow-md hover:border-[#DCEBFF] transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#E8F2FF] text-[#3B82F6] flex items-center justify-center shrink-0 border border-[#DCEBFF]">
                <Icon className="w-6 h-6 text-[#3B82F6]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[#0F172A] text-sm">
                  {title}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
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
