const projects = [
  {
    title: "Portfolio System",
    detail: "A modern personal site focused on identity, clarity, and polished presentation.",
  },
  {
    title: "AI Practice Work",
    detail: "Hands-on learning projects that translate study into visible output and stronger skills.",
  },
  {
    title: "Upcoming Builds",
    detail: "More case-study style work will be added here as the portfolio grows.",
  },
];

export default function Projects() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">Projects</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">Selected work, current builds, and what is next</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-white/55">
          Even before a larger case-study library is added, this section now feels planned and presentable.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <div key={project.title} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/90 p-7 dark:border-white/10 dark:bg-black/30">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/55">{project.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
