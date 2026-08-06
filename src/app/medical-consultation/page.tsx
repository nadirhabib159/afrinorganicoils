'use client';

import React, { useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Stethoscope, Calendar, Clock, CheckCircle2, MapPin, Video, Phone, ShieldCheck } from 'lucide-react';

export default function MedicalConsultationPage() {
  const { locale, t } = useLocale();

  const [form, setForm] = useState({
    patient_name: '',
    phone: '',
    email: '',
    age: '35',
    city: 'Dunyapur',
    preferred_date: new Date().toISOString().split('T')[0],
    mode: 'In-Person Clinic (Main Bazar Dunyapur)',
    main_concern: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [appointmentNum, setAppointmentNum] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/storefront/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setAppointmentNum(data.appointment_number);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#EAF3FF] text-blue-600 border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
            <Stethoscope className="w-9 h-9" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'مجرباتِ حکمت و آن لائن کلینک' : 'Traditional Hikmat & Medical Consultation'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
            {isUrdu 
              ? 'قانون مفرد اعضاء کی سائنسی بصیرت اور ہربل ادویات کے ذریعے مستقل شفا کے لیے اپنے وقت کی بکنگ کروائیں۔'
              : 'Book an online or in-person consultation with senior Qanoon Mufrad Azaa physicians for personalized herbal oil remedies.'
            }
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-2xl space-y-6">
          
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-20 h-20 text-blue-600 mx-auto" />
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                {isUrdu ? 'اپائنٹمنٹ کی درخواست موصول ہو گئی!' : 'Appointment Submitted Successfully!'}
              </h2>
              <p className="text-slate-600 text-xs">
                {isUrdu ? 'آپ کا ٹوکن نمبر ہے:' : 'Your Token Appointment Reference Number is:'}{' '}
                <span className="font-bold text-blue-600">{appointmentNum}</span>
              </p>
              <p className="text-xs text-slate-500">
                {isUrdu ? 'ہمارا عملہ جلد آپ سے واٹس ایپ یا کال پر رابطہ کرے گا۔' : 'Our clinical staff will confirm your consultation time shortly.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-blue-500/15"
              >
                {isUrdu ? 'نئی اپائنٹمنٹ بک کریں' : 'Book Another Appointment'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs font-sans">
              <div className="border-b border-[#E5EAF2] pb-3 text-center">
                <h3 className="text-base font-serif font-extrabold text-[#0F172A]">
                  {isUrdu ? 'مریض کی معلومات' : 'Patient Information'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {isUrdu ? '* مریض کا مکمل نام' : '* Patient Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isUrdu ? 'مثال: احمد حسن' : 'e.g., Ahmad Hassan'}
                    value={form.patient_name}
                    onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {isUrdu ? '* موبائل فون نمبر' : '* Mobile Phone'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="03001234567"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {isUrdu ? 'عمر' : 'Age'}
                  </label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {isUrdu ? 'شہر' : 'City'}
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {isUrdu ? 'پسندیدہ تاریخ' : 'Preferred Date'}
                  </label>
                  <input
                    type="date"
                    value={form.preferred_date}
                    onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {isUrdu ? 'طریقہ معائنہ (Consultation Mode)' : 'Consultation Mode'}
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full p-3 border border-slate-300 rounded-xl font-bold bg-slate-50 focus:outline-none focus:border-blue-600 text-slate-900"
                >
                  <option value="In-Person Clinic (Main Bazar Dunyapur)">
                    {isUrdu ? 'بالمشافہ کلینک معائنہ (مین بازار دنیا پور)' : 'In-Person Clinic (Main Bazar Dunyapur)'}
                  </option>
                  <option value="Online Video Call Consultation">
                    {isUrdu ? 'آن لائن واٹس ایپ ویڈیو کلینک' : 'Online Video Call Consultation'}
                  </option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {isUrdu ? '* اصلی طبی شکایت / بیماری کی تفصیل' : '* Main Health Concern / Disease Details'}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    isUrdu
                      ? 'بیماری کی علامات، عرصہ اور موجودہ پرہیز یا ادویات کی تفصیل بیان کریں...'
                      : 'Describe symptoms, duration of problem, or current medications...'
                  }
                  value={form.main_concern}
                  onChange={(e) => setForm({ ...form, main_concern: e.target.value })}
                  className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-4 rounded-2xl font-serif font-extrabold text-sm shadow-md shadow-blue-500/15 cursor-pointer transition-all"
              >
                {loading
                  ? (isUrdu ? 'درخواست جمع ہو رہی ہے...' : 'Submitting Request...')
                  : (isUrdu ? 'طبی مشورہ کے لیے درخواست جمع کریں' : 'Submit Appointment Request')}
              </button>
            </form>
          )}

        </div>
      </div>

    </div>
  );
}
