'use client';

import React from 'react';
import { X, Printer } from 'lucide-react';

interface AppointmentSlipModalProps {
  appointment: any | null;
  companyDetails: {
    company_name: string;
    company_address: string;
    company_phone: string;
  };
  onClose: () => void;
}

export const AppointmentSlipModal: React.FC<AppointmentSlipModalProps> = ({
  appointment,
  companyDetails,
  onClose
}) => {
  if (!appointment) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto notranslate" translate="no">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 text-slate-900 shadow-2xl relative border border-slate-200 print:shadow-none print:border-none print:p-0">
        
        {/* Controls */}
        <div className="flex justify-between items-center print:hidden border-b border-slate-200 pb-3">
          <h3 className="font-serif font-bold text-lg text-slate-900">
            Patient Consultation Slip / Token
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs shadow-blue-500/15 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Token Slip</span>
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Printable Slip Content */}
        <div className="space-y-6 text-xs font-sans">
          
          <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl font-bold border border-blue-200">
                🌿
              </div>
              <div>
                <h1 className="font-serif font-extrabold text-xl text-[#0F172A]">
                  {companyDetails.company_name || 'Yaseen Dawa Khana Dunyapur'}
                </h1>
                <p className="text-[11px] text-slate-600">
                  {companyDetails.company_address || 'Main Bazar, Dunyapur, District Lodhran'}
                </p>
                <p className="text-[11px] text-slate-600 font-bold">
                  Clinical Helpline: {companyDetails.company_phone || '+92 300 1234567'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="bg-[#EAF3FF] text-blue-700 border border-blue-200 font-bold text-xs px-3 py-1 rounded">
                CLINIC SLIP
              </span>
              <p className="font-mono font-bold text-sm text-slate-900 pt-1">
                {appointment.appointment_number}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-1">
                Patient Details:
              </span>
              <p className="font-bold text-slate-900 text-sm">{appointment.patient_name}</p>
              <p className="text-slate-600">Phone: {appointment.phone}</p>
              <p className="text-slate-600">Age: {appointment.age || 35} | City: {appointment.city || 'Dunyapur'}</p>
            </div>

            <div>
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-1">
                Consultation Timing:
              </span>
              <p className="font-bold text-blue-600">{appointment.mode}</p>
              <p className="text-slate-700 font-bold mt-1">Date: {appointment.preferred_date}</p>
              <p className="text-blue-600 font-bold mt-1">Status: {appointment.status?.toUpperCase() || 'CONFIRMED'}</p>
            </div>
          </div>

          <div className="border border-slate-200 p-4 rounded-xl space-y-1 bg-white">
            <span className="font-bold text-slate-800 block text-xs">Main Health Concern / Disease Details:</span>
            <p className="text-slate-700 leading-relaxed">{appointment.main_concern}</p>
          </div>

          <div className="border-t border-slate-200 pt-4 flex justify-between items-center text-[10px] text-slate-500">
            <p className="italic">Senior Unani Physician: Hakeem Nadir Habib</p>
            <div className="border border-slate-900 text-slate-900 font-bold p-1.5 rounded">
              Clinic Stamp & Signature
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
