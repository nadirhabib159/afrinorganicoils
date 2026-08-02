import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, product } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create') {
      const slugEn = product.name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const slugUr = product.name_ur.replace(/\s+/g, '-');

      const { data, error } = await db.from('products').insert([
        {
          sku: product.sku || `IS-${Date.now().toString().slice(-4)}`,
          name_en: product.name_en,
          name_ur: product.name_ur,
          slug_en: slugEn,
          slug_ur: slugUr,
          category_slug: product.category_slug || 'general-wellness',
          regular_price: Number(product.regular_price),
          sale_price: product.sale_price ? Number(product.sale_price) : null,
          stock_quantity: Number(product.stock_quantity || 100),
          image_url: product.image_url,
          gallery_urls: product.gallery_urls || [],
          short_description_en: product.short_description_en,
          short_description_ur: product.short_description_ur,
          description_en: product.short_description_en,
          description_ur: product.short_description_ur,
          benefits_en: product.benefits_en,
          benefits_ur: product.benefits_ur,
          usage_en: product.usage_en,
          usage_ur: product.usage_ur,
          variants: product.enable_variants ? (product.variants || []) : [],
          status: 'published'
        }
      ]).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, product: data });
    }

    if (action === 'update') {
      const { data, error } = await db.from('products').update({
        sku: product.sku,
        name_en: product.name_en,
        name_ur: product.name_ur,
        category_slug: product.category_slug || 'general-wellness',
        regular_price: Number(product.regular_price),
        sale_price: product.sale_price ? Number(product.sale_price) : null,
        stock_quantity: Number(product.stock_quantity),
        image_url: product.image_url,
        gallery_urls: product.gallery_urls || [],
        short_description_en: product.short_description_en,
        short_description_ur: product.short_description_ur,
        description_en: product.short_description_en,
        description_ur: product.short_description_ur,
        benefits_en: product.benefits_en,
        benefits_ur: product.benefits_ur,
        usage_en: product.usage_en,
        usage_ur: product.usage_ur,
        variants: product.enable_variants ? (product.variants || []) : []
      }).eq('id', id).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, product: data });
    }

    if (action === 'delete') {
      const { error } = await db.from('products').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Product deleted' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Product API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
