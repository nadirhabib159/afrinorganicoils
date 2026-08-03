'use client';

import React, { useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Mail, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export const NewsletterStrip: React.FC = () => {
  const { locale } = useLocale();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      await supabase.from('newsletter_subscribers').insert([{ email }]);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-8 bg-[#FAF6EF] notranslate" translate="no">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#1E3A2B] to-[#2E4F3E] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6 border-2 border-[#C07A46]">
        
        {/* Glow Background Accent */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C07A46]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-3 relative z-10">
          <div className="w-12 h-12 rounded-full bg-[#C07A46] text-white flex items-center justify-center mx-auto shadow-md">
            <Mail className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF6EF]">
            {locale === 'ur' ? 'آفرین آرگینک نیوز لیٹر سبسکرائب کریں' : 'Subscribe To Our Newsletter'}
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-medium">
            {locale === 'ur'
              ? 'اوکاڑہ فیکٹری کی طرف سے 100% خالص آرگینک آئلز، ڈسکاؤنٹ افرز اور سکن کیئر کی تجاویز کے لیے اپنا ای میل درج کریں۔'
              : 'Subscribe to receive organic cold-pressed oil care guides, seasonal harvest discounts, and botanical skincare tips directly from our Okara manufactory.'
            }
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#1E3A2B] text-[#D4A373] p-4 rounded-xl max-w-md mx-auto flex items-center justify-center gap-2 font-bold text-sm border border-[#C07A46]">
            <CheckCircle2 className="w-5 h-5 text-[#C07A46]" />
            <span>{locale === 'ur' ? 'شکریہ! آپ کامیابی کے ساتھ سبسکرائب ہو چکے ہیں۔' : 'Thank you! You are now subscribed.'}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 relative z-10">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={locale === 'ur' ? 'اپنا ای میل درج کریں...' : 'Enter your email address...'}
              className="flex-1 py-3 px-4 rounded-xl text-gray-900 text-xs sm:text-sm focus:outline-none bg-white placeholder-gray-400 shadow-inner font-medium"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#C07A46] hover:bg-amber-600 text-white font-serif font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : (locale === 'ur' ? 'سبسکرائب کریں' : 'Subscribe')}
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
