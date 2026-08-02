'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Award, History } from 'lucide-react';

export default function AboutPage() {
  const { locale, t } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#244f17] text-white py-12 px-4 sm:px-8 border-b-4 border-[#e1ad24] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
            {isUrdu ? 'یٰسین دواخانہ دنیا پور کے بارے میں' : 'About Yaseen Dawa Khana Dunyapur'}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm font-medium">
            {isUrdu
              ? '1957 سے قائم شدہ خالص قانون مفرد اعضاء دواخانہ و مطب'
              : 'Pure Qanoon Mufrad Azaa Herbal Formulations & Certified Consultation Since 1957.'}
          </p>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xl space-y-6 text-gray-800 leading-relaxed text-xs sm:text-sm">
          
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#244f17] border-b pb-2">
              {isUrdu ? 'ہماری تاریخ اور وراثت (1957)' : 'Our History & Legacy (Since 1957)'}
            </h2>
            <p>
              {isUrdu
                ? 'یٰسین دواخانہ دنیا پور کا آغاز 1957 میں ہوا۔ 70 سال سے زائد عرصہ سے ہمارا ادارہ خالص قانون مفرد اعضاء جڑی بوٹیوں، مروارید، کستوری اور سدرہ سے تیار کردہ شربت و معجونات کی تیاری کے لیے جانا جاتا ہے۔'
                : 'Yaseen Dawa Khana Dunyapur was established in 1957. For nearly 70 years, our institution has been trusted across Pakistan for authentic Qanoon Mufrad Azaa medicine preparations, master pharmacopoeia guides, and natural wellness.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 bg-[#f8f2e5] rounded-2xl border border-amber-300 text-center space-y-2">
              <History className="w-8 h-8 text-[#244f17] mx-auto" />
              <h3 className="font-bold text-gray-900">{isUrdu ? '1957 سے قائم شدہ' : 'Since 1957 Legacy'}</h3>
              <p className="text-[11px] text-gray-600">
                {isUrdu ? '1957 سے خلوص اور شفا کا سفر' : 'Continuous service since 1957.'}
              </p>
            </div>

            <div className="p-4 bg-[#f8f2e5] rounded-2xl border border-amber-300 text-center space-y-2">
              <ShieldCheck className="w-8 h-8 text-[#244f17] mx-auto" />
              <h3 className="font-bold text-gray-900">{isUrdu ? '100% قدرتی اجزاء' : '100% Natural Organic'}</h3>
              <p className="text-[11px] text-gray-600">
                {isUrdu ? 'خالص بیری شہد اور جڑی بوٹیاں' : 'Wild Sidr honey and organic herbs.'}
              </p>
            </div>

            <div className="p-4 bg-[#f8f2e5] rounded-2xl border border-amber-300 text-center space-y-2">
              <Award className="w-8 h-8 text-[#244f17] mx-auto" />
              <h3 className="font-bold text-gray-900">{isUrdu ? 'مستند حکماء' : 'Certified Physicians'}</h3>
              <p className="text-[11px] text-gray-600">
                {isUrdu ? 'حکیم محمد طاہر یاسین کے طبی بیانات' : 'Supervised by Hakeem Muhammad Tahir Yaseen.'}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
