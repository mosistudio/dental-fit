export default function IconSprite() {
  return (
    <>
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{position: 'absolute'}}>
      <defs>
        <g id="i-arrow">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </g>
        <g id="i-chev">
          <path d="M6 9l6 6 6-6" />
        </g>
        <g id="i-down">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </g>
        <g id="i-phone">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </g>
        <g id="i-menu">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </g>
        <g id="i-close">
          <path d="M6 6l12 12M18 6L6 18" />
        </g>
        <g id="i-clock">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5V12l3 2" />
        </g>
        <g id="i-pin">
          <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.6" />
        </g>
        <g id="i-globe">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
        </g>
        <g id="i-card">
          <rect x="3" y="5.5" width="18" height="13" rx="3" />
          <path d="M3 10h18" />
        </g>
        <g id="i-people">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
          <path d="M16 5.4a3.2 3.2 0 0 1 0 5.2M17.5 14.8c2.1.6 3.5 2.4 3.5 5.2" />
        </g>
        <g id="i-doc">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
        </g>
        <g id="i-cal">
          <rect x="3.5" y="5" width="17" height="16" rx="3" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </g>
        <g id="i-badge">
          <circle cx="12" cy="9" r="5.5" />
          <path d="M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5" />
        </g>
        <g id="i-cert">
          <rect x="4" y="3.5" width="16" height="17" rx="3" />
          <path d="M8 9h8M8 13h8M8 17h4" />
        </g>
        <g id="i-shield">
          <path d="M12 2.8l7.5 3v5.4c0 4.6-3.1 8.4-7.5 10-4.4-1.6-7.5-5.4-7.5-10V5.8z" />
          <path d="M9 12l2.2 2.2L15.4 10" />
        </g>
        <g id="i-tooth">
          <path d="M12 3.2c-1.6 0-2.3.8-4 .8-2.2 0-3.8 1.7-3.8 4.2 0 2.2.8 3.4 1.3 5.2.5 1.8.5 5.4 1.5 6.9.8 1.2 2.1.9 2.5-.6.4-1.6.6-4.1 2.5-4.1s2.1 2.5 2.5 4.1c.4 1.5 1.7 1.8 2.5.6 1-1.5 1-5.1 1.5-6.9.5-1.8 1.3-3 1.3-5.2 0-2.5-1.6-4.2-3.8-4.2-1.7 0-2.4-.8-4-.8z" />
        </g>
        <g id="i-heart">
          <path d="M12 20.2S3.6 15.3 3.6 9.4a4.8 4.8 0 0 1 8.4-3.2 4.8 4.8 0 0 1 8.4 3.2c0 5.9-8.4 10.8-8.4 10.8z" />
        </g>
        {/* Dental Fit Kids feature row: a tooth with a small heart accent, a
         sprouting leaf, and the existing shield+check reused as-is */}
        <g id="k-tooth">
          <path d="M11 3.2c-1.5 0-2.1.7-3.6.7-2 0-3.4 1.5-3.4 3.8 0 2 .7 3 1.2 4.6.4 1.6.4 4.8 1.3 6.1.7 1.1 1.9.8 2.2-.5.4-1.4.6-3.6 2.3-3.6s1.9 2.2 2.3 3.6c.3 1.3 1.5 1.6 2.2.5.9-1.3.9-4.5 1.3-6.1.5-1.6 1.2-2.6 1.2-4.6 0-2.3-1.4-3.8-3.4-3.8-1.5 0-2.1-.7-3.6-.7z" />
          <g stroke="var(--accent)" fill="var(--accent)">
            <path d="M18.3 4.1a2.2 2.2 0 0 1 3.9-1.5 2.2 2.2 0 0 1 3.9 1.5c0 2.6-3.9 4.9-3.9 4.9s-3.9-2.3-3.9-4.9z" transform="translate(-3 1.6) scale(.62)" />
          </g>
        </g>
        <g id="k-leaf">
          <path d="M5 20c0-7.7 4.6-13.4 14-14.2C18.4 14 13.7 19 5 20z" />
          <path d="M5 20c2.4-3.6 5.4-6.4 9.2-8.6" />
        </g>
        <g id="i-smiley">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.5c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2" />
          <circle cx="9" cy="10" r=".9" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r=".9" fill="currentColor" stroke="none" />
        </g>
        {/* ==== glass material for the Why Dental Fit objects ====
         Each object is built the way the hero tooth is: a translucent body,
         a warm bloom inside it, a hard specular highlight and a lit rim. */}
        <linearGradient id="gl-body" x1="0.1" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".98" />
          <stop offset=".40" stopColor="#E4EAFA" stopOpacity=".88" />
          <stop offset="1" stopColor="#AEBEE8" stopOpacity=".82" />
        </linearGradient>
        <radialGradient id="gl-warm" cx=".38" cy=".62" r=".7">
          <stop offset="0" stopColor="#FFCDB6" stopOpacity=".85" />
          <stop offset=".6" stopColor="#FFE6DA" stopOpacity=".30" />
          <stop offset="1" stopColor="#FFE6DA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gl-spec" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".55" stopColor="#ffffff" stopOpacity=".18" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gl-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#ffffff" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".8" />
        </linearGradient>
        <filter id="gl-drop" x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="3.5" stdDeviation="4.2" floodColor="#2E3A6E" floodOpacity=".30" />
        </filter>
        <filter id="gl-soften" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        {/* a clinician: the right specialist is already here */}
        <g id="gl-specialist">
          <g filter="url(#gl-drop)">
            <path d="M32 12a9.2 9.2 0 1 1 0 18.4A9.2 9.2 0 0 1 32 12z" fill="url(#gl-body)" />
            <path d="M14.4 52c0-9.6 7.9-16.2 17.6-16.2S49.6 42.4 49.6 52a2.4 2.4 0 0 1-2.4 2.4H16.8A2.4 2.4 0 0 1 14.4 52z" fill="url(#gl-body)" />
          </g>
          <path d="M32 12a9.2 9.2 0 1 1 0 18.4A9.2 9.2 0 0 1 32 12z" fill="url(#gl-warm)" opacity=".8" />
          <path d="M14.4 52c0-9.6 7.9-16.2 17.6-16.2S49.6 42.4 49.6 52a2.4 2.4 0 0 1-2.4 2.4H16.8A2.4 2.4 0 0 1 14.4 52z" fill="url(#gl-warm)" opacity=".7" />
          <path d="M25.6 16.2a9.2 9.2 0 0 1 9.8-3.6c-4 .9-6.9 3.4-8 7z" fill="url(#gl-spec)" />
          <path d="M19.6 46.6c1.4-5.4 6-8.9 11.6-9.6-6.6 2.4-10.2 5.6-11.6 9.6z" fill="url(#gl-spec)" />
          <path d="M32 12a9.2 9.2 0 1 1 0 18.4A9.2 9.2 0 0 1 32 12z" fill="none" stroke="url(#gl-rim)" strokeWidth="1.1" />
          <path d="M14.4 52c0-9.6 7.9-16.2 17.6-16.2S49.6 42.4 49.6 52a2.4 2.4 0 0 1-2.4 2.4H16.8A2.4 2.4 0 0 1 14.4 52z" fill="none" stroke="url(#gl-rim)" strokeWidth="1.1" />
          <path d="M32 37.4v15.6M27.4 44h9.2" stroke="#ffffff" strokeOpacity=".72" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        {/* a handshake: nothing starts until you say yes */}
        {/* findings, options and costs in writing, then your tick */}
        <g id="gl-handshake">
          <g filter="url(#gl-drop)">
            <path d="M14.5 13a6.5 6.5 0 0 1 6.5-6.5h16.8L49.5 18.7V51a6.5 6.5 0 0 1-6.5 6.5H21a6.5 6.5 0 0 1-6.5-6.5z" fill="url(#gl-body)" />
            <path d="M37.8 6.5L49.5 18.7H41a3.2 3.2 0 0 1-3.2-3.2z" fill="url(#gl-body)" />
          </g>
          <path d="M14.5 13a6.5 6.5 0 0 1 6.5-6.5h16.8L49.5 18.7V51a6.5 6.5 0 0 1-6.5 6.5H21a6.5 6.5 0 0 1-6.5-6.5z" fill="url(#gl-warm)" opacity=".82" />
          <path d="M18 13.4a4 4 0 0 1 4-4h13c-8 1.2-12.4 4-13 10.6z" fill="url(#gl-spec)" />
          <path d="M14.5 13a6.5 6.5 0 0 1 6.5-6.5h16.8L49.5 18.7V51a6.5 6.5 0 0 1-6.5 6.5H21a6.5 6.5 0 0 1-6.5-6.5z" fill="none" stroke="url(#gl-rim)" strokeWidth="1.4" />
          <path d="M37.8 6.6v8.9a3.2 3.2 0 0 0 3.2 3.2h8.4" fill="none" stroke="url(#gl-rim)" strokeWidth="1.3" />
          <g stroke="#ffffff" strokeOpacity=".8" strokeWidth="1.6" strokeLinecap="round">
            <path d="M21.6 26.4h20.8M21.6 32.6h20.8M21.6 38.8h12.4" />
          </g>
          <circle cx="41.6" cy="45.4" r="8.6" fill="url(#gl-body)" stroke="url(#gl-rim)" strokeWidth="1.3" />
          <circle cx="41.6" cy="45.4" r="8.6" fill="url(#gl-warm)" opacity=".7" />
          <path d="M37.6 45.6l3 3 5-6" fill="none" stroke="var(--accent)" strokeOpacity=".85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* a calendar: open every day of the week */}
        <g id="gl-calendar">
          <g filter="url(#gl-drop)">
            <rect x="9" y="14.4" width="46" height="41" rx="7" fill="url(#gl-body)" />
            <rect x="19.4" y="7.4" width="5" height="12" rx="2.5" fill="url(#gl-body)" />
            <rect x="39.6" y="7.4" width="5" height="12" rx="2.5" fill="url(#gl-body)" />
          </g>
          <rect x="9" y="14.4" width="46" height="41" rx="7" fill="url(#gl-warm)" opacity=".8" />
          <path d="M13 21.4a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v4H13z" fill="url(#gl-spec)" />
          <rect x="9" y="14.4" width="46" height="41" rx="7" fill="none" stroke="url(#gl-rim)" strokeWidth="1.2" />
          <path d="M9 28.4h46" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.3" />
          <rect x="19.4" y="7.4" width="5" height="12" rx="2.5" fill="none" stroke="url(#gl-rim)" strokeWidth="1.1" />
          <rect x="39.6" y="7.4" width="5" height="12" rx="2.5" fill="none" stroke="url(#gl-rim)" strokeWidth="1.1" />
          <g fill="#ffffff" fillOpacity=".62">
            <rect x="17" y="34" width="7" height="5.4" rx="1.8" />
            <rect x="28.5" y="34" width="7" height="5.4" rx="1.8" />
            <rect x="40" y="34" width="7" height="5.4" rx="1.8" />
            <rect x="17" y="43.4" width="7" height="5.4" rx="1.8" />
            <rect x="28.5" y="43.4" width="7" height="5.4" rx="1.8" />
          </g>
          <rect x="40" y="43.4" width="7" height="5.4" rx="1.8" fill="var(--accent)" fillOpacity=".55" />
        </g>
        {/* One tooth silhouette shared as a language; each treatment carries its
         own mark, always placed clear of the outline so nothing collides. */}
        <g id="t-implant">
          <path d="M7.6 8.3a4.4 4.4 0 0 1 8.8 0z" />
          <g stroke="var(--accent)">
            <path d="M12 8.3V20.2" />
            <path d="M9.5 11.2h5M9.9 14.1h4.2M10.4 17h3.2" />
          </g>
        </g>
        <g id="t-aligner">
          <path d="M4.4 6.4c0 7.7 3.4 11.8 7.6 11.8s7.6-4.1 7.6-11.8" />
          <path d="M8.1 7.3c0 5.4 1.8 8.3 3.9 8.3s3.9-2.9 3.9-8.3" />
          <path d="M4.4 6.4h15.2" />
        </g>
        <g id="t-veneer">
          <g transform="translate(-0.72 2.41) scale(0.86)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
          <g stroke="var(--accent)">
            <path d="M17.1 6.9c2.5 2.1 2.5 8.1 0 10.2" />
            <path d="M19.2 9.3c1.1 1.5 1.1 4.4 0 5.9" />
          </g>
        </g>
        <g id="t-fullmouth">
          <path d="M3.6 16.8c0-5.4 3.8-9.4 8.4-9.4s8.4 4 8.4 9.4" />
          <path d="M6.6 10.9l-.9-2.3M12 8.2V5.7M17.4 10.9l.9-2.3M4.5 14.3l-1.9-1M19.5 14.3l1.9-1" />
        </g>
        <g id="t-rootcanal">
          <g transform="translate(0.96 1.5) scale(0.92)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
          <g stroke="var(--accent)">
            <path d="M12 6.6v4.2" />
            <path d="M12 10.8c0 2.2-.9 3.4-1.4 5.4" />
            <path d="M12 10.8c0 2.2.9 3.4 1.4 5.4" />
          </g>
        </g>
        <g id="t-gum">
          <path stroke="var(--accent)" d="M2.9 17.4c1.9-2 5-3 9.1-3s7.2 1 9.1 3" />
          <path d="M7.1 15.6V9.9a2.4 2.4 0 0 1 4.8 0v4.9" />
          <path d="M13.6 14.9V8.4a2.4 2.4 0 0 1 4.8 0v6.2" />
        </g>
        <g id="t-wisdom">
          <g transform="translate(0.12 3.65) scale(0.84)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
          <g stroke="var(--accent)">
            <path d="M16.9 7.9l3.9-3.9" />
            <path d="M17.4 4h3.4v3.4" />
          </g>
        </g>
        <g id="t-kids">
          <g transform="translate(0.84 5.74) scale(0.68)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
          <g transform="translate(12.26 4.62) scale(0.42)" stroke="var(--accent)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
        </g>
        <g id="t-whitening">
          <g transform="translate(0.26 3.98) scale(0.82)">
            <path d="M12 3.7c-1.2 0-1.8.6-3 .6-1.7 0-2.9 1.3-2.9 3.2 0 1.7.6 2.6 1 4 .4 1.4.4 4.1 1.1 5.2.6.9 1.6.7 1.9-.5.3-1.2.5-3.1 1.9-3.1s1.6 1.9 1.9 3.1c.3 1.2 1.3 1.4 1.9.5.7-1.1.7-3.81.1-5.2.4-1.4 1-2.3 1-4 0-1.9-1.2-3.2-2.9-3.2-1.2 0-1.8-.6-3-.6z" />
          </g>
          <g stroke="var(--accent)" fill="var(--accent)">
            <path d="M18.1 3.4L19.07 5.13L20.8 6.1L19.07 7.07L18.1 8.8L17.13 7.07L15.4 6.1L17.13 5.13Z" />
            <path d="M20.3 10.5L20.88 11.52L21.9 12.1L20.88 12.68L20.3 13.7L19.72 12.68L18.7 12.1L19.72 11.52Z" />
          </g>
        </g>
        <g id="t-braces">
          <path d="M2.6 14.2h18.8" />
          <g stroke="var(--accent)">
            <rect x="4.1" y="12.1" width="4.2" height="4.2" rx="1.2" />
            <rect x="9.9" y="12.1" width="4.2" height="4.2" rx="1.2" />
            <rect x="15.7" y="12.1" width="4.2" height="4.2" rx="1.2" />
          </g>
          <path d="M4.4 10.4V8.6a1.8 1.8 0 0 1 3.6 0v1.8" />
          <path d="M10.2 10.4V7.9a1.8 1.8 0 0 1 3.6 0v2.5" />
          <path d="M16 10.4V8.6a1.8 1.8 0 0 1 3.6 0v1.8" />
        </g>
        <g id="t-general">
          <rect x="2.9" y="10.4" width="8.2" height="4.2" rx="1.6" />
          <path d="M4.6 10.4V6.8M7 10.4V6.2M9.4 10.4V6.8" />
          <path stroke="var(--accent)" d="M11.1 12.5h9.1a1.6 1.6 0 0 1 0 3.2" />
        </g>
        <g id="i-grid">
          <rect x="4" y="4" width="7" height="7" rx="2" />
          <rect x="13" y="4" width="7" height="7" rx="2" />
          <rect x="4" y="13" width="7" height="7" rx="2" />
          <rect x="13" y="13" width="7" height="7" rx="2" />
        </g>
        <g id="i-drag">
          <path d="M9 7l-4 5 4 5M15 7l4 5-4 5" />
        </g>
      </defs>
    </svg>
</>
  );
}
