'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Truck, CreditCard, Lock, CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useCart();
  const { locale, t } = useLocale();

  const [loading, setLoading] = useState(false);
  const [deliveryLocations, setDeliveryLocations] = useState<any[]>([]);
  const [selectedCityLoc, setSelectedCityLoc] = useState<any | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    province: 'Punjab',
    city: 'Dunyapur (Local Clinic Desk)',
    address: '',
    notes: '',
    paymentMethod: 'cod'
  });

  // Fetch Delivery Locations
  React.useEffect(() => {
    async function loadLocations() {
      try {
        const res = await fetch('/api/admin/delivery-locations');
        const data = await res.json();
        if (data.success && data.locations && data.locations.length > 0) {
          setDeliveryLocations(data.locations);
          const defaultLoc = data.locations.find((l: any) => l.city_name_en.includes('Dunyapur')) || data.locations[0];
          setSelectedCityLoc(defaultLoc);
          setFormData(prev => ({ ...prev, city: defaultLoc.city_name_en }));
        }
      } catch (err) {
        console.error('Failed to load delivery locations', err);
      }
    }
    loadLocations();
  }, []);

  const shippingFee = selectedCityLoc ? Number(selectedCityLoc.shipping_cost) : 250;
  const grandTotal = subtotal + shippingFee;

  const handleCityChange = (cityNameEn: string) => {
    const loc = deliveryLocations.find(l => l.city_name_en === cityNameEn);
    if (loc) {
      setSelectedCityLoc(loc);
      setFormData(prev => ({ ...prev, city: loc.city_name_en }));
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const res = await fetch('/api/storefront/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: formData.fullName,
          customer_phone: formData.phone,
          customer_email: formData.email,
          shipping_address: {
            full_name: formData.fullName,
            phone: formData.phone,
            province: formData.province,
            city: formData.city,
            address: formData.address,
            address_line_1: formData.address
          },
          items: cart.map(item => ({
            product_id: item.product.id,
            product_type: item.product.type || 'simple',
            name: locale === 'ur' ? item.product.name_ur : item.product.name_en,
            quantity: item.quantity,
            selected_price: item.selected_price,
            line_total: item.selected_price * item.quantity
          })),
          subtotal,
          shipping_total: shippingFee,
          grand_total: grandTotal,
          payment_method: formData.paymentMethod,
          customer_note: formData.notes
        })
      });

      const data = await res.json();
      if (data.success) {
        clearCart();
        router.push(`/order-success/${data.order_number}`);
      } else {
        alert(`Order Submission Error: ${data.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#f8f2e5] min-h-screen py-16 px-4 text-center font-sans space-y-4">
        <h2 className="text-2xl font-serif font-bold text-gray-900">Your Cart is Empty</h2>
        <p className="text-sm text-gray-600">Add Unani remedies to your cart to proceed with checkout.</p>
        <button onClick={() => router.push('/shop')} className="bg-[#244f17] text-white px-6 py-2.5 rounded-xl font-bold text-xs">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans py-10 px-4 sm:px-8 notranslate" translate="no">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="border-b border-emerald-900/20 pb-4">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#163c22]">
            {locale === 'ur' ? 'یٰسین دواخانہ - چیک آؤٹ' : 'Checkout & Shipping'}
          </h1>
          <p className="text-xs text-gray-600">Enter delivery details to place your COD or online order nationwide.</p>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-2xl border border-emerald-900/10 shadow-sm text-xs">
            
            <h3 className="font-serif font-bold text-base text-gray-900 border-b pb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#244f17]" />
              <span>Customer & Delivery Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Full Name (پورا نام) *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Muhammad Ali"
                  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Phone Number (فون نمبر) *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="03001234567"
                  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17]"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">Email Address (ای میل)</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Province (صوبہ)</label>
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17] font-bold"
                >
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="KPK">Khyber Pakhtunkhwa</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad">Islamabad Capital</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  {locale === 'ur' ? 'شہر منتخب کریں (ڈلیوری چارجز کے لیے) *' : 'Select City (for Delivery Rate) *'}
                </label>
                <select
                  required
                  value={formData.city}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17] font-bold text-xs bg-emerald-50/50 text-[#163c22]"
                >
                  {deliveryLocations
                    .filter(loc => loc.is_active !== false)
                    .map(loc => (
                      <option key={loc.id} value={loc.city_name_en}>
                        {loc.city_name_en} ({loc.city_name_ur}) — Rs. {Number(loc.shipping_cost).toLocaleString()} Delivery
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">Complete Delivery Address (مکمل پتہ) *</label>
              <textarea
                rows={2}
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="House #, Street #, Sector/Area, Near Landmark..."
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#244f17]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">Payment Method (طریقہ ادائیگی)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-center gap-2 font-bold ${formData.paymentMethod === 'cod' ? 'border-[#244f17] bg-[#e7eddc]' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className="accent-[#244f17]"
                  />
                  <span>Cash on Delivery (COD)</span>
                </label>

                <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-center gap-2 font-bold ${formData.paymentMethod === 'bank_transfer' ? 'border-[#244f17] bg-[#e7eddc]' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank_transfer"
                    checked={formData.paymentMethod === 'bank_transfer'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'bank_transfer' })}
                    className="accent-[#244f17]"
                  />
                  <span>JazzCash / EasyPaisa / Bank</span>
                </label>
              </div>
            </div>

          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-emerald-900/10 shadow-sm text-xs space-y-4">
              <h3 className="font-serif font-bold text-base text-gray-900 border-b pb-2">Order Summary</h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b pb-2">
                    <div>
                      <h4 className="font-bold text-gray-800 line-clamp-1">{locale === 'ur' ? item.product.name_ur : item.product.name_en}</h4>
                      <span className="text-gray-500">Qty: {item.quantity} × Rs. {item.selected_price}</span>
                    </div>
                    <span className="font-bold text-[#244f17]">Rs. {(item.selected_price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>{locale === 'ur' ? 'اشیاء کی رقم:' : 'Products Subtotal:'}</span>
                  <span className="font-bold text-gray-900">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>
                    {locale === 'ur' 
                      ? `ڈلیوری فیس (${selectedCityLoc ? selectedCityLoc.city_name_ur : formData.city}):` 
                      : `Delivery Fee (${selectedCityLoc ? selectedCityLoc.city_name_en : formData.city}):`
                    }
                  </span>
                  <span className="font-bold text-[#244f17] font-serif">Rs. {shippingFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#244f17] border-t pt-2">
                  <span>{locale === 'ur' ? 'کل واجب الادا رقم:' : 'Grand Total:'}</span>
                  <span>Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#244f17] hover:bg-[#456f1c] text-amber-300 py-3.5 rounded-xl font-serif font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {loading ? 'Placing Order...' : 'Confirm & Place Order'}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-semibold">
                <Lock className="w-3.5 h-3.5 text-emerald-700" />
                <span>100% Encrypted & Safe Checkout</span>
              </div>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
}
