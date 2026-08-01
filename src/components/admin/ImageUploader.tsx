'use client';

import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  value,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-1.5 font-sans text-xs">
      <label className="font-bold text-gray-700 block">{label}</label>

      {/* Image Preview Card or File Dropzone */}
      {value ? (
        <div className="relative aspect-video w-full max-w-xs rounded-xl overflow-hidden border-2 border-emerald-800 shadow-sm bg-gray-50 group">
          <img src={value} alt="Uploaded Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full shadow transition-colors cursor-pointer"
            title="Remove Image"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[10px] p-1 text-center font-bold">
            Click X to change or replace
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-emerald-700/60 hover:border-emerald-800 bg-[#f8f2e5] hover:bg-[#f4edde] p-4 rounded-xl text-center cursor-pointer transition-colors space-y-1"
        >
          <Upload className="w-6 h-6 text-[#244f17] mx-auto" />
          <div className="text-gray-700">
            <span className="font-bold text-[#244f17]">Click to upload image</span> or drag & drop file
          </div>
          <span className="text-[10px] text-gray-400 block">PNG, JPG, WEBP, AVIF up to 5MB</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};
