"use client";

import QAWorkflow from "./QAWorkflow";
import { projects } from "@/data/projects";
import Image from "next/image";
import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

import { useLanguage } from "./LanguageProvider";
import { translations } from "./translations";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;

  return (
    <section
      id="home"
      className="
        bg-gradient-to-br
        from-white
        via-slate-50
        to-blue-50/60

        px-4
        pb-20
        pt-28

        text-slate-900
        transition-colors duration-300

        sm:px-6
        sm:pb-24
        sm:pt-32

        lg:px-8

        dark:from-[#020817]
        dark:via-[#07152f]
        dark:to-[#0d2b61]
        dark:text-slate-100
    "
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Left Column */}
        <div>
          <p
            className="
              mb-4
              text-sm
              font-semibold
              uppercase
              tracking-[0.2em]
              text-blue-600

              dark:text-blue-400
            "
          >
            {t.eyebrow}
          </p>

          <h1
            className="
              max-w-3xl
              text-4xl
              font-bold
              leading-tight
              tracking-tight
              text-slate-950

              sm:text-5xl
              lg:text-6xl

              dark:text-white
            "
          >
            {t.titleStart}{" "}
            <span className="text-blue-600 dark:text-blue-400">
              {t.titleHighlight}
            </span>
          </h1>

          {/* Reserve the original spacing as the localized copy wraps. */}
          <p aria-hidden="true" className="invisible mt-6 max-w-2xl text-lg leading-8">
            {t.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#projects" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">{t.projectsButton} ({projects.length})</a>
            <a href="https://github.com/Masuelm04" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline"><FaGithub aria-hidden="true" />GitHub</a>
            <a href="https://www.linkedin.com/in/masuelmatos" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 hover:text-blue-600"><FaLinkedin size={20} /></a>
            <a href="mailto:masuelm04@gmail.com" aria-label={translations[language].navbar.contact} className="p-2 hover:text-blue-600"><Mail size={20} /></a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative aspect-square w-80 max-w-full rounded-full border border-blue-200 bg-gradient-to-br from-blue-50 to-slate-100 shadow-xl shadow-blue-100/50 sm:w-96 dark:border-blue-500/30 dark:from-blue-950/40 dark:to-slate-950 dark:shadow-blue-950/30">
            <Image
              src="/images/profile.jpeg"
              alt="Masuel Matos"
              fill
              preload
              sizes="(min-width: 640px) 384px, (max-width: 351px) calc(100vw - 32px), 320px"
              className="rounded-full object-cover p-2"
            />
          </div>
        </div>
      </div>

      <QAWorkflow />
    </section>
  );
}
