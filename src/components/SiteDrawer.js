export default function SiteDrawer() {
  return (
    <>
    {/* mobile drawer: same hierarchy as desktop, plus emergency + kids */}
    <div className="drawer" id="nav-drawer">
      <div className="drawer-head">
        <span className="brand-name">
          Dental
          <span>
            Fit
          </span>
        </span>
        <button className="drawer-close" type="button" aria-label="Close menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <use href="#i-close" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile">
        <a href="/about">
          About
        </a>
        <details>
          <summary>
            Treatments 
            <svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-chev" />
            </svg>
          </summary>
          <ul>
            <li>
              <a href="/treatments/dental-implants">
                Dental Implants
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
              <a href="/treatments">
                All treatments
              </a>
            </li>
          </ul>
        </details>
        <a href="/smile-gallery">
          Smile Gallery
        </a>
        <a href="/reviews">
          Reviews
        </a>
        <a href="/contact">
          Contact
        </a>
        <a href="/kids">
          Dental Fit Kids
        </a>
        <a href="/emergency-dentist-electronic-city">
          Emergency care
        </a>
      </nav>
      <div className="drawer-foot">
        <a className="btn btn-primary btn-lg" href="/contact#book">
          Book appointment 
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
</>
  );
}
