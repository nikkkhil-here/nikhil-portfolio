import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
};

export default function SectionHeading({ index, label, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
        <span className="text-zinc-500">{index}</span>
        <span className="h-px w-8 bg-accent/50" />
        {label}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {children ? (
        <div className="mt-4 text-base leading-relaxed text-zinc-400">{children}</div>
      ) : null}
    </div>
  );
}
