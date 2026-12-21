export const metadata = {
  title: "Dr. Sangeetha Priya \u2014 Founder & Chief Dentist, Dental Fit",
  description: "Dr. Sangeetha Priya, BDS, has been treating patients since 2005 and founded Dental Fit in Electronic City in 2021. Specialising in implants, root canals and smile design.",
  robots: "index,follow",
  alternates: { canonical: "https://www.dentalfit.in/team/dr-sangeetha-priya" },
  openGraph: {
    title: "Dr. Sangeetha Priya \u2014 Founder & Chief Dentist, Dental Fit",
    description: "Dr. Sangeetha Priya, BDS, has been treating patients since 2005 and founded Dental Fit in Electronic City in 2021. Specialising in implants, root canals and smile design.",
    url: "https://www.dentalfit.in/team/dr-sangeetha-priya",
    siteName: "Dental Fit",
    images: ["https://www.dentalfit.in/assets/dentist-portrait.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <>
    {/* ================= 1. PROFILE HERO ================= */}
    <section className="section" style={{paddingTop: 'clamp(72px,9vw,118px)'}} aria-labelledby="doc-h">
      <div className="shell">
        <div className="profile-hero">
          <div className="profile-hero-art" data-load="0">
            <img src="/assets/dentist-portrait.jpg" alt="Dr. Sangeetha Priya, Founder and Chief Dentist at Dental Fit" loading="eager" width="900" height="1100" />
          </div>
          <div data-load="160">
            <p className="eyebrow">
              Meet your dentist
            </p>
            <h1 id="doc-h">
              Dr. Sangeetha Priya
            </h1>
            <p className="profile-role">
              Founder & Chief Dentist
            </p>
            <p className="lede">
              She has been treating patients since 2005 and started Dental Fit here in Electronic City in 2021.
            </p>
            <div className="ed-hero-actions" style={{marginTop: '22px'}}>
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
        </div>
      </div>
    </section>
    {/* ================= 2. EXPERIENCE & QUALIFICATIONS ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="cred-h">
      <div className="shell">
        <h2 className="h-sec" id="cred-h" style={{marginBottom: '22px'}} data-anim="rise">
          Experience & qualifications.
        </h2>
        <ul className="keyfacts" style={{listStyle: 'none', margin: '0', paddingTop: '0'}} data-anim="rise-sm">
          <li className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-badge" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                BDS
              </div>
              <div className="fact-v">
                Dr. M.G.R. Medical University
              </div>
            </div>
          </li>
          <li className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-cert" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                No. 8766
              </div>
              <div className="fact-v">
                Tamil Nadu State Dental Council
              </div>
            </div>
          </li>
          <li className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-tooth" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Fellowship in Dental Implants
              </div>
              <div className="fact-v">
                Microscopic Endodontics
              </div>
            </div>
          </li>
          <li className="fact">
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-shield" />
              </svg>
            </span>
            <div>
              <div className="fact-k">
                Member
              </div>
              <div className="fact-v">
                Indian Dental Association
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
    {/* ================= 3. AREAS OF EXPERTISE ================= */}
    <section className="section" data-reveal="" aria-labelledby="exp-h">
      <div className="shell">
        <div className="sec-head">
          <div data-anim="rise">
            <p className="eyebrow">
              Areas of expertise
            </p>
            <h2 className="h-sec" id="exp-h">
              Where she focuses most.
            </h2>
          </div>
        </div>
        <div className="feature-row" data-anim="rise-sm">
          <a className="feature-row-item" href="/treatments/dental-implants" style={{color: 'inherit'}}>
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-implant" />
              </svg>
            </span>
            <div>
              <h3>
                Dental implants
              </h3>
            </div>
          </a>
          <a className="feature-row-item" href="/treatments/root-canal-treatment" style={{color: 'inherit'}}>
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-rootcanal" />
              </svg>
            </span>
            <div>
              <h3>
                Root canal treatment
              </h3>
            </div>
          </a>
          <a className="feature-row-item" href="/treatments/smile-makeover-veneers" style={{color: 'inherit'}}>
            <span className="icon-tint">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <use href="#t-veneer" />
              </svg>
            </span>
            <div>
              <h3>
                Smile design
              </h3>
            </div>
          </a>
        </div>
      </div>
    </section>
    {/* ================= 4. PATIENT APPROACH ================= */}
    <section className="section" data-reveal="" data-rhythm="calm" aria-labelledby="app-h">
      <div className="shell">
        <figure className="testimonial-feature" data-anim="rise">
          <p className="eyebrow" style={{marginBottom: '14px'}} id="app-h">
            Patient approach
          </p>
          <blockquote>
            Patients tend to mention two things afterwards — that she explained what was happening before she did it, and that she remembered their history from years earlier.
          </blockquote>
        </figure>
      </div>
    </section>
    {/* ================= 5. BOOK AN APPOINTMENT ================= */}
    <section className="book" id="book" data-reveal="" data-rhythm="brisk" aria-labelledby="book-h">
      <div className="shell">
        <p className="eyebrow" data-anim="rise">
          Appointments
        </p>
        <h2 className="h-sub" id="book-h" data-anim="rise">
          Book an appointment with Dr. Sangeetha Priya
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
