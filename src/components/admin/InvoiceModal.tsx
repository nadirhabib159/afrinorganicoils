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
    : `${address.address_line_1 || address.address || 'Main Delivery Address'}, ${address.city || 'Dunyapur'}`;

  const shippingFee = Number(order.shipping_total || 250);
  const grandTotal = Number(order.grand_total || order.subtotal || 0);
  const subtotalVal = order.subtotal ? Number(order.subtotal) : Math.max(0, grandTotal - shippingFee);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto notranslate" translate="no">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-gray-900 shadow-2xl relative border-4 border-[#e1ad24] print:shadow-none print:border-none print:p-0">
        
        {/* Action Controls - Hidden on Print */}
        <div className="flex justify-between items-center print:hidden border-b border-gray-200 pb-3">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-[#244f17]" />
            <h3 className="font-serif font-bold text-lg text-gray-900">
              Official Company Invoice / Receipt
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="space-y-6 font-sans text-xs dir-ltr">
          
          <div className="flex justify-between items-start border-b-2 border-[#244f17] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#e1ad24] text-[#244f17] flex items-center justify-center text-2xl font-bold border-2 border-[#244f17]">
                🌿
              </div>
              <div>
                <h1 className="font-serif font-extrabold text-2xl text-[#244f17]">
                  {companyDetails.company_name || 'Yaseen Dawa Khana Dunyapur'}
                </h1>
                <p className="text-[11px] text-gray-600 font-medium">
                  {companyDetails.company_address || 'Main Bazar, Dunyapur, District Lodhran, Punjab'}
                </p>
                <p className="text-[11px] text-gray-600 font-semibold">
                  Phone: {companyDetails.company_phone || '+92 300 1234567'}
                </p>
              </div>
            </div>

            <div className="text-right space-y-1">
              <span className="bg-[#244f17] text-amber-300 font-extrabold text-xs px-3 py-1 rounded">
                INVOICE
              </span>
              <p className="font-mono font-bold text-sm text-gray-900 pt-1">
                {order.order_number}
              </p>
              <p className="text-[10px] text-gray-500">
                Date: {new Date(order.created_at || Date.now()).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div>
              <span className="font-bold text-gray-700 uppercase tracking-wider text-[10px] block mb-1">
                Customer Details:
              </span>
              <p className="font-bold text-gray-900 text-sm">{order.customer_name}</p>
              <p className="text-gray-600">{order.customer_phone}</p>
              <p className="text-gray-600">{order.customer_email}</p>
            </div>

            <div>
              <span className="font-bold text-gray-700 uppercase tracking-wider text-[10px] block mb-1">
                Delivery Address:
              </span>
              <p className="text-gray-800">{addressText}</p>
              <p className="text-emerald-700 font-bold mt-1">Payment: {order.payment_method?.toUpperCase() || 'COD'}</p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#244f17] text-white">
                <tr>
                  <th className="p-2.5">Item Description</th>
                  <th className="p-2.5 text-center">Qty</th>
                  <th className="p-2.5 text-right">Price</th>
                  <th className="p-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {order.order_items && order.order_items.length > 0 ? (
                  order.order_items.map((item: any, idx: number) => (
                    <tr key={idx}>
                      <td className="p-2.5 font-semibold text-gray-900">{item.name}</td>
                      <td className="p-2.5 text-center font-bold">{item.quantity}</td>
                      <td className="p-2.5 text-right">Rs. {Number(item.unit_price).toLocaleString()}</td>
                      <td className="p-2.5 text-right font-bold">Rs. {Number(item.line_total).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="p-2.5 font-semibold text-gray-900">Unani Herbal Medicine / Classical Literature Order</td>
                    <td className="p-2.5 text-center font-bold">1</td>
                    <td className="p-2.5 text-right">Rs. {subtotalVal.toLocaleString()}</td>
                    <td className="p-2.5 text-right font-bold">Rs. {subtotalVal.toLocaleString()}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-2">
            <div className="w-72 space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Products Subtotal:</span>
                <span className="font-semibold text-gray-900">Rs. {subtotalVal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>
                  Delivery Charges ({(order as any).shipping_address?.city || (order as any).city || 'Standard Delivery'}):
                </span>
                <span className="font-bold text-[#244f17]">Rs. {shippingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-serif font-bold text-[#244f17] border-t border-gray-300 pt-2">
                <span>Grand Total:</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 flex justify-between items-center text-[10px] text-gray-500">
            <p className="max-w-md italic">
              {companyDetails.invoice_footer_notes || 'Thank you for choosing Yaseen Dawa Khana Dunyapur. Pure Unani Herbal Medicine Since 1929.'}
            </p>
            <div className="border border-[#244f17] text-[#244f17] font-bold p-2 rounded text-center">
              Official Seal & Signature
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
