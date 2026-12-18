import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const groups = [
  { no: "01", title: "Languages", items: ["Python", "Java", "C++", "JavaScript"] },
  { no: "02", title: "Web", items: ["HTML5", "CSS3", "Bootstrap", "AOS.js"] },
  {
    no: "03",
    title: "Tools & Platforms",
    items: ["Git & GitHub", "VS Code", "Google Colab", "Vercel", "Domain & hosting deployment"],
  },
  {
    no: "04",
    title: "Beyond the syntax",
    items: [
      "WhatsApp API integration",
      "On-page SEO",
      "CSV data handling",
      "Communication",
      "Teamwork",
      "Time management",
    ],
  },
];

const adopting = ["React.js", "Next.js", "Tailwind CSS"];

export default function Stack() {
  return (
    <section id="stack" className="relative scroll-mt-20 border-t border-line py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="03"
              label="Toolkit"
              title={
                <>
                  Tools of <span className="text-accent">the trade.</span>
                </>
              }
            />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500 lg:pb-1">
              The languages, frameworks and habits I use to turn ideas into working software — no
              inflated ratings, just an honest snapshot.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {groups.map((group, i) => (
            <Reveal key={group.no} delay={i * 70} className="h-full">
              <div className="group h-full rounded-2xl border border-line bg-panel p-5 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">{group.no}</span>
                  <span className="h-px w-6 bg-white/15" />
                  <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-300">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200 transition-colors group-hover:border-white/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent/[0.07] p-5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                Currently adopting
              </p>
              <p className="mt-1.5 text-sm text-zinc-400">
                The stack powering the site you&apos;re looking at right now.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {adopting.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-accent/25 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
