'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { FileText, Calendar, User } from 'lucide-react';

export default function BlogsPage() {
  const { locale, t } = useLocale();
  const isUrdu = locale === 'ur';

  const [blogs, setBlogs] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    fetch('/api/admin/data')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.blogs && data.blogs.length > 0) {
          setBlogs(data.blogs);
        } else {
          setBlogs(dummyBlogs);
        }
      })
      .catch(() => setBlogs(dummyBlogs));
  }, []);

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE) || 1;
  const paginatedBlogs = blogs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const dummyBlogs = [
    {
      id: '1',
      title_en: 'Benefits & Identification of Pure Sidr (Berry) Honey',
      title_ur: 'خالص بیری کے شہد کے فوائد اور شناخت کا طریقہ',
      excerpt_en: 'Sidr honey harvested from natural wild Sidr trees possesses immense antibacterial and therapeutic properties for liver and immune health.',
      excerpt_ur: 'شہد کی مکھیاں جب سدر (بیری) کے پھولوں سے رس حاصل کرتی ہیں تو اس میں شفا کے بے شمار خزانے جمع ہو جاتے ہیں۔۔۔',
      category: 'Herbal Remedies',
      published_at: '31 July 2026',
      author: 'Hakeem Muhammad Tahir Yaseen',
      image_url: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: '2',
      title_en: '100% Qanoon Mufrad Azaa Treatment for Nerve Weakness & Fatigue',
      title_ur: 'اعصابی کمزوری اور سستی کا 100% قانون مفرد اعضاء علاج',
      excerpt_en: 'Classical formulations combining saffron, marwareed, and amber provide vital restoration to brain and muscular endurance.',
      excerpt_ur: 'زعفران، مروارید اور عنبر کے کلاسیکی ملاپ سے تیار کردہ خمیرہ جات جسمانی توانائی کی بحالی کا اہم ذریعہ ہیں۔۔۔',
      category: 'Qanoon Mufrad Azaa',
      published_at: '28 July 2026',
      author: 'Hakeem Muhammad Tahir Yaseen',
      image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#EAF3FF] text-blue-600 border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
            <FileText className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'طبی مضامین و طبی رہنمائی' : 'Qanoon Mufrad Azaa Health Blogs & Medical Articles'}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto">
            {isUrdu
              ? 'صحت بخش روایتی قانون مفرد اعضاء نسخے، جڑی بوٹیوں کی معلومات اور پرہیز۔'
              : 'Authentic herbal treatment guides, medicinal plant research, and natural wellness tips by senior physicians.'}
          </p>
        </div>
      </div>

      {/* Main Blogs Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {paginatedBlogs.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between h-full">
                
                {/* Fixed Aspect Image Container */}
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={post.image_url || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80'}
                    alt={isUrdu ? post.title_ur : post.title_en}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-extrabold shadow">
                    {post.category || 'Qanoon Mufrad Azaa'}
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-600" />
                        {new Date(post.created_at || Date.now()).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-blue-600" />
                        {post.author || 'Hakeem Muhammad Tahir Yaseen'}
                      </span>
                    </div>

                    <h2 className="font-serif font-extrabold text-lg text-slate-900 leading-snug">
                      {isUrdu ? post.title_ur : post.title_en}
                    </h2>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {isUrdu ? post.excerpt_ur || post.content_ur : post.excerpt_en || post.content_en}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <button className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer">
                      <span>{isUrdu ? 'مضمون پڑھیں ←' : 'Read Article →'}</span>
                    </button>
                  </div>
                </div>

              </article>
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
      </div>

    </div>
  );
}
