'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  const { settings } = useSettings();
  const whatsappNum = settings.whatsapp_number || '923447014392';

  return (
    <a
      href={`https://wa.me/${whatsappNum}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 group cursor-pointer border-2 border-white"
      title="Chat with Hakeem Nadir Habib on WhatsApp (+92 344 7014392)"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 sm:w-8 h-8 fill-current" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
        Chat on WhatsApp
      </span>
    </a>
  );
}
