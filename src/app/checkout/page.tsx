'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Truck, CreditCard, Lock, CheckCircle2, MapPin, Search, ChevronDown } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useCart();
  const { locale, t } = useLocale();

  const [loading, setLoading] = useState(false);
  const [deliveryLocations, setDeliveryLocations] = useState<any[]>([]);
  const [selectedCityLoc, setSelectedCityLoc] = useState<any | null>(null);

  const [showCityModal, setShowCityModal] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [isCustomCity, setIsCustomCity] = useState(false);
  const [customCityName, setCustomCityName] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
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
            province: 'Pakistan',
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
      <div className="bg-[#F8FAFC] min-h-screen py-16 px-4 text-center font-sans space-y-4">
        <h2 className="text-2xl font-serif font-bold text-slate-900">Your Cart is Empty</h2>
        <p className="text-sm text-slate-600">Add Unani remedies to your cart to proceed with checkout.</p>
        <button onClick={() => router.push('/shop')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-blue-700">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans py-10 px-4 sm:px-8 notranslate" translate="no">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
            {locale === 'ur' ? 'یٰسین دواخانہ - چیک آؤٹ' : 'Checkout & Shipping'}
          </h1>
          <p className="text-xs text-slate-600">Enter delivery details to place your COD or online order nationwide.</p>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-xs">
            
            <h3 className="font-serif font-bold text-base text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Customer & Delivery Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name (پورا نام) *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Muhammad Ali"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Phone Number (فون نمبر) *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="03001234567"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address (ای میل)</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
                className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1 text-xs">
                {locale === 'ur' ? 'ڈلیوری شہر کا انتخاب کریں (تلاش کریں) *' : 'Select Delivery City (Click to Search 127+ Cities) *'}
              </label>
              
              <button
                type="button"
                onClick={() => setShowCityModal(true)}
                className="w-full p-3.5 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-100/50 text-left flex items-center justify-between transition-colors shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="font-bold text-xs text-[#0F172A] truncate">
                    {isCustomCity
                      ? `📍 Custom Location: ${customCityName || 'Type your village/city below...'}`
                      : `📍 ${selectedCityLoc?.city_name_en || formData.city} (${selectedCityLoc?.city_name_ur || ''}) — Rs. ${shippingFee} Shipping`}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-blue-600 shrink-0" />
              </button>

              {/* Custom City Text Input Field */}
              {isCustomCity && (
                <div className="pt-3 space-y-2">
                  <label className="font-bold text-slate-700 block text-xs">
                    {locale === 'ur' ? 'اپنے شہر یا گاؤں کا نام درج کریں *' : 'Enter Your City / Village Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={customCityName}
                    onChange={(e) => {
                      setCustomCityName(e.target.value);
                      setFormData(prev => ({ ...prev, city: `Custom Location: ${e.target.value}` }));
                    }}
                    placeholder="e.g. Chak 102 WB, Tehsil Dunyapur, District Lodhran..."
                    className="w-full p-3 rounded-xl border border-blue-400 focus:outline-none focus:border-blue-600 text-xs font-bold bg-blue-50/30"
                  />
                  <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-[11px] text-blue-900 leading-tight">
                    ℹ️ {locale === 'ur'
                      ? 'نوٹ: غیر فہرست شدہ غیر معروف مقامات کے لیے ڈلیوری فیس کا حتمی تعین آرڈر موصول ہونے کے بعد ہماری ہیلپ لائن ٹیم کے ذریعے کیا جائے گا۔'
                      : 'Note: Delivery charges for unlisted custom locations will be calculated & confirmed by our helpline team after order submission.'
                    }
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Complete Delivery Address (مکمل پتہ) *</label>
              <textarea
                rows={2}
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="House #, Street #, Sector/Area, Near Landmark..."
                className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Payment Method (طریقہ ادائیگی)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-center gap-2 font-bold ${formData.paymentMethod === 'cod' ? 'border-[#3B82F6] bg-[#E8F2FF] text-[#2563EB]' : 'border-[#E5EAF2]'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className="accent-[#3B82F6]"
                  />
                  <span>Cash on Delivery (COD)</span>
                </label>

                <label className={`p-3 rounded-xl border-2 cursor-pointer flex items-center gap-2 font-bold ${formData.paymentMethod === 'bank_transfer' ? 'border-[#3B82F6] bg-[#E8F2FF] text-[#2563EB]' : 'border-[#E5EAF2]'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank_transfer"
                    checked={formData.paymentMethod === 'bank_transfer'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'bank_transfer' })}
                    className="accent-[#3B82F6]"
                  />
                  <span>Direct Bank / JazzCash</span>
                </label>
              </div>
            </div>

          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-900 border-b border-slate-100 pb-2">Order Summary</h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <div>
                      <h4 className="font-bold text-slate-800 line-clamp-1">{locale === 'ur' ? item.product.name_ur : item.product.name_en}</h4>
                      <span className="text-slate-500">Qty: {item.quantity} × Rs. {item.selected_price}</span>
                    </div>
                    <span className="font-bold text-blue-600">Rs. {(item.selected_price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{locale === 'ur' ? 'اشیاء کی رقم:' : 'Products Subtotal:'}</span>
                  <span className="font-bold text-slate-900">Rs. {subtotal.toLocaleString()}</span>
                </div>

                {isCustomCity ? (
                  <>
                    <div className="flex justify-between text-slate-600">
                      <span>{locale === 'ur' ? 'ڈلیوری فیس:' : 'Delivery Fee:'}</span>
                      <span className="font-bold text-blue-600 text-[11px]">
                        {locale === 'ur' ? 'ہیلپ لائن سے تصدیق کی جائے گی' : 'TBD by Helpline'}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-serif font-bold text-[#0F172A] border-t border-slate-100 pt-2">
                      <span>{locale === 'ur' ? 'کل واجب الادا رقم:' : 'Grand Total:'}</span>
                      <span>Rs. {subtotal.toLocaleString()} <span className="text-[10px] font-sans font-normal text-blue-600 font-bold">(+ Delivery TBD)</span></span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-slate-600">
                      <span>
                        {locale === 'ur' 
                          ? `ڈلیوری فیس (${selectedCityLoc ? selectedCityLoc.city_name_ur : formData.city}):` 
                          : `Delivery Fee (${selectedCityLoc ? selectedCityLoc.city_name_en : formData.city}):`
                        }
                      </span>
                      <span className="font-bold text-blue-600 font-serif">Rs. {shippingFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-base font-serif font-bold text-[#0F172A] border-t border-slate-100 pt-2">
                      <span>{locale === 'ur' ? 'کل واجب الادا رقم:' : 'Grand Total:'}</span>
                      <span className="text-blue-600">Rs. {grandTotal.toLocaleString()}</span>
                    </div>
                  </>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-serif font-extrabold text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {loading ? 'Placing Order...' : 'Confirm & Place Order'}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-semibold">
                <Lock className="w-3.5 h-3.5 text-blue-600" />
                <span>100% Encrypted & Safe Checkout</span>
              </div>
            </div>
          </div>

        </form>

      </div>

      {/* Searchable City Selector Modal */}
      {showCityModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-lg w-full space-y-4 max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>{locale === 'ur' ? 'ڈلیوری شہر منتخب کریں (127+ شہر)' : 'Select Delivery City (127+ Pakistan Cities)'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowCityModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 text-base cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder={locale === 'ur' ? 'شہر کا نام تلاش کریں (مثال: لاہور، ملتان، دنیا پور)...' : 'Search city name (e.g. Lahore, Multan, Dunyapur)...'}
                value={citySearchQuery}
                onChange={(e) => setCitySearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600 text-xs font-medium bg-slate-50 text-slate-900"
              />
              {citySearchQuery && (
                <button
                  type="button"
                  onClick={() => setCitySearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* City List */}
            <div className="overflow-y-auto flex-1 space-y-1.5 pr-1 divide-y divide-slate-100 text-xs">
              
              {/* Custom / Unlisted City Option */}
              <button
                type="button"
                onClick={() => {
                  setIsCustomCity(true);
                  setShowCityModal(false);
                }}
                className="w-full p-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-950 font-bold flex items-center justify-between transition-colors border border-blue-200 text-left cursor-pointer"
              >
                <div className="space-y-0.5">
                  <span className="block font-bold text-xs text-blue-900">
                    ✨ {locale === 'ur' ? 'دیگر / غیر فہرست شدہ شہر یا گاؤں' : 'Other / Unlisted Custom Location'}
                  </span>
                  <span className="block text-[10px] text-blue-800 font-normal">
                    {locale === 'ur' ? 'اگر آپ کا شہر لسٹ میں نہیں ہے تو خود درج کریں' : 'Click to manually enter your village / city name'}
                  </span>
                </div>
              </button>

              {deliveryLocations
                .filter((loc) => {
                  if (loc.city_name_en?.includes('Other Pakistan Cities')) return false;
                  if (!citySearchQuery) return true;
                  const q = citySearchQuery.toLowerCase();
                  return (
                    loc.city_name_en?.toLowerCase().includes(q) ||
                    loc.city_name_ur?.includes(q)
                  );
                })
                .map((loc) => {
                  const isSelected = !isCustomCity && selectedCityLoc?.id === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setIsCustomCity(false);
                        handleCityChange(loc.city_name_en);
                        setShowCityModal(false);
                      }}
                      className={`w-full p-3 rounded-xl flex items-center justify-between transition-all cursor-pointer text-left ${
                        isSelected
                          ? 'bg-blue-600 text-white font-bold shadow-md'
                          : 'hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <div>
                        <span className="font-bold block text-xs">{loc.city_name_en}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>{loc.city_name_ur}</span>
                      </div>
                      <span className={`text-xs font-extrabold font-serif px-2.5 py-1 rounded-full ${
                        isSelected ? 'bg-white text-blue-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        Rs. {Number(loc.shipping_cost).toLocaleString()}
                      </span>
                    </button>
                  );
                })}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
