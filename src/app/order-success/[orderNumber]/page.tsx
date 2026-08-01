import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag, PhoneCall } from 'lucide-react';

export default async function OrderSuccessPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params;

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans py-16 px-4 sm:px-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-emerald-900/10 shadow-xl text-center space-y-6">
        
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#244f17] flex items-center justify-center mx-auto border-2 border-[#e1ad24]">
          <CheckCircle2 className="w-10 h-10 text-emerald-700" />
        </div>

        <div className="space-y-2">
          <span className="bg-[#e1ad24] text-emerald-950 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
            Order Confirmed
          </span>
          <h1 className="text-2xl font-serif font-bold text-[#163c22]">
            آرڈر کامیابی سے موصول ہو گیا!
          </h1>
          <p className="text-xs text-gray-600">
            Thank you for ordering from Idara Sulemani. Your order number is:
          </p>
          <div className="text-lg font-bold text-[#244f17] font-mono bg-emerald-50 p-2 rounded-xl border border-emerald-200">
            {orderNumber}
          </div>
        </div>

        <div className="bg-[#f4edde] p-4 rounded-2xl text-xs space-y-2 text-gray-700 text-left dir-ltr">
          <div className="flex justify-between">
            <span className="font-semibold">Delivery Time:</span>
            <span>2 to 4 Business Days</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Courier Service:</span>
            <span>TCS / Leopard Courier</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Payment Status:</span>
            <span className="text-emerald-700 font-bold">Cash on Delivery</span>
          </div>
        </div>

        <p className="text-xs text-gray-500">
          ہماری کسٹمر سپورٹ ٹیم جلد آپ سے فون یا واٹس ایپ پر آرڈر کی تصدیق کے لیے رابطہ کرے گی۔
        </p>

        <div className="pt-2 flex flex-col gap-2">
          <Link
            href="/shop"
            className="w-full bg-[#244f17] hover:bg-[#456f1c] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow"
          >
            <ShoppingBag className="w-4 h-4 text-amber-300" />
            <span>مزید ادویات خریدیں (Continue Shopping)</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
