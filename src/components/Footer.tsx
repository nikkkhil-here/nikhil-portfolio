import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Nikhil Nandakumar. All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-zinc-600">
          Built with Next.js &amp; Tailwind CSS · Vadodara, India
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-accent"
        >
          Back to top
          <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
