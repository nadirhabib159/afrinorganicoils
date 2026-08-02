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
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#244f17] text-white py-12 px-4 sm:px-8 border-b-4 border-[#e1ad24] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center mx-auto shadow-md">
            <Stethoscope className="w-9 h-9" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
            {isUrdu ? 'حکیم محمد طاہر یاسین سے طبی مشورہ' : 'Consultation with Hakeem Muhammad Tahir Yaseen'}
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base font-medium">
            {isUrdu
              ? 'یٰسین دواخانہ دنیا پور میں آن لائن یا بالمشافہ طبی معائنہ کے لیے اپنا وقت بک کریں۔'
              : 'Book your online or in-person Qanoon Mufrad Azaa medical consultation at Yaseen Dawa Khana Dunyapur.'}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-2xl space-y-6">
          
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-20 h-20 text-[#244f17] mx-auto" />
              <h2 className="text-2xl font-serif font-bold text-gray-900">
                {isUrdu ? 'اپائنٹمنٹ کی درخواست موصول ہو گئی!' : 'Appointment Submitted Successfully!'}
              </h2>
              <p className="text-gray-600 text-xs">
                {isUrdu ? 'آپ کا ٹوکن نمبر ہے:' : 'Your Token Appointment Reference Number is:'}{' '}
                <span className="font-bold text-[#244f17]">{appointmentNum}</span>
              </p>
              <p className="text-xs text-gray-500">
                {isUrdu ? 'ہمارا عملہ جلد آپ سے واٹس ایپ یا کال پر رابطہ کرے گا۔' : 'Our clinical staff will confirm your consultation time shortly.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#244f17] text-white px-6 py-2.5 rounded-xl font-bold text-xs"
              >
                {isUrdu ? 'نئی اپائنٹمنٹ بک کریں' : 'Book Another Appointment'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs font-sans">
              <div className="border-b pb-3 text-center">
                <h3 className="text-base font-serif font-extrabold text-gray-900">
                  {isUrdu ? 'مریض کی معلومات' : 'Patient Information'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? '* مریض کا مکمل نام' : '* Patient Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isUrdu ? 'مثال: احمد حسن' : 'e.g., Ahmad Hassan'}
                    value={form.patient_name}
                    onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#244f17]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? '* موبائل فون نمبر' : '* Mobile Phone'}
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? 'عمر' : 'Age'}
                  </label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? 'شہر' : 'City'}
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">
                    {isUrdu ? 'پسندیدہ تاریخ' : 'Preferred Date'}
                  </label>
                  <input
                    type="date"
                    value={form.preferred_date}
                    onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                    className="w-full p-3 border rounded-xl font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  {isUrdu ? 'طریقہ معائنہ (Consultation Mode)' : 'Consultation Mode'}
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full p-3 border rounded-xl font-bold bg-gray-50 focus:outline-none focus:border-[#244f17]"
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
                <label className="font-bold text-gray-700 block mb-1">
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
                  className="w-full p-3 border rounded-xl font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#244f17] hover:bg-[#456f1c] text-amber-300 py-4 rounded-2xl font-serif font-extrabold text-sm shadow-xl cursor-pointer transition-all"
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
