export function ScenicBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Sky backdrop gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #6cb4e8 0%, #9fd2f3 36%, #d9effc 68%, #f4f7e8 100%)',
        }}
      />

      {/* Sun with pulsing halo and slow rotating rays */}
      <svg
        className="absolute top-[5%] right-[8%] w-40 h-40 sm:w-56 sm:h-56 overflow-visible"
        viewBox="0 0 220 220"
        fill="none"
      >
        <defs>
          <radialGradient id="sunGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#ffe17d" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffe17d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sunCoreGrad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fffdf0" />
            <stop offset="65%" stopColor="#ffd766" />
            <stop offset="100%" stopColor="#f5b43b" />
          </radialGradient>
        </defs>

        <circle className="sun-halo" cx="110" cy="110" r="102" fill="url(#sunGlowGrad)" />

        <g className="sun-rays" opacity="0.34">
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x="107"
              y="10"
              width="6"
              height="26"
              rx="3"
              fill="#fff3b0"
              transform={`rotate(${i * 30} 110 110)`}
            />
          ))}
        </g>

        <circle cx="110" cy="110" r="42" fill="url(#sunCoreGrad)" />
      </svg>

      {/* Moving clouds (independent viewport-crossing layers) */}
      <div className="absolute top-[9%] left-0 cloud-slow">
        <svg className="w-48 sm:w-64 h-auto opacity-90" viewBox="0 0 240 86" fill="none">
          <path
            d="M36 74H198C217 74 231 61 231 45C231 30 218 18 202 18C197 18 192 19 188 21C181 9 167 1 151 1C133 1 118 11 111 26C106 23 99 21 92 21C75 21 61 33 58 49C55 48 51 47 47 47C31 47 18 59 18 74Z"
            fill="#ffffff"
          />
          <path
            d="M28 74H208C216 74 222 70 226 65H20C22 70 25 74 28 74Z"
            fill="#e2f0fa"
            opacity="0.7"
          />
        </svg>
      </div>

      <div className="absolute top-[20%] left-0 cloud-medium">
        <svg className="w-36 sm:w-52 h-auto opacity-85" viewBox="0 0 200 72" fill="none">
          <path
            d="M28 62H166C181 62 193 51 193 37C193 24 182 14 169 14C165 14 161 15 157 17C150 6 138 0 124 0C108 0 95 9 90 23C84 19 78 17 71 17C56 17 44 28 42 42C39 41 36 40 32 40C20 40 10 50 10 62Z"
            fill="#ffffff"
          />
          <path d="M16 62H180C184 62 187 59 189 56H12C13 59 14 62 16 62Z" fill="#e1f0fb" opacity="0.75" />
        </svg>
      </div>

      <div className="absolute top-[14%] left-0 cloud-slow-offset">
        <svg className="w-32 sm:w-44 h-auto opacity-70" viewBox="0 0 180 62" fill="none">
          <path
            d="M22 54H152C165 54 175 45 175 33C175 21 165 12 153 12C149 12 145 13 141 15C135 5 124 0 112 0C98 0 86 9 81 21C76 17 70 15 63 15C49 15 38 25 36 37C24 37 14 45 14 54Z"
            fill="#f7fbff"
          />
        </svg>
      </div>

      <div className="absolute top-[30%] left-0 cloud-fast hidden sm:block">
        <svg className="w-28 sm:w-36 h-auto opacity-65" viewBox="0 0 160 54" fill="none">
          <path
            d="M20 47H136C146 47 154 39 154 29C154 20 146 12 136 12C132 12 129 13 126 14C120 5 111 0 100 0C88 0 77 7 73 17C69 14 64 12 58 12C46 12 37 20 35 31C24 31 15 38 15 47Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Distant gliding birds */}
      <div className="absolute top-[18%] left-0 bird-glide-1 opacity-45">
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
          <path
            className="bird-wing"
            d="M1 8C5 2 9 2 13 7C17 2 21 2 25 8"
            stroke="#36556e"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute top-[24%] left-0 bird-glide-2 opacity-35">
        <svg width="20" height="10" viewBox="0 0 26 12" fill="none">
          <path
            className="bird-wing"
            d="M1 8C5 2 9 2 13 7C17 2 21 2 25 8"
            stroke="#36556e"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Rolling hills, trees, pathway, and modern house */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[58vh] min-h-[340px] max-h-[620px]"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <defs>
          <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ec9b7" />
            <stop offset="100%" stopColor="#7eb09f" />
          </linearGradient>
          <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#76b289" />
            <stop offset="100%" stopColor="#56946c" />
          </linearGradient>
          <linearGradient id="nearHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5ca168" />
            <stop offset="100%" stopColor="#3f7c4f" />
          </linearGradient>
          <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#69ac5f" />
            <stop offset="100%" stopColor="#467d44" />
          </linearGradient>
          <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cf6a48" />
            <stop offset="100%" stopColor="#9f472d" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff9ef" />
            <stop offset="100%" stopColor="#ede2cf" />
          </linearGradient>
          <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8dac2" />
            <stop offset="100%" stopColor="#cdb996" />
          </linearGradient>
          <linearGradient id="windowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe79e" />
            <stop offset="100%" stopColor="#f5be58" />
          </linearGradient>
        </defs>

        {/* Distant mountain/hill range */}
        <path
          d="M-60 320C140 165 340 155 540 245C720 325 910 150 1160 190C1295 212 1390 250 1500 295V520H-60V320Z"
          fill="url(#farHillGrad)"
        />

        {/* Mid sunlit ridge */}
        <path
          d="M-60 355C120 240 290 255 480 315C675 376 890 225 1135 268C1285 294 1395 335 1500 350V520H-60V355Z"
          fill="url(#midHillGrad)"
        />

        {/* Near rolling green slope */}
        <path
          d="M-60 400C210 305 460 330 710 365C970 402 1210 310 1500 375V520H-60V400Z"
          fill="url(#nearHillGrad)"
        />

        {/* Soft meadow ground */}
        <path
          d="M-60 432C280 398 580 412 890 426C1160 438 1340 414 1500 420V520H-60V432Z"
          fill="url(#meadowGrad)"
        />

        {/* Winding plot pathway */}
        <path
          d="M1132 426C1110 456 1055 470 970 490C890 508 825 516 790 520H925C980 504 1068 486 1126 462C1154 450 1168 438 1170 426H1132Z"
          fill="url(#pathGrad)"
          opacity="0.88"
        />

        {/* Far-left grove of trees */}
        <g className="tree-sway-a">
          <rect x="108" y="348" width="12" height="58" rx="4" fill="#6b4a34" />
          <circle cx="114" cy="336" r="34" fill="#2f6f46" />
          <circle cx="94" cy="346" r="24" fill="#3a8150" />
          <circle cx="136" cy="346" r="24" fill="#285f3c" />
          <circle cx="112" cy="318" r="22" fill="#4f995f" />
        </g>

        <g className="tree-sway-b">
          <rect x="180" y="366" width="10" height="46" rx="4" fill="#6b4a34" />
          <ellipse cx="185" cy="338" rx="22" ry="42" fill="#2b6b45" />
          <ellipse cx="179" cy="334" rx="12" ry="32" fill="#448c57" opacity="0.65" />
        </g>

        <g className="tree-sway-a">
          <rect x="262" y="378" width="9" height="42" rx="3" fill="#62432e" />
          <circle cx="266" cy="364" r="26" fill="#3a804d" />
          <circle cx="249" cy="370" r="17" fill="#51995d" />
          <circle cx="281" cy="370" r="17" fill="#2d683f" />
        </g>

        {/* Mid-ground hill trees */}
        <g className="tree-sway-b">
          <rect x="646" y="340" width="8" height="32" rx="3" fill="#5e412e" />
          <ellipse cx="650" cy="322" rx="18" ry="26" fill="#377752" />
          <ellipse cx="645" cy="318" rx="10" ry="18" fill="#519568" opacity="0.6" />
        </g>

        <g className="tree-sway-a">
          <rect x="938" y="352" width="11" height="50" rx="4" fill="#6b4a34" />
          <circle cx="944" cy="338" r="30" fill="#2f6e46" />
          <circle cx="924" cy="347" r="20" fill="#448d57" />
          <circle cx="963" cy="348" r="19" fill="#275c3a" />
        </g>

        {/* Residential House on the right meadow */}
        <g transform="translate(1030, 270)">
          {/* Soft ground shadow beneath house */}
          <ellipse cx="122" cy="162" rx="142" ry="14" fill="#284d2c" opacity="0.28" />

          {/* Low garden compound wall */}
          <rect x="-12" y="136" width="84" height="22" rx="3" fill="#efe6d5" />
          <rect x="-14" y="133" width="88" height="5" rx="2" fill="#d8cbb4" />
          <rect x="172" y="136" width="86" height="22" rx="3" fill="#efe6d5" />
          <rect x="170" y="133" width="90" height="5" rx="2" fill="#d8cbb4" />

          {/* Chimney */}
          <rect x="164" y="12" width="22" height="44" rx="2" fill="#b75e42" />
          <rect x="160" y="8" width="30" height="7" rx="2" fill="#92442c" />

          {/* Side annex wing */}
          <rect x="158" y="78" width="76" height="78" rx="2" fill="#f3e9d8" />
          <polygon points="150,80 202,48 246,80" fill="url(#roofGrad)" />
          <rect x="152" y="78" width="92" height="5" rx="2" fill="#893b24" />

          {/* Main house body */}
          <rect x="28" y="64" width="140" height="94" rx="2" fill="url(#wallGrad)" />
          {/* Stone plinth */}
          <rect x="26" y="146" width="144" height="14" rx="2" fill="#9a9589" />

          {/* Main pitched terracotta roof */}
          <polygon points="10,66 98,10 186,66" fill="url(#roofGrad)" />
          <polygon points="10,66 98,10 98,20 22,68" fill="#df825d" opacity="0.35" />
          <rect x="14" y="64" width="168" height="6" rx="2" fill="#893b24" />

          {/* Attic circular vent window */}
          <circle cx="98" cy="44" r="10" fill="#4f6d82" stroke="#f7eedf" strokeWidth="3" />

          {/* Front door and porch steps */}
          <rect x="82" y="102" width="32" height="46" rx="3" fill="#7c4c2f" />
          <rect x="87" y="108" width="22" height="16" rx="1.5" fill="#996441" opacity="0.65" />
          <circle cx="108" cy="126" r="2.2" fill="#f2cf7e" />
          <rect x="74" y="148" width="48" height="6" rx="1" fill="#d9cfc0" />
          <rect x="68" y="154" width="60" height="6" rx="1" fill="#c7bcac" />

          {/* Subtle porch canopy */}
          <rect x="72" y="96" width="52" height="7" rx="2" fill="#a84e32" />

          {/* Main facade windows */}
          <g className="window-warm">
            <rect x="42" y="88" width="26" height="32" rx="2" fill="url(#windowGrad)" stroke="#6c4d3a" strokeWidth="3" />
            <line x1="55" y1="88" x2="55" y2="120" stroke="#6c4d3a" strokeWidth="2" />
            <line x1="42" y1="104" x2="68" y2="104" stroke="#6c4d3a" strokeWidth="2" />

            <rect x="128" y="88" width="26" height="32" rx="2" fill="url(#windowGrad)" stroke="#6c4d3a" strokeWidth="3" />
            <line x1="141" y1="88" x2="141" y2="120" stroke="#6c4d3a" strokeWidth="2" />
            <line x1="128" y1="104" x2="154" y2="104" stroke="#6c4d3a" strokeWidth="2" />

            {/* Wing window */}
            <rect x="182" y="96" width="32" height="28" rx="2" fill="url(#windowGrad)" stroke="#6c4d3a" strokeWidth="3" />
            <line x1="198" y1="96" x2="198" y2="124" stroke="#6c4d3a" strokeWidth="2" />
          </g>

          {/* Small front garden shrubs */}
          <circle cx="32" cy="154" r="10" fill="#2e6b3f" />
          <circle cx="44" cy="157" r="8" fill="#468d53" />
          <circle cx="164" cy="155" r="10" fill="#2f6e40" />
          <circle cx="176" cy="157" r="7" fill="#499156" />
        </g>

        {/* Foreground right framing tree */}
        <g className="tree-sway-b">
          <rect x="1312" y="348" width="14" height="72" rx="4" fill="#63432f" />
          <circle cx="1319" cy="332" r="40" fill="#27633e" />
          <circle cx="1294" cy="346" r="28" fill="#3a8150" />
          <circle cx="1344" cy="345" r="27" fill="#215636" />
          <circle cx="1315" cy="312" r="24" fill="#519d61" />
        </g>

        {/* Small accent bushes near bottom left */}
        <g opacity="0.9">
          <circle cx="42" cy="462" r="24" fill="#2d693f" />
          <circle cx="72" cy="468" r="18" fill="#3f8550" />
          <circle cx="410" cy="442" r="14" fill="#3a7c4b" />
          <circle cx="430" cy="446" r="11" fill="#4f955a" />
        </g>
      </svg>
    </div>
  );
}
