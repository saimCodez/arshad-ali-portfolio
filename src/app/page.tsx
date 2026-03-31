import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Hero from "@/components/hero";
import ScrollProgress from "@/components/ScrollProgress";
import ThemeToggle from "@/components/ThemeToggle";

export default function Page() {
  return (
    <main className="overflow-x-hidden text-slate-950 dark:text-white">
      <ScrollProgress />
      <ThemeToggle />
      <Hero />

      <div className="mx-auto w-full max-w-7xl px-5 py-18 md:px-10 md:py-28">
        <div className="space-y-10 md:space-y-12">
          <div className="inline-flex items-center gap-3 rounded-full border border-slate-300/80 bg-white/88 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/70">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Personal Portfolio
          </div>

          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Python • Data Analytics • Visualization • Chatbots • Automation • Dashboards
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-700 dark:text-white/60 md:text-base">
              This layout keeps your existing motion and turns the rest of the page into a sharper,
              more modern portfolio with clearer hierarchy and less empty space.
            </p>
          </div>
        </div>

        <div className="mt-14 space-y-12 md:mt-16 md:space-y-16">
          <About />
          <Skills />
          <Certifications />
          <Achievements />
          <Journey />
          <Projects />
          <Contact />
        </div>
      </div>
    </main>
  );
}
