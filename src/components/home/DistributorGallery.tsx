'use client';

import React, { useState } from 'react';
import { Play, MapPin, Phone, ShieldCheck, CheckCircle2, Building2, Truck } from 'lucide-react';

export const DistributorGallery: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos = [
    {
      title: 'Afrin Oils Cold-Pressed Extraction & Bottle Packaging Unit',
      src: '/media_ref_data/WhatsApp Video 2026-07-31 at 7.53.32 PM.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      duration: '0:45'
    },
    {
      title: 'Okara Manufactory Warehouse & Wholesale Dispatch',
      src: '/media_ref_data/WhatsApp Video 2026-07-31 at 7.53.37 PM.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80',
      duration: '0:38'
    },
    {
      title: 'Regional Trade Hubs Supply Chain Inspection',
      src: '/media_ref_data/WhatsApp Video 2026-07-31 at 7.53.40 PM.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
      duration: '0:52'
    }
  ];

  const hubs = [
    { city: 'Okara Cantt', role: 'Main Manufactory & HQ', phone: '0307-7771368', isMain: true },
    { city: 'Lahore', role: 'Shah Alam Wholesale Depot', phone: '0307-7771368', isMain: false },
    { city: 'Karachi', role: 'Jodia Bazaar Trade Hub', phone: '0307-7771368', isMain: false },
    { city: 'Islamabad', role: 'Capital Wholesale Center', phone: '0307-7771368', isMain: false },
  ];

  return (
    <section className="bg-[#FAF6EF] py-14 px-4 sm:px-8 border-b border-[#C07A46]/20 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="bg-[#2E4F3E] text-[#D4A373] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            AUTHORIZATION & FACTORY PROOF
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-[#1E3A2B]">
            Distributor & Traders Network Across Pakistan
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Afrin Organic Oils (SMC-Private) Limited supplies genuine cold-pressed oils to retail stores, herbal shops, and wholesale distributors in Okara, Lahore, Karachi & Islamabad.
          </p>
        </div>

        {/* Video Proof Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {videos.map((vid, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-[#2E4F3E]/15 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative aspect-video bg-black flex items-center justify-center">
                {activeVideo === vid.src ? (
                  <video 
                    src={vid.src} 
                    controls 
                    autoPlay 
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <>
                    <img 
                      src={vid.thumbnail} 
                      alt={vid.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                    />
                    <button 
                      onClick={() => setActiveVideo(vid.src)}
                      className="absolute w-14 h-14 bg-[#C07A46] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-amber-600 hover:scale-110 transition-all cursor-pointer"
                    >
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </button>
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                      {vid.duration}
                    </span>
                  </>
                )}
              </div>
              <div className="p-4 space-y-2">
                <h4 className="font-serif font-bold text-sm text-[#1E3A2B] leading-snug">
                  {vid.title}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-gray-500 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C07A46]" />
                  <span>Verified Factory Production Footage</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Distributor Cities Banner */}
        <div className="bg-[#1E3A2B] text-white p-6 sm:p-8 rounded-3xl border-2 border-[#C07A46]/40 shadow-xl grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
          <div className="lg:col-span-1 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase">
              <Building2 className="w-4 h-4 text-[#C07A46]" />
              <span>Regional Trade Outlets</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAF6EF]">
              Become an Authorized Distributor
            </h3>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Join our growing network of certified stockists and traders across Pakistan.
            </p>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {hubs.map((hub, idx) => (
              <div 
                key={idx} 
                className={`p-3.5 rounded-xl border transition-all ${
                  hub.isMain 
                    ? 'bg-[#C07A46] text-white border-amber-300' 
                    : 'bg-[#2E4F3E] text-white border-emerald-700/60'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{hub.city}</span>
                </div>
                <div className="text-[10px] text-emerald-100/90 mt-1 line-clamp-1">
                  {hub.role}
                </div>
                <a 
                  href={`tel:${hub.phone}`}
                  className="mt-2 block text-[10px] font-mono font-bold text-amber-200 hover:underline"
                >
                  📞 {hub.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
