'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Building2, MapPin, ExternalLink, FileText, CheckCircle2, Phone, Mail } from 'lucide-react';

export default function TermsPage() {
  const { locale } = useLocale();
  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-[#E5EAF2] text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
            LEGAL & BUSINESS COMPLIANCE
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'قواعد و ضوابط اور شرائط' : 'Terms & Conditions'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
            Official Terms of Service, Legal Business Verification, and Purchasing Standards for <strong>AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</strong>.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8">
        
        {/* Business Verification Badge Box */}
        <div className="bg-gradient-to-br from-[#EEF6FF] to-white rounded-3xl p-6 sm:p-8 border border-[#DCEBFF] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#DCEBFF] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white rounded-2xl border border-[#DCEBFF] shadow-xs text-[#2563EB]">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif font-extrabold text-slate-900 text-base sm:text-lg">
                  AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED
                </h2>
                <p className="text-xs text-slate-600 font-medium">
                  Registered Single Member Company in Pakistan
                </p>
              </div>
            </div>
            <span className="bg-[#2563EB] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
              Verified Legal Entity
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <a 
              href="https://www.pakistantradeportal.gov.pk/company/afrin-organic-oils-smc-private-limited-2286"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F2F8FF] text-slate-700 hover:text-[#2563EB] p-3 rounded-2xl border border-[#E5EAF2] flex items-center justify-between font-semibold transition-colors shadow-xs group"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>Pakistan Trade Portal Listing</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB]" />
            </a>

            <a 
              href="https://freshdi.com/supplier/Afrin-Organic-Oils-Smc-private-Limited"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F2F8FF] text-slate-700 hover:text-[#2563EB] p-3 rounded-2xl border border-[#E5EAF2] flex items-center justify-between font-semibold transition-colors shadow-xs group"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />
                <span>Fresh Global B2B Profile</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB]" />
            </a>
          </div>
        </div>

        {/* Legal Terms Sections */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5EAF2] shadow-xs space-y-8 text-slate-700 text-xs sm:text-sm leading-relaxed font-sans">
          
          {/* Section 1: Introduction */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#3B82F6]" />
              1. General Terms & Business Scope
            </h3>
            <p>
              Welcome to the official digital platform of <strong>AFRIN ORGANIC OILS (SMC-PRIVATE) LIMITED</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). By accessing our website, purchasing our 100% pure cold-pressed oils, or requesting bulk product deliveries, you agree to be bound by these Terms & Conditions.
            </p>
            <p>
              These terms apply to all visitors, buyers, and wholesale clients across Pakistan and international trade partners requesting cold-pressed botanical oils, essential oils, and herbal wellness products.
            </p>
          </div>

          {/* Section 2: Product Authenticity & Quality */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#3B82F6]" />
              2. 100% Pure Cold-Pressed Quality Guarantee
            </h3>
            <p>
              All oils manufactured by Afrin Organic Oils are extracted using traditional mechanical cold-pressing techniques without chemical solvents (hexane), artificial bleaching, synthetic fragrances, or high-heat degradation.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 font-medium">
              <li>Products are 100% pure plant-derived oil extractions.</li>
              <li>Natural variations in color, aroma, and seed batch consistency are normal characteristics of raw organic cold-pressed oils.</li>
              <li>Always perform a patch test on skin prior to widespread topical use.</li>
            </ul>
          </div>

          {/* Section 3: Ordering & Cash on Delivery (COD) */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-2 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
              3. Order Processing & Nationwide Delivery
            </h3>
            <p>
              We provide Cash on Delivery (COD) and direct bank transfer options for orders delivered throughout Pakistan. Orders are dispatched from our central manufactory unit in Okara Cantt.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 font-medium">
              <li>Order dispatch estimated delivery time: 2 to 4 business days.</li>
              <li>Customers must provide accurate contact numbers and shipping addresses to facilitate seamless rider verification.</li>
              <li>Wholesale or bulk custom packaging inquiries are handled directly via our WhatsApp line (0307-7771368).</li>
            </ul>
          </div>

          {/* Section 4: Physical Location Addresses */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-2 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#3B82F6]" />
              4. Registered Physical Outlets & Locations
            </h3>
            <p>
              Customers and business associates are welcome to visit our physical facilities:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 bg-[#F8FAFC] rounded-2xl border border-[#E5EAF2] space-y-2">
                <span className="font-extrabold text-[#2563EB] block text-xs uppercase tracking-wider">
                  Main Factory & Head Office
                </span>
                <p className="font-bold text-slate-900">Okara Cantt HQ</p>
                <p className="text-xs text-slate-600">
                  PLOT NO 108-D, Civil area cantt, Okara, 56410, Pakistan
                </p>
                <a 
                  href="https://maps.app.goo.gl/ZKwEKRE4Uq8ZDrVG8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-bold text-xs pt-1"
                >
                  <span>Google Maps Pin</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="p-4 bg-[#F8FAFC] rounded-2xl border border-[#E5EAF2] space-y-2">
                <span className="font-extrabold text-[#2563EB] block text-xs uppercase tracking-wider">
                  Regional Retail Branch
                </span>
                <p className="font-bold text-slate-900">Sahiwal Outlet</p>
                <p className="text-xs text-slate-600">
                  Near Imtiaz Mall, Sahiwal, 57000, Pakistan
                </p>
                <a 
                  href="https://maps.app.goo.gl/6SsG2KECFWUoP6mF6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-bold text-xs pt-1"
                >
                  <span>Google Maps Pin</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Section 5: Return & Support Policy */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-xl font-serif font-extrabold text-[#0F172A] border-b border-[#E5EAF2] pb-2">
              5. Returns, Damage Claims & Support
            </h3>
            <p>
              In the rare event of transit damage or wrong item shipment, customers are eligible for free replacement upon submitting photos/videos of the sealed package within 48 hours of receipt.
            </p>
          </div>

          {/* Contact Bar */}
          <div className="pt-4 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-semibold">
            <div className="space-y-1">
              <span className="text-[#0F172A] font-bold block">Need assistance regarding terms or legal trade verification?</span>
              <div className="flex flex-wrap items-center gap-4 text-slate-600">
                <span className="flex items-center gap-1 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#3B82F6]" /> 0307-7771368
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Mail className="w-3.5 h-3.5 text-[#3B82F6]" /> afrinpakistan@hotmail.com
                </span>
              </div>
            </div>

            <Link
              href="/locations"
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-xs"
            >
              View Physical Locations
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
