export const metadata = {
  title: "Page Not Found — Dental Fit",
  robots: "noindex,follow",
};

export default function NotFound() {
  return (
    <>
      <>
     {/* ================= 404 =================  */}
    <section aria-labelledby="404-h" className="ed-hero is-compact" style={{minHeight: '56vh', display: 'flex', alignItems: 'center'}}>
      <div className="shell">
        <div className="ed-hero-grid" style={{gridTemplateColumns: '1fr', textAlign: 'center'}}>
          <div className="ed-hero-copy" data-load="0" style={{marginInline: 'auto', maxWidth: '560px'}}>
            <p className="eyebrow">
              Page not found
            </p>
            <h1 id="404-h">
              This page moved, or never existed.
            </h1>
            <p className="lede" style={{marginInline: 'auto'}}>
              Let's get you back to somewhere useful.
            </p>
            <div className="util-strip" style={{justifyContent: 'center', marginTop: '8px'}}>
              <a className="btn btn-primary btn-lg" href="/">
                Go to homepage 
                <span className="arr">
                  <svg fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" viewBox="0 0 24 24" width="16">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-ghost btn-lg" href="/treatments">
                Our treatments
              </a>
              <a className="btn btn-ghost btn-lg" href="/contact">
                Contact us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
</>
    </>
  );
}
