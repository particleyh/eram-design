'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import defaultTeam from '@/public/team-data.json';

type TeamMember = {
  id: string;
  image: string;
  nameAr: string;
  nameEn: string;
  expAr: string;
  expEn: string;
  eduAr: string;
  eduEn: string;
};

export default function Team({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(defaultTeam);

  useEffect(() => {
    fetch('/team-data.json', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : defaultTeam)
      .then((data) => Array.isArray(data) && setTeamMembers(data))
      .catch(() => setTeamMembers(defaultTeam));
  }, []);

  const t = {
    badge: isEnglish ? 'CORE_TEAM' : 'فريق العمل',
    title: isEnglish ? 'Engineering meets Artificial Intelligence' : 'فريق يجمع بين هندسة البرمجيات والذكاء الإصطناعي',
    desc: isEnglish ? 'An integrated team combining design, UX, and advanced software engineering to launch scalable projects.' : 'نعمل كمنظومة متكاملة لربط واجهات الاستخدام بتطوير تقني متقدم لتنفيذ مشاريع قابلة للتوسع والتطوير المستمر.',
    exp: isEnglish ? 'Experience: ' : 'الخبرة: ',
    edu: isEnglish ? 'Academic: ' : 'أكاديمياً: ',
  };

  return (
    <section className="section relative overflow-hidden bg-slate-50 py-16 lg:py-24" id="team">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c708_1px,transparent_1px),linear-gradient(to_bottom,#0284c708_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="container relative z-10 mx-auto flex flex-col items-center px-6">
        <div className="reveal mx-auto mb-16 flex max-w-3xl flex-col items-center text-center" style={{ "--reveal-delay": "0s" } as CSSProperties}>
          <div className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-primary shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
            {t.badge}
          </div>
          <h2 className="mb-6 text-center text-4xl font-black leading-tight text-slate-900 drop-shadow-sm lg:text-5xl">
            {t.title}
          </h2>
          <p className="max-w-2xl text-center text-lg text-slate-600">
            {t.desc}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, idx) => (
            <div key={member.id || idx} className="reveal group relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm transition hover:border-primary/40" style={{ "--reveal-delay": `${idx * 0.05}s` } as CSSProperties}>
              <div className="relative mb-5 h-24 w-24 overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 shadow-sm transition group-hover:border-primary">
                <Image src={`/uploads/team/${member.image}`} alt={isEnglish ? member.nameEn : member.nameAr} fill className="object-cover" sizes="96px" />
              </div>
              <div className="mb-1 w-full text-2xl font-black text-slate-900 transition group-hover:text-primary">
                {isEnglish ? member.nameEn : member.nameAr}
              </div>
              <p className="mb-2 w-full text-center text-sm font-medium text-slate-700">
                <span className="font-bold text-slate-900">{t.exp}</span>
                {isEnglish ? member.expEn : member.expAr}
              </p>
              <p className="w-full text-center text-sm font-medium text-slate-600">
                <span className="font-bold text-slate-900">{t.edu}</span>
                {isEnglish ? member.eduEn : member.eduAr}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
