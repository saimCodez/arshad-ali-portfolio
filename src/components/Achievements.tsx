const achievements = [
  "Completed 26 courses in a short, disciplined learning cycle.",
  "Earned multiple recommendation letters through consistent effort.",
  "Built momentum in AI-focused learning with a strong self-driven routine.",
];

export default function Achievements() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">Highlights</p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">Progress that already shows discipline</h2>

      <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
        {achievements.map((achievement) => (
          <div key={achievement} className="rounded-[1.5rem] border border-slate-200/80 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-black/30">
            <p className="text-sm leading-7 text-slate-600 dark:text-white/65">{achievement}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
