import { site } from "@/lib/data";
import { ArrowUpRight, GitHub, LinkedIn, Mail, MapPin } from "./Icons";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-line py-16 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_100%,black,transparent)]" />
        <div className="absolute -bottom-40 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-wine/30 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            05 <span className="text-zinc-600">—</span> Contact
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s build something <span className="text-accent">good.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
            I&apos;m looking for an entry-level Software Engineer or Web Developer role — and
            I&apos;m always up for a good project, a collaboration or a conversation. My inbox is
            open.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3.5 text-[13px] font-semibold text-accent-ink transition-all hover:bg-accent-hover hover:shadow-[0_0_36px_-6px_rgba(217,74,100,0.55)] sm:w-auto sm:gap-2.5 sm:px-6 sm:text-sm"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="break-all">{site.email}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <CopyEmail />
          </div>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-10 grid max-w-4xl gap-4 sm:mt-12 sm:grid-cols-3">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-line bg-panel p-5 transition-all hover:border-accent/30 hover:bg-panel-2"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-200 transition-colors group-hover:border-accent/30 group-hover:text-accent">
                <GitHub className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <span className="mt-5 block text-sm font-medium text-white">GitHub</span>
            <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">
              {site.githubHandle}
            </span>
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-line bg-panel p-5 transition-all hover:border-accent/30 hover:bg-panel-2"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-200 transition-colors group-hover:border-accent/30 group-hover:text-accent">
                <LinkedIn className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <span className="mt-5 block text-sm font-medium text-white">LinkedIn</span>
            <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">
              {site.linkedinHandle}
            </span>
          </a>

          <div className="flex flex-col rounded-2xl border border-line bg-panel p-5">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent">
                <MapPin className="h-5 w-5" />
              </span>
            </div>
            <span className="mt-5 block text-sm font-medium text-white">Vadodara, India</span>
            <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">
              Gujarat · IST (UTC+5:30)
            </span>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-10 text-center font-mono text-xs text-zinc-600">
            Open to remote &amp; on-site opportunities across India
          </p>
        </Reveal>
      </div>
    </section>
  );
}
