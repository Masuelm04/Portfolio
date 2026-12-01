"use client";

import Image from "next/image";

import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  BadgeCheck,
  Clock3,
  ExternalLink,
  GraduationCap,
  Zap,
} from "lucide-react";

import { certifications, type Certification } from "@/data/certifications";

import { useLanguage } from "./LanguageProvider";
import { translations } from "./translations";

import styles from "./Certifications.module.css";

export default function Certifications() {
  const { language } = useLanguage();
  const t = translations[language].certifications;

  return (
    <section
      id="certifications"
      className="
        bg-slate-50
        text-slate-900
        transition-colors duration-300

        dark:bg-[#08111f]
        dark:text-slate-100
      "
    >
      {/* Hero Header */}
      <div
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-blue-50
          via-white
          to-slate-100
          px-4 py-16
          transition-colors duration-300

          sm:px-6
          sm:py-20

          lg:px-8

          dark:from-[#07152f]
          dark:via-[#0a1d40]
          dark:to-[#0d2b61]
        "
      >

        {/* Decorative glow */}
        <div
          className="
            pointer-events-none
            absolute
            -right-20
            -top-24
            h-80
            w-80
            rounded-full
            bg-blue-500/20
            blur-3xl
          "
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div
              className="
                mb-5
                inline-flex
                items-center
                gap-2
                rounded-full
                border border-blue-200
                bg-blue-50
                px-4 py-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.15em]
                text-blue-700

                dark:border-blue-400/30
                dark:bg-blue-400/10
                dark:text-blue-200
              "
            >
              <GraduationCap size={16} />
              {t.eyebrow}
            </div>

            <h2
              className="
                text-4xl
                font-bold
                tracking-tight
                text-slate-950

                sm:text-5xl
                lg:text-6xl

                dark:text-white
              "
            >
              {t.title}
            </h2>

            <p
              className="
                mt-5
                max-w-3xl
                text-lg
                leading-8
                text-slate-600

                dark:text-blue-100/90
              "
            >
              {t.description}
            </p>

            {/* Mini indicators */}
            <div
              className="
                mt-10
                grid
                gap-5

                sm:grid-cols-3
              "
            >
              <GrowthItem
                icon={<BarChart3 size={20} />}
                title={t.skillsTitle}
                subtitle={t.skillsSubtitle}
              />

              <GrowthItem
                icon={<Zap size={20} />}
                title={t.technologyTitle}
                subtitle={t.technologySubtitle}
              />

              <GrowthItem
                icon={<BriefcaseBusiness size={20} />}
                title={t.futureTitle}
                subtitle={t.futureSubtitle}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Certification Cards */}
      <div
        className="
          mx-auto
          max-w-7xl
          px-4 py-12

          sm:px-6
          sm:py-16

          lg:px-8
        "
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((credential, index) => (
            <CertificationCard key={credential.id} credential={credential} featured={index === 0} />
          ))}
        </div>

        {/* Closing quote */}
        <div
          className="
            mt-8
            flex
            flex-col
            gap-5
            rounded-2xl
            border border-slate-200
            bg-white
            px-6 py-5
            shadow-sm

            sm:flex-row
            sm:items-center
            sm:justify-between

            dark:border-slate-700
            dark:bg-[#020817]
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
                flex h-11 w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-blue-50
                text-blue-600

                dark:bg-blue-500/10
                dark:text-blue-400
              "
            >
              <BookOpen size={21} />
            </div>

            <p
              className="
                font-medium
                italic
                text-slate-700

                dark:text-slate-200
              "
            >
              “{t.quote}”
            </p>
          </div>

          <div
            className="
              flex items-center
              gap-3
              text-xs
              font-semibold
              tracking-wide
              text-slate-500

              dark:text-slate-400
            "
          >
            <span>{t.continueLearning}</span>
            <ArrowRight
              size={16}
              className="text-blue-600 dark:text-blue-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function GrowthItem({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        rounded-xl
        border border-slate-200
        bg-white/80
        p-4
        shadow-sm
        backdrop-blur-sm
        transition-colors duration-300

        dark:border-white/10
        dark:bg-white/5
      "
    >
      <div
        className="
          flex h-11 w-11
          shrink-0
          items-center
          justify-center
          rounded-full
          border border-blue-200
          bg-blue-50
          text-blue-600

          dark:border-blue-400/30
          dark:bg-blue-400/10
          dark:text-blue-300
        "
      >
        {icon}
      </div>

      <div>
        <p className="font-semibold text-slate-950 dark:text-white">
          {title}
        </p>

        <p className="mt-1 text-sm text-slate-500 dark:text-blue-100/70">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function CertificationCard({ credential, featured }: { credential: Certification; featured: boolean }) {
  const { language } = useLanguage();
  const t = translations[language].certifications;
  const { title, description } = t.items[credential.id];
  const completed = credential.status === "completed";
  const StatusIcon = completed ? BadgeCheck : Clock3;
  const date = credential.date && new Intl.DateTimeFormat(language, {
    month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(credential.date + "-01T00:00:00Z"));

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <div className={styles.stage}>
        <div className={styles.mount}>
          <Image src={credential.image} alt="" fill sizes={featured ? "(min-width: 640px) 360px, 80vw" : "(min-width: 640px) 250px, 75vw"} className="object-contain" />
        </div>
      </div>
      <div className={styles.body}>
        <p className={styles.provider}>{credential.provider}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <StatusIcon size={17} aria-hidden="true" />
              {completed ? t.completed : t.inProgress}
            </span>
            {date && <time dateTime={credential.date}>{date}</time>}
          </div>
          {completed && credential.certificateUrl && (
            <a href={credential.certificateUrl} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label={`${t.viewCertificate} · ${title}`}>
              {t.viewCertificate}<ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
