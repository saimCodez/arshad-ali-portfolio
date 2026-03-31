import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Certificate = {
  title: string;
  issuer: string;
  file: string;
  previewType?: "image";
  previewSrc?: string;
  accent: string;
};

const certificates: Certificate[] = [
  {
    title: "AI Fundamentals",
    issuer: "IBM SkillsBuild",
    file: "/certificates/ibm-skillsbuild.pdf",
    previewType: "image",
    previewSrc: "/certificates/ibm-artificial-intelligence-fundamentals.png",
    accent: "from-pink-300 via-pink-400 to-fuchsia-500",
  },
  {
    title: "Google AI Essentials",
    issuer: "Google",
    file: "/certificates/google-ai-essentials.pdf",
    accent: "from-blue-500 via-cyan-400 to-emerald-400",
  },
  {
    title: "HP LIFE Online Cource",
    issuer: "HP LIFE | HP Foundation",
    file: "/certificates/hp-life-certificate.pdf",
    accent: "from-blue-700 via-sky-500 to-cyan-300",
  },
  {
    title: "Google Prompting Essentials",
    issuer: "Google",
    file: "/certificates/google-course.pdf",
    accent: "from-blue-600 via-indigo-500 to-violet-500",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    file: "/certificates/modern-ai-certificate.pdf",
    accent: "from-violet-500 via-fuchsia-500 to-rose-400",
  },
  {
    title: "Data Science Intern Offer Letter",
    issuer: "Prodigy Info Tech",
    file: "/certificates/prodigy-info-tech.pdf",
    accent: "from-slate-500 via-cyan-500 to-teal-400",
  },
  {
    title: "Data Science Internship",
    issuer: "Arch Technologies",
    file: "/certificates/arch-tech-certificate.pdf",
    accent: "from-cyan-500 via-blue-500 to-indigo-500",
  },
  {
    title: "Geneartive AI Mastermind",
    issuer: "Outskill",
    file: "/certificates/outskill-certificate.pdf",
    accent: "from-emerald-500 via-lime-400 to-yellow-300",
  },
  {
    title: "Coding Night-2026 (Hackathon)",
    issuer: "Saylani | S.M.I.T",
    file: "/certificates/saylani-certificate.pdf",
    accent: "from-emerald-500 via-green-500 to-lime-400",
  },
  {
    title: "Python Essentials 2",
    issuer: "Python Institute",
    file: "/certificates/python-essentials-2.pdf",
    accent: "from-orange-400 via-amber-500 to-yellow-300",
  },
  {
    title: "Apply AI: Update Your Resume",
    issuer: "Cisco Networking Academy",
    file: "/certificates/apply-ai-certificate.pdf",
    accent: "from-fuchsia-500 via-purple-500 to-blue-500",
  },
  {
    title: "Virtual Internship Program",
    issuer: "CodeAlpha",
    file: "/certificates/codealpha-letter.pdf",
    accent: "from-slate-700 via-blue-600 to-cyan-400",
  },
  {
    title: "1 Million Prompters",
    issuer: "Dubai Future Foundation",
    file: "/certificates/one-million-prompters.pdf",
    accent: "from-rose-500 via-pink-500 to-orange-400",
  },
];

function CertificatePreview({ certificate }: { certificate: Certificate }) {
  if (certificate.previewType === "image" && certificate.previewSrc) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white/80 dark:border-white/10 dark:bg-white/5">
        <Image
          src={certificate.previewSrc}
          alt={certificate.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-gradient-to-br ${certificate.accent} p-5 dark:border-white/10`}
    >
      <div className="absolute inset-0 bg-black/15" />
      <div className="relative flex h-full flex-col justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/75">
          Certificate
        </p>
        <div>
          <h3 className="max-w-[14ch] text-2xl font-semibold leading-tight text-white">
            {certificate.title}
          </h3>
          <p className="mt-3 text-sm font-medium text-white/80">
            {certificate.issuer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section className="rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.2)] md:p-12">
      <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-white/40">
            Certifications
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Learning backed by recognized platforms
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-white/55">
          These certifications show consistency, curiosity, and a clear commitment to growth.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {certificates.map((certificate, index) => (
          <Card
            key={certificate.file}
            className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/90 py-0 shadow-none backdrop-blur-xl dark:border-white/10 dark:bg-black/30 hover:scale-105 transition"
          >
            <CardContent className="space-y-6 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-white/40">
                    Certificate {index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-2 text-sm text-cyan-700 dark:text-cyan-200/85">
                    {certificate.issuer}
                  </p>
                </div>
                <div className="rounded-2xl border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
                  Verified
                </div>
              </div>

              <CertificatePreview certificate={certificate} />

              <Button
                asChild
                className="h-11 w-full rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:scale-105 transition"
              >
                <a href={certificate.file} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 size-4" /> View Certificate
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
