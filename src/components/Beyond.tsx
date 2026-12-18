import { Activity, Sparkles, Users } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const traits = [
  {
    no: "01",
    icon: Users,
    title: "Leadership",
    text: "As Senior Event Management Lead at HexSociety, my college club, I help plan, coordinate and execute events — keeping people aligned and things moving on time.",
  },
  {
    no: "02",
    icon: Activity,
    title: "Discipline",
    text: "Gym, strength training and consistency. The same mindset carries into how I learn technology: show up, iterate and track progress.",
  },
  {
    no: "03",
    icon: Sparkles,
    title: "Always learning",
    text: "I pick up new tools by building with them — from Flutter and Python to the Next.js and Tailwind stack behind this site. If something is unfamiliar, I start a small project and work it out.",
  },
];

export default function Beyond() {
  return (
    <section id="beyond" className="relative scroll-mt-20 border-t border-line py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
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
              The habits and roles that shape how I work — leading teams, staying consistent and
              learning by building.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {traits.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.no} delay={i * 70} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-5 transition-colors duration-300 hover:border-accent/30 sm:p-6 lg:p-8">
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
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
