import Image from "next/image";
import Link from "next/link";
import { menuSections } from "@/data/menu";

const featured = menuSections
  .find((s) => s.id === "most-popular")
  ?.items.slice(0, 3) ?? [];

const LOCAL_IMAGES = [
  { src: "/Old Town Images/a1.jpg",  alt: "Old Town Coffee — our space" },
  { src: "/Old Town Images/a2.webp", alt: "Barista craft" },
  { src: "/Old Town Images/a3.webp", alt: "Coffee being poured" },
  { src: "/Old Town Images/a4.webp", alt: "Old Town atmosphere" },
  { src: "/Old Town Images/a5.webp", alt: "Coffee detail" },
];

const PILLARS = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 00.12-1.72 2.25 2.25 0 00-1.5-1.53l-4.95-1.65a2.25 2.25 0 00-1.5 0l-4.95 1.65a2.25 2.25 0 00-1.62 3.25L6.6 19.5a2.25 2.25 0 002.4.75l4.95-1.65a2.25 2.25 0 001.5 0l4.95 1.65a2.25 2.25 0 002.4-.75l1.3-4.5"/>
      </svg>
    ),
    label: "Artisan Coffee",
    copy: "Specialty lattes, espresso drinks, cold brew — crafted with intention every single morning.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5M12 18.75l-3-3m3 3l3-3m-3 3V9.75"/>
      </svg>
    ),
    label: "Fresh Food",
    copy: "Breakfast burritos, avocado toast, pastries — made to order, fresh every morning.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
      </svg>
    ),
    label: "Old Town Herndon",
    copy: "A neighborhood gathering place at 315 Spring St — always open, always welcoming.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════
          HERO  —  SPLIT PANEL
          Left: solid espresso dark panel (text always crisp)
          Right: actual Old Town Coffee interior photo
          ════════════════════════════════════════════════════════════ */}
      <section className="flex flex-col md:flex-row min-h-screen">

        {/* ── LEFT / MOBILE FULL: solid dark panel with content ── */}
        <div className="relative flex flex-col justify-center bg-[#1A0E08] text-[#FDFCF8]
                        w-full md:w-[48%] lg:w-[45%]
                        px-8 sm:px-12 md:px-12 lg:px-16 xl:px-20
                        pt-28 pb-16 md:pt-0 md:pb-0 md:min-h-screen">

          {/* Subtle noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />

          {/* Mobile: show image as background at 40vh */}
          <div className="md:hidden absolute inset-0">
            <Image
              src="/Old Town Images/a2.webp"
              alt="Inside Old Town Coffee Herndon"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-[#1A0E08]/88" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-xl">
            {/* Eyebrow */}
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-[#C9A227] font-medium mb-5">
              Herndon&nbsp;·&nbsp;Virginia
            </p>

            {/* Thin gold divider */}
            <div className="w-14 h-[1px] bg-[#C9A227] mb-8 md:mb-10" />

            {/* Main headline */}
            <h1
              className="font-serif font-light text-[#FDFCF8] leading-[0.93] tracking-[-0.01em] mb-7"
              style={{ fontSize: "clamp(3.2rem, 5.5vw, 5.8rem)" }}
            >
              Tradition<br />
              in Every<br />
              <em className="not-italic italic font-semibold" style={{ color: "#C9A227" }}>
                Pour.
              </em>
            </h1>

            {/* Tagline */}
            <p
              className="font-serif italic font-light text-[#FDFCF8]/65 mb-10"
              style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)" }}
            >
              Heart in every cup.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-12 md:mb-16">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2.5 bg-[#C9A227] text-[#1A0E08] font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-7 py-4 hover:bg-[#E5D4A1] transition-colors duration-200"
              >
                View the Menu
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
              <Link
                href="/visit"
                className="inline-flex items-center gap-2.5 border border-[#FDFCF8]/30 text-[#FDFCF8] font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-7 py-4 hover:border-[#FDFCF8]/60 hover:bg-[#FDFCF8]/08 transition-colors duration-200"
              >
                Find Us
              </Link>
            </div>

            {/* Bottom info strip */}
            <div className="border-t border-[#FDFCF8]/10 pt-6">
              <p className="font-sans text-[10px] tracking-[0.18em] text-[#FDFCF8]/40 uppercase">
                315 Spring St&nbsp;&nbsp;·&nbsp;&nbsp;Mon – Fri 6 AM – 4 PM&nbsp;&nbsp;·&nbsp;&nbsp;Sat – Sun 7 AM – 4 PM
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: actual Old Town Coffee photo (desktop only) ── */}
        <div className="hidden md:block relative flex-1 overflow-hidden">
          <Image
            src="/Old Town Images/a2.webp"
            alt="Inside Old Town Coffee Herndon — warm and welcoming"
            fill
            className="object-cover object-center"
            priority
            sizes="55vw"
          />
          {/* Subtle dark seam where panels meet */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#1A0E08]/50 to-transparent" />
          {/* Very light overall tint for richness */}
          <div className="absolute inset-0 bg-[#3D2B1F]/10" />
        </div>
      </section>

      {/* ════════════════════════════════════════
          THREE PILLARS
          ════════════════════════════════════════ */}
      <section className="bg-[#3D2B1F] text-[#FDFCF8] py-12 md:py-14">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#FDFCF8]/10">
          {PILLARS.map((p) => (
            <div key={p.label} className="flex items-start gap-5 px-0 md:px-10 py-8 md:py-6 first:md:pl-0 last:md:pr-0">
              <div className="text-[#C9A227] mt-0.5 flex-shrink-0">{p.icon}</div>
              <div>
                <h2 className="font-serif text-lg font-semibold mb-2">{p.label}</h2>
                <p className="font-sans text-sm text-[#FDFCF8]/60 leading-relaxed">{p.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          SIGNATURE SELECTIONS
          ════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#FDFCF8]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <p className="font-sans text-[10px] tracking-[0.36em] uppercase text-[#A0522D] mb-3 font-medium">
                What we&apos;re known for
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-[#3D2B1F] leading-tight">
                Signature<br />
                <span className="font-semibold">Selections</span>
              </h2>
            </div>
            <Link
              href="/menu"
              className="self-start md:self-auto font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#3D2B1F] border-b-2 border-[#3D2B1F] pb-0.5 hover:text-[#A0522D] hover:border-[#A0522D] transition-colors"
            >
              Full menu &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {featured.map((item) => (
              <Link
                key={item.id}
                href="/menu"
                className="group block relative overflow-hidden aspect-[3/4] rounded-sm"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0E08]/85 via-[#1A0E08]/20 to-transparent" />
                {item.localFavorite && (
                  <span className="absolute top-3 left-3 bg-[#C9A227] text-[#1A0E08] text-[9px] font-sans font-bold uppercase tracking-[0.12em] px-2 py-1">
                    Local Favourite
                  </span>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-serif text-xl font-semibold text-[#FDFCF8] mb-1 group-hover:text-[#C9A227] transition-colors">
                    {item.name}
                  </h3>
                  <p className="font-tabular font-sans text-sm font-bold text-[#C9A227]">
                    {item.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          STORY SPLIT — local photo + text
          ════════════════════════════════════════ */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
        <div className="relative min-h-[340px] lg:min-h-0 overflow-hidden">
          <Image
            src="/Old Town Images/a3.webp"
            alt="Barista crafting coffee at Old Town Coffee Herndon"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="bg-[#3D2B1F] text-[#FDFCF8] flex flex-col justify-center px-8 sm:px-14 lg:px-16 py-16 md:py-20">
          <p className="font-sans text-[10px] tracking-[0.36em] uppercase text-[#C9A227] mb-5 font-medium">
            Our story
          </p>
          <blockquote className="font-serif font-light leading-[1.2] mb-6 text-balance" style={{fontSize: "clamp(1.8rem, 3vw, 2.6rem)"}}>
            &ldquo;Every morning,<br />
            <span className="font-semibold">Old Town comes alive</span><br />
            — one cup at a time.&rdquo;
          </blockquote>
          <div className="w-10 h-[1px] bg-[#C9A227] mb-6" />
          <p className="font-sans text-sm text-[#FDFCF8]/60 leading-relaxed mb-8 max-w-sm">
            We are a local staple in the heart of Herndon, Virginia. &ldquo;Old Town&rdquo;
            isn&apos;t just a name — it&apos;s our identity, our community, and our
            commitment to quality in every single cup we pour.
          </p>
          <Link
            href="/about"
            className="self-start font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#C9A227] border-b border-[#C9A227] pb-0.5 hover:text-[#E5D4A1] hover:border-[#E5D4A1] transition-colors"
          >
            Learn about us &rarr;
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════
          GALLERY STRIP — all 5 local photos
          ════════════════════════════════════════ */}
      <div className="flex h-48 sm:h-60 md:h-72 lg:h-80 overflow-hidden" aria-label="Old Town Coffee gallery">
        {LOCAL_IMAGES.map(({ src, alt }) => (
          <div key={src} className="relative flex-1 min-w-0 overflow-hidden group cursor-pointer">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="20vw"
            />
            <div className="absolute inset-0 bg-[#3D2B1F]/30 group-hover:bg-[#3D2B1F]/10 transition-colors duration-500" />
            {/* Thin right separator */}
            <div className="absolute inset-y-0 right-0 w-[1px] bg-[#FDFCF8]/10" />
          </div>
        ))}
      </div>

      {/* ════════════════════════════════════════
          VISIT CTA
          ════════════════════════════════════════ */}
      <section className="bg-[#1A0E08] text-[#FDFCF8] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center">
          <p className="font-sans text-[10px] tracking-[0.36em] uppercase text-[#C9A227] mb-4 font-medium">
            Come see us
          </p>
          <h2 className="font-serif font-light mb-3" style={{fontSize: "clamp(2.2rem, 4vw, 3.5rem)"}}>
            You&apos;re Always{" "}
            <span className="font-semibold">Welcome.</span>
          </h2>
          <div className="w-10 h-[1px] bg-[#C9A227] mx-auto my-6" />
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6 text-sm font-sans text-[#FDFCF8]/50 mb-9">
            <span>315 Spring St, Herndon VA 20170</span>
            <span className="hidden sm:block">·</span>
            <span>Mon–Fri 6:00 AM–4:00 PM</span>
            <span className="hidden sm:block">·</span>
            <span>Sat–Sun 7:00 AM–4:00 PM</span>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/visit"
              className="inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#1A0E08] font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-8 py-4 hover:bg-[#E5D4A1] transition-colors"
            >
              Get Directions
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 border border-[#FDFCF8]/25 text-[#FDFCF8] font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-8 py-4 hover:bg-[#FDFCF8]/08 transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
