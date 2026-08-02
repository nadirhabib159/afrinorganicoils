'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { useSettings } from '@/context/SettingsContext';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { locale, t } = useLocale();
  const { settings } = useSettings();
  const isUrdu = locale === 'ur';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/storefront/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#244f17] text-white py-10 px-4 sm:px-8 border-b-4 border-[#e1ad24] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-2">
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
            {isUrdu ? 'یٰسین دواخانہ - رابطہ کریں' : 'Yaseen Dawa Khana - Contact Us'}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm font-medium">
            {isUrdu
              ? 'ہم سے رابطہ کریں۔ ہم آپ کے ہر سوال کا جواب اور فوری کسٹمر سپورٹ فراہم کرتے ہیں۔'
              : 'Get in touch with our medical support team for inquiries, orders, and clinic directions.'}
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Contact Form Card */}
          <div className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-xl space-y-6">
            
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#244f17] mx-auto" />
                <h3 className="text-2xl font-serif font-bold text-gray-900">
                  {isUrdu ? 'پیغام موصول ہو گیا!' : 'Message Sent Successfully!'}
                </h3>
                <p className="text-xs text-gray-600">
                  {isUrdu
                    ? 'آپ کا پیغام ہمارے عملہ تک پہنچ گیا ہے۔ ہم جلد آپ سے رابطہ کریں گے۔'
                    : 'Thank you for reaching out. Our support team will get back to you shortly.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#244f17] text-white px-6 py-2.5 rounded-xl font-bold text-xs"
                >
                  {isUrdu ? 'نیا پیغام بھیجیں' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div className="border-b pb-2 text-right rtl:text-right ltr:text-left">
                  <h3 className="text-base font-serif font-extrabold text-gray-900">
                    {isUrdu ? 'پیغام بھیجیں' : 'Send Us a Message'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      {isUrdu ? '* آپ کا نام' : '* Your Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isUrdu ? 'مثال: اسامہ خان' : 'e.g. Usama Khan'}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#244f17]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      {isUrdu ? '* فون نمبر' : '* Phone Number'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03001234567"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#244f17]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? 'ای میل ایڈریس' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#244f17]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? '* پیغام / سوال' : '* Message / Query'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={
                      isUrdu
                        ? 'اپنا پیغام یا سوال یہاں تحریر کریں...'
                        : 'Write your message, inquiry, or medicine query here...'
                    }
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#244f17]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#244f17] hover:bg-[#456f1c] text-amber-300 py-3.5 rounded-2xl font-serif font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>
                    {loading
                      ? (isUrdu ? 'ارسال ہو رہا ہے...' : 'Sending Message...')
                      : (isUrdu ? 'پیغام بھیجیں' : 'Send Message')}
                  </span>
                </button>
              </form>
            )}

          </div>

          {/* Green Clinic Sidebar Details Card (BOUND TO DYNAMIC SETTINGS!) */}
          <div className="bg-[#1a3c10] text-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl space-y-6 text-xs">
            <h3 className="font-serif font-extrabold text-base text-amber-300 border-b border-emerald-800 pb-2">
              {isUrdu ? 'دواخانہ کی تفصیلات' : 'Clinic Details'}
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e1ad24] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-amber-300 block">{isUrdu ? 'عنوان / پتہ' : 'Address'}</span>
                  <p className="text-emerald-100 leading-snug">
                    {settings.company_address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#e1ad24] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-amber-300 block">{isUrdu ? 'فون و واٹس ایپ' : 'Phone & WhatsApp'}</span>
                  <p className="text-emerald-100 font-mono font-bold">0344-7014392 (Order Helpline)</p>
                  <p className="text-emerald-100 font-mono font-bold">0301-4185965 (Hakeem Tahir Yaseen)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#e1ad24] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-amber-300 block">{isUrdu ? 'ای میل' : 'Email'}</span>
                  <p className="text-emerald-100">info@yaseendawakhana.com</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-emerald-950/60 rounded-2xl border border-emerald-700/50 text-[11px] text-emerald-200">
              <span className="font-bold text-amber-300 block mb-1">
                {isUrdu ? 'کلینک معائنہ کے اوقات:' : 'Clinic Consultation Hours:'}
              </span>
              <p>{isUrdu ? 'صبح 9:00 بجے تا رات 9:00 بجے (روزانہ)' : '09:00 AM to 09:00 PM (Daily)'}</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
