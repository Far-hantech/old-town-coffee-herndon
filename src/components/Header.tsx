"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const NAV = [
  { href: "/",           label: "Home" },
  { href: "/menu",       label: "Menu" },
  { href: "/experience", label: "Experience" },
  { href: "/about",      label: "About" },
  { href: "/visit",      label: "Visit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  // ONLY transparent when: we are on the homepage AND haven't scrolled AND mobile menu is closed
  const transparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-out ${
        transparent
          ? "bg-transparent py-7"
          : "bg-[#FDFCF8] border-b border-[#3D2B1F]/10 py-4 shadow-[0_2px_12px_rgba(61,43,31,0.08)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">

        {/* Logo */}
        <Logo light={transparent} />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Main navigation">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative font-sans text-[12px] font-semibold tracking-[0.13em] uppercase transition-colors duration-200
                after:absolute after:bottom-[-3px] after:left-0 after:w-full after:h-[1.5px]
                after:origin-left after:scale-x-0 after:transition-transform after:duration-300
                hover:after:scale-x-100
                ${
                  transparent
                    ? "text-white/90 hover:text-white after:bg-[#C9A227]"
                    : "text-[#3D2B1F]/75 hover:text-[#3D2B1F] after:bg-[#A0522D]"
                }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <Link
            href="/menu"
            className={`hidden md:inline-flex items-center gap-2 text-[11px] font-sans font-bold tracking-[0.14em] uppercase px-5 py-2.5 transition-all duration-300 border ${
              transparent
                ? "border-white/40 text-white hover:bg-white hover:text-[#3D2B1F]"
                : "border-[#3D2B1F] text-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFCF8]"
            }`}
          >
            View Menu
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            className={`md:hidden w-10 h-10 flex flex-col justify-center items-center gap-[5.5px] transition-colors ${
              transparent ? "text-white" : "text-[#3D2B1F]"
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            <span className={`block w-5 h-[1.5px] bg-current transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[1.5px] bg-current transition-all duration-300 ${mobileOpen ? "w-0 opacity-0" : "w-3.5"}`} />
            <span className={`block w-5 h-[1.5px] bg-current transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-350 ease-out ${
          mobileOpen ? "max-h-[440px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-[#FDFCF8] border-t border-[#3D2B1F]/10 px-6 pb-6 pt-2 flex flex-col">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-4 font-sans text-[12px] font-semibold tracking-[0.13em] uppercase text-[#3D2B1F]/75 hover:text-[#3D2B1F] border-b border-[#3D2B1F]/8 last:border-0 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/menu"
            className="mt-5 text-center bg-[#3D2B1F] text-[#FDFCF8] font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-5 py-3.5 hover:bg-[#A0522D] transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            View Menu
          </Link>
        </nav>
      </div>
    </header>
  );
}
