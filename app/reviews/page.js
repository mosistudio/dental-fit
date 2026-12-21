export const metadata = {
  title: "Reviews \u2014 Dental Fit, Electronic City",
  description: "Real reviews from Dental Fit patients in Electronic City Phase 1, Bangalore: 4.8 on Google from 172 reviews, 5.0 on Practo from 38 patient stories.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/reviews" },
  openGraph: {
    title: "Reviews \u2014 Dental Fit, Electronic City",
    description: "Real reviews from Dental Fit patients in Electronic City Phase 1, Bangalore: 4.8 on Google from 172 reviews, 5.0 on Practo from 38 patient stories.",
    url: "https://www.dentalfit.in/reviews",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/clinic/wide-left.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO ================= */}
    <section className="ed-hero" aria-labelledby="rev-h">
      <div className="shell">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy" data-load="0">
            <p className="eyebrow">
              Reviews
            </p>
            <h1 id="rev-h">
              What patients say.
            </h1>
            <p className="lede">
              Real reviews from real patients, on Google and Practo.
            </p>
            <div className="ed-hero-actions">
              <a className="btn btn-primary btn-lg" href="/contact#book">
                Book Appointment 
                <span className="arr">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-ghost btn-lg" href="tel:+917022207071">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-phone" />
                </svg>
                 +91 70222 07071 
              </a>
            </div>
          </div>
          <div className="ed-hero-art" data-load="160">
            <img src="/assets/clinic/wide-left.jpg" alt="The Dental Fit reception and waiting area" loading="eager" width="1500" height="720" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 1.5 APPROVED NUMBERS — a statement, not a score card ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="stat-h">
      <div className="shell">
        <p className="eyebrow" id="stat-h" style={{marginBottom: '18px'}} data-anim="rise">
          In numbers
        </p>
        <div className="stat-band" data-anim="rise-sm">
          <div className="stat">
            <span className="stat-n">
              4.8
              <span className="unit">
                /5
              </span>
            </span>
            <span className="stat-l">
              Google · 172 reviews
            </span>
          </div>
          <div className="stat">
            <span className="stat-n">
              5.0
              <span className="unit">
                /5
              </span>
            </span>
            <span className="stat-l">
              Practo · 38 patient stories
            </span>
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. PATIENT STORIES — large, one at a time ================= */}
    <section className="section" data-reveal="" aria-labelledby="stories-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Patient stories
            </p>
            <h2 className="h-sec" id="stories-h">
              In their own words.
            </h2>
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 'clamp(40px,5vw,64px)'}}>
          <figure className="testimonial-feature" data-anim="rise">
            <blockquote>
              “She explained the issue and the procedure before starting. Well stocked with everything needed — you don't have to step out for anything.”
            </blockquote>
            <figcaption>
              <div>
                <span className="rv-name">
                  Prasad
                </span>
                <span className="rv-meta">
                  Root canal · Practo
                </span>
              </div>
            </figcaption>
          </figure>
          <figure className="testimonial-feature" data-anim="rise">
            <blockquote>
              “Very impressed with the cleanliness and the attention to sterilisation. X-ray done in less than one minute.”
            </blockquote>
            <figcaption>
              <div>
                <span className="rv-name">
                  Jayendra C
                </span>
                <span className="rv-meta">
                  Root canal & fillings · Practo
                </span>
              </div>
            </figcaption>
          </figure>
          <figure className="testimonial-feature" data-anim="rise">
            <blockquote>
              “My daughter is three and usually doesn't co-operate. Ma'am handled her in a friendly way and she stayed calm through the whole treatment.”
            </blockquote>
            <figcaption>
              <div>
                <span className="rv-name">
                  Ineya
                </span>
                <span className="rv-meta">
                  Child filling · Practo
                </span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    {/* ================= 3. BOOK AN APPOINTMENT ================= */}
    <section className="book" id="book" data-reveal="" data-rhythm="brisk" aria-labelledby="book-h">
      <div className="shell">
        <p className="eyebrow" data-anim="rise">
          Appointments
        </p>
        <h2 className="h-sub" id="book-h" data-anim="rise">
          Book an appointment
        </h2>
        <p className="lede" data-anim="rise">
          Call or message us and we will find you a time. Open seven days a week.
        </p>
        <div className="book-actions">
          <a className="btn btn-primary btn-lg" href="/contact#book" data-anim="rise-sm">
            Book an appointment 
            <span className="arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="btn btn-ghost btn-lg" href="https://wa.me/917022207071" rel="noopener" data-anim="rise-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--green-500)" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.14c-.25.69-1.44 1.32-1.99 1.37-.53.05-1.03.24-3.48-.73-2.93-1.16-4.79-4.16-4.93-4.35-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.8.61.39.69 1.33 2.42 1.45 2.6.12.18.2.39.04.64-.16.24-.24.39-.47.6-.23.21-.45.47-.24.83.21.36.94 1.53 2.02 2.48 1.39 1.22 2.55 1.6 2.91 1.78.36.18.57.15.78-.09.21-.24.9-1.04 1.14-1.4.24-.36.48-.3.8-.18.32.12 2.05.96 2.4 1.14.35.18.58.27.67.42.09.15.09.86-.16 1.55Z" />
            </svg>
             WhatsApp 
          </a>
          <a className="btn btn-ghost btn-lg" href="tel:+917022207071" data-anim="rise-sm">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-phone" />
            </svg>
             +91 70222 07071 
          </a>
        </div>
        <p className="hand book-sign" data-anim="rise-sm">
          Better care. Brighter smiles.
        </p>
      </div>
    </section>
</>

    </>
  );
}
