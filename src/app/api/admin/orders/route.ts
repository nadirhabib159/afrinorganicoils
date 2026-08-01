import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Update or Delete Order
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, status, customer_name, customer_phone, customer_email, shipping_address } = body;

    if (action === 'delete') {
      await supabaseAdmin.from('order_items').delete().eq('order_id', id);
      const { error } = await supabaseAdmin.from('orders').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Order deleted successfully' });
    }

    if (action === 'update_status') {
      const { error } = await supabaseAdmin.from('orders').update({ status }).eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Order status updated' });
    }

    if (action === 'edit_details') {
      const { error } = await supabaseAdmin.from('orders').update({
        customer_name,
        customer_phone,
        customer_email,
        shipping_address
      }).eq('id', id);
      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Order details updated' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Order API error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
