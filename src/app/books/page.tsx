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
  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    async function loadBooks() {
      const data = await getBooks();
      setBooks(data);
      setLoading(false);
    }
    loadBooks();
  }, []);

  const isUrdu = locale === 'ur';

  const totalPages = Math.ceil(books.length / ITEMS_PER_PAGE) || 1;
  const paginatedBooks = books.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#EAF3FF] text-blue-600 border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'کتبِ حکمت و بیاضِ سلیمانی' : 'Hikmat Literature & Master Pharmacopoeia'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto">
            {isUrdu
              ? 'رسالہ مجربات، قانون مفرد اعضاء، بیاض سلیمانی اور قرابادین کا نایاب مجموعہ۔ نایاب کتب گھر بیٹھے بذریعہ ڈاک حاصل کریں۔'
              : 'Rare Qanoon Mufrad Azaa medicine classics, Biaz-e-Sulemani volume collections, and authentic herbal medical guides.'}
          </p>
        </div>
      </div>

      {/* Main Books Grid */}
      <div className="max-w-6xl mx-auto px-3 sm:px-8 py-6 sm:py-10">
        {loading ? (
          <div className="text-center py-12 text-slate-500 font-bold text-sm">
            {isUrdu ? 'کتب حکمت اپلوڈ ہو رہی ہیں...' : 'Loading Hikmat Books...'}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-6">
              {paginatedBooks.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl sm:rounded-3xl p-2.5 sm:p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-2 sm:space-y-4">
                  
                  <div className="relative aspect-[3/4] bg-slate-50 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200">
                    <img src={b.image_url} alt={b.title_en} className="w-full h-full object-cover" />
                    <div className="absolute top-1.5 left-1.5 bg-blue-600 text-white text-[9px] sm:text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow">
                      {b.format || 'Book'}
                    </div>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1">
                    <h3 className="font-serif font-bold text-xs sm:text-base text-slate-900 line-clamp-2 leading-tight">
                      {isUrdu ? b.title_ur : b.title_en}
                    </h3>
                    <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium block truncate">
                      {isUrdu ? `مصنف: ${b.author_ur}` : `Author: ${b.author_en}`}
                    </span>
                    <p className="text-xs text-slate-600 line-clamp-2 pt-1 hidden sm:block">
                      {isUrdu ? b.description_ur : (b.description_en || b.description_ur)}
                    </p>
                  </div>

                  <div className="pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                    <span className="font-serif font-extrabold text-xs sm:text-lg text-blue-600 shrink-0">
                      Rs. {Number(b.price).toLocaleString()}
                    </span>
                    <Link
                      href={`/books/${b.slug_en || b.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold flex items-center gap-1 shadow cursor-pointer text-center justify-center shrink-0"
                    >
                      <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 text-blue-200 shrink-0" />
                      <span>{isUrdu ? 'آرڈر' : 'Order'}</span>
                    </Link>
                  </div>

                </div>
              ))}
            </div>

            {/* 10-Item Pagination Bar */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-6 text-xs font-bold">
                <button
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage(p => p - 1);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-sm"
                >
                  {isUrdu ? 'سابقہ' : 'Previous'}
                </button>

                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  const isActive = currentPage === pageNum;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => {
                        setCurrentPage(pageNum);
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold shadow-sm transition-all cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white border border-blue-600 scale-105'
                          : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage(p => p + 1);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-sm"
                >
                  {isUrdu ? 'اگلا' : 'Next'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
