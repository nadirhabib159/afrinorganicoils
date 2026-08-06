'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  const { settings } = useSettings();
  const rawNum = settings.whatsapp_number || '923077771368';
  const cleanNum = rawNum.replace(/[^0-9]/g, '');

  return (
    <a
      href={`https://wa.me/${cleanNum}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 group cursor-pointer border-2 border-white notranslate"
      translate="no"
      title="Chat with Afrin Organic Oils Wholesale Helpline on WhatsApp (0307-7771368)"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 sm:w-8 h-8 fill-current" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
        WhatsApp: 0307-7771368
      </span>
    </a>
  );
}
