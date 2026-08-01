import { NextResponse } from 'next/server';
import { supabaseAdmin, supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      order_type,
      book_id,
      customer_name,
      customer_phone,
      customer_email,
      shipping_address,
      items,
      subtotal,
      shipping_total,
      grand_total,
      payment_method,
      customer_note
    } = body;

    const db = supabaseAdmin || supabase;

    // Check if cart contains book items
    let hasBookItem = order_type === 'book' || Boolean(book_id) || (items && items.some((i: any) => 
      i.product_type === 'book' ||
      i.product?.type === 'book' || 
      i.product_id?.toLowerCase().includes('book') || 
      i.name?.toLowerCase().includes('biaz') || 
      i.name?.toLowerCase().includes('book')
    ));

    // Fail-safe DB check: Check if any item's product_id matches a record in the books table
    if (!hasBookItem && items && items.length > 0) {
      const itemIds = items.map((i: any) => i.product_id).filter(Boolean);
      if (itemIds.length > 0) {
        const { data: matchedBooks } = await db.from('books').select('id').in('id', itemIds);
        if (matchedBooks && matchedBooks.length > 0) {
          hasBookItem = true;
        }
      }
    }

    const orderNumber = hasBookItem ? `YS-BOK-${Date.now().toString().slice(-5)}` : `YS-${Date.now().toString().slice(-6)}`;
    const addressString = typeof shipping_address === 'string' ? shipping_address : `${shipping_address.address_line_1 || shipping_address.address || ''}, ${shipping_address.city || 'Dunyapur'}`;

    // If order is for a book, insert directly into book_orders table!
    if (hasBookItem) {
      const { data: bookOrder, error: bookOrderError } = await db.from('book_orders').insert([
        {
          order_number: orderNumber,
          book_id: book_id || (items && items[0]?.product_id) || null,
          customer_name,
          customer_phone,
          customer_email: customer_email || 'bookcustomer@yaseendawakhana.com',
          shipping_address: addressString,
          amount: Number(grand_total || subtotal),
          status: 'pending',
          payment_status: 'pending'
        }
      ]).select().single();

      if (bookOrderError) throw bookOrderError;

      return NextResponse.json({
        success: true,
        order_number: orderNumber,
        order: bookOrder
      });
    }

    // Standard Medicine / Products Order
    const { data: order, error: orderError } = await db.from('orders').insert([
      {
        order_number: orderNumber,
        customer_name,
        customer_phone,
        customer_email: customer_email || 'customer@yaseendawakhana.com',
        shipping_address: typeof shipping_address === 'string' ? { address_line_1: shipping_address } : shipping_address,
        subtotal: Number(subtotal),
        shipping_total: Number(shipping_total || 250),
        grand_total: Number(grand_total),
        payment_method: payment_method || 'cod',
        status: 'pending',
        payment_status: 'pending',
        customer_note: customer_note || '',
        currency: 'PKR',
        locale: 'ur'
      }
    ]).select().single();

    if (orderError) throw orderError;

    if (items && items.length > 0) {
      const orderItems = items.map((item: any) => ({
        order_id: order.id,
        product_id: item.product_id || item.id,
        name: item.name || item.product?.name_en || 'Unani Remedy',
        quantity: Number(item.quantity || 1),
        unit_price: Number(item.selected_price || item.unit_price || 0),
        line_total: Number((item.selected_price || item.unit_price || 0) * (item.quantity || 1))
      }));

      await db.from('order_items').insert(orderItems);
    }

    // Record Analytics Event
    await db.from('analytics_events').insert([
      {
        event_type: 'order_placed',
        path: '/checkout',
        metadata: { order_number: orderNumber, grand_total }
      }
    ]);

    return NextResponse.json({
      success: true,
      order_number: orderNumber,
      order
    });
  } catch (err: any) {
    console.error('Storefront Checkout API Error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
