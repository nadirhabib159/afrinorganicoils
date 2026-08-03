import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, distributor } = body;
    const db = supabaseAdmin || supabase;

    if (action === 'create') {
      const { data, error } = await db.from('distributors').insert([
        {
          city: distributor.city,
          name_en: distributor.name_en,
          name_ur: distributor.name_ur || distributor.name_en,
          contact_person: distributor.contact_person,
          phone: distributor.phone,
          address_en: distributor.address_en,
          address_ur: distributor.address_ur || distributor.address_en,
          is_hub: Boolean(distributor.is_hub),
          display_order: Number(distributor.display_order || 1)
        }
      ]).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, distributor: data });
    }

    if (action === 'update') {
      const { data, error } = await db.from('distributors').update({
        city: distributor.city,
        name_en: distributor.name_en,
        name_ur: distributor.name_ur,
        contact_person: distributor.contact_person,
        phone: distributor.phone,
        address_en: distributor.address_en,
        is_hub: Boolean(distributor.is_hub)
      }).eq('id', id).select().single();

      if (error) throw error;
      return NextResponse.json({ success: true, distributor: data });
    }

    if (action === 'delete') {
      const { error } = await db.from('distributors').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Distributor deleted' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Distributor API Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
