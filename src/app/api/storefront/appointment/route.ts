import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      patient_name,
      phone,
      email,
      age,
      city,
      preferred_date,
      preferred_time,
      mode,
      main_concern
    } = body;

    const db = supabaseAdmin || supabase;
    const aptNumber = `YS-APT-${Date.now().toString().slice(-4)}`;

    const { data: appointment, error } = await db.from('appointments').insert([
      {
        appointment_number: aptNumber,
        patient_name,
        phone,
        email: email || 'patient@yaseendawakhana.com',
        age: Number(age || 30),
        city: city || 'Dunyapur',
        preferred_date,
        preferred_time: preferred_time || '10:00 AM',
        mode: mode || 'In-Person Dunyapur Clinic',
        main_concern,
        status: 'pending'
      }
    ]).select().single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      appointment_number: aptNumber,
      appointment
    });
  } catch (err: any) {
    console.error('Storefront Appointment API Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
