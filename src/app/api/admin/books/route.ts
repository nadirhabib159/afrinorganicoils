import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, book, status, customer_name, customer_phone, shipping_address } = body;
    const db = supabaseAdmin || supabase;

    // 1. Create New Book
    if (action === 'create_book') {
      const slug = book.title_en
        ? book.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        : `book-${Date.now()}`;

      const { data, error } = await db
        .from('books')
        .insert([{ ...book, slug }])
        .select();

      if (error) throw error;
      return NextResponse.json({ success: true, book: data[0] });
    }

    // 2. Update Existing Book
    if (action === 'update_book') {
      const { data, error } = await db
        .from('books')
        .update({
          title_en: book.title_en,
          title_ur: book.title_ur,
          author_en: book.author_en,
          author_ur: book.author_ur,
          price: Number(book.price),
          category_slug: book.category_slug || 'classical-pharmacopoeia',
          format: book.format || 'Physical Book',
          image_url: book.image_url,
          gallery_urls: book.gallery_urls || [],
          description_ur: book.description_ur
        })
        .eq('id', id)
        .select();

      if (error) throw error;
      return NextResponse.json({ success: true, book: data[0] });
    }

    // 3. Delete Book
    if (action === 'delete_book') {
      const { error } = await db
        .from('books')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    // 4. Delete Book Order
    if (action === 'delete_book_order') {
      const { error } = await db
        .from('book_orders')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    // 5. Update Book Order Status
    if (action === 'update_book_order_status') {
      const { error } = await db
        .from('book_orders')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    // 6. Edit Book Order Customer Details
    if (action === 'edit_book_order') {
      const { error } = await db
        .from('book_orders')
        .update({
          customer_name,
          customer_phone,
          shipping_address
        })
        .eq('id', id);

      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
