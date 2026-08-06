import { supabase } from '@/lib/supabase';

export const DEFAULT_CATEGORIES = [
  { id: '1', name_en: 'Essential Oils', slug: 'essential-oils' },
  { id: '2', name_en: 'Carrier Oils', slug: 'carrier-oils' },
  { id: '3', name_en: 'Premium Perfume Oils', slug: 'premium-perfume-oils' },
  { id: '4', name_en: 'Spa & Massage Oils', slug: 'spa-massage' },
  { id: '5', name_en: 'Natural Beauty Cosmetics', slug: 'natural-beauty-cosmetics' },
  { id: '6', name_en: 'Ayurvedic Herbal Oils', slug: 'ayurvedic-herbal' },
  { id: '7', name_en: 'Pure Perfumes', slug: 'perfumes' },
  { id: '8', name_en: 'Body Mists & Sprays', slug: 'body-mists' },
  { id: '9', name_en: 'Natural Organic Herbs', slug: 'natural-organic-herbs' },
  { id: '10', name_en: 'Face & Hair Serums', slug: 'serums' },
  { id: '11', name_en: 'Hair & Spa Accessories', slug: 'accessories' }
];

let cachedCategories: any[] | null = null;
let pendingFetchPromise: Promise<any[]> | null = null;

export async function fetchCategoriesClient(): Promise<any[]> {
  if (cachedCategories && cachedCategories.length > 0) {
    return cachedCategories;
  }

  if (pendingFetchPromise) {
    return pendingFetchPromise;
  }

  pendingFetchPromise = (async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        cachedCategories = data;
        return data;
      }

      const res = await fetch('/api/admin/data');
      const apiData = await res.json();
      if (apiData.success && apiData.categories && apiData.categories.length > 0) {
        cachedCategories = apiData.categories;
        return apiData.categories;
      }
    } catch (e) {
      // Fallback
    } finally {
      pendingFetchPromise = null;
    }

    cachedCategories = DEFAULT_CATEGORIES;
    return DEFAULT_CATEGORIES;
  })();

  return pendingFetchPromise;
}
