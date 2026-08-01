import type { Metadata } from 'next';
import './globals.css';
import { LocaleProvider } from '@/context/LocaleContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { LayoutWrapper } from '@/components/layout/LayoutWrapper';

export const metadata: Metadata = {
  title: 'Yaseen Dawa Khana Dunyapur | Pure Unani Herbal Medicine & Dawakhana',
  description: '100% Pure Unani Herbal Medicine, Sidr Honey, Majun Shabab Awar, Khamira Marwareed & Classical Hikmat Books. Established since 1929 in Dunyapur, Pakistan.',
  keywords: ['Yaseen Dawa Khana Dunyapur', 'Unani Medicine', 'Dawakhana Dunyapur', 'Sidr Honey', 'Majun Shabab Awar', 'Hikmat Books', 'Hakeem Nadir Habib'],
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>'
  },
  openGraph: {
    title: 'Yaseen Dawa Khana Dunyapur | Pure Unani Herbal Medicine Since 1929',
    description: 'Pakistan’s premier bilingual Unani Dawakhana offering authentic herbal remedies, books, and clinical consultation.',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ur" dir="rtl" className="scroll-smooth notranslate" translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-[#f8f2e5] text-gray-900 min-h-screen flex flex-col antialiased selection:bg-[#e1ad24] selection:text-emerald-950 notranslate" translate="no">
        <LocaleProvider>
          <CartProvider>
            <WishlistProvider>
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
            </WishlistProvider>
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
