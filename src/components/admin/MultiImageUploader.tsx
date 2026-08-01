'use client';

import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface MultiImageUploaderProps {
  label: string;
  values: string[];
  onChange: (urls: string[]) => void;
}

export const MultiImageUploader: React.FC<MultiImageUploaderProps> = ({
  label,
  values = [],
  onChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newUrls: string[] = [...values];
    let loadedCount = 0;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          newUrls.push(reader.result);
        }
        loadedCount++;
        if (loadedCount === files.length) {
          onChange(newUrls);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (indexToRemove: number) => {
    const updated = values.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  return (
    <div className="space-y-2 font-sans text-xs">
      <label className="font-bold text-gray-700 block">{label}</label>

      {/* Grid of uploaded thumbnail previews */}
      {values.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pb-2">
          {values.map((url, idx) => (
            <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border-2 border-emerald-800 shadow-sm bg-gray-50 group">
              <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-1 right-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full shadow transition-colors cursor-pointer"
                title="Remove Image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Multi-File Upload Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-emerald-700/60 hover:border-emerald-800 bg-[#f8f2e5] hover:bg-[#f4edde] p-4 rounded-xl text-center cursor-pointer transition-colors space-y-1"
      >
        <Upload className="w-5 h-5 text-[#244f17] mx-auto" />
        <div className="text-gray-700 font-bold text-xs">
          <span className="text-[#244f17]">Click to select multiple gallery images</span> or drag & drop
        </div>
        <span className="text-[10px] text-gray-400 block">Select 1 or more images (PNG, JPG, WEBP)</span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFilesChange}
          className="hidden"
        />
      </div>
    </div>
  );
};
