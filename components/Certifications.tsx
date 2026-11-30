"use client";

import Image from "next/image";
import { BadgeCheck, Clock3, ExternalLink } from "lucide-react";
import { certifications, type Certification } from "@/data/certifications";
import { useLanguage } from "./LanguageProvider";
import { translations } from "./translations";
import styles from "./Certifications.module.css";

export default function Certifications() {
  const { language } = useLanguage();
  const t = translations[language].certifications;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-slate-50 px-4 py-20 text-slate-950 sm:px-6 lg:px-8 dark:bg-[#08111f] dark:text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 grid items-end gap-5 border-b border-slate-300 pb-8 lg:grid-cols-2 dark:border-slate-700">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">{t.eyebrow}</p>
            <h2 id="certifications-title" className="text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.description}</p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((credential, index) => (
            <CertificationCard key={credential.id} credential={credential} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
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
