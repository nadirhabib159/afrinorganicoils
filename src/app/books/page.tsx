'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { getBooks } from '@/lib/db';
import { Book } from '@/types/database';
import { BookOpen } from 'lucide-react';

export default function BooksPage() {
  const { locale, t } = useLocale();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooks() {
      const data = await getBooks();
      setBooks(data);
      setLoading(false);
    }
    loadBooks();
  }, []);

  const isUrdu = locale === 'ur';

  return (
    <div className="bg-[#f8f2e5] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-[#244f17] text-white py-12 px-4 sm:px-8 border-b-4 border-[#e1ad24] text-center shadow-lg">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center mx-auto shadow-md">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
            {isUrdu ? 'کتبِ حکمت و بیاضِ سلیمانی' : 'Hikmat Literature & Master Pharmacopoeia'}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl mx-auto">
            {isUrdu
              ? 'رسالہ مجربات، قانون مفرد اعضاء، بیاض سلیمانی اور قرابادین کا نایاب مجموعہ۔ نایاب کتب گھر بیٹھے بذریعہ ڈاک حاصل کریں۔'
              : 'Rare Qanoon Mufrad Azaa medicine classics, Biaz-e-Sulemani volume collections, and authentic herbal medical guides.'}
          </p>
        </div>
      </div>

      {/* Main Books Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
        {loading ? (
          <div className="text-center py-12 text-gray-500 font-bold text-sm">
            {isUrdu ? 'کتب حکمت اپلوڈ ہو رہی ہیں...' : 'Loading Unani Books...'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {books.map((b) => (
              <div key={b.id} className="bg-white rounded-3xl p-5 border border-emerald-900/10 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between space-y-4">
                
                <div className="relative aspect-[3/4] bg-[#f8f2e5] rounded-2xl overflow-hidden border border-emerald-800/20">
                  <img src={b.image_url} alt={b.title_en} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-[#e1ad24] text-emerald-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
                    {b.format || 'Physical Book'}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-base text-gray-900 line-clamp-2">
                    {isUrdu ? b.title_ur : b.title_en}
                  </h3>
                  <span className="text-[11px] text-gray-500 font-medium block">
                    {isUrdu ? `مصنف: ${b.author_ur}` : `Author: ${b.author_en}`}
                  </span>
                  <p className="text-xs text-gray-600 line-clamp-2 pt-1">
                    {isUrdu ? b.description_ur : (b.description_en || b.description_ur)}
                  </p>
                </div>

                <div className="pt-2 border-t flex items-center justify-between">
                  <span className="font-serif font-extrabold text-lg text-[#244f17]">
                    Rs. {Number(b.price).toLocaleString()}
                  </span>
                  <Link
                    href={`/books/${b.slug_en || b.id}`}
                    className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-amber-300" />
                    <span>{isUrdu ? 'تفصیلات اور آرڈر' : 'View Details & Order'}</span>
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
