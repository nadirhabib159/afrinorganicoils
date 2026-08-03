import type { Metadata } from 'next';
import './globals.css';
import { LocaleProvider } from '@/context/LocaleContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { LayoutWrapper } from '@/components/layout/LayoutWrapper';

export const metadata: Metadata = {
  title: 'Afrin Organic Oils | 100% Pure Cold-Pressed Oils (SMC-Pvt Ltd)',
  description: '100% Pure Cold-Pressed Sweet Almond Oil, Extra Virgin Coconut Oil, Miracle Black Seed Oil, Rose Water Spray & Pure Aloe Vera Gel. Small-batch organic manufacturing in Okara, Pakistan.',
  keywords: ['Afrin Organic Oils', 'Afrin Pakistan', 'Cold Pressed Oils Pakistan', 'Organic Hair Oils', 'Sweet Almond Oil', 'Extra Virgin Coconut Oil', 'Black Seed Oil', 'Okara Cantt'],
  icons: {
    icon: '/afrin-logo.svg',
    shortcut: '/afrin-logo.svg',
    apple: '/afrin-logo.svg'
  },
  openGraph: {
    title: 'Afrin Organic Oils | 100% Pure Cold-Pressed Botanical Oils',
    description: 'Pakistan’s trusted organic oil manufactory. Pure plant-based skincare, hair growth oils, and natural wellness.',
    type: 'website',
    images: ['/afrin-logo.svg']
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth notranslate" translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&display=swap" 
          rel="stylesheet" 
        />
        <link rel="icon" href="/afrin-logo.svg" type="image/svg+xml" />
      </head>
      <body className="bg-[#FAF6EF] text-[#1A201C] min-h-screen flex flex-col antialiased selection:bg-[#C07A46] selection:text-white notranslate" translate="no">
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
