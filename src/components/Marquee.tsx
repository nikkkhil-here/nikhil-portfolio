const items = [
  "Python",
  "Java",
  "C++",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "AOS.js",
  "Flutter",
  "Dart",
  "Git & GitHub",
  "VS Code",
  "Google Colab",
  "Vercel",
  "Next.js",
  "React",
  "Tailwind CSS",
  "On-page SEO",
];

export default function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-white/[0.015] py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-night to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-night to-transparent sm:w-32"
      />
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400"
              >
                {item}
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
