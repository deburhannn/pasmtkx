import React from 'react';

/**
 * Painterly atmospheric sunlit autumn forest backdrop evoking the reference scene:
 * golden sunbeams filtering through tall mossy forest trunks, warm amber/ochre fallen leaves,
 * sunlit forest trail, and silhouetted explorer stepping forward on the path.
 */
export const ForestBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-[#1b2922]"
      aria-hidden="true"
    >
      {/* Rich atmospheric base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 18%, #e4dda0 0%, #9db284 26%, #4d6b56 54%, #21342a 82%, #131f19 100%)',
        }}
      />

      {/* Full-bleed painterly forest SVG composition */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="12%" r="48%">
            <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#dce29d" stopOpacity="0.58" />
            <stop offset="70%" stopColor="#6c8b6e" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1b2b22" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff7be" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#d8cf84" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#c49448" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="trailGlow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#e8d68b" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#d19a47" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#6c431f" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="leftBank" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#465839" />
            <stop offset="50%" stopColor="#945622" />
            <stop offset="100%" stopColor="#3c2716" />
          </linearGradient>

          <linearGradient id="rightBank" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#354b38" />
            <stop offset="52%" stopColor="#844c1e" />
            <stop offset="100%" stopColor="#2f2115" />
          </linearGradient>

          <linearGradient id="trunkDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#121c16" />
            <stop offset="55%" stopColor="#223228" />
            <stop offset="100%" stopColor="#141e18" />
          </linearGradient>

          <linearGradient id="trunkMid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2c4135" />
            <stop offset="65%" stopColor="#435d4c" />
            <stop offset="100%" stopColor="#283a30" />
          </linearGradient>
          <filter id="softFoliage" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        {/* Distant canopy glow */}
        <rect width="1600" height="900" fill="url(#sunGlow)" />

        {/* Distant misty tree silhouettes */}
        <g opacity="0.42" fill="#3a5445" filter="url(#softFoliage)">
          <rect x="440" y="0" width="28" height="580" />
          <rect x="520" y="0" width="38" height="600" />
          <rect x="618" y="0" width="22" height="560" />
          <rect x="945" y="0" width="26" height="570" />
          <rect x="1030" y="0" width="40" height="600" />
          <rect x="1140" y="0" width="28" height="580" />
        </g>

        {/* Diagonal golden sunbeams */}
        <g filter="url(#softGlow)">
          <polygon points="700,0 895,0 1160,900 440,900" fill="url(#beamGrad)" />
          <polygon points="635,0 740,0 530,900 320,900" fill="url(#beamGrad)" opacity="0.65" />
          <polygon points="860,0 970,0 1280,900 1040,900" fill="url(#beamGrad)" opacity="0.6" />
        </g>

        {/* Mid-ground tree trunks */}
        <g fill="url(#trunkMid)" opacity="0.72">
          <path d="M270,0 L328,0 L345,700 L248,700 Z" />
          <path d="M390,0 L432,0 L446,660 L376,660 Z" />
          <path d="M1175,0 L1220,0 L1245,670 L1162,670 Z" />
          <path d="M1292,0 L1356,0 L1378,720 L1275,720 Z" />
        </g>

        {/* Forest floor sloping banks covered with autumn foliage */}
        <path
          d="M0,515 Q260,545 560,640 Q700,695 752,740 L752,900 L0,900 Z"
          fill="url(#leftBank)"
        />
        <path
          d="M1600,505 Q1320,548 1030,645 Q900,695 848,740 L848,900 L1600,900 Z"
          fill="url(#rightBank)"
        />

        {/* Sunlit winding trail leading to the bright glade */}
        <path
          d="M775,585 Q800,590 825,585 L970,900 L630,900 Z"
          fill="url(#trailGlow)"
          filter="url(#softFoliage)"
        />

        {/* Warm painterly autumn leaf drifts carpeting left & right banks */}
        <g opacity="0.82" filter="url(#softFoliage)">
          <ellipse cx="195" cy="755" rx="210" ry="66" fill="#a85b22" />
          <ellipse cx="385" cy="805" rx="185" ry="56" fill="#c97d2a" />
          <ellipse cx="505" cy="735" rx="150" ry="44" fill="#d99a38" opacity="0.82" />
          <ellipse cx="140" cy="855" rx="240" ry="68" fill="#6b3818" />
          <ellipse cx="1390" cy="748" rx="215" ry="64" fill="#9a511e" />
          <ellipse cx="1210" cy="812" rx="195" ry="58" fill="#be7126" />
          <ellipse cx="1095" cy="735" rx="145" ry="42" fill="#d89b3b" opacity="0.8" />
          <ellipse cx="1445" cy="862" rx="250" ry="70" fill="#5e3215" />
        </g>

        {/* Foreground dark majestic tree trunks framing the scene */}
        <g fill="url(#trunkDark)">
          <path d="M-20,0 L165,0 L195,900 L-20,900 Z" />
          <path d="M210,0 L275,0 L292,760 L194,760 Z" />
          <path d="M1335,0 L1412,0 L1430,785 L1312,785 Z" />
          <path d="M1445,0 L1620,0 L1620,900 L1415,900 Z" />
        </g>

        {/* Hanging autumn branches & leaves along top edges */}
        <g opacity="0.92">
          <path d="M120,24 Q240,86 355,62" stroke="#1d2c23" strokeWidth="7" fill="none" />
          <path d="M1480,35 Q1340,94 1230,72" stroke="#1d2c23" strokeWidth="7" fill="none" />
          {/* Left amber maple foliage */}
          <ellipse cx="170" cy="48" rx="46" ry="20" transform="rotate(-18 170 48)" fill="#c95d1e" />
          <ellipse cx="235" cy="72" rx="42" ry="18" transform="rotate(14 235 72)" fill="#df7a26" />
          <ellipse cx="308" cy="54" rx="34" ry="15" transform="rotate(-12 308 54)" fill="#e89a34" />
          <ellipse cx="110" cy="115" rx="52" ry="22" transform="rotate(24 110 115)" fill="#b34a19" />
          {/* Right amber maple foliage */}
          <ellipse cx="1420" cy="55" rx="48" ry="20" transform="rotate(18 1420 55)" fill="#c85a1c" />
          <ellipse cx="1340" cy="82" rx="42" ry="18" transform="rotate(-16 1340 82)" fill="#e17f28" />
          <ellipse cx="1272" cy="58" rx="34" ry="15" transform="rotate(12 1272 58)" fill="#eca138" />
          <ellipse cx="1488" cy="128" rx="54" ry="22" transform="rotate(-22 1488 128)" fill="#a84317" />
        </g>

        {/* Silhouetted explorer walking along the trail toward the sunlit clearing (matching reference) */}
        <g transform="translate(756, 650)" opacity="0.94">
          {/* Soft ground shadow */}
          <ellipse cx="44" cy="236" rx="44" ry="10" fill="#2a1a0d" opacity="0.48" />
          {/* Legs */}
          <path d="M27,156 L22,232 L38,232 L43,164 Z" fill="#2a3439" />
          <path d="M46,162 L52,232 L68,232 L62,156 Z" fill="#20292d" />
          {/* Warm autumn jacket */}
          <path
            d="M16,74 Q44,62 72,74 L78,158 Q44,166 10,158 Z"
            fill="#8b3b24"
          />
          {/* Sleeves */}
          <path d="M16,76 L4,142 L18,146 L26,90 Z" fill="#77311d" />
          <path d="M72,76 L84,140 L70,145 L62,90 Z" fill="#77311d" />
          {/* Explorer backpack */}
          <rect
            x="23"
            y="82"
            width="42"
            height="58"
            rx="13"
            fill="#5f5848"
            stroke="#3d382c"
            strokeWidth="2.5"
          />
          <path d="M25,102 Q44,110 63,102" stroke="#3d382c" strokeWidth="2.5" fill="none" />
          {/* Head & tousled hair */}
          <circle cx="44" cy="48" r="20" fill="#2b1b12" />
          <path
            d="M25,44 Q32,23 48,25 Q63,27 64,45 Q55,38 44,39 Q33,38 25,44 Z"
            fill="#3a2518"
          />
        </g>

        {/* Sunlit floating dust motes & warm bokeh */}
        <g fill="#fff2b2" opacity="0.65">
          <circle cx="490" cy="285" r="3.5" />
          <circle cx="565" cy="365" r="2.5" />
          <circle cx="660" cy="240" r="3" />
          <circle cx="945" cy="260" r="3.5" />
          <circle cx="1040" cy="340" r="2.5" />
          <circle cx="1115" cy="410" r="3" />
          <circle cx="430" cy="450" r="3" />
          <circle cx="885" cy="195" r="2.5" />
        </g>
      </svg>

      {/* Subtle drifting autumn leaves (CSS-compositor only) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '14%', top: '18%', delay: '0s', color: '#e2842b' },
          { left: '28%', top: '10%', delay: '3.2s', color: '#f0b23c' },
          { left: '72%', top: '14%', delay: '1.8s', color: '#dc7424' },
          { left: '84%', top: '24%', delay: '5.1s', color: '#ebb03b' },
          { left: '62%', top: '34%', delay: '6.4s', color: '#d87a28' },
        ].map((leaf, idx) => (
          <span
            key={idx}
            className="animate-leaf-drift absolute block h-2.5 w-4 rounded-tl-full rounded-br-full"
            style={{
              left: leaf.left,
              top: leaf.top,
              animationDelay: leaf.delay,
              backgroundColor: leaf.color,
            }}
          />
        ))}
      </div>

      {/* Measured contrast vignette scrim so top golden headline & bottom notes stay readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,28,22,0.52) 0%, rgba(16,28,22,0.14) 36%, rgba(16,28,22,0.18) 68%, rgba(12,20,16,0.62) 100%)',
        }}
      />
    </div>
  );
};
