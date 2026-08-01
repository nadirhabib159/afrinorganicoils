import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const db = supabaseAdmin || supabase;
    const [
      ordersRes,
      productsRes,
      categoriesRes,
      booksRes,
      bookOrdersRes,
      appointmentsRes,
      contactsRes,
      blogsRes,
      videosRes,
      settingsRes,
      analyticsRes
    ] = await Promise.all([
      db.from('orders').select('*').order('created_at', { ascending: false }),
      db.from('products').select('*').order('created_at', { ascending: false }),
      db.from('categories').select('*').order('display_order', { ascending: true }),
      db.from('books').select('*').order('created_at', { ascending: false }),
      db.from('book_orders').select('*').order('created_at', { ascending: false }),
      db.from('appointments').select('*').order('created_at', { ascending: false }),
      db.from('contact_submissions').select('*').order('created_at', { ascending: false }),
      db.from('blogs').select('*').order('created_at', { ascending: false }),
      db.from('videos').select('*').order('created_at', { ascending: false }),
      db.from('admin_settings').select('*'),
      db.from('analytics_events').select('*').order('created_at', { ascending: false }).limit(100)
    ]);

    return NextResponse.json({
      success: true,
      orders: ordersRes.data || [],
      products: productsRes.data || [],
      categories: categoriesRes.data || [],
      books: booksRes.data || [],
      bookOrders: bookOrdersRes.data || [],
      appointments: appointmentsRes.data || [],
      contacts: contactsRes.data || [],
      blogs: blogsRes.data || [],
      videos: videosRes.data || [],
      settings: settingsRes.data || [],
      analytics: analyticsRes.data || []
    });
  } catch (err: any) {
    console.error('Admin API Fetch Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'delete_contact') {
      const { error } = await db.from('contact_submissions').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
