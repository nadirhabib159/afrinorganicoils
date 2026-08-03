import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, product } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create' || action === 'update') {
      const slugEn = (product.name_en || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const slugUr = (product.name_ur || product.name_en || 'product').replace(/\s+/g, '-');

      const variants = Array.isArray(product.variants) ? product.variants : [];
      const firstVariant = variants.length > 0 ? variants[0] : null;

      // Auto-sync root price from first size variant if available
      const regPrice = firstVariant
        ? Number(firstVariant.price || firstVariant.regular_price || product.regular_price || 0)
        : Number(product.regular_price || 0);

      const salePrice = firstVariant
        ? (firstVariant.sale_price ? Number(firstVariant.sale_price) : null)
        : (product.sale_price ? Number(product.sale_price) : null);

      const payload = {
        sku: product.sku || (firstVariant?.sku ? firstVariant.sku : `AFR-${Date.now().toString().slice(-4)}`),
        name_en: product.name_en,
        name_ur: product.name_ur || product.name_en,
        slug_en: slugEn,
        slug_ur: slugUr,
        category_slug: product.category_slug || 'general-oils',
        regular_price: regPrice,
        sale_price: salePrice,
        stock_quantity: Number(product.stock_quantity || 100),
        status: 'published',
        image_url: product.image_url || (product.images && product.images[0]) || '',
        images: product.images || (product.image_url ? [product.image_url] : []),
        gallery_urls: product.images || (product.image_url ? [product.image_url] : []),
        short_description_en: product.short_description_en || '',
        short_description_ur: product.short_description_ur || '',
        full_description_en: product.full_description_en || product.short_description_en || '',
        full_description_ur: product.full_description_ur || product.short_description_ur || '',
        description_en: product.full_description_en || product.short_description_en || '',
        description_ur: product.full_description_ur || product.short_description_ur || '',
        benefits_en: product.benefits_en || '',
        benefits_ur: product.benefits_ur || '',
        usage_instructions_en: product.usage_instructions_en || '',
        usage_instructions_ur: product.usage_instructions_ur || '',
        usage_en: product.usage_instructions_en || '',
        usage_ur: product.usage_instructions_ur || '',
        ingredients_en: product.ingredients_en || '',
        ingredients_ur: product.ingredients_ur || '',
        ingredients_text_en: product.ingredients_en || '',
        ingredients_text_ur: product.ingredients_ur || '',
        variants: variants,
        is_featured: Boolean(product.is_featured),
        is_bestseller: Boolean(product.is_bestseller),
        is_new_arrival: Boolean(product.is_new_arrival)
      };

      if (action === 'create') {
        const { data, error } = await db.from('products').insert([payload]).select().single();
        if (error) throw error;
        return NextResponse.json({ success: true, product: data });
      } else {
        const { data, error } = await db.from('products').update(payload).eq('id', id).select().single();
        if (error) throw error;
        return NextResponse.json({ success: true, product: data });
      }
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
