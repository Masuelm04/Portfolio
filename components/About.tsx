"use client";

import Image from "next/image";
import { Languages, Mail, MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { translations } from "./translations";

export default function About() {
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section id="about" aria-labelledby="about-title" className="section-surface-a px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 id="about-title" className="mb-8 border-b border-slate-200 pb-5 text-4xl font-bold tracking-tight dark:border-slate-700 sm:text-5xl">
          {t.title}
        </h2>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.8fr)] lg:gap-16">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              <Image src="/images/profile.jpeg" alt="" width={144} height={144} className="size-20 rounded-xl object-cover lg:size-36" />
              <div>
                <p className="text-xl font-bold">Masuel Matos</p>
                <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">{t.role}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-3"><MapPin size={17} aria-hidden="true" />{t.location}</li>
              <li className="flex items-center gap-3"><Languages size={17} aria-hidden="true" />{t.languages}</li>
            </ul>
          </div>
          <div className="max-w-[68ch]">
            <p className="mb-5 text-2xl leading-tight font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">{t.lead}</p>
            <div className="space-y-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-slate-300">
              <p>{t.paragraph1}</p>
              <p>{t.paragraph2}</p>
            </div>
            <a href="#contact" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">
              <Mail size={18} aria-hidden="true" />{t.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
