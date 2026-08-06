'use client';

import React from 'react';
import { LocaleProvider } from '@/context/LocaleContext';
import { CartProvider } from '@/context/CartContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { InitialSplashLoader } from '@/components/common/InitialSplashLoader';
import { PageNavigationLoader } from '@/components/common/PageNavigationLoader';
import { usePathname } from 'next/navigation';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <LocaleProvider>
      <SettingsProvider>
        <CartProvider>
          <InitialSplashLoader />
          <PageNavigationLoader />
          <div className="flex flex-col min-h-screen">
            {!isAdmin && <Header />}
            <main className="flex-1">{children}</main>
            {!isAdmin && <Footer />}
            {!isAdmin && <FloatingWhatsApp />}
            {!isAdmin && <CartDrawer />}
          </div>
        </CartProvider>
      </SettingsProvider>
    </LocaleProvider>
  );
}
