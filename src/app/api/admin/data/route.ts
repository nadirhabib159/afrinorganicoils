import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const db = supabaseAdmin || supabase;

    // Helper functions for 100% type-safe parallel execution
    const fetchOrders = async () => {
      try {
        const { data } = await db.from('orders').select('*').order('created_at', { ascending: false });
        return data || [];
      } catch (e) {
        return [];
      }
    };

    const fetchProducts = async () => {
      try {
        const { data } = await db.from('products').select('*').order('created_at', { ascending: false });
        return data || [];
      } catch (e) {
        return [];
      }
    };

    const fetchCategories = async () => {
      try {
        const { data } = await db.from('categories').select('*').order('display_order', { ascending: true });
        return data || [];
      } catch (e) {
        return [];
      }
    };

    const fetchDistributors = async () => {
      try {
        const { data } = await db.from('distributors').select('*').order('display_order', { ascending: true });
        return data || [];
      } catch (e) {
        return [];
      }
    };

    const fetchContacts = async () => {
      try {
        const { data } = await db.from('contact_submissions').select('*').order('created_at', { ascending: false });
        return data || [];
      } catch (e) {
        return [];
      }
    };

    const fetchSettings = async () => {
      try {
        const { data } = await db.from('admin_settings').select('*');
        return data || [];
      } catch (e) {
        return [];
      }
    };

    // Run all 6 queries in parallel to eliminate waterfall latency
    const [
      ordersData,
      productsData,
      categoriesData,
      distributorsData,
      contactsData,
      settingsData
    ] = await Promise.all([
      fetchOrders(),
      fetchProducts(),
      fetchCategories(),
      fetchDistributors(),
      fetchContacts(),
      fetchSettings()
    ]);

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
