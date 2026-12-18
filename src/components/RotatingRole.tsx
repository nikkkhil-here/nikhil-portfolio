"use client";

import { useEffect, useState } from "react";

const roles = ["Software Engineer", "Web Developer", "Python Tinkerer", "Automation Builder"];

export default function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">Software Engineer</span>
      <span
        aria-hidden="true"
        className="relative inline-block h-[1.35em] overflow-hidden align-bottom leading-[1.35]"
      >
        {roles.map((role, i) => (
          <span
            key={role}
            className={`block whitespace-nowrap transition-all duration-500 ease-out ${
              i === index
                ? "translate-y-0 opacity-100"
                : "absolute inset-x-0 top-0 translate-y-[110%] opacity-0"
            }`}
          >
            {role}
          </span>
        ))}
      </span>
    </>
  );
}
