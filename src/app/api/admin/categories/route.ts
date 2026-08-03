import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, category } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create') {
      const nameEn = (category.name_en || 'New Category').trim();
      const nameUr = (category.name_ur || nameEn).trim();
      
      let baseSlugEn = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'category';
      let slugEn = baseSlugEn;

      // Check if slug_en exists in Supabase DB to prevent duplicate key constraint error
      const { data: existing } = await db.from('categories').select('slug_en').eq('slug_en', slugEn).maybeSingle();
      if (existing) {
        slugEn = `${baseSlugEn}-${Date.now().toString().slice(-4)}`;
      }

      const slugUr = `${slugEn}-ur`;

      const { data, error } = await db.from('categories').insert([
        {
          name_en: nameEn,
          name_ur: nameUr,
          slug_en: slugEn,
          slug_ur: slugUr,
          image_url: category.image_url || 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80',
          product_count_display: Number(category.product_count_display || 10),
          display_order: Number(category.display_order || 1),
          active: true
        }
      ]).select().single();

      if (error) {
        console.error('Supabase category create error:', error);
        throw new Error(error.message);
      }
      return NextResponse.json({ success: true, category: data });
    }

    if (action === 'update') {
      const { data, error } = await db.from('categories').update({
        name_en: category.name_en,
        name_ur: category.name_ur,
        image_url: category.image_url,
        product_count_display: Number(category.product_count_display || 10)
      }).eq('id', id).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, category: data });
    }

    if (action === 'delete') {
      const { error } = await db.from('categories').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Category deleted' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Category API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
