'use client';

import React, { useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Mail, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export const NewsletterStrip: React.FC = () => {
  const { locale, t } = useLocale();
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
    <section className="py-12 px-4 sm:px-8 bg-white">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#244f17] to-[#456f1c] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6 border-2 border-[#e1ad24]">
        
        {/* Subtle Glow Background */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#e1ad24]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-3 relative z-10">
          <div className="w-12 h-12 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center mx-auto shadow-md">
            <Mail className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-300">
            {t('newsletter_title')}
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100">
            {locale === 'ur'
              ? 'گھر بیٹھے یونانی علاج کی جدید ترین معلومات اور رعایت حاصل کرنے کے لیے اپنا ای میل درج کریں۔'
              : 'Join our mailing list to receive authentic Unani wellness tips, herbal remedy guides, and seasonal discounts.'
            }
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-900/80 text-amber-300 p-4 rounded-xl max-w-md mx-auto flex items-center justify-center gap-2 font-bold text-sm border border-amber-400">
            <CheckCircle2 className="w-5 h-5 text-amber-400" />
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
              className="flex-1 py-3 px-4 rounded-xl text-gray-900 text-sm focus:outline-none bg-white placeholder-gray-400 shadow-inner"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#e1ad24] hover:bg-amber-400 text-emerald-950 font-extrabold px-6 py-3 rounded-xl text-sm shadow transition-colors cursor-pointer shrink-0 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : t('subscribe')}
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
