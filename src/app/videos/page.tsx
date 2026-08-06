'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { Video } from 'lucide-react';

export default function VideosPage() {
  const { locale, t } = useLocale();
  const isUrdu = locale === 'ur';

  const [videos, setVideos] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    fetch('/api/admin/data')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.videos && data.videos.length > 0) {
          setVideos(data.videos);
        } else {
          setVideos(dummyVideos);
        }
      })
      .catch(() => setVideos(dummyVideos));
  }, []);

  const totalPages = Math.ceil(videos.length / ITEMS_PER_PAGE) || 1;
  const paginatedVideos = videos.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const dummyVideos = [
    {
      id: '1',
      title_en: 'Easy Recipe & Testing Method for Identifying Pure Sidr Honey - Hakeem Muhammad Tahir Yaseen',
      title_ur: 'خالص بیری کا شہد پہچاننے کی آسان ترکیب - حکیم محمد طاہر یاسین',
      video_id: 'dQw4w9WgXcQ',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: '2',
      title_en: 'Therapeutic Benefits of Majun Shabab & Muscle Restorative Tonics',
      title_ur: 'معجون شباب آور اور مقوی اعصاب خمیرہ جات کے طبی فوائد',
      video_id: 'dQw4w9WgXcQ',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-16 notranslate" translate="no">
      
      {/* Hero Banner */}
      <div className="bg-white text-slate-900 py-12 px-4 sm:px-8 border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#EAF3FF] text-blue-600 border border-blue-200 flex items-center justify-center mx-auto shadow-sm">
            <Video className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0F172A]">
            {isUrdu ? 'طبی ویڈیوز اور رہنما بیانات' : 'Qanoon Mufrad Azaa Video Lectures & Guidance'}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto">
            {isUrdu
              ? 'حکیم صاحب کے طبی بیانات اور قانون مفرد اعضاء ادویات کی تیاری کے مستند ولاگز۔'
              : 'Authentic video lectures, herbal formulation guides, and health vlogs by Hakeem Muhammad Tahir Yaseen.'}
          </p>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paginatedVideos.map((vid) => {
              const videoUrl = vid.embed_url || vid.video_url || (vid.video_id ? `https://www.youtube.com/embed/${vid.video_id}` : 'https://www.youtube.com/embed/dQw4w9WgXcQ');
              return (
                <div key={vid.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-xl transition-all space-y-3 p-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-inner">
                    <iframe
                      src={videoUrl}
                      title={vid.title_en || vid.title_ur}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <div className="px-2 pb-2 space-y-1">
                    <h3 className="font-serif font-bold text-sm text-slate-900 leading-snug">
                      {isUrdu ? vid.title_ur : vid.title_en}
                    </h3>
                    {vid.description_ur && (
                      <p className="text-xs text-slate-600 font-medium">
                        {isUrdu ? vid.description_ur : vid.description_en}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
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
