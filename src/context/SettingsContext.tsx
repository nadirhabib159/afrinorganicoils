'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface GeneralSettings {
  company_name: string;
  company_address: string;
  company_phone: string;
  whatsapp_number: string;
  invoice_footer_notes: string;
}

interface SettingsContextType {
  settings: GeneralSettings;
  refetchSettings: () => Promise<void>;
}

const defaultSettings: GeneralSettings = {
  company_name: 'Afrin Organic Oils (SMC-Private) Limited',
  company_address: 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan',
  company_phone: '0307-7771368',
  whatsapp_number: '923077771368',
  invoice_footer_notes: 'Thank you for choosing Afrin Organic Oils. Certified 100% Pure Cold-Pressed Botanical Oils.'
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<GeneralSettings>(defaultSettings);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/data');
      const data = await res.json();
      if (data.success && data.settings) {
        const savedSettings = data.settings.find((s: any) => s.key === 'company_invoice_details');
        if (savedSettings?.value) {
          setSettings(prev => ({
            ...prev,
            ...savedSettings.value
          }));
        }
      }
    } catch (e) {
      console.error('Failed to fetch dynamic settings from API', e);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, refetchSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
