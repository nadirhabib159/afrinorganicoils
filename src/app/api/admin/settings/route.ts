import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const db = supabaseAdmin || supabase;
    const { data, error } = await db.from('admin_settings').select('*');
    if (error) throw error;

    return NextResponse.json({ success: true, settings: data || [] }, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { key, value } = body;

    const { error } = await (supabaseAdmin || supabase).from('admin_settings').upsert({
      key,
      value,
      updated_at: new Date().toISOString()
    });

    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Settings saved successfully' });
  } catch (err: any) {
    console.error('Settings API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
