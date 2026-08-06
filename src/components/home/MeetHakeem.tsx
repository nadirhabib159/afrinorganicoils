'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { Practitioner } from '@/types/database';
import { UserCheck, Award, Calendar } from 'lucide-react';

interface MeetHakeemProps {
  practitioners: Practitioner[];
}

export const MeetHakeem: React.FC<MeetHakeemProps> = ({ practitioners }) => {
  const { locale } = useLocale();

  return (
    <section className="py-8 sm:py-14 px-3 sm:px-8 bg-white border-b border-[#E5EAF2]">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-[10px] sm:text-xs font-bold text-[#3B82F6] uppercase tracking-widest">
            {locale === 'ur' ? 'ہمارے ماہر معالجین' : 'Expert Qanoon Mufrad Azaa Physicians'}
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-[#0F172A]">
            {locale === 'ur' ? 'یٰسین دواخانہ کے اطباء کرام' : 'Meet Our Hakeem Practitioners'}
          </h2>
          <p className="text-[11px] sm:text-sm text-slate-600">
            {locale === 'ur'
              ? 'قانون مفرد اعضاء کی روایات اور سائنسی بصیرت کے امین اطباء کرام دنیا پور۔'
              : 'Dedicated physicians carrying forward nearly 70 years of Qanoon Mufrad Azaa healing excellence.'
            }
          </p>
        </div>

        {/* 2-Column Grid on Mobile / 2-Column Grid on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-8">
          {practitioners.map((hakeem) => {
            const name = locale === 'ur' ? hakeem.name_ur : hakeem.name_en;
            const qual = locale === 'ur' ? hakeem.qualifications_ur : hakeem.qualifications_en;
            const bio = locale === 'ur' ? hakeem.bio_ur : hakeem.bio_en;
            const avail = locale === 'ur' ? hakeem.availability_ur : hakeem.availability_en;

            return (
              <div
                key={hakeem.id}
                className="bg-[#F8FAFC] rounded-2xl p-3 sm:p-6 border border-[#E5EAF2] shadow-xs flex flex-col sm:flex-row gap-3 sm:gap-6 items-center text-center sm:text-left justify-between"
              >
                <div className="w-20 h-20 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-[#DCEBFF] shadow-xs">
                  <img
                    src={hakeem.image_url || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2 sm:space-y-3 flex-1 w-full">
                  <div>
                    <h3 className="text-xs sm:text-xl font-serif font-bold text-[#0F172A] leading-tight">
                      {name}
                    </h3>
                    <p className="text-[10px] sm:text-xs font-bold text-[#3B82F6] flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                      <Award className="w-3 h-3 text-[#3B82F6] shrink-0" />
                      <span className="truncate">{qual}</span>
                    </p>
                  </div>

                  <p className="text-[10px] sm:text-xs text-slate-600 leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {bio}
                  </p>

                  <div className="pt-1.5 sm:pt-2 flex flex-col sm:flex-row justify-between items-center gap-1.5 border-t border-[#E5EAF2] text-[10px] sm:text-xs">
                    <span className="text-slate-500 hidden sm:flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>{avail}</span>
                    </span>

                    <Link
                      href="/medical-consultation"
                      className="w-full sm:w-auto bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-3 py-1.5 rounded-xl font-bold text-[10px] sm:text-xs shadow-xs shadow-blue-500/15 text-center transition-all cursor-pointer"
                    >
                      {locale === 'ur' ? 'اپائنٹمنٹ (Rs. ' + hakeem.fee + ')' : 'Book (Rs. ' + hakeem.fee + ')'}
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
