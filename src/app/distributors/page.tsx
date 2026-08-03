import React from 'react';
import { MapPin, Phone, Mail, CheckCircle, ShieldCheck, Building2, Truck, Star } from 'lucide-react';

export const metadata = {
  title: 'Distributors & Regional Trade Outlets | Afrin Organic Oils',
  description: 'Authorized wholesale stockists, regional distributors, and trading depots for Afrin Organic Oils across Pakistan.',
};

export default function DistributorsPage() {
  const hubs = [
    {
      city: 'Okara Cantt (Headquarters & Manufactory)',
      name: 'Afrin Organic Oils (SMC-Private) Limited Main Plant',
      person: 'Mian Habib Ur Rehman (Operations Manager)',
      phone: '0307-7771368',
      email: 'afrinpakistan@hotmail.com',
      address: 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan',
      googleMap: 'https://share.google/Cb6lPhOkW05fW7ICv',
      isMain: true,
      features: ['Direct Factory Dispatch', 'Bulk Wholesale Supply', '100% Quality Inspected']
    },
    {
      city: 'Lahore Regional Depot',
      name: 'Chaudhry Usman Organic Traders',
      person: 'Chaudhry Usman (Stockist)',
      phone: '0300-4567891',
      email: 'lahore@afrinorganicoils.com',
      address: 'Shop 42, Organic Market, Shah Alam Wholesale Market, Lahore',
      isMain: false,
      features: ['Retail Stockist', 'Same-day City Dispatch']
    },
    {
      city: 'Karachi Wholesale Depot',
      name: 'Tariq Commercial Distribution Hub',
      person: 'Tariq Mahmood (Distribution Head)',
      phone: '0333-2198765',
      email: 'karachi@afrinorganicoils.com',
      address: 'Jodia Bazaar / Tariq Road Wholesale Herbal Block, Karachi',
      isMain: false,
      features: ['Sindh Region Distribution', 'COD Partner Hub']
    },
    {
      city: 'Islamabad & Rawalpindi Hub',
      name: 'Rawal Botanical Trade Center',
      person: 'Malik Zeeshan (Regional Partner)',
      phone: '0312-5544332',
      email: 'islamabad@afrinorganicoils.com',
      address: 'F-7 Markaz & Commercial Market, Rawalpindi / Islamabad',
      isMain: false,
      features: ['Capital Territory Stockist', 'Express Delivery']
    }
  ];

  return (
    <div className="bg-[#FAF6EF] min-h-screen py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="bg-[#2E4F3E] text-[#D4A373] text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider">
            AUTHORIZATION & WHOLESALE NETWORK
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif text-[#1E3A2B]">
            Distributors & Regional Outlets
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
            Afrin Organic Oils operates an extensive supply and distribution network across Pakistan. Explore our certified stockists or apply to become an authorized trade partner.
          </p>
        </div>

        {/* Hubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hubs.map((hub, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-3xl p-6 sm:p-8 border-2 shadow-lg space-y-6 transition-all ${
                hub.isMain ? 'border-[#C07A46] ring-2 ring-[#C07A46]/20' : 'border-[#2E4F3E]/20'
              }`}
            >
              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                    hub.isMain ? 'bg-[#C07A46] text-white' : 'bg-[#2E4F3E] text-[#D4A373]'
                  }`}>
                    {hub.city}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#1E3A2B] mt-2">
                    {hub.name}
                  </h3>
                </div>
                {hub.isMain && (
                  <span className="shrink-0 bg-[#FAF6EF] text-[#C07A46] p-2 rounded-xl border border-[#C07A46]/30 text-xs font-bold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#C07A46]" /> Head Office
                  </span>
                )}
              </div>

              <div className="space-y-3 text-xs text-gray-700 font-medium">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C07A46] shrink-0 mt-0.5" />
                  <span>{hub.address}</span>
                </div>

                <div className="flex items-center gap-2.5 font-mono">
                  <Phone className="w-4 h-4 text-[#C07A46] shrink-0" />
                  <a href={`tel:${hub.phone}`} className="hover:underline font-bold text-[#1E3A2B]">
                    {hub.phone} ({hub.person})
                  </a>
                </div>

                <div className="flex items-center gap-2.5 font-mono">
                  <Mail className="w-4 h-4 text-[#C07A46] shrink-0" />
                  <a href={`mailto:${hub.email}`} className="hover:underline text-gray-600">
                    {hub.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                {hub.features.map((feat, fidx) => (
                  <span key={fidx} className="bg-[#FAF6EF] text-[#2E4F3E] text-[10px] font-bold px-2.5 py-1 rounded-lg border border-[#2E4F3E]/20 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#C07A46]" /> {feat}
                  </span>
                ))}
              </div>

              {hub.googleMap && (
                <a
                  href={hub.googleMap}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#1E3A2B] hover:bg-[#2E4F3E] text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#D4A373]" />
                  <span>View Google Maps Pin Location</span>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Wholesale Application Banner */}
        <div className="bg-[#1E3A2B] text-white p-8 sm:p-12 rounded-3xl border-2 border-[#C07A46] shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-[#C07A46] rounded-full flex items-center justify-center mx-auto text-2xl">
            🏭
          </div>
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#FAF6EF]">
              Apply for Wholesale Distributorship
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed font-medium">
              Are you a shopkeeper, distributor, or online seller in Pakistan? Partner directly with Afrin Organic Oils for bulk rates, custom packaging, and factory margin guarantees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="https://wa.me/923077771368?text=Hello%20Afrin%20Oils,%20I%20want%20to%20apply%20for%20Wholesale%20Distributorship"
              target="_blank"
              rel="noreferrer"
              className="bg-[#C07A46] hover:bg-amber-600 text-white px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <span>Contact Wholesale WhatsApp: 0307-7771368</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
