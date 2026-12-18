import { GraduationCap, MapPin, Users } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    school: "ITM (SLS) University",
    meta: "2023 – 2027 · CGPA 7.66",
    status: "Pursuing",
  },
  {
    degree: "Senior Secondary (Class XII)",
    school: "Shree Narayan Vidyalaya",
    meta: "63%",
    status: "",
  },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 border-t border-line py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              index="02"
              label="About"
              title={
                <>
                  Curious by nature.{" "}
                  <span className="text-accent">Engineer by choice.</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-400">
              <p>
                I&apos;m a Computer Science Engineering student at ITM (SLS) University in Vadodara,
                graduating in 2027. I learn best by building — turning ideas into working products,
                one project at a time.
              </p>
              <p>
                My strongest experience is end-to-end delivery: I designed, built and deployed a
                14-page business website for an industrial utility consultancy, handling everything
                from responsive layouts and WhatsApp enquiry flows to hosting and on-page SEO.
              </p>
              <p>
                Outside of client work, I keep learning through practical experiments — a Flutter
                task app, Python automation and an ongoing NLP project that turns plain text into
                LinkedIn-style posts. I like work that solves a real problem, even a small one.
              </p>
              <p>
                Right now I&apos;m looking for an entry-level Software Engineer or Web Developer
                role where I can ship, learn and grow.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="space-y-5">
            <div className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                <GraduationCap className="h-4 w-4 text-accent" />
                Education
              </div>
              <ul className="mt-6 space-y-6">
                {education.map((item) => (
                  <li key={item.degree} className="relative border-l border-white/10 pl-5">
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-night bg-accent" />
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-semibold text-white">{item.degree}</h3>
                      {item.status ? (
                        <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                          {item.status}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">{item.school}</p>
                    <p className="mt-0.5 font-mono text-xs text-zinc-500">{item.meta}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-2xl border border-line bg-panel p-4 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em]">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  Based in
                </div>
                <p className="mt-3 text-[13px] font-medium text-white sm:text-sm">Vadodara, Gujarat</p>
                <p className="mt-0.5 text-[13px] text-zinc-400 sm:text-sm">India</p>
              </div>
              <div className="rounded-2xl border border-line bg-panel p-4 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em]">
                  <span className="font-mono text-sm font-semibold text-accent">Aa</span>
                  Languages
                </div>
                <p className="mt-3 text-[13px] font-medium text-white sm:text-sm">English · Hindi</p>
                <p className="mt-0.5 text-[13px] text-zinc-400 sm:text-sm">Gujarati · Malayalam</p>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                <Users className="h-4 w-4 text-accent" />
                Leadership
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-white">
                Senior Event Management Lead
              </h3>
              <p className="mt-0.5 text-sm text-zinc-400">HexSociety · College Club</p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                Planning, coordinating and executing club events — working with a team to take ideas
                from plan to finished event.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
