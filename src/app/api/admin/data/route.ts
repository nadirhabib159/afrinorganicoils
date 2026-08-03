import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const db = supabaseAdmin || supabase;

    let ordersData: any[] = [];
    let productsData: any[] = [];
    let categoriesData: any[] = [];
    let distributorsData: any[] = [];
    let contactsData: any[] = [];
    let settingsData: any[] = [];

    try {
      const res = await db.from('orders').select('*').order('created_at', { ascending: false });
      if (res.data) ordersData = res.data;
    } catch (e) {}

    try {
      const res = await db.from('products').select('*').order('created_at', { ascending: false });
      if (res.data) productsData = res.data;
    } catch (e) {}

    try {
      const res = await db.from('categories').select('*').order('display_order', { ascending: true });
      if (res.data) categoriesData = res.data;
    } catch (e) {}

    try {
      const res = await db.from('distributors').select('*').order('display_order', { ascending: true });
      if (res.data) distributorsData = res.data;
    } catch (e) {}

    try {
      const res = await db.from('contact_submissions').select('*').order('created_at', { ascending: false });
      if (res.data) contactsData = res.data;
    } catch (e) {}

    try {
      const res = await db.from('admin_settings').select('*');
      if (res.data) settingsData = res.data;
    } catch (e) {}

    return NextResponse.json({
      success: true,
      orders: ordersData,
      products: productsData,
      categories: categoriesData,
      distributors: distributorsData,
      contacts: contactsData,
      settings: settingsData
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0'
      }
    });
  } catch (err: any) {
    console.error('Admin Master Data API Error:', err);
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
