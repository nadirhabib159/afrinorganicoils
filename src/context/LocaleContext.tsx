'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Locale = 'en' | 'ur';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<string, Record<Locale, string>> = {
  // Navigation & General
  site_title: { en: 'Yaseen Dawa Khana Dunyapur', ur: 'یٰسین دواخانہ دنیا پور' },
  guarantee: { en: '100% Pure Qanoon Mufrad Azaa Remedies', ur: '100% خالص قدرتی قانون مفرد اعضاء ادویات' },
  browse_categories: { en: 'Browse Categories', ur: 'تمام شعبہ جات' },
  search_placeholder: { en: 'Search Qanoon Mufrad Azaa medicines, books, health tonics...', ur: 'ادویات، کتب، یا نسخہ جات تلاش کریں...' },
  nav_home: { en: 'Home', ur: 'صفحہ اول' },
  nav_shop: { en: 'Shop Remedies', ur: 'طبی نسخہ جات' },
  nav_books: { en: 'Hikmat Books', ur: 'کتبِ حکمت' },
  nav_consultation: { en: 'Medical Consultation', ur: 'طبی مشورہ / کلینک' },
  nav_blogs: { en: 'Health Blogs', ur: 'صحت کے بلاگز' },
  nav_videos: { en: 'Video Lectures', ur: 'ویڈیو لیکچرز' },
  nav_about: { en: 'About Us', ur: 'ہمارے بارے میں' },
  nav_contact: { en: 'Contact Us', ur: 'رابطہ کریں' },
  nav_faq: { en: 'FAQs', ur: 'سوال و جواب' },

  // Hero Section
  hero_title: { en: 'Yaseen Dawa Khana Dunyapur', ur: 'یٰسین دواخانہ دنیا پور' },
  hero_subtitle: { en: '100% Pure Qanoon Mufrad Azaa Herbal Remedies & Prescriptions Since 1957', ur: '1957 سے قائم شدہ 100% خالص قانون مفرد اعضاء ادویات و مجربات' },
  hero_cta_shop: { en: 'Explore All Remedies', ur: 'خالص ادویات دیکھیں' },
  hero_cta_consult: { en: 'Book Clinic Appointment', ur: 'حکیم صاحب سے مشورہ کریں' },
  contact_hakeem: { en: 'Contact Hakeem', ur: 'حکیم صاحب سے رابطہ کریں' },
  explore_books: { en: 'Explore Books', ur: 'کتبِ حکمت دیکھیں' },
  purity_comparison: { en: 'Qanoon Mufrad Azaa vs Commercial Substitutes', ur: 'خالص قانون مفرد اعضاء بمقابلہ عام کیمیائی مصنوعات' },
  purity_subtitle: { en: 'Discover how 100% natural Qanoon Mufrad Azaa formulations compare against artificial commercial substitutes.', ur: 'جانئے کہ 100% خالص قانون مفرد اعضاء ادویات اور بازار کی کیمیائی ادویات میں کیا بنیادی فرق ہے۔' },

  // Buttons & Labels
  add_to_cart: { en: 'Add to Cart', ur: 'کارٹ میں شامل کریں' },
  buy_now: { en: 'Buy Now', ur: 'ابھی خریدیں' },
  view_details: { en: 'View Details', ur: 'تفصیلات دیکھیں' },
  quick_view: { en: 'Quick View', ur: 'فوری معائنہ' },
  in_stock: { en: 'In Stock', ur: 'دستیاب ہے' },
  out_of_stock: { en: 'Out of Stock', ur: 'ختم ہو چکا ہے' },
  best_sellers: { en: 'Best Sellers', ur: 'مقبول ترین ادویات' },
  what_customers_say: { en: 'What Our Customers Say', ur: 'ہمارے صارفین کی رائے' },
  newsletter_title: { en: 'Subscribe To Our Newsletter', ur: 'نیوز لیٹر کی رکنیت حاصل کریں' },
  hot: { en: 'HOT', ur: 'مقبول' },
  sale: { en: 'SALE', ur: 'سیل' },

  // Consultation Page
  consult_page_title: { en: 'Online Qanoon Mufrad Azaa Medical Consultation', ur: 'آن لائن طبی مشورہ و دواخانہ اپائنٹمنٹ' },
  consult_page_desc: { en: 'Fill out patient medical concerns below to consult directly with Hakeem Muhammad Tahir Yaseen.', ur: 'براہِ راست حکیم صاحب سے طبی مشورہ یا دواخانہ میں معائنہ کے لیے نیچے فارم پر کریں۔' },

  // Books Page
  books_page_title: { en: 'Hikmat Literature & Biaz-e-Sulemani Books', ur: 'کتبِ حکمت و بیاضِ سلیمانی نایاب نسخہ جات' },
  books_page_desc: { en: 'Authentic classical Qanoon Mufrad Azaa literature containing thousands of tested medical prescriptions.', ur: 'قانون مفرد اعضاء کے نادر و نایاب مجربات اور نسخہ جات پر مشتمل مستند کتب حاصل کریں۔' },

  // Blogs & Videos Pages
  blogs_page_title: { en: 'Qanoon Mufrad Azaa Health Blogs & Medical Articles', ur: 'صحت کے بلاگز و طبی مضامین' },
  videos_page_title: { en: 'Qanoon Mufrad Azaa Video Lectures & Guidance', ur: 'قانون مفرد اعضاء ویڈیو لیکچرز و رہنما ویڈیوز' },
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // DEFAULT INITIAL STATE IS STRICTLY ENGLISH 'en'!
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('yaseen_locale') as Locale;
    if (saved === 'ur' || saved === 'en') {
      setLocaleState(saved);
      document.documentElement.lang = saved;
      document.documentElement.dir = saved === 'ur' ? 'rtl' : 'ltr';
    } else {
      // Default for new visitors is ENGLISH ('en')
      setLocaleState('en');
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('yaseen_locale', newLocale);
    document.documentElement.lang = newLocale;
    document.documentElement.dir = newLocale === 'ur' ? 'rtl' : 'ltr';
  };

  const t = (key: string): string => {
    if (translations[key] && translations[key][locale]) {
      return translations[key][locale];
    }
    return key;
  };

  const dir = locale === 'ur' ? 'rtl' : 'ltr';

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, dir }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
