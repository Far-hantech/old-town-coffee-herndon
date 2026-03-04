import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 md:pt-28 md:pb-24">
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/Old Town Images/a1.jpg"
              alt="Old Town Coffee Herndon — a local staple"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-espresso mb-4">
              About & Community
            </h1>
            <p className="font-sans text-espresso/80 text-lg leading-relaxed mb-4">
              We&apos;re a local staple in the heart of <strong>Herndon, VA</strong> — where
              &quot;Old Town&quot; isn&apos;t just an address, it&apos;s who we are. Tradition in every
              pour, heart in every cup.
            </p>
            <p className="font-sans text-espresso/80 text-lg leading-relaxed mb-6">
              From artisan coffee and fresh breakfast burritos to Dubai Chocolates and our
              retail corner, we&apos;re here to feed the neighborhood and the conversation.
            </p>
            <div className="space-y-2 font-sans text-espresso">
              <p>
                <span className="text-espresso/70">Phone</span>{" "}
                <a href="tel:+15717526051" className="font-medium hover:text-sienna transition-colors">
                  (571) 752-6051
                </a>
              </p>
              <p>
                <span className="text-espresso/70">Email</span>{" "}
                <a
                  href="mailto:Oldtowncoffeeherndon@gmail.com"
                  className="font-medium hover:text-sienna transition-colors break-all"
                >
                  Oldtowncoffeeherndon@gmail.com
                </a>
              </p>
            </div>
            <Link
              href="/visit"
              className="inline-block mt-6 bg-espresso text-cream font-sans text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-sm border-2 border-gold/30 hover:bg-sienna transition-colors"
            >
              Visit Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
