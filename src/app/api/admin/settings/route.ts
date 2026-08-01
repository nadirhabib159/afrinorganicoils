import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { key, value } = body;

    const { error } = await supabaseAdmin.from('admin_settings').upsert({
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
