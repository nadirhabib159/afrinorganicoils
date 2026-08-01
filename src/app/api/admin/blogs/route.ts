import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, blog } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create') {
      const slugEn = blog.title_en ? blog.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-') : `blog-${Date.now()}`;
      const slugUr = blog.title_ur ? blog.title_ur.replace(/\s+/g, '-') : `blog-${Date.now()}`;

      const { data, error } = await db.from('blogs').insert([
        {
          title_en: blog.title_en,
          title_ur: blog.title_ur,
          slug_en: slugEn,
          slug_ur: slugUr,
          excerpt_en: blog.excerpt_en || blog.title_en,
          excerpt_ur: blog.excerpt_ur || blog.title_ur,
          content_en: blog.content_en || '',
          content_ur: blog.content_ur || '',
          image_url: blog.image_url,
          gallery_urls: blog.gallery_urls || [],
          author: blog.author || 'Hakeem Nadir Habib',
          category: blog.category || 'Unani Health Blog'
        }
      ]).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, blog: data });
    }

    if (action === 'update') {
      const { data, error } = await db.from('blogs').update({
        title_en: blog.title_en,
        title_ur: blog.title_ur,
        excerpt_en: blog.excerpt_en,
        excerpt_ur: blog.excerpt_ur,
        content_en: blog.content_en,
        content_ur: blog.content_ur,
        image_url: blog.image_url,
        gallery_urls: blog.gallery_urls || [],
        author: blog.author,
        category: blog.category
      }).eq('id', id).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, blog: data });
    }

    if (action === 'delete') {
      const { error } = await db.from('blogs').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Admin Blogs API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
