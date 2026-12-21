export const metadata = {
  title: "Our Team \u2014 Dental Fit, Electronic City",
  description: "Meet the dentists at Dental Fit: Dr. Sangeetha Priya and specialists in pedodontics, periodontics, oral surgery, orthodontics, prosthodontics and general dentistry.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/team" },
  openGraph: {
    title: "Our Team \u2014 Dental Fit, Electronic City",
    description: "Meet the dentists at Dental Fit: Dr. Sangeetha Priya and specialists in pedodontics, periodontics, oral surgery, orthodontics, prosthodontics and general dentistry.",
    url: "https://www.dentalfit.in/team",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/team/sangeetha.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. HERO ================= */}
    <section className="ed-hero" aria-labelledby="team-h">
      <div className="shell">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy" data-load="0">
            <p className="eyebrow">
              Our team
            </p>
            <h1 id="team-h">
              The people who will
              <br />
              look after you.
            </h1>
            <p className="lede">
              Specialists visit on set days, so we book you with the right one from the start.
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
            <img src="/assets/dentist-portrait.jpg" alt="Dr. Sangeetha Priya, Founder and Chief Dentist at Dental Fit" loading="eager" width="900" height="1100" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 2. LEAD DENTIST FEATURE ================= */}
    <section className="section" data-reveal="" aria-labelledby="doc-h">
      <div className="shell">
        <div className="story">
          <div className="story-copy" data-anim="rise">
            <p className="eyebrow">
              Founder & Chief Dentist
            </p>
            <h2 className="h-sub" id="doc-h">
              Dr. Sangeetha Priya
            </h2>
            <p className="lede" style={{marginTop: '12px'}}>
              She has been treating patients since 2005 and started Dental Fit here in Electronic City in 2021.
            </p>
            <p className="doc-body" style={{marginTop: '14px'}}>
              Most of her work is implants, root canals and smile design. Patients tend to mention two things afterwards — that she explained what was happening before she did it, and that she remembered their history from years earlier.
            </p>
            <a className="btn btn-primary btn-md" href="/team/dr-sangeetha-priya" style={{marginTop: '22px'}}>
              Full Profile 
              <span className="arr">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
          <div className="story-art" data-anim="scale">
            <img src="/assets/team/sangeetha.jpg" alt="Dr. Sangeetha Priya" loading="lazy" width="900" height="1100" />
          </div>
        </div>
      </div>
    </section>
    {/* ================= 3. SPECIALISTS — staggered grid ================= */}
    <section className="section" data-reveal="" data-rhythm="brisk" aria-labelledby="spec-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Specialists
            </p>
            <h2 className="h-sec" id="spec-h">
              A specialist for whatever you need.
            </h2>
          </div>
        </div>
        <div className="team-stagger" data-anim="scale">
          <a className="tmember is-lg" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/saloni.jpg" alt="Dr. Saloni" loading="lazy" width="280" height="340" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Saloni
              </h3>
              <p>
                BDS, MDS · Pedodontist
              </p>
            </span>
          </a>
          <a className="tmember is-md" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/vinaya.jpg" alt="Dr. Vinaya Kumar R" loading="lazy" width="280" height="280" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Vinaya Kumar R
              </h3>
              <p>
                BDS, MDS · Periodontist
              </p>
            </span>
          </a>
          <a className="tmember is-sm" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/akhil.jpg" alt="Dr. Akhil Sankar" loading="lazy" width="280" height="280" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Akhil Sankar
              </h3>
              <p>
                MDS · Oral & Maxillofacial Surgeon
              </p>
            </span>
          </a>
          <a className="tmember is-sm" href="/team">
            <span className="tmember-photo is-placeholder" aria-hidden="true">
              HV
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Hari Vegnesh S
              </h3>
              <p>
                BDS, MDS · Oral Surgeon
              </p>
            </span>
          </a>
          <a className="tmember is-md" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/ranjitha.jpg" alt="Dr. Ranjitha G" loading="lazy" width="280" height="280" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Ranjitha G
              </h3>
              <p>
                BDS, MDS · Orthodontist
              </p>
            </span>
          </a>
          <a className="tmember is-md" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/amol.jpg" alt="Dr. Amol Sangewar" loading="lazy" width="280" height="280" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Amol Sangewar
              </h3>
              <p>
                MDS, FICOI · Prosthodontist
              </p>
            </span>
          </a>
          <a className="tmember is-lg" href="/team">
            <span className="tmember-photo">
              <img src="/assets/team/akash.jpg" alt="Dr. Akash M." loading="lazy" width="280" height="340" />
            </span>
            <span className="tmember-body">
              <h3>
                Dr. Akash M.
              </h3>
              <p>
                BDS · General Dentist
              </p>
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 4. SPECIALITIES — linking back to treatments ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="areas-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Specialities
            </p>
            <h2 className="h-sec" id="areas-h">
              Every area, covered.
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
              Prosthodontics — implants & smile design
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
              Periodontics — gum & periodontal care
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
              Orthodontics — braces & clear aligners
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
              Oral & maxillofacial surgery
            </span>
            <span className="t-arr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
          <a href="/kids">
            <span className="t-ic">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-kids" />
              </svg>
            </span>
            <span className="t-name">
              Pedodontics — children's dentistry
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
              General & preventive dentistry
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
