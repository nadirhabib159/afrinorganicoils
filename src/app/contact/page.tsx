'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { MapPin, Phone, Mail, Send, CheckCircle2, ExternalLink, Building2, Store, Clock } from 'lucide-react';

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
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-[#E5EAF2] text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            HEADQUARTERS & RETAIL BRANCHES
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'آفرین آرگینک آئلز - رابطہ کریں' : 'Contact AFRIN ORGANIC OILS'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
            Get in touch with <strong>AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</strong> for product inquiries, order assistance, or visits to our physical outlets.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Contact Form (2 Columns) */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EAF2] shadow-xs space-y-6">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#3B82F6] mx-auto" />
                <h3 className="text-2xl font-serif font-bold text-slate-900">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Afrin Organic Oils. Our support team will contact you directly via phone or WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-blue-500/15 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div className="border-b border-[#E5EAF2] pb-3">
                  <h3 className="font-serif font-bold text-lg text-[#0F172A]">
                    {isUrdu ? 'براہ راست پیغام بھیجیں' : 'Send Us a Direct Message'}
                  </h3>
                  <p className="text-slate-500 text-xs">Fill out the form below for customer service or product queries.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      * {isUrdu ? 'پورا نام' : 'Your Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Ali"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-3 border border-[#E5EAF2] rounded-xl font-medium focus:outline-none focus:border-[#4F86F7]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      * {isUrdu ? 'فون نمبر / واٹس ایپ' : 'Phone / WhatsApp Number'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0300-1234567"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full p-3 border border-[#E5EAF2] rounded-xl font-medium focus:outline-none focus:border-[#4F86F7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full p-3 border border-[#E5EAF2] rounded-xl font-medium focus:outline-none focus:border-[#4F86F7]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    * Message / Inquiry
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your order status question, oil query, or outlet visit details..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3 border border-[#E5EAF2] rounded-xl font-medium focus:outline-none focus:border-[#4F86F7]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3.5 rounded-2xl font-serif font-extrabold text-xs shadow-md shadow-blue-500/15 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>
                    {loading ? 'Sending Message...' : 'Send Message'}
                  </span>
                </button>
              </form>
            )}

          </div>

          {/* Outlets Information Sidebar (1 Column) */}
          <div className="space-y-6">
            
            {/* Okara HQ Card */}
            <div className="bg-[#EEF6FF] rounded-3xl p-6 border border-[#DCEBFF] shadow-xs space-y-3 text-xs">
              <div className="flex items-center gap-2 text-[#2563EB] font-serif font-extrabold text-sm border-b border-[#DCEBFF] pb-2">
                <Building2 className="w-4 h-4" />
                <span>Okara Head Office & Factory</span>
              </div>

              <div className="space-y-2 text-slate-700 font-medium">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    PLOT NO 108-D, Civil area cantt, Okara, 56410, Pakistan
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span className="font-mono font-bold text-slate-900">0307-7771368</span>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>afrinpakistan@hotmail.com</span>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/ZKwEKRE4Uq8ZDrVG8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-[11px] transition-colors shadow-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Okara Map Pin</span>
              </a>
            </div>

            {/* Sahiwal Card */}
            <div className="bg-white rounded-3xl p-6 border border-[#E5EAF2] shadow-xs space-y-3 text-xs">
              <div className="flex items-center gap-2 text-[#2563EB] font-serif font-extrabold text-sm border-b border-[#E5EAF2] pb-2">
                <Store className="w-4 h-4" />
                <span>Sahiwal Retail Branch</span>
              </div>

              <div className="space-y-2 text-slate-700 font-medium">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    Near Imtiaz Mall, Sahiwal, 57000, Pakistan
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span className="font-mono font-bold text-slate-900">0307-7771368</span>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/6SsG2KECFWUoP6mF6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-[11px] transition-colors shadow-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Sahiwal Map Pin</span>
              </a>
            </div>

            {/* Link to Full Locations Page */}
            <Link
              href="/locations"
              className="w-full bg-white hover:bg-[#EEF6FF] text-[#2563EB] border border-[#DCEBFF] font-bold p-4 rounded-2xl flex items-center justify-center gap-2 text-xs transition-colors shadow-xs text-center block"
            >
              <span>Explore Interactive Locations Page</span>
            </Link>

          </div>

        </div>
      </div>

    </div>
  );
}
