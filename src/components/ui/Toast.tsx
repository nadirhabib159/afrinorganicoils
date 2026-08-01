'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border-2 transition-all transform animate-bounce-short notranslate"
      style={{
        backgroundColor: isSuccess ? '#244f17' : '#991b1b',
        borderColor: isSuccess ? '#e1ad24' : '#fca5a5',
        color: '#ffffff'
      }}
      translate="no"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-rose-300 shrink-0" />
      )}
      <span className="font-sans font-bold text-xs leading-snug">{message}</span>
      <button
        onClick={onClose}
        className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer ml-2"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
