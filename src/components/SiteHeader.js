'use client';
import { usePathname } from 'next/navigation';

export default function SiteHeader() {
  const rawPathname = usePathname() ?? '';
  const pathname = rawPathname === '/' ? '/' : rawPathname.replace(/\/$/, '');
  const isActive = (href) => pathname === href ? 'page' : undefined;
  const isTreatments = () => pathname.startsWith('/treatments') ? 'page' : undefined;
  return (
    <>
    {/* ================= HEADER ================= */}
    <header className="site-header">
      <div className="header-pill">
        <a className="brand" href="/" aria-label="Dental Fit — home"> 
          <span className="brand-name"> 
            <span className="brand-dental">
              Dental
            </span> 
            <span className="brand-fit">
              Fit
            </span> 
          </span> 
          <span className="brand-sub"> Multispeciality Dental Clinic </span> 
        </a>
        <nav aria-label="Primary">
          <ul className="nav">
            <li>
              <a className="nav-link" aria-current={isActive('/')} href="/">
                Home
              </a>
            </li>
            <li>
              <a className="nav-link" aria-current={isActive('/about')} href="/about">
                About
              </a>
            </li>
            <li className="has-menu">
              <a className="nav-link" aria-current={isTreatments()} href="/treatments" aria-haspopup="true">
                Treatments 
                <svg className="ic chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <use href="#i-chev" />
                </svg>
              </a>
              <ul className="dropdown">
                <li>
                  <a href="/treatments/dental-implants">
                    Dental Implants 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/clear-aligners">
                    Clear Aligners 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/smile-makeover-veneers">
                    Smile Makeover & Veneers 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/full-mouth-rehabilitation">
                    Full Mouth Rehabilitation 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/root-canal-treatment">
                    Root Canal Treatment 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/gum-treatment">
                    Gum & Periodontal Treatment 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/wisdom-tooth-removal">
                    Wisdom Tooth Removal 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/kids-dentistry">
                    Kids Dentistry 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/teeth-whitening">
                    Teeth Whitening 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/braces">
                    Braces 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/treatments/general-dentistry">
                    General & Preventive Dentistry 
                    <span className="arr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a className="nav-link" aria-current={isActive('/smile-gallery')} href="/smile-gallery">
                Smile Gallery
              </a>
            </li>
            <li>
              <a className="nav-link" aria-current={isActive('/reviews')} href="/reviews">
                Reviews
              </a>
            </li>
            <li>
              <a className="nav-link" aria-current={isActive('/contact')} href="/contact">
                Contact
              </a>
            </li>
            <li className="nav-keep">
              <a className="nav-link" aria-current={isActive('/kids')} href="/kids">
                Kids
              </a>
            </li>
          </ul>
        </nav>
        <a className="header-phone" href="tel:+917022207071">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <use href="#i-phone" />
          </svg>
          <span className="label">
            +91 70222 07071
          </span>
        </a>
        <a className="btn btn-primary btn-sm" href="/contact#book">
          <span className="label">
            Book Appointment
          </span>
        </a>
        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-drawer" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <use href="#i-menu" />
          </svg>
        </button>
      </div>
    </header>
</>
  );
}
