"use client";

import { useState } from "react";
import Image from "next/image";
import { ClipboardList, FlaskConical, FileChartColumn, GitBranch, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { projects } from "@/data/projects";
import { translations } from "./translations";
import { useLanguage } from "./LanguageProvider";

const stages = [
  { key: "design", project: "automationExercise", name: "Automation Exercise", icon: ClipboardList },
  { key: "execute", project: "orangeHrm", name: "OrangeHRM", icon: FlaskConical },
  { key: "evidence", project: "apiFramework", name: "FakeREST API", icon: FileChartColumn },
] as const;

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const [selected, setSelected] = useState<(typeof stages)[number]>(stages[0]);
  const stage = t.workflow[selected.key];

  return (
    <section id="home" className="qa-intro px-4 pt-28 pb-6 sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <div className="mb-5 flex items-center gap-4">
            <Image src="/images/profile.jpeg" alt="" width={64} height={64} preload className="size-16 rounded-full border-2 border-blue-300 object-cover" />
            <div>
              <p className="text-lg font-bold">Masuel Matos</p>
              <p className="font-mono text-sm text-blue-700 dark:text-blue-300">QA Automation Engineer</p>
            </div>
          </div>
          <h1 className="max-w-2xl text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">{t.titleStart} <span className="text-blue-700 dark:text-blue-300">{t.titleHighlight}</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#projects" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">{t.projectsButton} ({projects.length})</a>
            <a href="https://github.com/Masuelm04" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline"><FaGithub aria-hidden="true" />GitHub</a>
            <a href="https://www.linkedin.com/in/masuelmatos" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 hover:text-blue-600"><FaLinkedin size={20} /></a>
            <a href="mailto:masuelm04@gmail.com" aria-label={translations[language].navbar.contact} className="p-2 hover:text-blue-600"><Mail size={20} /></a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#101e32] text-white shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/15 bg-[#0a1527] px-5 py-4 sm:px-7">
            <GitBranch className="text-cyan-300" size={20} aria-hidden="true" />
            <h2 className="font-mono text-base font-semibold">{t.workflow.title}</h2>
          </div>
          <div className="p-5 sm:p-7">
            <div role="group" aria-label={t.workflow.title} className="grid grid-cols-3 gap-1.5">
              {stages.map((step) => (
                <button key={step.key} type="button" onClick={() => setSelected(step)} aria-pressed={selected.key === step.key} aria-controls="workflow-example"
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-slate-600 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-300/10 aria-pressed:text-cyan-200">
                  <step.icon size={21} aria-hidden="true" />{t.workflow[step.key].label}
                </button>
              ))}
            </div>
            <div id="workflow-example" aria-live="polite" className="mt-6 border-l-2 border-cyan-400 pl-5">
              <p className="font-mono text-sm text-cyan-300">{selected.name}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{stage.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{stage.text}</p>
              <a href={`#project-${selected.project}`} className="mt-4 inline-block text-sm font-semibold text-cyan-200 underline underline-offset-4">{t.workflow.example}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
