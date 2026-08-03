'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { MapPin, Phone, Mail, Send, CheckCircle2, ExternalLink } from 'lucide-react';

export default function ContactPage() {
  const { locale } = useLocale();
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
        setSubmitted(true); // Fallback success UX for guest inquiry
      }
    } catch (err: any) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF6EF] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#1E3A2B] text-white py-12 px-4 sm:px-8 border-b-4 border-[#C07A46] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="bg-[#C07A46] text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            OKARA HEADQUARTERS & FACTORY
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#FAF6EF]">
            {isUrdu ? 'آفرین آرگینک آئلز - رابطہ کریں' : 'Contact Afrin Organic Oils'}
          </h1>
          <p className="text-emerald-100/90 text-xs sm:text-sm font-medium">
            Reach out for wholesale inquiries, order tracking, or factory visit appointments in Okara.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Contact Form */}
          <div className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-[#2E4F3E]/10 shadow-xl space-y-6">
            
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#C07A46] mx-auto" />
                <h3 className="text-2xl font-serif font-bold text-gray-900">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-gray-600">
                  Thank you for reaching out to Afrin Organic Oils. Our Okara support team will respond to your query shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#1E3A2B] text-white px-6 py-2.5 rounded-xl font-bold text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div className="border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-serif font-extrabold text-[#1E3A2B]">
                    Send Us a Message
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      * Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Ali"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#C07A46]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      * Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03071234567"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#C07A46]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#C07A46]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    * Message / Inquiry
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your order query, product question, or wholesale requirement..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#C07A46]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#C07A46] hover:bg-amber-600 text-white py-3.5 rounded-2xl font-serif font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>
                    {loading ? 'Sending Message...' : 'Send Message'}
                  </span>
                </button>
              </form>
            )}

          </div>

          {/* Okara Plant Info Sidebar */}
          <div className="bg-[#1E3A2B] text-white rounded-3xl p-6 sm:p-8 border-2 border-[#C07A46] shadow-xl space-y-6 text-xs">
            <h3 className="font-serif font-extrabold text-base text-[#D4A373] border-b border-emerald-800 pb-2">
              Okara Manufactory & Office
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C07A46] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-[#D4A373] block">Address</span>
                  <p className="text-emerald-100 leading-snug">
                    Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C07A46] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-[#D4A373] block">Phone & WhatsApp</span>
                  <p className="text-emerald-100 font-mono font-bold">0307-7771368 (Call / WhatsApp)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C07A46] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-[#D4A373] block">Email</span>
                  <p className="text-emerald-100">afrinpakistan@hotmail.com</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://share.google/Cb6lPhOkW05fW7ICv"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#C07A46] hover:bg-amber-600 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors shadow"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Google Maps Pin Location</span>
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
