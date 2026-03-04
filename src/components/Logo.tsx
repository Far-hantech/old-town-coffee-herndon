"use client";

import Link from "next/link";

export default function Logo({
  light = false,
}: {
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`inline-flex flex-col group transition-opacity hover:opacity-80 ${light ? "text-cream" : "text-espresso"}`}
      aria-label="Old Town Coffee Herndon — Home"
    >
      <span className="font-serif text-[1.6rem] leading-[1.1] font-semibold tracking-[-0.01em]">
        Old Town
      </span>
      <span
        className={`font-sans text-[0.55rem] tracking-[0.28em] uppercase font-medium mt-[2px] ${
          light ? "text-cream/75" : "text-espresso/65"
        }`}
      >
        Coffee&nbsp;&nbsp;Herndon
      </span>
    </Link>
  );
}
