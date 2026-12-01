export function MargheritaPlateArt() {
  return (
    <div
      className="relative w-full h-full bg-[#110B0D] flex items-center justify-center overflow-hidden select-none"
      role="img"
      aria-label="Wood-fired Margherita Pizza served on dark matte slate with melted mozzarella and fresh basil leaves"
    >
      {/* Subtle warm golden overhead light wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.14) 0%, rgba(76, 18, 32, 0.18) 45%, rgba(11, 8, 9, 0.92) 85%)',
        }}
      />

      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="crustGrad" cx="48%" cy="46%" r="54%">
            <stop offset="68%" stopColor="#C98A4B" />
            <stop offset="86%" stopColor="#9E5E28" />
            <stop offset="100%" stopColor="#5C3112" />
          </radialGradient>
          <radialGradient id="sauceGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B82A1E" />
            <stop offset="80%" stopColor="#8F1D14" />
            <stop offset="100%" stopColor="#6B130C" />
          </radialGradient>
          <radialGradient id="slateGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#262022" />
            <stop offset="100%" stopColor="#120E10" />
          </radialGradient>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.75" />
          </filter>
        </defs>

        {/* Dark Slate Platter */}
        <rect x="38" y="28" width="324" height="244" rx="14" fill="url(#slateGrad)" stroke="#D4AF37" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="56" y1="42" x2="344" y2="42" stroke="#D4AF37" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="56" y1="258" x2="344" y2="258" stroke="#D4AF37" strokeOpacity="0.08" strokeWidth="1" />

        {/* Pizza Base Shadow + Wood-Fired Crust */}
        <g filter="url(#softShadow)">
          <circle cx="200" cy="150" r="102" fill="url(#crustGrad)" />
        </g>

        {/* Artisanal Charred Crust Blisters */}
        <ellipse cx="122" cy="92" rx="10" ry="6" transform="rotate(-38 122 92)" fill="#381D0B" opacity="0.65" />
        <ellipse cx="268" cy="84" rx="12" ry="6" transform="rotate(32 268 84)" fill="#381D0B" opacity="0.6" />
        <ellipse cx="288" cy="176" rx="9" ry="5" transform="rotate(75 288 176)" fill="#381D0B" opacity="0.58" />
        <ellipse cx="148" cy="232" rx="11" ry="5" transform="rotate(24 148 232)" fill="#381D0B" opacity="0.62" />
        <ellipse cx="107" cy="170" rx="8" ry="5" transform="rotate(-75 107 170)" fill="#381D0B" opacity="0.55" />

        {/* San Marzano Tomato Base */}
        <circle cx="200" cy="150" r="84" fill="url(#sauceGrad)" />

        {/* Subtle Slice Lines */}
        <g stroke="#4E0D08" strokeWidth="1.2" opacity="0.45">
          <line x1="200" y1="66" x2="200" y2="234" />
          <line x1="116" y1="150" x2="284" y2="150" />
          <line x1="141" y1="91" x2="259" y2="209" />
          <line x1="259" y1="91" x2="141" y2="209" />
        </g>

        {/* Melted Buffalo Mozzarella Pools */}
        <g fill="#F6ECD5">
          <path d="M168 100c14-6 28 2 30 14 2 11-12 20-25 18-13-2-19-26-5-32z" opacity="0.95" />
          <path d="M225 96c15 2 24 16 19 28-5 12-23 14-31 5-8-9-3-35 12-33z" opacity="0.92" />
          <path d="M142 145c10-12 29-7 32 7 3 14-12 26-24 22-12-4-18-17-8-29z" opacity="0.94" />
          <path d="M238 144c14-4 26 9 23 23-3 13-19 19-30 11-11-8-7-30 7-34z" opacity="0.95" />
          <path d="M174 185c13-8 29-1 30 13 1 13-15 23-28 16-12-7-15-21-2-29z" opacity="0.93" />
          <path d="M214 178c12-4 24 6 22 18-2 12-18 17-27 10-9-7-7-24 5-28z" opacity="0.9" />
          <ellipse cx="200" cy="148" rx="18" ry="15" opacity="0.96" />
        </g>

        {/* Golden Baked Mozzarella Browning Spots */}
        <g fill="#D79B43" opacity="0.45">
          <ellipse cx="176" cy="112" rx="6" ry="4" />
          <ellipse cx="234" cy="116" rx="5" ry="3.5" />
          <ellipse cx="248" cy="162" rx="6" ry="4" />
          <ellipse cx="155" cy="161" rx="5" ry="3.5" />
          <ellipse cx="187" cy="198" rx="6" ry="3.5" />
          <ellipse cx="203" cy="147" rx="5" ry="3" />
        </g>

        {/* Fresh Basil Leaves */}
        <g>
          <path d="M196 135c-8-14-23-12-23-12s-1 14 11 19c7 3 12-7 12-7z" fill="#2F6B36" />
          <path d="M206 142c11-12 24-7 24-7s-2 14-14 17c-7 2-10-10-10-10z" fill="#3B8242" />
          <path d="M162 152c-12-6-21 5-21 5s8 11 19 9c7-1 2-14 2-14z" fill="#2F6B36" />
          <path d="M235 123c8-11 21-7 21-7s-1 12-12 15c-6 2-9-8-9-8z" fill="#3B8242" />
          <path d="M189 182c-10 9-5 21-5 21s12-1 16-11c3-7-11-10-11-10z" fill="#2F6B36" />
          <path d="M225 178c11 6 19-4 19-4s-8-10-18-8c-7 1-1 12-1 12z" fill="#3B8242" />
        </g>

        {/* Subtle Olive Oil Sheen & Cracked Pepper */}
        <g fill="#D4AF37" opacity="0.5">
          <circle cx="192" cy="138" r="1.5" />
          <circle cx="218" cy="158" r="1.4" />
          <circle cx="176" cy="172" r="1.3" />
          <circle cx="230" cy="138" r="1.2" />
        </g>
        <g fill="#221712" opacity="0.55">
          <circle cx="184" cy="126" r="1" />
          <circle cx="210" cy="166" r="1" />
          <circle cx="164" cy="148" r="0.9" />
          <circle cx="238" cy="154" r="1" />
          <circle cx="196" cy="192" r="0.9" />
        </g>
      </svg>

      {/* Quiet Editorial Caption Overlay Bottom Left */}
      <span className="absolute bottom-3 left-3 text-[11px] tracking-wider uppercase text-[#C2B4A3]/80 font-medium">
        Stone-Baked · 48h Dough
      </span>
    </div>
  );
}
