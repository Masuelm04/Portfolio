"use client";

import { useState } from "react";
import { ClipboardList, FlaskConical, FileChartColumn, GitBranch } from "lucide-react";
import { translations } from "./translations";
import { useLanguage } from "./LanguageProvider";

const stages = [
  { key: "design", project: "automationExercise", name: "Automation Exercise", icon: ClipboardList },
  { key: "execute", project: "orangeHrm", name: "OrangeHRM", icon: FlaskConical },
  { key: "evidence", project: "apiFramework", name: "FakeREST API", icon: FileChartColumn },
] as const;

export default function QAWorkflow() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const [selected, setSelected] = useState<(typeof stages)[number]>(stages[0]);
  const stage = t.workflow[selected.key];

  return (
    <section aria-labelledby="workflow-title" className="mx-auto mt-14 grid max-w-7xl overflow-hidden rounded-2xl border border-slate-700 bg-[#101e32] text-white shadow-xl md:grid-cols-[2fr_3fr]">
      <div className="bg-gradient-to-br from-[#142f4c] to-[#0a1527] p-5 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
        <GitBranch className="text-cyan-300" size={20} aria-hidden="true" />
          <h2 id="workflow-title" className="text-xl font-semibold tracking-tight">{t.workflow.title}</h2>
        </div>
        <div role="group" aria-label={t.workflow.title} className="grid grid-cols-3 gap-1.5">
          {stages.map((step) => (
            <button key={step.key} type="button" onClick={() => setSelected(step)} aria-pressed={selected.key === step.key} aria-controls="workflow-example"
              className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-slate-600 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-300/10 aria-pressed:text-cyan-200">
              <step.icon size={21} aria-hidden="true" />{t.workflow[step.key].label}
            </button>
          ))}
        </div>
      </div>
      <div id="workflow-example" aria-live="polite" className="border-t border-cyan-300/25 p-5 sm:p-7 md:border-t-0 md:border-l">
          <p className="font-mono text-sm text-cyan-300">{selected.name}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{stage.title}</h3>
          <p className="mt-3 leading-7 text-slate-300">{stage.text}</p>
          <a href={`#project-${selected.project}`} className="mt-4 inline-block text-sm font-semibold text-cyan-200 underline underline-offset-4">{t.workflow.example}</a>
      </div>
    </section>
  );
}
