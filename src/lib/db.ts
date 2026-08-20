import { cache } from 'react';
import { supabaseAdmin, supabase } from '@/lib/supabase';
import { Product, Category, Practitioner, FAQ, BlogPost, Book } from '@/types/database';

export const getCategories = cache(async (): Promise<Category[]> => {
  try {
    const { data, error } = await supabaseAdmin
      .from('categories')
      .select('id, name_en, name_ur, slug_en, slug_ur, image_url, display_order')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      const fallback = await supabase
        .from('categories')
        .select('id, name_en, name_ur, slug_en, slug_ur, image_url, display_order');
      return (fallback.data as Category[]) || [];
    }

    return data as Category[];
  } catch (e) {
    console.error('Error fetching categories:', e);
    return [];
  }
});

export const getProducts = cache(async (options?: {
  categorySlug?: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  limit?: number;
  search?: string;
}): Promise<Product[]> => {
  try {
    let query = supabaseAdmin
      .from('products')
      .select('id, sku, name_en, name_ur, slug_en, slug_ur, category_slug, regular_price, sale_price, stock_quantity, status, stock_status, image_url, gallery_urls, short_description_en, short_description_ur, is_featured, is_bestseller, is_new_arrival, variants')
      .neq('status', 'archived')
      .order('created_at', { ascending: false });

    if (options?.categorySlug && options.categorySlug !== 'all') {
      query = query.or(`category_slug.eq.${options.categorySlug},slug_en.eq.${options.categorySlug}`);
    }

    if (options?.search) {
      query = query.or(`name_en.ilike.%${options.search}%,name_ur.ilike.%${options.search}%,sku.ilike.%${options.search}%`);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      let fallbackQuery = supabase
        .from('products')
        .select('id, sku, name_en, name_ur, slug_en, slug_ur, category_slug, regular_price, sale_price, stock_quantity, status, stock_status, image_url, gallery_urls, short_description_en, short_description_ur, is_featured, is_bestseller, is_new_arrival, variants')
        .limit(options?.limit || 12);

      const fallback = await fallbackQuery;
      let result = (fallback.data as Product[]) || [];
      if (options?.search) {
        const s = options.search.toLowerCase();
        result = result.filter(p => 
          p.name_en?.toLowerCase().includes(s) || 
          p.name_ur?.toLowerCase().includes(s) || 
          p.sku?.toLowerCase().includes(s)
        );
      }
      return result;
    }

    return data as Product[];
  } catch (e) {
    console.error('Error fetching products:', e);
    return [];
  }
});

export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  try {
    const decoded = decodeURIComponent(slug).toLowerCase();
    const { data } = await supabaseAdmin
      .from('products')
      .select('*')
      .or(`slug_en.eq.${decoded},slug_ur.eq.${decoded},id.eq.${slug}`)
      .maybeSingle();

    if (data) return data as Product;

    const { data: fallbackData } = await supabase
      .from('products')
      .select('*')
      .or(`slug_en.eq.${decoded},slug_ur.eq.${decoded},id.eq.${slug}`)
      .maybeSingle();

    return (fallbackData as Product) || null;
  } catch (e) {
    console.error('Error fetching product by slug:', e);
    return null;
  }
});

export const getBooks = cache(async (): Promise<Book[]> => {
  try {
    const { data, error } = await supabaseAdmin
      .from('books')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      const fallback = await supabase.from('books').select('*');
      return (fallback.data as Book[]) || [];
    }

    return data as Book[];
  } catch (e) {
    console.error('Error fetching books:', e);
    return [];
  }
});

export const getPractitioners = cache(async (): Promise<Practitioner[]> => {
  try {
    const { data, error } = await supabaseAdmin
      .from('practitioners')
      .select('*')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      const fallback = await supabase.from('practitioners').select('*');
      return (fallback.data as Practitioner[]) || [];
    }

    return data as Practitioner[];
  } catch (e) {
    console.error('Error fetching practitioners:', e);
    return [];
  }
});

export const getFAQs = cache(async (): Promise<FAQ[]> => {
  try {
    const { data, error } = await supabaseAdmin
      .from('faqs')
      .select('*')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      const fallback = await supabase.from('faqs').select('*');
      return (fallback.data as FAQ[]) || [];
    }

    return data as FAQ[];
  } catch (e) {
    console.error('Error fetching FAQs:', e);
    return [];
  }
});

export const DEFAULT_DISTRIBUTORS = [
  {
    id: 'dist-1',
    city: 'Okara',
    name_en: 'Afrin Organic Oils Main Manufactory & Headquarters',
    name_ur: 'آفرین آرگینک آئلز مرکزی فیکٹری اور ہیڈ آفس',
    contact_person: 'Mian Habib Ur Rehman (Manager)',
    phone: '0307-7771368',
    address_en: 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan',
    address_ur: 'پلاٹ نمبر D-108، سویل ایریا کینٹ، اوکاڑہ، پنجاب',
    is_hub: true,
    display_order: 1
  },
  {
    id: 'dist-2',
    city: 'Lahore',
    name_en: 'Lahore Central Wholesale & Trader Hub',
    name_ur: 'لاہور سنٹرل ہول سیل اینڈ ٹریڈر ہب',
    contact_person: 'Chaudhry Usman Traders',
    phone: '0300-4567891',
    address_en: 'Shop 42, Organic Market, Shah Alam Market / Gulberg III, Lahore',
    address_ur: 'دکان 42، آرگینک مارکیٹ، شاہ عالم مارکیٹ / گلبرگ 3، لاہور',
    is_hub: false,
    display_order: 2
  },
  {
    id: 'dist-3',
    city: 'Karachi',
    name_en: 'Karachi South Distribution Depot',
    name_ur: 'کراچی ساؤتھ ڈسٹری بیوشن ڈیپو',
    contact_person: 'Tariq Commercial Traders',
    phone: '0333-2198765',
    address_en: 'Jodia Bazaar / Tariq Road Wholesale Organic Block, Karachi',
    address_ur: 'جوڑیا بازار / طارق روڈ ہول سیل آرگینک بلاک، کراچی',
    is_hub: false,
    display_order: 3
  },
  {
    id: 'dist-4',
    city: 'Islamabad',
    name_en: 'Islamabad Capital Organic Hub',
    name_ur: 'اسلام آباد کیپیٹل آرگینک ہب',
    contact_person: 'Rawal Botanical Center',
    phone: '0312-5544332',
    address_en: 'F-7 Markaz & Commercial Market Rawalpindi',
    address_ur: 'F-7 مرکز اور کمرشل مارکیٹ راولپنڈی',
    is_hub: false,
    display_order: 4
  }
];

export const getDistributors = cache(async (): Promise<any[]> => {
  try {
    const { data, error } = await supabaseAdmin
      .from('distributors')
      .select('*')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      const fallback = await supabase.from('distributors').select('*').order('display_order', { ascending: true });
      if (fallback.data && fallback.data.length > 0) return fallback.data;
      return DEFAULT_DISTRIBUTORS;
    }

    return data;
  } catch (e) {
    console.error('Error fetching distributors:', e);
    return DEFAULT_DISTRIBUTORS;
  }
});
