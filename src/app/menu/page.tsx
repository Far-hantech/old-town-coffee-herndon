import Image from "next/image";
import { menuSections, retailItems, type MenuItem } from "@/data/menu";

// ─── Badge ───────────────────────────────────────────────────────────────
function Badge({ variant }: { variant: "local" | "lowstock" }) {
  return (
    <span
      className={`inline-flex items-center text-[9px] font-sans font-bold tracking-[0.12em] uppercase px-2 py-0.5 ${
        variant === "local"
          ? "bg-gold text-espresso"
          : "bg-sienna/20 text-sienna border border-sienna/30"
      }`}
    >
      {variant === "local" ? "Local Favourite" : "Low Stock"}
    </span>
  );
}

// ─── Featured card (Most Popular section) ────────────────────────────────
function FeaturedCard({ item }: { item: MenuItem }) {
  return (
    <article className="menu-card group flex flex-col rounded-sm overflow-hidden border border-espresso/10 bg-cream">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {item.localFavorite && (
          <span className="absolute top-3 left-3">
            <Badge variant="local" />
          </span>
        )}
        {item.lowStock && (
          <span className="absolute top-3 right-3">
            <Badge variant="lowstock" />
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-espresso leading-snug">
          {item.name}
        </h3>
        {item.description && (
          <p className="font-sans text-xs text-espresso/60 mt-1.5 leading-relaxed flex-1">
            {item.description}
          </p>
        )}
        <p className="font-tabular font-sans text-sm font-bold text-sienna mt-4">
          {item.price}
        </p>
      </div>
    </article>
  );
}

// ─── List row (standard menu items) ──────────────────────────────────────
function MenuRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-espresso/[0.07] last:border-0 group">
      {/* Thumbnail */}
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-sm overflow-hidden bg-espresso/5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-400"
          sizes="64px"
        />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <h3 className="font-serif text-[1.05rem] font-medium text-espresso leading-tight">
            {item.name}
          </h3>
          {item.localFavorite && <Badge variant="local" />}
          {item.lowStock && <Badge variant="lowstock" />}
        </div>
        {item.description && (
          <p className="font-sans text-[11px] text-espresso/55 leading-relaxed truncate">
            {item.description}
          </p>
        )}
      </div>

      {/* Price */}
      <span className="font-tabular font-sans text-sm font-bold text-sienna whitespace-nowrap flex-shrink-0 pl-4">
        {item.price}
      </span>
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────
function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-espresso">{title}</h2>
      <div className="mt-3 w-12 h-px bg-gold" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function MenuPage() {
  const sections = menuSections;

  return (
    <div className="min-h-screen bg-cream">
      {/* Page hero */}
      <div className="pt-28 pb-10 bg-espresso text-cream text-center px-5">
        <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-gold mb-3">
          Old Town Coffee Herndon
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold mb-3">The Menu</h1>
        <p className="font-sans text-cream/65 text-base max-w-lg mx-auto">
          Handcrafted drinks, fresh food & a retail corner — everything you need to
          fuel your day or take a piece of Old Town home.
        </p>
      </div>

      {/* ── Sticky category nav ─────────────────────────────────── */}
      <nav
        className="sticky top-[56px] md:top-[62px] z-40 bg-cream border-b border-espresso/10 shadow-sm overflow-x-auto py-0"
        aria-label="Menu categories"
      >
        <ul className="flex items-center gap-0 min-w-max px-5 sm:px-8">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="block font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-espresso/60 hover:text-espresso px-4 py-4 border-b-2 border-transparent hover:border-sienna transition-all duration-200 whitespace-nowrap"
              >
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#retail"
              className="block font-sans text-[10px] font-semibold tracking-[0.12em] uppercase text-espresso/60 hover:text-espresso px-4 py-4 border-b-2 border-transparent hover:border-sienna transition-all duration-200 whitespace-nowrap"
            >
              Retail
            </a>
          </li>
        </ul>
      </nav>

      {/* ── Sections ──────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Most Popular — featured card grid */}
        <section id="most-popular" className="py-14 border-b border-espresso/10">
          <SectionHeading title="Most Popular" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sections.find((s) => s.id === "most-popular")?.items.map((item) => (
              <FeaturedCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Hot Drinks — list rows, 2-column on desktop */}
        <section id="hot-drinks" className="py-14 border-b border-espresso/10">
          <SectionHeading title="Hot Drinks" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {sections.find((s) => s.id === "hot-drinks")?.items.map((item) => (
              <MenuRow key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Iced Drinks */}
        <section id="iced-drinks" className="py-14 border-b border-espresso/10">
          <SectionHeading title="Iced Drinks" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {sections.find((s) => s.id === "iced-drinks")?.items.map((item) => (
              <MenuRow key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Food */}
        <section id="food" className="py-14 border-b border-espresso/10">
          <SectionHeading title="Food" />
          {/* Dubai Chocolates highlighted as a featured card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {sections.find((s) => s.id === "food")?.items.map((item) =>
              item.id === "f-dubai" ? (
                <div key={item.id} className="col-span-full mb-2">
                  <div className="border border-gold/40 bg-gold/5 rounded-sm p-4 flex flex-col sm:flex-row items-center gap-4">
                    <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-sm">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
                        <h3 className="font-serif text-xl font-semibold text-espresso">{item.name}</h3>
                        <Badge variant="local" />
                        {item.lowStock && <Badge variant="lowstock" />}
                      </div>
                      <p className="font-sans text-xs text-espresso/60">{item.description}</p>
                    </div>
                    <p className="font-tabular font-sans text-base font-bold text-sienna whitespace-nowrap">
                      {item.price}
                    </p>
                  </div>
                </div>
              ) : (
                <MenuRow key={item.id} item={item} />
              )
            )}
          </div>
        </section>

        {/* Bottled Drinks — compact list, no images needed */}
        <section id="bottled" className="py-14 border-b border-espresso/10">
          <SectionHeading title="Bottled Drinks" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 max-w-2xl">
            {sections.find((s) => s.id === "bottled")?.items.map((item) => (
              <MenuRow key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>

      {/* ── Retail Corner ──────────────────────────────────────── */}
      <section id="retail" className="bg-espresso/[0.04] py-14 mt-0">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-sienna mb-2">
              Take a piece of Old Town home
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-espresso">
              Retail Corner
            </h2>
            <div className="mt-3 w-12 h-px bg-gold" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {retailItems.map((item) => (
              <article
                key={item.id}
                className="menu-card group flex flex-col bg-cream rounded-sm border border-espresso/10 overflow-hidden"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-serif text-base font-semibold text-espresso leading-snug flex-1">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="font-sans text-[11px] text-espresso/55 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  <p className="font-tabular font-sans text-sm font-bold text-sienna mt-3">
                    {item.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
