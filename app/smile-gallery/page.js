export const metadata = {
  title: "Smile Gallery \u2014 Real Patient Results | Dental Fit",
  description: "Real before-and-after photographs of Dental Fit patients in Electronic City Phase 1, Bangalore, taken here and shared with their permission.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/smile-gallery" },
  openGraph: {
    title: "Smile Gallery \u2014 Real Patient Results | Dental Fit",
    description: "Real before-and-after photographs of Dental Fit patients in Electronic City Phase 1, Bangalore, taken here and shared with their permission.",
    url: "https://www.dentalfit.in/smile-gallery",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/ba/case06-after.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO ================= */}
    <section className="ed-hero" aria-labelledby="gal-h">
      <div className="shell">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy" data-load="0">
            <p className="eyebrow">
              Real results
            </p>
            <h1 id="gal-h">
              Smile transformations.
            </h1>
            <p className="lede">
              Photographs of our own patients, taken here and shared with their permission.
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
            <img src="/assets/ba/case06-after.jpg" alt="A Dental Fit patient's smile after treatment" loading="eager" width="1200" height="1000" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. FEATURED CASE — large single before/after ================= */}
    <section className="section" data-reveal="" aria-labelledby="feat-case-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Case 1
            </p>
            <h2 className="h-sec" id="feat-case-h">
              Gap closure · 2 visits.
            </h2>
          </div>
        </div>
        <figure className="glass lift ba-card ba-feature" data-anim="scale">
          <span className="ba-num">
            1
          </span>
          <div className="ba-compare" data-compare="">
            <img className="ba-img" src="/assets/ba/case06-after.jpg" alt="Case 1 after treatment at Dental Fit" loading="lazy" />
            <div className="ba-before-wrap" data-compare-wrap="">
              <img className="ba-img" src="/assets/ba/case06-before.jpg" alt="Case 1 before treatment at Dental Fit" loading="lazy" />
            </div>
            <div className="ba-handle" data-compare-handle="" aria-hidden="true">
              <span className="ba-grip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-drag" />
                </svg>
              </span>
            </div>
            <span className="ba-tag ba-tag-before">
              Before
            </span>
            <span className="ba-tag ba-tag-after">
              After
            </span>
            <label className="sr-only" htmlFor="ba-range-feat">
              Case 1 — drag to compare before and after
            </label>
            <input className="ba-range" type="range" id="ba-range-feat" min="0" max="100" defaultValue="50" step="1" data-compare-input="" />
          </div>
          <div className="ba-meta">
            <h3>
              Case 1
            </h3>
            <p>
              Gap closure · 2 visits
            </p>
          </div>
        </figure>
      </div>
    </section>
    {/* ================= 3. MORE CASE STORIES — stacked, not a grid ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="cases-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              More case stories
            </p>
            <h2 className="h-sec" id="cases-h">
              Every smile is different.
            </h2>
          </div>
        </div>
        <div className="ba-grid" style={{gridTemplateColumns: '1fr', maxWidth: '640px', marginInline: 'auto', gap: 'clamp(24px,3.2vw,36px)'}} data-anim="rise-sm">
          <figure className="glass lift ba-card">
            <span className="ba-num">
              2
            </span>
            <div className="ba-compare" data-compare="">
              <img className="ba-img" src="/assets/ba/case01-after.jpg" alt="Case 2 after treatment at Dental Fit" loading="lazy" />
              <div className="ba-before-wrap" data-compare-wrap="">
                <img className="ba-img" src="/assets/ba/case01-before.jpg" alt="Case 2 before treatment at Dental Fit" loading="lazy" />
              </div>
              <div className="ba-handle" data-compare-handle="" aria-hidden="true">
                <span className="ba-grip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-drag" />
                  </svg>
                </span>
              </div>
              <span className="ba-tag ba-tag-before">
                Before
              </span>
              <span className="ba-tag ba-tag-after">
                After
              </span>
              <label className="sr-only" htmlFor="ba-range-2">
                Case 2 — drag to compare before and after
              </label>
              <input className="ba-range" type="range" id="ba-range-2" min="0" max="100" defaultValue="50" step="1" data-compare-input="" />
            </div>
            <div className="ba-meta">
              <h3>
                Case 2
              </h3>
              <p>
                Crowns & alignment
              </p>
            </div>
          </figure>
          <figure className="glass lift ba-card">
            <span className="ba-num">
              3
            </span>
            <div className="ba-compare" data-compare="">
              <img className="ba-img" src="/assets/ba/case03-after.jpg" alt="Case 3 after treatment at Dental Fit" loading="lazy" />
              <div className="ba-before-wrap" data-compare-wrap="">
                <img className="ba-img" src="/assets/ba/case03-before.jpg" alt="Case 3 before treatment at Dental Fit" loading="lazy" />
              </div>
              <div className="ba-handle" data-compare-handle="" aria-hidden="true">
                <span className="ba-grip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-drag" />
                  </svg>
                </span>
              </div>
              <span className="ba-tag ba-tag-before">
                Before
              </span>
              <span className="ba-tag ba-tag-after">
                After
              </span>
              <label className="sr-only" htmlFor="ba-range-3">
                Case 3 — drag to compare before and after
              </label>
              <input className="ba-range" type="range" id="ba-range-3" min="0" max="100" defaultValue="50" step="1" data-compare-input="" />
            </div>
            <div className="ba-meta">
              <h3>
                Case 3
              </h3>
              <p>
                Cleaning & whitening
              </p>
            </div>
          </figure>
          <figure className="glass lift ba-card">
            <span className="ba-num">
              4
            </span>
            <div className="ba-compare" data-compare="">
              <img className="ba-img" src="/assets/ba/case05-after.jpg" alt="Case 4 after treatment at Dental Fit" loading="lazy" />
              <div className="ba-before-wrap" data-compare-wrap="">
                <img className="ba-img" src="/assets/ba/case05-before.jpg" alt="Case 4 before treatment at Dental Fit" loading="lazy" />
              </div>
              <div className="ba-handle" data-compare-handle="" aria-hidden="true">
                <span className="ba-grip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-drag" />
                  </svg>
                </span>
              </div>
              <span className="ba-tag ba-tag-before">
                Before
              </span>
              <span className="ba-tag ba-tag-after">
                After
              </span>
              <label className="sr-only" htmlFor="ba-range-4">
                Case 4 — drag to compare before and after
              </label>
              <input className="ba-range" type="range" id="ba-range-4" min="0" max="100" defaultValue="50" step="1" data-compare-input="" />
            </div>
            <div className="ba-meta">
              <h3>
                Case 4
              </h3>
              <p>
                Chipped front tooth
              </p>
            </div>
          </figure>
        </div>
      </div>
    </section>
    {/* ================= 4. INSIDE THE CLINIC — editorial gallery ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="env-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Where the work happens
            </p>
            <h2 className="h-sec" id="env-h">
              Inside Dental Fit.
            </h2>
          </div>
        </div>
        <div className="egallery" data-anim="scale">
          <figure className="span-a">
            <img src="/assets/clinic/primary.jpg" alt="A Dental Fit treatment room, with two dental chairs and overhead lighting" loading="lazy" width="1448" height="1086" />
            <figcaption>
              Treatment room
            </figcaption>
          </figure>
          <figure className="span-b">
            <img src="/assets/clinic/right.jpg" alt="A clinician treating patients in the Dental Fit treatment room" loading="lazy" width="1200" height="900" />
            <figcaption>
              In treatment
            </figcaption>
          </figure>
          <figure className="span-b">
            <img src="/assets/clinic/wide-left.jpg" alt="The Dental Fit reception and waiting area" loading="lazy" width="1500" height="720" />
            <figcaption>
              Reception & waiting area
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    {/* ================= 5. BOOK AN APPOINTMENT ================= */}
    <section className="book" id="book" data-reveal="" data-rhythm="brisk" aria-labelledby="book-h">
      <div className="shell">
        <p className="eyebrow" data-anim="rise">
          Appointments
        </p>
        <h2 className="h-sub" id="book-h" data-anim="rise">
          Want results like these?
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
