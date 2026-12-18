import { projects } from "@/lib/data";
import { ArrowUpRight, Check, GitHub, Lock } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const statusStyles: Record<string, string> = {
  Live: "border-accent/30 bg-accent/10 text-accent",
  Built: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "In Progress": "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

function BrowserMock() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl"
      />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] shadow-2xl shadow-black/60 transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto flex w-full max-w-[240px] items-center justify-center gap-1.5 rounded-md bg-black/40 px-3 py-1 font-mono text-[10px] text-zinc-400">
            <Lock className="h-3 w-3 text-accent" />
            apexutility.in
          </div>
          <div className="w-8" />
        </div>

        <div className="bg-[#0a0d0c] p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-white">
              APEX<span className="text-accent">UTILITY</span>
            </span>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="h-1.5 w-8 rounded-full bg-white/15" />
              <span className="h-1.5 w-8 rounded-full bg-white/15" />
              <span className="h-1.5 w-8 rounded-full bg-white/15" />
              <span className="rounded-full bg-accent px-2.5 py-1 text-[8px] font-semibold text-black">
                Get a Quote
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-gradient-to-br from-emerald-950/60 via-[#0b1512] to-[#0a0d0c] p-5 sm:p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent/80">
              Industrial Utility Consultancy &amp; Services
            </p>
            <p className="mt-2 max-w-[260px] font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              Reliable solutions for industrial utilities.
            </p>
            <p className="mt-1.5 text-[10px] text-zinc-400">
              Boilers · Water Treatment · Cooling Towers &amp; more
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-full bg-accent px-3 py-1.5 text-[9px] font-semibold text-black">
                Our Services →
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] text-zinc-300">
                Get in Touch
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {["Boilers", "Water Treatment", "Cooling Towers"].map((service) => (
              <div key={service} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="h-5 w-5 rounded-md bg-accent/15" />
                <p className="mt-2 text-[9px] font-medium text-zinc-200">{service}</p>
                <span className="mt-1.5 block h-1 w-full rounded-full bg-white/10" />
                <span className="mt-1 block h-1 w-2/3 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -right-2 hidden items-center gap-2 rounded-full border border-accent/25 bg-[#0c0f0d] px-3.5 py-2 font-mono text-[10px] text-zinc-200 shadow-xl shadow-black/50 sm:flex">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-black">
          ✓
        </span>
        WhatsApp enquiry · live
      </div>
    </div>
  );
}

function PhoneMock() {
  const tasks = [
    { title: "Submit assignment", priority: "High", dot: "bg-rose-400", done: false },
    { title: "Gym session", priority: "Medium", dot: "bg-amber-300", done: true },
    { title: "Read 20 pages", priority: "Low", dot: "bg-emerald-400", done: true },
  ];

  return (
    <div className="relative mx-auto w-[200px] sm:w-[215px]">
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-sky-400/10 blur-3xl"
      />
      <div className="absolute -left-[3px] top-20 h-10 w-[3px] rounded-l bg-white/15" />
      <div className="absolute -right-[3px] top-24 h-14 w-[3px] rounded-r bg-white/15" />
      <div className="rounded-[2.2rem] border border-white/15 bg-[#0d0d13] p-2 shadow-2xl shadow-black/60">
        <div className="rounded-[1.75rem] border border-white/5 bg-[#08080c] px-3.5 pb-5 pt-3">
          <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-black" />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-500">
                Today
              </p>
              <p className="font-display text-[13px] font-semibold text-white">My tasks</p>
            </div>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-xs font-bold text-black">
              +
            </span>
          </div>

          <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex justify-between text-[8px] text-zinc-400">
              <span>Progress</span>
              <span className="text-accent">2 of 3 done</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-accent" />
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {tasks.map((task) => (
              <div
                key={task.title}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 ${
                  task.done
                    ? "border-white/5 bg-transparent opacity-50"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <span
                  className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[4px] border text-[8px] ${
                    task.done
                      ? "border-accent bg-accent text-black"
                      : "border-white/25"
                  }`}
                >
                  {task.done ? "✓" : ""}
                </span>
                <span
                  className={`flex-1 truncate text-[9px] font-medium ${
                    task.done ? "text-zinc-400 line-through" : "text-zinc-100"
                  }`}
                >
                  {task.title}
                </span>
                <span className={`h-1.5 w-1.5 rounded-full ${task.dot}`} />
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/[0.06] px-2.5 py-2 text-[8px] text-accent">
            <span className="h-2 w-2 shrink-0 rounded-full border border-accent" />
            Reminder · 6:00 PM
          </div>
        </div>
      </div>
    </div>
  );
}

function NlpMock() {
  const steps = ["dataset.csv", "preprocess", "train", "generate"];
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] p-5">
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          Experiment pipeline
        </span>
        <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[9px] text-amber-300">
          In progress
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-zinc-300">
        {steps.map((step, i) => (
          <span key={step} className="flex items-center gap-1.5">
            <span
              className={`rounded-md border px-2 py-1 ${
                i === steps.length - 1
                  ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {step}
            </span>
            {i < steps.length - 1 ? <span className="text-zinc-600">→</span> : null}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0a66c2] text-[10px] font-bold text-white">
            in
          </span>
          <div>
            <div className="h-1.5 w-16 rounded-full bg-white/25" />
            <div className="mt-1 h-1 w-10 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-white/15" />
          <div className="h-1.5 w-[88%] rounded-full bg-white/10" />
          <div className="h-1.5 w-[72%] rounded-full bg-white/10" />
          <div className="mt-2 h-1.5 w-[40%] rounded-full bg-accent/40" />
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] text-zinc-500">
        plain text <span className="text-accent">→</span> LinkedIn-style post
      </p>
    </div>
  );
}

export default function Work() {
  const [featured, todo, nlp] = projects;

  return (
    <section id="work" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="01"
              label="Selected work"
              title={
                <>
                  Projects built to{" "}
                  <span className="text-accent">solve real problems.</span>
                </>
              }
            />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500 lg:pb-1">
              From a live client website to mobile and NLP experiments — each project starts with
              a practical need.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <article className="group relative overflow-hidden rounded-3xl border border-line bg-panel p-6 transition-colors duration-500 hover:border-accent/25 sm:p-8 lg:p-10">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-zinc-600">{featured.number}</span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] ${statusStyles[featured.status]}`}
                  >
                    {featured.status}
                  </span>
                  <span className="text-zinc-500">{featured.category}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-500">{featured.timeline}</span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-2 text-base font-medium text-zinc-200">{featured.tagline}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
                  {featured.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {featured.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {featured.links.map((link) =>
                    link.kind === "live" ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-[#d6ff74]"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </a>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:border-white/35 hover:bg-white/[0.04]"
                      >
                        <GitHub className="h-4 w-4" />
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                      </a>
                    ),
                  )}
                </div>
              </div>

              <BrowserMock />
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={80} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-6 transition-colors duration-500 hover:border-sky-400/25 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-zinc-600">{todo.number}</span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] ${statusStyles[todo.status]}`}
                >
                  {todo.status}
                </span>
                <span className="text-zinc-500">{todo.category}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-500">{todo.timeline}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                {todo.title}
              </h3>
              <p className="mt-1.5 text-[15px] font-medium text-zinc-200">{todo.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{todo.description}</p>

              <ul className="mt-5 space-y-2">
                {todo.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-sky-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {todo.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-1 items-end justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#08080c] px-4 pt-8">
                <PhoneMock />
              </div>
            </article>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-6 transition-colors duration-500 hover:border-amber-400/25 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-zinc-600">{nlp.number}</span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] ${statusStyles[nlp.status]}`}
                >
                  {nlp.status}
                </span>
                <span className="text-zinc-500">{nlp.category}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-500">{nlp.timeline}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                {nlp.title}
              </h3>
              <p className="mt-1.5 text-[15px] font-medium text-zinc-200">{nlp.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{nlp.description}</p>

              <ul className="mt-5 space-y-2">
                {nlp.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {nlp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-1 items-end">
                <NlpMock />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
