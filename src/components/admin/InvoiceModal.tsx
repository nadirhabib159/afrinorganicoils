'use client';

import React from 'react';
import { X, Printer } from 'lucide-react';
import { Order } from '@/types/database';

interface InvoiceModalProps {
  order: Order | null;
  companyDetails: {
    company_name: string;
    company_address: string;
    company_phone: string;
    invoice_footer_notes: string;
  };
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, companyDetails, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const address = (order.shipping_address || {}) as any;
  const addressText = typeof order.shipping_address === 'string'
    ? order.shipping_address
    : `${address.address_line_1 || address.address || 'Main Delivery Address'}, ${address.city || 'Okara'}`;

  const shippingFee = Number(order.shipping_total || 250);
  const grandTotal = Number(order.grand_total || order.subtotal || 0);
  const subtotalVal = order.subtotal ? Number(order.subtotal) : Math.max(0, grandTotal - shippingFee);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto notranslate" translate="no">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-slate-900 shadow-2xl relative border border-slate-200 print:shadow-none print:border-none print:p-0">
        
        {/* Action Controls - Hidden on Print */}
        <div className="flex justify-between items-center print:hidden border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-blue-600" />
            <h3 className="font-serif font-bold text-lg text-slate-900">
              Afrin Organic Oils Invoice / Receipt
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs shadow-blue-500/15 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="space-y-6 font-sans text-xs dir-ltr">
          
          <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <img src="/afrin-logo-transparent.png" alt="AFRIN Logo" className="h-10 w-auto object-contain" />
              <div>
                <h1 className="font-serif font-extrabold text-xl text-[#0F172A]">
                  {companyDetails.company_name || 'Afrin Organic Oils (SMC-Private) Limited'}
                </h1>
                <p className="text-[11px] text-slate-600 font-medium">
                  {companyDetails.company_address || 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab'}
                </p>
                <p className="text-[11px] text-slate-600 font-semibold">
                  Phone: {companyDetails.company_phone || '0307-7771368'}
                </p>
              </div>
            </div>

            <div className="text-right space-y-1">
              <span className="bg-[#EAF3FF] text-blue-700 border border-blue-200 font-extrabold text-xs px-3 py-1 rounded">
                INVOICE
              </span>
              <p className="font-mono font-bold text-sm text-slate-900 pt-1">
                {order.order_number}
              </p>
              <p className="text-[10px] text-slate-500">
                Date: {new Date(order.created_at || Date.now()).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block mb-1">
                Customer Details:
              </span>
              <p className="font-bold text-slate-900 text-sm">{order.customer_name}</p>
              <p className="text-slate-600">{order.customer_phone}</p>
              <p className="text-slate-600">{order.customer_email}</p>
            </div>

            <div>
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block mb-1">
                Delivery Address:
              </span>
              <p className="text-slate-800">{addressText}</p>
              <p className="text-blue-600 font-bold mt-1">Payment: {order.payment_method?.toUpperCase() || 'COD'}</p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-800 border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Item Description</th>
                  <th className="p-2.5 text-center">Qty</th>
                  <th className="p-2.5 text-right">Price</th>
                  <th className="p-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {order.order_items && order.order_items.length > 0 ? (
                  order.order_items.map((item: any, idx: number) => (
                    <tr key={idx}>
                      <td className="p-2.5 font-semibold text-slate-900">{item.name}</td>
                      <td className="p-2.5 text-center font-bold">{item.quantity}</td>
                      <td className="p-2.5 text-right">Rs. {Number(item.unit_price || item.selected_price || 0).toLocaleString()}</td>
                      <td className="p-2.5 text-right font-bold text-blue-600">Rs. {Number(item.line_total || ((item.unit_price || item.selected_price || 0) * (item.quantity || 1))).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="p-2.5 font-semibold text-slate-900">100% Pure Cold-Pressed Organic Oils Order</td>
                    <td className="p-2.5 text-center font-bold">1</td>
                    <td className="p-2.5 text-right">Rs. {subtotalVal.toLocaleString()}</td>
                    <td className="p-2.5 text-right font-bold text-blue-600">Rs. {subtotalVal.toLocaleString()}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-2">
            <div className="w-72 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Products Subtotal:</span>
                <span className="font-semibold text-slate-900">Rs. {subtotalVal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>
                  Delivery Charges ({(order as any).shipping_address?.city || (order as any).city || 'Standard Delivery'}):
                </span>
                <span className="font-bold text-blue-600">Rs. {shippingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-serif font-bold text-[#0F172A] border-t border-slate-300 pt-2">
                <span>Grand Total:</span>
                <span className="text-blue-600">Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 flex justify-between items-center text-[10px] text-slate-500">
            <p className="max-w-md italic">
              {companyDetails.invoice_footer_notes || 'Thank you for choosing Afrin Organic Oils. Certified 100% Pure Cold-Pressed Botanical Oils.'}
            </p>
            <div className="border border-slate-900 text-slate-900 font-bold p-2 rounded text-center">
              Official Seal & Signature
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
