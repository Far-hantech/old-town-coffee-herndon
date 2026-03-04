"use client";

import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
];

export default function Footer() {
  return (
    <footer className="relative bg-espresso text-cream overflow-hidden">
      {/* Subtle logo watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]"
        aria-hidden
      >
        <svg
          viewBox="0 0 200 60"
          className="w-full max-w-md h-48 text-cream"
          fill="currentColor"
        >
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="var(--font-cormorant), Georgia, serif"
            fontSize="32"
            fontWeight="600"
          >
            Old Town Coffee
          </text>
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-xl font-semibold text-gold-light mb-2">
              Old Town Coffee Herndon
            </p>
            <p className="text-cream/80 text-sm font-sans">
              315 Spring St, Herndon, VA 20170
            </p>
            <p className="text-cream/80 text-sm font-sans mt-1">
              <a href="tel:+15717526051" className="hover:text-gold transition-colors">
                (571) 752-6051
              </a>
            </p>
            <p className="text-cream/80 text-sm font-sans mt-1">
              <a
                href="mailto:Oldtowncoffeeherndon@gmail.com"
                className="hover:text-gold transition-colors break-all"
              >
                Oldtowncoffeeherndon@gmail.com
              </a>
            </p>
          </div>

          <div>
            <p className="font-sans text-sm font-semibold text-gold-light uppercase tracking-wider mb-4">
              Explore
            </p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-gold text-sm font-sans transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-sm font-semibold text-gold-light uppercase tracking-wider mb-4">
              Visit Us
            </p>
            <p className="text-cream/80 text-sm font-sans">
              Located in the heart of Herndon. Tradition in every pour, heart in
              every cup.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 text-center">
          <p className="text-cream/60 text-sm font-sans">
            © {new Date().getFullYear()} Old Town Coffee Herndon. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
