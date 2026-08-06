'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { MapPin, ExternalLink, Phone, Navigation, Clock, ShieldCheck, Building2, Store } from 'lucide-react';

export default function PhysicalLocationsPage() {
  const { locale } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-[#E5EAF2] text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
            PHYSICAL OUTLETS & GOOGLE MAP PINS
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'ہمارے تیار کردہ آؤٹ لیٹس اور سائٹس' : 'Our Physical Outlets & Locations'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
            Visit <strong>AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</strong> physical retail branches and factory hubs in Okara Cantt and Sahiwal.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-10">
        
        {/* Outlets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LOCATION 1: OKARA HQ & FACTORY OUTLET */}
          <div className="bg-white rounded-3xl border border-[#E5EAF2] shadow-xs overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
            
            <div>
              {/* Map Embed Header */}
              <div className="relative w-full h-64 bg-slate-100 border-b border-[#E5EAF2]">
                <iframe
                  title="Afrin Organic Oils Okara Main Outlet Map"
                  src="https://maps.google.com/maps?q=PLOT+NO+108-D+Civil+area+cantt+Okara+56410+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-3 left-3 bg-[#2563EB] text-white px-3 py-1 rounded-full text-[11px] font-bold shadow-md flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Main HQ & Factory Outlet</span>
                </div>
              </div>

              {/* Outlet Info */}
              <div className="p-6 space-y-4 text-xs">
                
                <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF2] pb-3">
                  <div>
                    <h2 className="text-lg font-serif font-extrabold text-[#0F172A]">
                      Okara Cantt Head Office & Manufactory
                    </h2>
                    <p className="text-slate-500 font-medium">AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</p>
                  </div>
                  <span className="bg-[#EEF6FF] text-[#2563EB] border border-[#DCEBFF] text-[10px] font-bold px-2.5 py-1 rounded-lg shrink-0">
                    Okara, Punjab
                  </span>
                </div>

                <div className="space-y-2.5 text-slate-700 font-medium">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Full Physical Address:</span>
                      <p className="text-slate-600 leading-snug">
                        PLOT NO 108-D, Civil area cantt, Okara, 56410, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">Helpline / WhatsApp: </span>
                      <a href="tel:03077771368" className="font-mono font-bold text-[#2563EB] hover:underline">
                        0307-7771368
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">Operating Hours: </span>
                      <span className="text-slate-600">Monday - Saturday (9:00 AM - 8:00 PM)</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* CTA Buttons */}
            <div className="p-6 pt-0 space-y-2">
              <a
                href="https://maps.app.goo.gl/ZKwEKRE4Uq8ZDrVG8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white font-extrabold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-500/15 transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Open Okara Location in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://wa.me/923077771368?text=Hello%20Afrin%20Oils,%20I%20am%20visiting%20your%20Okara%20outlet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F2F8FF] hover:bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors"
              >
                <span>WhatsApp Okara Outlet</span>
              </a>
            </div>

          </div>

          {/* LOCATION 2: SAHIWAL BRANCH OUTLET */}
          <div className="bg-white rounded-3xl border border-[#E5EAF2] shadow-xs overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
            
            <div>
              {/* Map Embed Header */}
              <div className="relative w-full h-64 bg-slate-100 border-b border-[#E5EAF2]">
                <iframe
                  title="Afrin Organic Oils Sahiwal Outlet Map"
                  src="https://maps.google.com/maps?q=near+Imtiaz+Mall+Sahiwal+57000+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-3 left-3 bg-[#3B82F6] text-white px-3 py-1 rounded-full text-[11px] font-bold shadow-md flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5" />
                  <span>Regional Branch Outlet</span>
                </div>
              </div>

              {/* Outlet Info */}
              <div className="p-6 space-y-4 text-xs">
                
                <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF2] pb-3">
                  <div>
                    <h2 className="text-lg font-serif font-extrabold text-[#0F172A]">
                      Sahiwal Branch Outlet
                    </h2>
                    <p className="text-slate-500 font-medium">Retail Store & Customer Pick-up Depot</p>
                  </div>
                  <span className="bg-[#EEF6FF] text-[#2563EB] border border-[#DCEBFF] text-[10px] font-bold px-2.5 py-1 rounded-lg shrink-0">
                    Sahiwal, Punjab
                  </span>
                </div>

                <div className="space-y-2.5 text-slate-700 font-medium">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Full Physical Address:</span>
                      <p className="text-slate-600 leading-snug">
                        Near Imtiaz Mall, Sahiwal, 57000, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">Store Call / WhatsApp: </span>
                      <a href="tel:03077771368" className="font-mono font-bold text-[#2563EB] hover:underline">
                        0307-7771368
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">Operating Hours: </span>
                      <span className="text-slate-600">Monday - Saturday (10:00 AM - 9:00 PM)</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* CTA Buttons */}
            <div className="p-6 pt-0 space-y-2">
              <a
                href="https://maps.app.goo.gl/6SsG2KECFWUoP6mF6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white font-extrabold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-500/15 transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Open Sahiwal Location in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://wa.me/923077771368?text=Hello%20Afrin%20Oils,%20I%20am%20visiting%20your%20Sahiwal%20outlet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F2F8FF] hover:bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors"
              >
                <span>WhatsApp Sahiwal Outlet</span>
              </a>
            </div>

          </div>

        </div>

        {/* Corporate Trust Strip */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#3B82F6] shrink-0" />
            <div>
              <span className="font-bold text-[#0F172A] block">Official Business Registrations</span>
              <span className="text-slate-500 text-[11px]">AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.pakistantradeportal.gov.pk/company/afrin-organic-oils-smc-private-limited-2286"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#EEF6FF] text-[#2563EB] px-3 py-1.5 rounded-xl border border-[#DCEBFF] flex items-center gap-1 hover:underline text-[11px]"
            >
              <span>Pakistan Trade Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://freshdi.com/supplier/Afrin-Organic-Oils-Smc-private-Limited"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#EEF6FF] text-[#2563EB] px-3 py-1.5 rounded-xl border border-[#DCEBFF] flex items-center gap-1 hover:underline text-[11px]"
            >
              <span>Fresh Global B2B Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
