import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    const { data: contact, error } = await supabaseAdmin.from('contact_submissions').insert([
      {
        name,
        email: email || 'inquiry@yaseendawakhana.com',
        phone: phone || '',
        subject: subject || 'General Inquiry',
        message,
        status: 'unread'
      }
    ]).select().single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      contact
    });
  } catch (err: any) {
    console.error('Storefront Contact API Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
