import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';
import crypto from 'crypto';

export async function GET() {
  try {
    const db = supabaseAdmin || supabase;
    const { data, error } = await db
      .from('delivery_locations')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    return NextResponse.json({ success: true, locations: data || [] });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, location } = body;
    const db = supabaseAdmin || supabase;

    // 1. Create New Delivery Location
    if (action === 'create_location') {
      const newLoc = {
        id: crypto.randomUUID(),
        city_name_en: location.city_name_en || 'New City',
        city_name_ur: location.city_name_ur || 'نیا شہر',
        shipping_cost: Number(location.shipping_cost) || 250,
        is_active: location.is_active !== undefined ? location.is_active : true,
        display_order: Number(location.display_order) || 50,
        created_at: new Date().toISOString()
      };

      const { data, error } = await db
        .from('delivery_locations')
        .insert([newLoc])
        .select();

      if (error) throw error;
      return NextResponse.json({ success: true, location: data[0] });
    }

    // 2. Update Existing Delivery Location
    if (action === 'update_location') {
      const { data, error } = await db
        .from('delivery_locations')
        .update({
          city_name_en: location.city_name_en,
          city_name_ur: location.city_name_ur,
          shipping_cost: Number(location.shipping_cost),
          is_active: location.is_active,
          display_order: Number(location.display_order)
        })
        .eq('id', id)
        .select();

      if (error) throw error;
      return NextResponse.json({ success: true, location: data[0] });
    }

    // 3. Delete Delivery Location
    if (action === 'delete_location') {
      const { error } = await db
        .from('delivery_locations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
