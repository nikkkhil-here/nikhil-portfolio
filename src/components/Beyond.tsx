import { Activity, ArrowUpRight, Car, Sparkles, Users } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const interests = [
  {
    no: "01",
    icon: Car,
    title: "Automobiles",
    text: "Cars and bikes have always fascinated me — especially BMW and Porsche, along with performance and touring motorcycles. I'm drawn to machines where engineering and design meet.",
    link: null,
  },
  {
    no: "02",
    icon: Sparkles,
    title: "Building brands",
    text: "Redline Studios is an automotive-inspired, print-on-demand streetwear label with a minimal, premium aesthetic. I've also explored Red Flag Club, a text-first internet-culture apparel concept.",
    link: { label: "theredlinestudios.in", href: "https://theredlinestudios.in" },
  },
  {
    no: "03",
    icon: Users,
    title: "Leadership",
    text: "As Senior Event Management Lead at HexSociety, my college club, I help plan, coordinate and execute events — keeping people aligned and things moving on time.",
    link: null,
  },
  {
    no: "04",
    icon: Activity,
    title: "Discipline",
    text: "Gym, strength training and consistency. The same mindset carries into how I learn technology: show up, iterate and track progress.",
    link: null,
  },
];

const offClock = ["BMW & Porsche", "Performance bikes", "Strength training", "Design", "Film"];

export default function Beyond() {
  return (
    <section id="beyond" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="04"
              label="Beyond engineering"
              title={
                <>
                  There&apos;s more to <span className="text-accent">building.</span>
                </>
              }
            />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500 lg:pb-1">
              Good engineering shows up everywhere — in machines, brands, teams and the small
              habits that make something work beautifully.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {interests.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.no} delay={i * 70} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/25 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-zinc-600">{item.no}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                  {item.link ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 transition-colors hover:underline"
                    >
                      {item.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Off the clock
            </p>
            <div className="flex flex-wrap gap-2">
              {offClock.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
