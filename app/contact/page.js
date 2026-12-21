export const metadata = {
  title: "Contact Dental Fit \u2014 Electronic City Phase 1, Bangalore",
  description: "Call, WhatsApp or visit Dental Fit in Electronic City Phase 1, Bangalore. Open Monday\u2013Saturday 9:00 AM\u20138:30 PM, Sunday 10:00 AM\u20132:00 PM.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/contact" },
  openGraph: {
    title: "Contact Dental Fit \u2014 Electronic City Phase 1, Bangalore",
    description: "Call, WhatsApp or visit Dental Fit in Electronic City Phase 1, Bangalore. Open Monday\u2013Saturday 9:00 AM\u20138:30 PM, Sunday 10:00 AM\u20132:00 PM.",
    url: "https://www.dentalfit.in/contact",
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
    <section className="ed-hero is-compact" aria-labelledby="contact-h">
      <div className="shell">
        <div className="ed-hero-grid" style={{gridTemplateColumns: '1fr', textAlign: 'center'}}>
          <div className="ed-hero-copy" data-load="0" style={{marginInline: 'auto'}}>
            <p className="eyebrow">
              Contact
            </p>
            <h1 id="contact-h">
              Get in touch.
            </h1>
            <p className="lede" style={{marginInline: 'auto'}}>
              Call, message us on WhatsApp, or drop by — we're open seven days a week.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. PROMINENT CONTACT ACTIONS ================= */}
    <section className="section" style={{paddingTop: '0'}} data-reveal="" data-rhythm="brisk" aria-labelledby="actions-h">
      <div className="shell">
        <h2 className="sr-only" id="actions-h">
          Ways to reach us
        </h2>
        <div className="contact-actions" data-anim="rise">
          <a className="caction" href="tel:+917022207071">
            <span className="icon-tint">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-phone" />
              </svg>
            </span>
            <div>
              <h3>
                Call us
              </h3>
              <p>
                +91 70222 07071
              </p>
            </div>
          </a>
          <a className="caction" href="https://wa.me/917022207071" rel="noopener">
            <span className="icon-tint">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--green-500)" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.14c-.25.69-1.44 1.32-1.99 1.37-.53.05-1.03.24-3.48-.73-2.93-1.16-4.79-4.16-4.93-4.35-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.8.61.39.69 1.33 2.42 1.45 2.6.12.18.2.39.04.64-.16.24-.24.39-.47.6-.23.21-.45.47-.24.83.21.36.94 1.53 2.02 2.48 1.39 1.22 2.55 1.6 2.91 1.78.36.18.57.15.78-.09.21-.24.9-1.04 1.14-1.4.24-.36.48-.3.8-.18.32.12 2.05.96 2.4 1.14.35.18.58.27.67.42.09.15.09.86-.16 1.55Z" />
              </svg>
            </span>
            <div>
              <h3>
                WhatsApp
              </h3>
              <p>
                Message us anytime
              </p>
            </div>
          </a>
          <a className="caction" href="#book">
            <span className="icon-tint">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-cal" />
              </svg>
            </span>
            <div>
              <h3>
                Book an appointment
              </h3>
              <p>
                We'll find you a time
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 3. LARGE MAP + ADDRESS ================= */}
    <section className="section" data-reveal="" aria-labelledby="find-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Find us
            </p>
            <h2 className="h-sec" id="find-h">
              Electronic City Phase 1.
            </h2>
          </div>
        </div>
        <address className="addr" style={{fontStyle: 'normal', marginBottom: '22px'}} data-anim="rise-sm">
           SM Srinivasa Building, No. 241,
          <br />
           Opp. Sai Vidhartha High School,
          <br />
           Doddathoguru — opposite Velankani Tech Park.
          <br />
           Parking available. 
        </address>
        <div className="map" style={{aspectRatio: '16/7'}} data-anim="mask">
          <iframe title="Map showing Dental Fit in Electronic City Phase 1" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Dental+Fit+Electronic+City+Phase+1+Doddathoguru+Bengaluru&amp;output=embed" />
        </div>
      </div>
    </section>
    {/* ================= 4. HOURS & PRACTICAL FACTS ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="hours-h">
      <div className="shell">
        <h2 className="h-sec" id="hours-h" style={{marginBottom: '22px'}} data-anim="rise">
          Hours & practical details.
        </h2>
        <div className="keyfacts" data-anim="rise-sm">
          <div className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-clock" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Monday – Saturday
              </div>
              <div className="fact-v">
                9:00 AM – 8:30 PM
              </div>
            </div>
          </div>
          <div className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-clock" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Sunday
              </div>
              <div className="fact-v">
                10:00 AM – 2:00 PM
              </div>
            </div>
          </div>
          <div className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-globe" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Languages
              </div>
              <div className="fact-v">
                Kannada, English, Hindi, Telugu, Tamil
              </div>
            </div>
          </div>
          <div className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-card" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Cashless
              </div>
              <div className="fact-v">
                MediBuddy
              </div>
            </div>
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
          Book an appointment
        </h2>
        <p className="lede" data-anim="rise">
          Call or message us and we will find you a time. Open seven days a week.
        </p>
        <div className="book-actions">
          <a className="btn btn-primary btn-lg" href="tel:+917022207071" data-anim="rise-sm">
            Call to book 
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
