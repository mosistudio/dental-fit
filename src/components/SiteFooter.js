export default function SiteFooter() {
  return (
    <>
    {/* ================= FOOTER ================= */}
    <footer className="site-footer">
      <div className="shell">
        <div className="foot-top">
          <div className="foot-brand">
            <span className="brand-name">
              Dental
              <span>
                Fit
              </span>
            </span>
            <span className="brand-sub">
              Multispeciality Dental Clinic
            </span>
            <p className="foot-blurb">
              SM Srinivasa Building, No. 241, Doddathoguru, Electronic City Phase 1, Bengaluru. Open seven days a week.
            </p>
            <p className="foot-blurb">
              <a href="tel:+917022207071">
                +91 70222 07071
              </a>
            </p>
          </div>
          <nav className="foot-col" aria-labelledby="f-treat">
            <h2 id="f-treat">
              Treatments
            </h2>
            <ul>
              <li>
                <a href="/treatments/dental-implants">
                  Dental Implants
                </a>
              </li>
              <li>
                <a href="/treatments/dental-implants/cost">
                  Dental Implant Cost
                </a>
              </li>
              <li>
                <a href="/treatments/clear-aligners">
                  Clear Aligners
                </a>
              </li>
              <li>
                <a href="/treatments/smile-makeover-veneers">
                  Smile Makeover & Veneers
                </a>
              </li>
              <li>
                <a href="/treatments/full-mouth-rehabilitation">
                  Full Mouth Rehabilitation
                </a>
              </li>
              <li>
                <a href="/treatments/root-canal-treatment">
                  Root Canal Treatment
                </a>
              </li>
              <li>
                <a href="/treatments/gum-treatment">
                  Gum & Periodontal Treatment
                </a>
              </li>
              <li>
                <a href="/treatments">
                  All treatments
                </a>
              </li>
            </ul>
          </nav>
          <nav className="foot-col" aria-labelledby="f-more">
            <h2 id="f-more">
              More treatments
            </h2>
            <ul>
              <li>
                <a href="/treatments/wisdom-tooth-removal">
                  Wisdom Tooth Removal
                </a>
              </li>
              <li>
                <a href="/treatments/kids-dentistry">
                  Kids Dentistry
                </a>
              </li>
              <li>
                <a href="/treatments/teeth-whitening">
                  Teeth Whitening
                </a>
              </li>
              <li>
                <a href="/treatments/braces">
                  Braces
                </a>
              </li>
              <li>
                <a href="/treatments/general-dentistry">
                  General & Preventive Dentistry
                </a>
              </li>
              <li>
                <a href="/emergency-dentist-electronic-city">
                  Emergency Dentist
                </a>
              </li>
              <li>
                <a href="/fees-and-payment">
                  Fees & Payment
                </a>
              </li>
            </ul>
          </nav>
          <nav className="foot-col" aria-labelledby="f-clinic">
            <h2 id="f-clinic">
              Clinic
            </h2>
            <ul>
              <li>
                <a href="/about">
                  About
                </a>
              </li>
              <li>
                <a href="/team">
                  Team
                </a>
              </li>
              <li>
                <a href="/team/dr-sangeetha-priya">
                  Dr. Sangeetha Priya
                </a>
              </li>
              <li>
                <a href="/kids">
                  Dental Fit Kids
                </a>
              </li>
              <li>
                <a href="/smile-gallery">
                  Smile Gallery
                </a>
              </li>
              <li>
                <a href="/reviews">
                  Reviews
                </a>
              </li>
              <li>
                <a href="/contact">
                  Contact
                </a>
              </li>
              <li>
                <a href="/areas/electronic-city-phase-1">
                  Electronic City Phase 1
                </a>
              </li>
              <li>
                <a href="/areas/electronic-city-phase-2">
                  Electronic City Phase 2
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="foot-bottom">
          <span>
            © 2026 Dental Fit. All rights reserved.
          </span>
          <span>
            <a href="/privacy-policy">
              Privacy Policy
            </a>
             · 
            <a href="/terms">
              Terms of Use
            </a>
          </span>
        </div>
      </div>
    </footer>
</>
  );
}
