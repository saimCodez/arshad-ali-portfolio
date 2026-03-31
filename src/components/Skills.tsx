import { Card, CardContent } from "@/components/ui/card";

const skills = [
  {
    title: "AI and Data Science",
    detail: "Focused on structured learning, analytics thinking, and practical AI workflows.",
  },
  {
    title: "Prompt Engineering",
    detail: "Designing clearer prompts, output structure, and better AI-assisted work habits.",
  },
  {
    title: "Office and Digital Workflow",
    detail: "Organizing documents, communication, and daily execution with professional consistency.",
  },
];

export default function Skills() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">Core Skills</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">Strengths I am actively sharpening</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-white/55">
          A focused skill set presented in a cleaner format, so the section feels more deliberate and less empty.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((skill) => (
          <Card key={skill.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/90 py-0 shadow-none backdrop-blur-xl dark:border-white/10 dark:bg-black/30 hover:scale-105 transition">
            <CardContent className="p-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-200/80">Skill Area</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{skill.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/55">{skill.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
