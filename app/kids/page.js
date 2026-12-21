export const metadata = {
  title: "Dental Fit Kids \u2014 Children's Dentistry in Electronic City",
  description: "Dental Fit Kids: gentle, stress-free dental care for children in Electronic City Phase 1, Bangalore, with Dr. Saloni, our Pedodontist.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/kids" },
  openGraph: {
    title: "Dental Fit Kids \u2014 Children's Dentistry in Electronic City",
    description: "Dental Fit Kids: gentle, stress-free dental care for children in Electronic City Phase 1, Bangalore, with Dr. Saloni, our Pedodontist.",
    url: "https://www.dentalfit.in/kids",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/kids-tooth-mascot.png"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO — the approved Dental Fit Kids banner ================= */}
    <section className="kids" data-reveal="" data-rhythm="calm" aria-labelledby="kids-h">
      <div className="shell">
        <div className="kids-inner">
          <div className="kids-copy" data-anim="rise">
            <p className="kids-tag">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-smiley" />
              </svg>
              Dental Fit Kids
            </p>
            <h1 className="h-sub kids-h2" id="kids-h">
              A happier start
              <br />
              <span className="hl-blue">
                to healthy smiles
              </span>
            </h1>
            <a className="btn btn-primary btn-md" href="/contact#book">
              Book Appointment 
              <span className="arr">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
            <div className="kids-features" data-anim="rise-sm">
              <div className="kids-feature">
                <span className="icon-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#k-tooth" />
                  </svg>
                </span>
                <span>
                  Gentle care
                </span>
              </div>
              <div className="kids-feature">
                <span className="icon-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--green-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#k-leaf" />
                  </svg>
                </span>
                <span>
                  Stress-free visits
                </span>
              </div>
              <div className="kids-feature">
                <span className="icon-badge">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-shield" />
                  </svg>
                </span>
                <span>
                  Healthy habits early
                </span>
              </div>
            </div>
          </div>
          <div className="kids-world" aria-hidden="true">
            {/* <span className="kw-sky" /> */}
            <img className="kw-mascot" src="/assets/kids-tooth-mascot.png" alt="" />
            <p className="hand kids-hand">
              Little Smiles
              <br />
              Brighter Tomorrows 
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: '-2px'}}>
                <use href="#i-heart" />
              </svg>
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. WHY COMFORTABLE ================= */}
    <section className="section" data-reveal="" aria-labelledby="why-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Why children are comfortable here
            </p>
            <h2 className="h-sec" id="why-h">
              Built around how kids actually feel.
            </h2>
          </div>
        </div>
        <div className="feature-row" data-anim="rise-sm">
          <div className="feature-row-item">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#k-tooth" />
              </svg>
            </span>
            <div>
              <h3>
                Gentle care
              </h3>
            </div>
          </div>
          <div className="feature-row-item">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <use href="#k-leaf" />
              </svg>
            </span>
            <div>
              <h3>
                Stress-free visits
              </h3>
            </div>
          </div>
          <div className="feature-row-item">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-shield" />
              </svg>
            </span>
            <div>
              <h3>
                Healthy habits early
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* ================= 3. PEDIATRIC DENTIST FEATURE ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="ped-h">
      <div className="shell">
        <div className="story">
          <div className="story-copy" data-anim="rise">
            <p className="eyebrow">
              Your child's dentist
            </p>
            <h2 className="h-sub" id="ped-h">
              Dr. Saloni
            </h2>
            <p className="lede">
              BDS, MDS — Pedodontist
            </p>
            <a className="link-cta" href="/team">
              Meet the rest of our team 
              <span className="arr">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
          <div className="story-art" data-anim="scale">
            <img src="/assets/team/saloni.jpg" alt="Dr. Saloni, Pedodontist at Dental Fit" loading="lazy" width="900" height="1100" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 4. WHAT FAMILIES SAY ================= */}
    <section className="section" data-reveal="" aria-labelledby="rev-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Reviews
            </p>
            <h2 className="h-sec" id="rev-h">
              What families say.
            </h2>
          </div>
        </div>
        <figure className="testimonial-feature" data-anim="rise-sm">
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
        <div className="stat-band" style={{marginTop: 'clamp(30px,4vw,48px)'}} data-anim="rise-sm">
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
    {/* ================= 5. BOOK AN APPOINTMENT ================= */}
    <section className="book" id="book" data-reveal="" data-rhythm="brisk" aria-labelledby="book-h">
      <div className="shell">
        <p className="eyebrow" data-anim="rise">
          Appointments
        </p>
        <h2 className="h-sub" id="book-h" data-anim="rise">
          Book your child's appointment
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
          Little Smiles Brighter Tomorrows ♥
        </p>
      </div>
    </section>
</>

    </>
  );
}
