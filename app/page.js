export const metadata = {
  title: "Dental Fit \u2014 Multispeciality Dental Clinic in Electronic City, Bangalore",
  description: "Dental Fit is a multispeciality dental clinic in Electronic City Phase 1, Bangalore. Implants, clear aligners, root canals and children's dentistry. Open seven days a week. 4.8 on Google from 172 reviews.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in" },
  openGraph: {
    title: "Dental Fit \u2014 Multispeciality Dental Clinic in Electronic City, Bangalore",
    description: "Dental Fit is a multispeciality dental clinic in Electronic City Phase 1, Bangalore. Implants, clear aligners, root canals and children's dentistry. Open seven days a week. 4.8 on Google from 172 reviews.",
    url: "https://www.dentalfit.in",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/tooth-glass.png"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO ================= */}
    <section className="hero" id="top" aria-labelledby="hero-h">
      <div className="hero-bg" aria-hidden="true" />
      <div className="shell">
        <div className="hero-grid">
          <p className="eyebrow hero-eyebrow" data-load="0">
            <span className="hl">
              Dental Fit
            </span>
             — Multispeciality Dental Clinic
          </p>
          <h1 className="hero-h1" id="hero-h">
            <span className="line" data-load="120">
              <span style={{'--d': '120ms'}}>
                Hello
              </span>
            </span>
            <span className="line" data-load="220">
              <span style={{'--d': '220ms'}}>
                Electronic City
              </span>
            </span>
          </h1>
          <p className="hero-sub" data-load="420">
            Better care. Brighter smiles.
          </p>
          <div className="hero-actions" data-load="560">
            <a className="btn btn-primary btn-lg" href="/contact#book">
              Book Appointment
            </a>
            <a className="btn btn-ghost btn-lg" href="https://wa.me/917022207071" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--green-500)" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.14c-.25.69-1.44 1.32-1.99 1.37-.53.05-1.03.24-3.48-.73-2.93-1.16-4.79-4.16-4.93-4.35-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.8.61.39.69 1.33 2.42 1.45 2.6.12.18.2.39.04.64-.16.24-.24.39-.47.6-.23.21-.45.47-.24.83.21.36.94 1.53 2.02 2.48 1.39 1.22 2.55 1.6 2.91 1.78.36.18.57.15.78-.09.21-.24.9-1.04 1.14-1.4.24-.36.48-.3.8-.18.32.12 2.05.96 2.4 1.14.35.18.58.27.67.42.09.15.09.86-.16 1.55Z" />
              </svg>
               WhatsApp Us 
            </a>
          </div>
          <p className="hero-rating" data-load="680">
            <b>
              4.8
            </b>
             average · 210 patient reviews
          </p>
          <div className="trust-row" data-load="780">
            <div className="trust">
              <img
                className="trust-mark"
                src="/assets/icons/google.png"
                alt="Google"
              />

              <span>
                <span className="trust-name">
                  Google Reviews
                </span>
                <span className="trust-meta">
                  4.8 ★ · 172 reviews
                </span>
              </span>
            </div>
            <div className="trust">
              <img
                className="trust-mark"
                src="/assets/icons/practo.png"
                alt="Practo"
              />
              <span>
                <span className="trust-name">
                  Practo Verified
                </span>
                <span className="trust-meta">
                  5.0 ★ · 38 reviews
                </span>
              </span>
            </div>
          </div>
          <p className="hand hero-hand" data-load="900">
            Your better smile starts here.
          </p>
        </div>
        <p className="scroll-cue">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <use href="#i-down" />
          </svg>
           Scroll to explore 
        </p>
      </div>
    </section>
    {/* ================= 2. TREATMENTS ================= */}
    <section className="section" id="treatments" data-reveal="" data-rhythm="brisk" aria-labelledby="treat-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Our Treatments
            </p>
            <h2 className="h-sec treat-h2" id="treat-h">
              Complete Dental Care,
              <br />
              <span className="hl-blue">
                All Under One Roof
              </span>
            </h2>
          </div>
          {/* <div className="treat-head-right" data-anim="rise-sm">
            <p className="lede">
              From preventive care to advanced treatments, we provide personalized dental solutions for every smile.
            </p>
            <p className="hand treat-hand">
              Healthy Smiles. Happier Lives.
            </p>
          </div> */}
          {/* <a className="link-cta btn btn-ghost btn-md" href="/treatments" data-anim="rise-sm">
            View All Treatments 
            <span className="arr">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a> */}
        </div>
        {/* lead feature */}
        <a className="treat-lead" href="/treatments/clear-aligners" data-anim="scale">
          <span className="treat-lead-body">
            <span className="treat-lead-tag">
              Most asked for
            </span>
            <h3>
              Clear Aligners
            </h3>
            <span className="lede">
              Near-invisible trays that straighten teeth.
            </span>
            {/* <span className="link-cta">
              Read about clear aligners 
              <span className="arr">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </span> */}
          </span>
          <span className="treat-lead-art" aria-hidden="true">
            <img className="aligner-static" src="/assets/aligner.png" alt="" loading="lazy" />
          </span>
        </a>
        <div className="treat-grid">
          <a className="treat-card" href="/treatments/dental-implants">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-implant" />
              </svg>
            </span>
            <h3>
              Dental Implants
            </h3>
            <p>
              Permanent replacement for missing teeth.
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/clear-aligners">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-aligner" />
              </svg>
            </span>
            <h3>
              Clear Aligners
            </h3>
            <p>
              Near-invisible trays that straighten teeth.
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/smile-makeover-veneers">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-veneer" />
              </svg>
            </span>
            <h3>
              Smile Makeover & Veneers
            </h3>
            <p>
              Reshaping and correcting front teeth.
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/full-mouth-rehabilitation">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-fullmouth" />
              </svg>
            </span>
            <h3>
              Full Mouth Rehabilitation
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/root-canal-treatment">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-rootcanal" />
              </svg>
            </span>
            <h3>
              Root Canal Treatment
            </h3>
            <p>
              Saving an infected tooth under a microscope.
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/gum-treatment">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-gum" />
              </svg>
            </span>
            <h3>
              Gum & Periodontal Treatment
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/wisdom-tooth-removal">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-wisdom" />
              </svg>
            </span>
            <h3>
              Wisdom Tooth Removal
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/kids-dentistry">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-kids" />
              </svg>
            </span>
            <h3>
              Kids Dentistry
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/teeth-whitening">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-whitening" />
              </svg>
            </span>
            <h3>
              Teeth Whitening
            </h3>
            <p>
              Professional whitening with realistic results.
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/braces">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-braces" />
              </svg>
            </span>
            <h3>
              Braces
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card" href="/treatments/general-dentistry">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-general" />
              </svg>
            </span>
            <h3>
              General & Preventive Dentistry
            </h3>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a className="treat-card is-all" href="/treatments">
            <span className="icon-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-grid" />
              </svg>
            </span>
            <h3>
              All treatments
            </h3>
            <p>
              See the full list →
            </p>
            <span className="arr-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 3. DENTAL FIT KIDS ================= */}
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
            <h2 className="h-sub kids-h2" id="kids-h">
              A happier start
              <br />
              <span className="hl-blue">
                to healthy smiles
              </span>
            </h2>
            <a className="btn btn-primary btn-md" href="/treatments/kids-dentistry">
              Children's dentistry 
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
          {/* The provided glass-tooth mascot, floating in its own light —
             no separate planet/ring/drift assets needed, they're baked in. */}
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
    {/* ================= 4. WHY DENTAL FIT ================= */}
    <section className="section" id="why" data-reveal="" data-rhythm="calm" aria-labelledby="why-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Why Dental Fit
            </p>
            <h2 className="h-sec" id="why-h">
              Three reasons to choose Dental Fit
            </h2>
          </div>
          <a className="link-cta" href="/about" data-anim="rise-sm">
            More about the clinic 
            <span className="arr">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>
        <div className="why-grid">
          <article className="solid lift why-card" data-anim="rise">
            <span className="glass-obj">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <use href="#gl-specialist" />
              </svg>
            </span>
            <div>
              <h3>
                A specialist for whatever you need
              </h3>
              <p>
                Gums, wisdom teeth, braces, crowns, implants — the right dentist is already here.
              </p>
            </div>
          </article>
          <article className="solid lift why-card" data-anim="rise">
            <span className="glass-obj">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <use href="#gl-handshake" />
              </svg>
            </span>
            <div>
              <h3>
                Nothing starts until you say yes
              </h3>
              <p>
                Findings, options and costs in writing. You decide after that, not before.
              </p>
            </div>
          </article>
          <article className="solid lift why-card" data-anim="rise">
            <span className="glass-obj">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <use href="#gl-calendar" />
              </svg>
            </span>
            <div>
              <h3>
                Open every day of the week
              </h3>
              <p>
                Until 8:30 PM Monday to Saturday, and Sunday mornings too.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
    {/* ================= 5. MEET YOUR DENTIST ================= */}
    <section className="section" id="dentist" data-reveal="" aria-labelledby="doc-h">
      <div className="shell">
        <div className="doc-grid">
          <div data-anim="rise">
            <p className="eyebrow">
              Meet Founder
            </p>
            <h2 className="h-sub" id="doc-h" style={{marginBottom: '18px'}}>
              Dr. Sangeetha Priya
            </h2>
            <p className="lede" style={{marginBottom: '16px'}}>
              She has been treating patients since 2005 and started Dental Fit here in Electronic City in 2021.
            </p>
            <p className="doc-body">
              Most of her work is implants, root canals and smile design. Patients tend to mention two things afterwards — that she explained what was happening before she did it, and that she remembered their history from years earlier.
            </p>
            <a className="btn btn-primary btn-md" href="/team/dr-sangeetha-priya">
              Full profile 
              <span className="arr">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
          <div className="doc-art" data-anim="scale">
            <img src="/assets/dentist-portrait.jpg" alt="Dr. Sangeetha Priya, Founder and Chief Dentist at Dental Fit" loading="lazy" width="900" height="1100" />
            <span className="doc-veil" aria-hidden="true" />
            <img className="gtooth-float" src="/assets/tooth-sm.png" alt="" aria-hidden="true" />
          </div>
          <ul className="creds" style={{listStyle: 'none', margin: '0', padding: '0'}}>
            <li className="cred" data-anim="rise-sm">
              <span className="icon-tint">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-badge" />
                </svg>
              </span>
              <span>
                <b>
                  BDS
                </b>
                Dr. M.G.R. Medical University
              </span>
            </li>
            <li className="cred" data-anim="rise-sm">
              <span className="icon-tint">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-cert" />
                </svg>
              </span>
              <span>
                <b>
                  No. 8766
                </b>
                Tamil Nadu State Dental Council
              </span>
            </li>
            <li className="cred" data-anim="rise-sm">
              <span className="icon-tint">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-tooth" />
                </svg>
              </span>
              <span>
                <b>
                  Fellowship in Dental Implants
                </b>
                Microscopic Endodontics
              </span>
            </li>
            <li className="cred" data-anim="rise-sm">
              <span className="icon-tint">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-shield" />
                </svg>
              </span>
              <span>
                <b>
                  Indian Dental Association
                </b>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
    {/* ================= 6. OUR TEAM ================= */}
    <section className="section" id="team" data-reveal="" data-rhythm="brisk" aria-labelledby="team-h">
      <div className="shell">
        <div className="rail-head" style={{marginBottom: '30px'}}>
          <div data-anim="rise">
            <p className="eyebrow">
              Our team
            </p>
            <h2 className="h-sub" id="team-h" style={{marginBottom: '14px'}}>
              The people who will look after you.
            </h2>
            <p className="lede">
              Specialists visit on set days, so we book you with the right one from the start.
            </p>
          </div>
          <div data-anim="rise-sm" style={{display: 'flex', alignItems: 'center', gap: '18px'}}>
            <a className="link-cta" href="/team">
              Whole team 
              <span className="arr">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
            <div className="rail-nav">
              <button className="rail-btn" type="button" data-rail-prev="" aria-label="Previous team members">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{transform: 'rotate(180deg)'}}>
                  <use href="#i-arrow" />
                </svg>
              </button>
              <button className="rail-btn" type="button" data-rail-next="" aria-label="Next team members">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="rail" data-rail="" data-anim="rise-sm" role="list">
          <a className="member" role="listitem" href="/team/dr-sangeetha-priya">
            <span className="member-photo">
              <img src="/assets/team/sangeetha.jpg" alt="Dr. Sangeetha Priya" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Sangeetha Priya
            </h3>
            <p>
              BDS, F.O.I
              <br />
              Founder & Chief Dentist
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/saloni.jpg" alt="Dr. Saloni" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Saloni
            </h3>
            <p>
              BDS, MDS
              <br />
              Pedodontist
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/vinaya.jpg" alt="Dr. Vinaya Kumar R" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Vinaya Kumar R
            </h3>
            <p>
              BDS, MDS
              <br />
              Periodontist
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/akhil.jpg" alt="Dr. Akhil Sankar" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Akhil Sankar
            </h3>
            <p>
              MDS
              <br />
              Oral & Maxillofacial Surgeon
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo is-placeholder" aria-hidden="true">
              HV
            </span>
            <h3>
              Dr. Hari Vegnesh S
            </h3>
            <p>
              BDS, MDS
              <br />
              Oral Surgeon
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/ranjitha.jpg" alt="Dr. Ranjitha G" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Ranjitha G
            </h3>
            <p>
              BDS, MDS
              <br />
              Orthodontist
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/amol.jpg" alt="Dr. Amol Sangewar" loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Amol Sangewar
            </h3>
            <p>
              MDS, FICOI
              <br />
              Prosthodontist
            </p>
          </a>
          <a className="member" role="listitem" href="/team">
            <span className="member-photo">
              <img src="/assets/team/akash.jpg" alt="Dr. Akash M." loading="lazy" width="280" height="280" />
            </span>
            <h3>
              Dr. Akash M.
            </h3>
            <p>
              BDS
              <br />
              General Dentist
            </p>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 7. SMILE TRANSFORMATIONS ================= */}
    <section className="section" id="gallery" data-reveal="" aria-labelledby="ba-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Real results
            </p>
            <h2 className="h-sec" id="ba-h">
              Smile transformations.
            </h2>
            <p className="lede">
              Photographs of our own patients, taken here and shared with their permission.
            </p>
          </div>
          <a className="btn btn-ghost btn-md" href="/smile-gallery" data-anim="rise-sm">
            See more transformations 
            <span className="arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>
        <div className="ba-grid">
          <figure className="glass lift ba-card" data-anim="scale">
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
              <label className="sr-only" htmlFor="ba-range-1">
                Case 1 — drag to compare before and after
              </label>
              <input className="ba-range" type="range" id="ba-range-1" min="0" max="100" defaultValue="50" step="1" data-compare-input="" />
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
          <figure className="glass lift ba-card" data-anim="scale">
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
          <figure className="glass lift ba-card" data-anim="scale">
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
          <figure className="glass lift ba-card" data-anim="scale">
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
    {/* ================= 8. INSIDE THE CLINIC ================= */}
    <section className="section" id="clinic" data-reveal="" data-rhythm="calm" aria-labelledby="clinic-h">
      <div className="shell">
        <div className="rail-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Inside the clinic
            </p>
            <h2 className="h-sub" id="clinic-h">
              A calm place to be treated.
            </h2>
            <p className="lede">
              Instruments sterilised for every patient, digital X-rays in seconds, and a waiting room that doesn't feel like one.
            </p>
          </div>
          <div className="rail-nav" data-anim="rise-sm">
            <button className="rail-btn" type="button" data-rail-prev="" aria-label="Previous photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{transform: 'rotate(180deg)'}}>
                <use href="#i-arrow" />
              </svg>
            </button>
            <button className="rail-btn" type="button" data-rail-next="" aria-label="Next photo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </button>
          </div>
        </div>
        {/* a drag/swipe filmstrip: primary room first, then the two supporting shots */}
        <div className="clinic-rail" data-rail="" data-anim="scale" role="list">
          <figure className="clinic-shot is-primary" role="listitem" data-imgpar="0.04">
            <img src="/assets/clinic/primary.jpg" alt="A Dental Fit treatment room, with two dental chairs and overhead lighting" loading="lazy" width="1448" height="1086" />
          </figure>
          <figure className="clinic-shot" role="listitem">
            <img src="/assets/clinic/wide-left.jpg" alt="The Dental Fit reception and waiting area" loading="lazy" width="1500" height="720" />
          </figure>
          <figure className="clinic-shot" role="listitem">
            <img src="/assets/clinic/right.jpg" alt="A clinician treating patients in the Dental Fit treatment room" loading="lazy" width="1200" height="900" />
          </figure>
        </div>
      </div>
    </section>
    {/* ================= 9. REVIEWS ================= */}
    <section className="section" id="reviews" data-reveal="" data-rhythm="calm" aria-labelledby="rev-h">
      <div className="shell">
        <div className="rail-head" style={{marginBottom: '34px'}}>
          <div data-anim="rise">
            <p className="eyebrow">
              Reviews
            </p>
            <h2 className="h-sec" id="rev-h">
              What patients say.
            </h2>
          </div>
          <div className="rail-nav" data-anim="rise-sm">
            <button className="rail-btn" type="button" data-rail-prev="" aria-label="Previous review">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{transform: 'rotate(180deg)'}}>
                <use href="#i-arrow" />
              </svg>
            </button>
            <button className="rail-btn" type="button" data-rail-next="" aria-label="Next review">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </button>
          </div>
        </div>
        <div className="review-rail" data-rail="" data-anim="scale" role="list">
          <div className="glass lift score-card is-glow" role="listitem">
            <div className="scores">
              <div>
                <img
                  className="score-mark"
                  src="/assets/icons/google.png"
                  alt="Google"
                />
                <div className="score-n">
                  4.8
                </div>
                <div className="score-t">
                  on Google
                  <br />
                  from 172 reviews
                </div>
              </div>
              <div>
                <img
                  className="score-mark"
                  src="/assets/icons/practo.png"
                  alt="Practo"
                />
                <div className="score-n">
                  5.0
                </div>
                <div className="score-t">
                  on Practo
                  <br />
                  from 38 patient stories
                </div>
              </div>
            </div>
            <a className="btn btn-primary btn-md" href="/reviews" style={{width: '100%'}}>
              Read on Google 
              <span className="arr">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
          <figure className="glass lift review" role="listitem">
            <blockquote>
              “She explained the issue and the procedure before starting. Well stocked with everything needed — you don't have to step out for anything.”
            </blockquote>
            <figcaption>
              <span>
                <span className="rv-name">
                  Prasad
                </span>
                <span className="rv-meta">
                  Root canal · Practo
                </span>
              </span>
            </figcaption>
          </figure>
          <figure className="glass lift review" role="listitem">
            <blockquote>
              “Very impressed with the cleanliness and the attention to sterilisation. X-ray done in less than one minute.”
            </blockquote>
            <figcaption>
              <span>
                <span className="rv-name">
                  Jayendra C
                </span>
                <span className="rv-meta">
                  Root canal & fillings · Practo
                </span>
              </span>
            </figcaption>
          </figure>
          <figure className="glass lift review" role="listitem">
            <blockquote>
              “My daughter is three and usually doesn't co-operate. Ma'am handled her in a friendly way and she stayed calm through the whole treatment.”
            </blockquote>
            <figcaption>
              <span>
                <span className="rv-name">
                  Ineya
                </span>
                <span className="rv-meta">
                  Child filling · Practo
                </span>
              </span>
            </figcaption>
          </figure>
          
        </div>
        <p className="rating-line" data-anim="rise-sm">
          4.8 on Google from 172 reviews · 5.0 on Practo from 38 patient stories
        </p>
      </div>
    </section>
    {/* ================= 10. FIND US ================= */}
    <section className="section" id="contact" data-reveal="" aria-labelledby="find-h">
      <div className="shell">
        <div className="find">
          <div data-anim="rise">
            <p className="eyebrow">
              Find us
            </p>
            <h2 className="h-sub" id="find-h" style={{marginBottom: '18px'}}>
              Electronic City Phase 1.
            </h2>
            <address className="addr" style={{fontStyle: 'normal'}}>
               SM Srinivasa Building, No. 241,
              <br />
               Opp. Sai Vidhartha High School,
              <br />
               Doddathoguru — opposite Velankani Tech Park.
              <br />
               Parking available. 
            </address>
          </div>
          <div className="glass facts" data-anim="rise">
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
                  <use href="#i-phone" />
                </svg>
              </span>
              <div>
                <div className="fact-k">
                  Phone
                </div>
                <div className="fact-v">
                  <a href="tel:+917022207071" style={{color: 'inherit'}}>
                    +91 70222 07071
                  </a>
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
          <div className="map" data-anim="mask">
            <iframe title="Map showing Dental Fit in Electronic City Phase 1" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Dental+Fit+Electronic+City+Phase+1+Doddathoguru+Bengaluru&amp;output=embed" />
            <a className="btn btn-ghost btn-sm map-cta" href="/contact">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-pin" />
              </svg>
               Directions and hours 
            </a>
          </div>
        </div>
      </div>
    </section>
    {/* ================= 11. BOOK AN APPOINTMENT ================= */}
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Dentist\",\n  \"@id\": \"https://www.dentalfit.in/#clinic\",\n  \"name\": \"Dental Fit\",\n  \"description\": \"Multispeciality dental clinic in Electronic City Phase 1, Bangalore.\",\n  \"url\": \"https://www.dentalfit.in/\",\n  \"telephone\": \"+917022207071\",\n  \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"streetAddress\": \"SM Srinivasa Building, No. 241, Opp. Sai Vidhartha High School, Doddathoguru\",\n    \"addressLocality\": \"Electronic City Phase 1, Bengaluru\",\n    \"addressRegion\": \"Karnataka\",\n    \"addressCountry\": \"IN\"\n  },\n  \"availableLanguage\": [\"Kannada\", \"English\", \"Hindi\", \"Telugu\", \"Tamil\"],\n  \"openingHoursSpecification\": [\n    { \"@type\": \"OpeningHoursSpecification\",\n      \"dayOfWeek\": [\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\",\"Saturday\"],\n      \"opens\": \"09:00\", \"closes\": \"20:30\" },\n    { \"@type\": \"OpeningHoursSpecification\",\n      \"dayOfWeek\": \"Sunday\", \"opens\": \"10:00\", \"closes\": \"14:00\" }\n  ],\n  \"aggregateRating\": {\n    \"@type\": \"AggregateRating\", \"ratingValue\": \"4.8\", \"reviewCount\": \"172\", \"bestRating\": \"5\"\n  },\n  \"employee\": {\n    \"@type\": \"Person\",\n    \"name\": \"Dr. Sangeetha Priya\",\n    \"jobTitle\": \"Founder & Chief Dentist\",\n    \"url\": \"https://www.dentalfit.in/team/dr-sangeetha-priya\"\n  }\n}\n" }}
      />
    </>
  );
}
