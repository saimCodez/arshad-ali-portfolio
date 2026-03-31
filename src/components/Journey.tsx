const journey = [
  {
    phase: "Foundation",
    description: "Started with disciplined study and a strong focus on digital skills.",
  },
  {
    phase: "Current",
    description: "Learning AI and Data Science at SMIT Hyderabad with practical intent.",
  },
  {
    phase: "Direction",
    description: "Turning learning into stronger portfolio work, client value, and real outcomes.",
  },
];

export default function Journey() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <div className="mb-10 md:mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">Journey</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">A focused path with a clearer next step</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {journey.map((item, index) => (
          <div key={item.phase} className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/90 p-7 dark:border-white/10 dark:bg-black/30">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-200/80">0{index + 1}</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{item.phase}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/55">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
