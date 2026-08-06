import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag, PhoneCall } from 'lucide-react';

export default async function OrderSuccessPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params;

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans py-16 px-4 sm:px-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
        
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border-2 border-blue-200">
          <CheckCircle2 className="w-10 h-10 text-blue-600" />
        </div>

        <div className="space-y-2">
          <span className="bg-[#E8F2FF] text-[#2563EB] font-extrabold text-[10px] uppercase px-3 py-1 rounded-full border border-[#DCEBFF]">
            Order Confirmed
          </span>
          <h1 className="text-2xl font-serif font-bold text-[#0F172A]">
            آرڈر کامیابی سے موصول ہو گیا!
          </h1>
          <p className="text-xs text-slate-600">
            Thank you for ordering from Afrin Organic Oils. Your order number is:
          </p>
          <div className="text-lg font-bold text-[#3B82F6] font-mono bg-[#F2F8FF] p-2 rounded-xl border border-[#E5EAF2]">
            {orderNumber}
          </div>
        </div>

        <div className="bg-[#F8FAFC] p-4 rounded-2xl text-xs space-y-2 text-slate-700 text-left dir-ltr border border-[#E5EAF2]">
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
            <span className="text-[#3B82F6] font-bold">Cash on Delivery</span>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          ہماری کسٹمر سپورٹ ٹیم جلد آپ سے فون یا واٹس ایپ پر آرڈر کی تصدیق کے لیے رابطہ کرے گی۔
        </p>

        <div className="pt-2 flex flex-col gap-2">
          <Link
            href="/shop"
            className="w-full bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/15 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-blue-100" />
            <span>مزید ادویات خریدیں (Continue Shopping)</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
