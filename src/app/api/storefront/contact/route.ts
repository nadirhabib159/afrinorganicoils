import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;
    const db = supabaseAdmin || supabase;

    // Ensure subject column exists in database or insert safely
    const insertObj: any = {
      name,
      email: email || 'afrinpakistan@hotmail.com',
      phone: phone || '',
      message: message || '',
      status: 'unread'
    };

    if (subject) {
      insertObj.subject = subject;
    }

    const { data: contact, error } = await db.from('contact_submissions').insert([insertObj]).select().single();

    if (error && error.message.includes('subject')) {
      // Fallback without subject column if schema doesn't have it
      delete insertObj.subject;
      const fallback = await db.from('contact_submissions').insert([insertObj]).select().single();
      return NextResponse.json({ success: true, contact: fallback.data });
    } else if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      contact
    });
  } catch (err: any) {
    console.error('Storefront Contact API Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
