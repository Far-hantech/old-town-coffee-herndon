export default function VisitPage() {
  const weekdayHours = "6:00 AM – 4:00 PM";
  const weekendHours = "7:00 AM – 4:00 PM";

  const hours = [
    { day: "Monday",    time: weekdayHours },
    { day: "Tuesday",   time: weekdayHours },
    { day: "Wednesday", time: weekdayHours },
    { day: "Thursday",  time: weekdayHours },
    { day: "Friday",    time: weekdayHours },
    { day: "Saturday",  time: weekendHours },
    { day: "Sunday",    time: weekendHours },
  ];

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16 md:pt-28 md:pb-24">
      {/* Page header */}
      <div className="bg-espresso text-cream text-center py-16 px-5">
        <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-gold mb-3">
          Come see us
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold mb-3">Visit</h1>
        <p className="font-sans text-cream/65 text-base">
          315 Spring St, Herndon, VA 20170
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ── Hours card ─────────────────────────────────── */}
        <section>
          <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-sienna mb-4">
            Hours of Operation
          </p>
          <div className="bg-cream border border-espresso/12 rounded-sm overflow-hidden shadow-sm">
            <dl className="divide-y divide-espresso/8">
              {hours.map(({ day, time }) => {
                const isToday = day === today;
                return (
                  <div
                    key={day}
                    className={`flex justify-between items-center px-5 py-4 ${
                      isToday ? "bg-gold/10 border-l-2 border-gold" : ""
                    }`}
                  >
                    <dt
                      className={`font-sans text-sm ${
                        isToday
                          ? "font-semibold text-espresso"
                          : "text-espresso/70 font-medium"
                      }`}
                    >
                      {day}
                      {isToday && (
                        <span className="ml-2 text-[9px] uppercase tracking-wider text-gold font-bold">
                          Today
                        </span>
                      )}
                    </dt>
                    <dd
                      className={`font-tabular font-sans text-sm ${
                        isToday ? "font-bold text-espresso" : "text-espresso/80"
                      }`}
                    >
                      {time}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* ── Contact & directions ────────────────────────── */}
        <section className="flex flex-col gap-6">
          <div>
            <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-sienna mb-4">
              Contact
            </p>
            <div className="space-y-3 font-sans text-sm text-espresso">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <address className="not-italic text-espresso/80">
                  315 Spring St<br />Herndon, Virginia 20170
                </address>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <a href="tel:+15717526051" className="hover:text-sienna transition-colors">
                  (571) 752-6051
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <a href="mailto:Oldtowncoffeeherndon@gmail.com" className="hover:text-sienna transition-colors break-all">
                  Oldtowncoffeeherndon@gmail.com
                </a>
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/315+Spring+St+Herndon+VA+20170"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-espresso text-cream font-sans text-[11px] font-bold tracking-[0.14em] uppercase px-6 py-3.5 hover:bg-sienna transition-colors self-start"
          >
            Get Directions
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </a>
        </section>
      </div>

      {/* Map */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8 mt-10">
        <div className="rounded-sm overflow-hidden border border-espresso/12 shadow-sm aspect-[16/9] max-h-[380px]">
          <iframe
            title="Old Town Coffee Herndon on Google Maps"
            src="https://maps.google.com/maps?q=315+Spring+St,+Herndon,+VA+20170&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
