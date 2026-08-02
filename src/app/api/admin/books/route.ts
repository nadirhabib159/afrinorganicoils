import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, book, status, customer_name, customer_phone, shipping_address } = body;
    const db = supabaseAdmin || supabase;

    // 1. Create New Book
    if (action === 'create_book') {
      const bookId = id || crypto.randomUUID();
      const slug_en = book.title_en
        ? book.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        : `book-${Date.now()}`;
      
      const slug_ur = book.title_ur
        ? book.title_ur.trim().replace(/\s+/g, '-')
        : `book-ur-${Date.now()}`;

      const newBook = {
        id: bookId,
        title_en: book.title_en || 'Untitled Book',
        title_ur: book.title_ur || 'کتاب',
        slug_en,
        slug_ur,
        author_en: book.author_en || 'Hakeem Muhammad Tahir Yaseen',
        author_ur: book.author_ur || 'حکیم محمد طاہر یاسین',
        price: Number(book.price) || 0,
        category_slug: book.category_slug || 'classical-pharmacopoeia',
        format: book.format || 'Hardcover Book',
        image_url: book.image_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        description_en: book.description_en?.trim() || book.description_ur?.trim() || null,
        description_ur: book.description_ur?.trim() || book.description_en?.trim() || null,
        highlights_en: book.highlights_en?.trim() || book.highlights_ur?.trim() || null,
        highlights_ur: book.highlights_ur?.trim() || book.highlights_en?.trim() || null,
        delivery_notes_en: book.delivery_notes_en?.trim() || book.delivery_notes_ur?.trim() || null,
        delivery_notes_ur: book.delivery_notes_ur?.trim() || book.delivery_notes_en?.trim() || null,
        gallery_urls: book.gallery_urls || [],
        created_at: new Date().toISOString()
      };

      const { data, error } = await db
        .from('books')
        .insert([newBook])
        .select();

      if (error) {
        console.error('Error inserting book into Supabase:', error);
        throw new Error(error.message);
      }
      return NextResponse.json({ success: true, book: data[0] });
    }

    // 2. Update Existing Book
    if (action === 'update_book') {
      const slug_en = book.title_en
        ? book.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        : `book-${Date.now()}`;

      const slug_ur = book.title_ur
        ? book.title_ur.trim().replace(/\s+/g, '-')
        : `book-ur-${Date.now()}`;

      const { data, error } = await db
        .from('books')
        .update({
          title_en: book.title_en,
          title_ur: book.title_ur,
          slug_en,
          slug_ur,
          author_en: book.author_en,
          author_ur: book.author_ur,
          price: Number(book.price),
          category_slug: book.category_slug || 'classical-pharmacopoeia',
          format: book.format || 'Hardcover Book',
          image_url: book.image_url,
          gallery_urls: book.gallery_urls || [],
          description_en: book.description_en?.trim() || book.description_ur?.trim() || null,
          description_ur: book.description_ur?.trim() || book.description_en?.trim() || null,
          highlights_en: book.highlights_en?.trim() || book.highlights_ur?.trim() || null,
          highlights_ur: book.highlights_ur?.trim() || book.highlights_en?.trim() || null,
          delivery_notes_en: book.delivery_notes_en?.trim() || book.delivery_notes_ur?.trim() || null,
          delivery_notes_ur: book.delivery_notes_ur?.trim() || book.delivery_notes_en?.trim() || null
        })
        .eq('id', id)
        .select();

      if (error) {
        console.error('Error updating book in Supabase:', error);
        throw new Error(error.message);
      }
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
    console.error('API /api/admin/books Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
