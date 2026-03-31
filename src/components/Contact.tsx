import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
        <div className="space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">Contact</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">Let&apos;s connect for opportunities and future work</h2>
          <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-white/55">
            A cleaner contact section gives the page a stronger finish and makes the layout feel complete.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-black/30 md:p-7">
          <div className="grid gap-5">
            <Input className="h-12 rounded-2xl border-slate-200 bg-white text-slate-950 placeholder:text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35" placeholder="Your name" />
            <Input className="h-12 rounded-2xl border-slate-200 bg-white text-slate-950 placeholder:text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35" placeholder="Your email" />
            <Textarea className="min-h-32 rounded-2xl border-slate-200 bg-white text-slate-950 placeholder:text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35" placeholder="Tell me a little about your project or message" />
            <Button className="h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:scale-105 transition">Send Message</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
