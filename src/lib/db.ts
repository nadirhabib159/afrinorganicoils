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
