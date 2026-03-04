import Image from "next/image";

const galleryImages = [
  { src: "/Old Town Images/a1.jpg",  alt: "The Old Town Coffee space",         caption: "Our space" },
  { src: "/Old Town Images/a2.webp", alt: "Coffee craft in the making",        caption: "In the making" },
  { src: "/Old Town Images/a3.webp", alt: "Coffee being poured at Old Town",   caption: "Every cup" },
  { src: "/Old Town Images/a4.webp", alt: "The Old Town Coffee atmosphere",    caption: "Herndon heart" },
  { src: "/Old Town Images/a5.webp", alt: "Detail and craft at Old Town",      caption: "Craft & care" },
  { src: "/Old Town Images/a2.webp", alt: "Community at Old Town Coffee",      caption: "Community" },
];

const ROTATIONS = [-1.1, 0.8, -0.6, 1.2, -0.9, 0.5];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Dark page header ── */}
      <div className="bg-espresso text-cream pt-24 pb-12 px-5 text-center">
        <p className="font-sans text-[10px] tracking-[0.36em] uppercase text-gold mb-3">
          Old Town Coffee Herndon
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-cream mb-3">
          The <em className="font-semibold not-italic">Experience</em>
        </h1>
        <div className="w-10 h-px bg-gold mx-auto mt-5 mb-3" />
        <p className="font-sans text-cream/60 text-base max-w-md mx-auto">
          The warmth of Old Town Herndon — where coffee meets community.
        </p>
      </div>

      {/* ── Masonry gallery ── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="masonry-3">
          {galleryImages.map((img, i) => (
            <figure key={`${img.src}-${i}`} className="break-inside-avoid mb-7">
              <div
                className="polaroid-frame bg-cream p-2.5 pb-10 transition-transform duration-500 hover:scale-[1.02]"
                style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)` }}
              >
                <div className="relative overflow-hidden bg-espresso/5">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={480}
                    height={360}
                    className="w-full h-auto object-cover"
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <p className="font-serif text-center text-espresso/70 text-sm mt-3 px-2 italic">
                  {img.caption}
                </p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
