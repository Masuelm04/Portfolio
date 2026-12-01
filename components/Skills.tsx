"use client";

import { Braces, Cable, ClipboardCheck, Database, GitBranch, Layers, ListChecks } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { translations } from "./translations";

const disciplines = [
  { key: "testing", icon: ClipboardCheck },
  { key: "programming", icon: Braces },
  { key: "apis", icon: Cable },
  { key: "databases", icon: Database },
  { key: "engineering", icon: GitBranch },
] as const;

export default function Skills() {
  const { language } = useLanguage();
  const t = translations[language].skills;
  const automation = t.categories.automation;

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-surface-b px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-3xl">
          <h2 id="skills-title" className="text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{t.description}</p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <article className="overflow-hidden rounded-2xl bg-linear-to-br from-[#122f55] to-[#091729] text-white shadow-sm">
            <div className="border-b border-white/15 p-6 sm:p-8">
              <Layers size={30} className="mb-5 text-cyan-300" aria-hidden="true" />
              <h3 className="text-3xl font-semibold tracking-tight">{automation.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {automation.frameworks.map((name) => (
                  <li key={name} className="rounded-md border border-cyan-200/25 bg-cyan-200/10 px-3 py-1 font-mono text-sm font-semibold text-cyan-100">{name}</li>
                ))}
              </ul>
            </div>
            <ul className="space-y-3 p-6 sm:p-8">
              {automation.items.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-6 text-slate-100">
                  <ListChecks size={18} className="mt-1 shrink-0 text-cyan-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7 dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
            {disciplines.map(({ key, icon: Icon }) => {
              const category = t.categories[key];
              return (
                <article key={key} className="flex items-start gap-4 py-5">
                  <Icon size={22} className="mt-1 shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">{category.title}</h3>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {category.items.map((item) => (
                        <li key={item} className="border-l-2 border-blue-200 pl-2 dark:border-slate-600">{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
