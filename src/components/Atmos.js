export default function Atmos() {
  return (
    <>
    {/* ambient scene: drifts behind the whole page, three parallax planes.
       Small glass teeth instead of generic bubbles (per brief). */}
    <div className="atmos" aria-hidden="true">
      <div className="atmos-layer" data-par="0.03">
        <span className="ring" style={{top: '2%', left: '52%', width: 'min(1500px,124%)'}} />
        <span className="ring" style={{top: '36%', left: '18%', width: 'min(1250px,108%)'}} />
        <span className="ring" style={{top: '66%', left: '84%', width: 'min(1350px,112%)'}} />
      </div>
      <div className="atmos-layer" data-par="0.055">
        <span className="wash" style={{top: '8%', left: '-190px', width: '460px', height: '460px', opacity: '.22', background: 'radial-gradient(circle at 36% 30%,#fff,#E7DDF6 34%,#CBD2F1 68%,rgba(247,201,182,0) 92%)', animation: 'df-drift-slow 26s ease-in-out infinite'}} />
        <span className="wash" style={{top: '30%', right: '-210px', width: '520px', height: '520px', opacity: '.18', background: 'radial-gradient(circle at 60% 34%,#fff,#FBDCCD 28%,#DCC9EC 62%,rgba(191,201,236,0) 92%)', animation: 'df-drift 30s ease-in-out infinite'}} />
        <span className="wash" style={{top: '63%', left: '-150px', width: '380px', height: '380px', opacity: '.16', background: 'radial-gradient(circle at 40% 30%,#fff,#DFE5F9 42%,rgba(194,203,238,0) 88%)', animation: 'df-drift-slow 28s ease-in-out infinite'}} />
        <span className="wash" style={{bottom: '2%', right: '-160px', width: '420px', height: '420px', opacity: '.16', background: 'radial-gradient(circle at 38% 30%,#fff,#F5DACE 32%,rgba(201,207,239,0) 88%)', animation: 'df-drift 32s ease-in-out infinite'}} />
      </div>
      {/* two supporting teeth for the whole page, both under 24% opacity, each
         on its own depth plane and partly outside the frame — a hint of
         atmosphere, not a second visual subject */}
      <div className="atmos-layer" data-par="0.10">
        <img className="gtooth" src="/assets/tooth-sm.png" alt="" style={{top: '23%', left: '-3.5%', width: '74px', opacity: '.18', filter: 'blur(1.5px)', '--r': '-13deg', transform: 'rotate(-13deg)', animation: 'df-drift 28s ease-in-out infinite'}} />
      </div>
      <div className="atmos-layer" data-par="0.16">
        <img className="gtooth" src="/assets/tooth-sm.png" alt="" style={{top: '81%', left: '9%', width: '58px', opacity: '.16', filter: 'blur(1px)', '--r': '-21deg', transform: 'rotate(-21deg)', animation: 'df-drift 24s ease-in-out infinite'}} />
      </div>
      {/* continuity forms, each straddling a section boundary */}
      <div className="atmos-layer" data-par="0.04">
        <span className="bridge" style={{top: '12%', left: '-14%', width: '780px', height: '640px', opacity: '.5', background: 'radial-gradient(closest-side,rgba(255,255,255,.85),rgba(233,238,252,.35) 52%,rgba(233,238,252,0) 82%)'}} />
        <span className="bridge" style={{top: '38%', right: '-18%', width: '860px', height: '720px', opacity: '.42', background: 'radial-gradient(closest-side,rgba(255,250,247,.9),rgba(250,232,224,.28) 50%,rgba(250,232,224,0) 80%)'}} />
        <span className="bridge" style={{top: '66%', left: '-10%', width: '820px', height: '680px', opacity: '.42', background: 'radial-gradient(closest-side,rgba(255,255,255,.85),rgba(232,236,252,.30) 52%,rgba(232,236,252,0) 82%)'}} />
      </div>
    </div>
</>
  );
}
