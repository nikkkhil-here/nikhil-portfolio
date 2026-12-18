import type { ReactNode } from "react";
import { site } from "@/lib/data";
import { ArrowDown, ArrowUpRight } from "./Icons";
import RotatingRole from "./RotatingRole";

const stats = [
  { value: "14", label: "pages shipped for a live business site" },
  { value: "3", label: "showcase projects across web, mobile & NLP" },
  { value: "7.66", label: "current CGPA · B.Tech CSE" },
  { value: "2027", label: "expected graduation year" },
];

function Str({ children }: { children: ReactNode }) {
  return <span className="text-[#f0b7a0]">&quot;{children}&quot;</span>;
}

function Prop({ children }: { children: ReactNode }) {
  return <span className="text-zinc-300">{children}</span>;
}

function Pun({ children }: { children: ReactNode }) {
  return <span className="text-zinc-500">{children}</span>;
}

const codeLines: { n: number; content: ReactNode }[] = [
  {
    n: 1,
    content: (
      <>
        <span className="text-accent">const</span> <span className="text-white">profile</span>{" "}
        <Pun>= {"{"}</Pun>
      </>
    ),
  },
  {
    n: 2,
    content: (
      <>
        {"  "}
        <Prop>name</Prop>
        <Pun>:</Pun> <Str>Nikhil Nandakumar</Str>
        <Pun>,</Pun>
      </>
    ),
  },
  {
    n: 3,
    content: (
      <>
        {"  "}
        <Prop>role</Prop>
        <Pun>:</Pun> <Str>Software Engineer</Str>
        <Pun>,</Pun>
      </>
    ),
  },
  {
    n: 4,
    content: (
      <>
        {"  "}
        <Prop>location</Prop>
        <Pun>:</Pun> <Str>Vadodara, India</Str>
        <Pun>,</Pun>
      </>
    ),
  },
  {
    n: 5,
    content: (
      <>
        {"  "}
        <Prop>education</Prop>
        <Pun>:</Pun> <Str>B.Tech CSE @ ITM (SLS)</Str>
        <Pun>,</Pun>
      </>
    ),
  },
  {
    n: 6,
    content: (
      <>
        {"  "}
        <Prop>graduation</Prop>
        <Pun>:</Pun> <span className="text-sky-300">2027</span>
        <Pun>,</Pun>
      </>
    ),
  },
  {
    n: 7,
    content: (
      <>
        {"  "}
        <Prop>focus</Prop>
        <Pun>: [</Pun>
        <Str>Web</Str>
        <Pun>, </Pun>
        <Str>Python</Str>
        <Pun>, </Pun>
        <Str>Automation</Str>
        <Pun>],</Pun>
      </>
    ),
  },
  {
    n: 8,
    content: (
      <>
        {"  "}
        <Prop>learning</Prop>
        <Pun>: [</Pun>
        <Str>React</Str>
        <Pun>, </Pun>
        <Str>Next.js</Str>
        <Pun>, </Pun>
        <Str>NLP</Str>
        <Pun>],</Pun>
      </>
    ),
  },
  {
    n: 9,
    content: (
      <>
        {"  "}
        <Prop>openTo</Prop>
        <Pun>:</Pun> <Str>Entry-level SWE / Web Dev roles</Str>
        <Pun>,</Pun>
      </>
    ),
  },
  { n: 10, content: <Pun>{"};"}</Pun> },
  {
    n: 11,
    content: (
      <span className="italic text-zinc-600">{"// this site runs on Next.js + Tailwind"}</span>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 right-[-18%] h-[420px] w-[420px] rounded-full bg-wine/30 blur-[120px] sm:right-[-12%] sm:h-[540px] sm:w-[540px] sm:blur-[140px]" />
        <div className="absolute left-[-25%] top-1/3 h-[340px] w-[340px] rounded-full bg-accent/[0.08] blur-[110px] sm:left-[-15%] sm:h-[400px] sm:w-[400px] sm:blur-[130px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-green-400/25 bg-green-400/[0.07] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-green-300 sm:text-[11px] sm:tracking-[0.16em]">
            <span className="relative flex h-2 w-2">
              <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-300" />
            </span>
            Open to entry-level roles
          </p>

          <h1 className="mt-6 font-display text-[2.45rem] font-semibold leading-[1.04] tracking-[-0.035em] text-white min-[400px]:text-[2.7rem] sm:text-6xl xl:text-[4.6rem]">
            Nikhil{" "}
            <span className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
              Nandakumar
            </span>
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-5 font-mono text-sm text-zinc-300 sm:text-base">
            <span className="mr-2 text-accent">&gt;</span>
            <RotatingRole />
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">
            Computer Science Engineering student at ITM (SLS) University who enjoys taking ideas
            from concept to implementation — building business websites, mobile apps and experiments
            that solve real problems.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-all hover:bg-accent-hover hover:shadow-[0_0_36px_-6px_rgba(217,74,100,0.55)]"
            >
              View selected work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-zinc-100 transition-all hover:border-accent/50 hover:bg-white/[0.04]"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 px-4 py-2.5 text-[13px] text-zinc-300 transition-colors hover:border-accent/40 hover:text-accent min-[480px]:self-auto md:hidden"
            >
              Résumé
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-line pt-7 sm:mt-12 sm:grid-cols-4 sm:gap-x-6">
            {stats.map((stat) => (
              <div key={stat.value}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-mute">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-w-0 lg:pl-2">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-accent/[0.07] blur-3xl"
          />
          <div className="animate-float max-w-full overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl shadow-black/60">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.025] px-3.5 py-3 sm:px-4">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <span className="truncate font-mono text-[11px] text-zinc-500">
                ~/nikhil/profile.ts
              </span>
              <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                TS
              </span>
            </div>
            <pre className="overflow-x-auto p-3 font-mono text-[10.5px] leading-5 sm:p-5 sm:text-[12px] sm:leading-6 lg:text-[13px]">
              <code>
                {codeLines.map((line) => (
                  <div key={line.n} className="flex">
                    <span className="hidden w-6 shrink-0 select-none text-right text-zinc-600 sm:inline">
                      {line.n}
                    </span>
                    <span className="sm:pl-4">{line.content}</span>
                  </div>
                ))}
              </code>
            </pre>
            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-3.5 py-2.5 font-mono text-[9.5px] text-zinc-500 sm:px-4 sm:text-[10px]">
              <span className="truncate">TypeScript · UTF-8</span>
              <span className="flex shrink-0 items-center gap-1.5 text-green-300">
                <span className="h-1.5 w-1.5 rounded-full bg-green-300" /> available for work
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
