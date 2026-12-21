export const metadata = {
  title: "Treatments \u2014 Dental Fit, Electronic City",
  description: "Dental implants, clear aligners, root canals, smile makeovers, kids dentistry and more \u2014 the full list of treatments at Dental Fit, Electronic City Phase 1.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/treatments" },
  openGraph: {
    title: "Treatments \u2014 Dental Fit, Electronic City",
    description: "Dental implants, clear aligners, root canals, smile makeovers, kids dentistry and more \u2014 the full list of treatments at Dental Fit, Electronic City Phase 1.",
    url: "https://www.dentalfit.in/treatments",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/clinic/primary.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO ================= */}
    <section className="ed-hero" aria-labelledby="treat-h">
      <div className="shell">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy" data-load="0">
            <p className="eyebrow">
              Our Treatments
            </p>
            <h1 id="treat-h">
              Complete dental care,
              <br />
              all under one roof.
            </h1>
            <p className="lede">
              From preventive care to advanced treatments, we provide personalised dental solutions for every smile — with the right specialist already on hand.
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
            <img src="/assets/clinic/primary.jpg" alt="A Dental Fit treatment room, with two dental chairs and overhead lighting" loading="eager" width="1448" height="1086" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. FEATURED TREATMENTS — alternating rows ================= */}
    <section className="section" data-reveal="" aria-labelledby="feat-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Most asked for
            </p>
            <h2 className="h-sec" id="feat-h">
              Where most people start.
            </h2>
          </div>
        </div>
        <div className="trow-list">
          <a className="trow" href="/treatments/dental-implants" data-anim="rise">
            <span className="trow-art">
              <img src="/assets/clinic/primary.jpg" alt="" loading="lazy" width="1200" height="1000" />
            </span>
            <span className="trow-body">
              <h3>
                Dental Implants
              </h3>
              <p>
                Permanent replacement for missing teeth.
              </p>
              <span className="link-cta">
                Read about dental implants 
                <span className="arr">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
          <a className="trow is-reverse" href="/treatments/clear-aligners" data-anim="rise">
            <span className="trow-art">
              <img src="/assets/dentist-portrait.jpg" alt="" loading="lazy" width="900" height="1100" />
            </span>
            <span className="trow-body">
              <span className="treat-lead-tag" style={{marginBottom: '10px', display: 'inline-block'}}>
                Most asked for
              </span>
              <h3>
                Clear Aligners
              </h3>
              <p>
                Near-invisible trays that straighten teeth.
              </p>
              <span className="link-cta">
                Read about clear aligners 
                <span className="arr">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
          <a className="trow" href="/treatments/smile-makeover-veneers" data-anim="rise">
            <span className="trow-art">
              <img src="/assets/clinic/right.jpg" alt="" loading="lazy" width="1200" height="900" />
            </span>
            <span className="trow-body">
              <h3>
                Smile Makeover & Veneers
              </h3>
              <p>
                Reshaping and correcting front teeth.
              </p>
              <span className="link-cta">
                Read about smile makeovers 
                <span className="arr">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
          <a className="trow is-reverse" href="/treatments/root-canal-treatment" data-anim="rise">
            <span className="trow-art">
              <img src="/assets/clinic/wide-left.jpg" alt="" loading="lazy" width="1500" height="720" />
            </span>
            <span className="trow-body">
              <h3>
                Root Canal Treatment
              </h3>
              <p>
                Saving an infected tooth under a microscope.
              </p>
              <span className="link-cta">
                Read about root canal treatment 
                <span className="arr">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
          <a className="trow" href="/treatments/teeth-whitening" data-anim="rise">
            <span className="trow-art">
              <img src="/assets/clinic/primary.jpg" alt="" loading="lazy" width="1200" height="1000" />
            </span>
            <span className="trow-body">
              <h3>
                Teeth Whitening
              </h3>
              <p>
                Professional whitening with realistic results.
              </p>
              <span className="link-cta">
                Read about teeth whitening 
                <span className="arr">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 3. COMPLETE LIST — compact ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="all-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Everything we treat
            </p>
            <h2 className="h-sec" id="all-h">
              The complete list.
            </h2>
          </div>
        </div>
        <div className="tlist" data-anim="rise-sm">
          <a href="/treatments/dental-implants">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-implant" />
              </svg>
            </span>
            <span className="t-name">
              Dental Implants
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/clear-aligners">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-aligner" />
              </svg>
            </span>
            <span className="t-name">
              Clear Aligners
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/smile-makeover-veneers">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-veneer" />
              </svg>
            </span>
            <span className="t-name">
              Smile Makeover & Veneers
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/full-mouth-rehabilitation">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-fullmouth" />
              </svg>
            </span>
            <span className="t-name">
              Full Mouth Rehabilitation
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/root-canal-treatment">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-rootcanal" />
              </svg>
            </span>
            <span className="t-name">
              Root Canal Treatment
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/gum-treatment">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-gum" />
              </svg>
            </span>
            <span className="t-name">
              Gum & Periodontal Treatment
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/wisdom-tooth-removal">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-wisdom" />
              </svg>
            </span>
            <span className="t-name">
              Wisdom Tooth Removal
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/kids-dentistry">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-kids" />
              </svg>
            </span>
            <span className="t-name">
              Kids Dentistry
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/teeth-whitening">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-whitening" />
              </svg>
            </span>
            <span className="t-name">
              Teeth Whitening
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/braces">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-braces" />
              </svg>
            </span>
            <span className="t-name">
              Braces
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/treatments/general-dentistry">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-general" />
              </svg>
            </span>
            <span className="t-name">
              General & Preventive Dentistry
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 4. BOOK AN APPOINTMENT ================= */}
    <section className="book" id="book" data-reveal="" data-rhythm="brisk" aria-labelledby="book-h">
      <div className="shell">
        <p className="eyebrow" data-anim="rise">
          Appointments
        </p>
        <h2 className="h-sub" id="book-h" data-anim="rise">
          Not sure which treatment you need?
        </h2>
        <p className="lede" data-anim="rise">
          Call or message us — we'll match you with the right specialist and explain everything before anything begins.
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
          Healthy Smiles. Happier Lives.
        </p>
      </div>
    </section>
</>

    </>
  );
}
