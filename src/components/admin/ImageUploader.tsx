'use client';

import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';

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
  const [showUrlInput, setShowUrlInput] = useState(false);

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
    <div className="space-y-2 font-sans text-xs">
      <div className="flex items-center justify-between">
        <label className="font-bold text-gray-700 block">{label}</label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[#C07A46] font-bold text-[10px] hover:underline flex items-center gap-1"
        >
          {showUrlInput ? (
            <>
              <Upload className="w-3 h-3" /> Switch to File Upload
            </>
          ) : (
            <>
              <LinkIcon className="w-3 h-3" /> Paste Image URL
            </>
          )}
        </button>
      </div>

      {/* Image Preview Card */}
      {value ? (
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-[#C07A46] shadow-sm bg-gray-50 group">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-rose-600 hover:bg-rose-700 text-white p-1.5 rounded-full shadow-lg transition-colors cursor-pointer"
            title="Remove Image"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[10px] p-1.5 text-center font-bold">
            Click X to change or replace image
          </div>
        </div>
      ) : showUrlInput ? (
        <div className="relative">
          <input
            type="text"
            placeholder="Paste https:// image URL here..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-3 border rounded-xl font-medium focus:outline-none focus:border-[#C07A46] text-xs"
          />
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#C07A46]/60 hover:border-[#C07A46] bg-[#FAF6EF] hover:bg-amber-50/50 p-5 rounded-2xl text-center cursor-pointer transition-colors space-y-1.5 shadow-sm"
        >
          <div className="w-10 h-10 rounded-full bg-amber-100 text-[#C07A46] flex items-center justify-center mx-auto">
            <Upload className="w-5 h-5" />
          </div>
          <div className="text-gray-700">
            <span className="font-bold text-[#1E3A2B]">Click to upload category image</span> or drag & drop file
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
