import React from 'react';
import { getFAQs } from '@/lib/db';
import { HelpCircle } from 'lucide-react';

export default async function FAQPage() {
  const faqs = await getFAQs();

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="bg-[#244f17] text-white p-8 rounded-3xl text-center space-y-2 border-b-4 border-[#e1ad24]">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-amber-300">
            عام سوالات و جوابات (Frequently Asked Questions)
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto">
            ادویات کی ڈلیوری، ادائیگی اور استعمال کے متعلق عام سوالات کے جوابات۔
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <h3 className="font-serif font-bold text-base text-[#163c22] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#456f1c] shrink-0" />
                <span>{faq.question_ur}</span>
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed pr-7">
                {faq.answer_ur}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
