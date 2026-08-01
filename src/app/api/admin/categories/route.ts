import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, category } = body;

    if (action === 'create') {
      const slugEn = category.name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const slugUr = category.name_ur.replace(/\s+/g, '-');

      const { data, error } = await supabaseAdmin.from('categories').insert([
        {
          name_en: category.name_en,
          name_ur: category.name_ur,
          slug_en: slugEn,
          slug_ur: slugUr,
          image_url: category.image_url,
          product_count_display: Number(category.product_count_display || 10),
          display_order: Number(category.display_order || 1),
          active: true
        }
      ]).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, category: data });
    }

    if (action === 'update') {
      const { data, error } = await supabaseAdmin.from('categories').update({
        name_en: category.name_en,
        name_ur: category.name_ur,
        image_url: category.image_url,
        product_count_display: Number(category.product_count_display)
      }).eq('id', id).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, category: data });
    }

    if (action === 'delete') {
      const { error } = await supabaseAdmin.from('categories').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Category deleted' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Category API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
