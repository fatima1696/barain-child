import React from 'react';

export const LivingRoomSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const shift = Math.sin(frame / 45) * 14;
  return (
    <svg width="1800" height="1920" viewBox="0 0 1800 1920" style={{ position: 'absolute', left: -360, top: 0 }}>
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe1cc" />
          <stop offset="100%" stopColor="#dec9ad" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d2a87e" />
          <stop offset="100%" stopColor="#a67c54" />
        </linearGradient>
      </defs>
      {/* Wall */}
      <rect width="1800" height="1360" fill="url(#wallGrad)" />
      {/* Sunlit windowpane diagonal shadows on wall */}
      <g opacity="0.34" transform={`translate(${shift}, 0)`}>
        <polygon points="480,460 820,340 820,740 480,860" fill="#fff7e2" />
        <polygon points="860,325 1200,205 1200,605 860,725" fill="#fff7e2" />
        <polygon points="480,900 820,780 820,1180 480,1300" fill="#fff7e2" />
        <polygon points="860,765 1200,645 1200,1045 860,1165" fill="#fff7e2" />
      </g>
      {/* Framed minimalist wall art */}
      <rect x="460" y="590" width="210" height="270" rx="8" fill="#c99b6d" />
      <rect x="474" y="604" width="182" height="242" fill="#f7efe2" />
      <circle cx="578" cy="672" r="24" fill="#d97a54" />
      <path d="M 505 790 A 60 60 0 0 1 625 790 Z" fill="#e5b34c" />
      {/* Low oak credenza */}
      <rect x="380" y="1145" width="440" height="190" rx="14" fill="#b88252" />
      <rect x="398" y="1165" width="194" height="150" rx="8" fill="#a87344" />
      <rect x="608" y="1165" width="194" height="150" rx="8" fill="#a87344" />
      {/* Potted olive plant on right */}
      <g transform="translate(1280, 1210)">
        <polygon points="-48,0 48,0 38,135 -38,135" fill="#c97955" />
        <path d="M 0 0 Q -12 -120 -44 -210 M 0 0 Q 8 -140 42 -225 M 0 -60 Q -48 -130 -88 -150" stroke="#6f5b43" strokeWidth="7" fill="none" strokeLinecap="round" />
        {[[-44, -210], [-22, -165], [42, -225], [22, -170], [-88, -150], [56, -155], [0, -245]].map(([lx, ly], idx) => (
          <ellipse key={idx} cx={lx} cy={ly} rx="24" ry="12" transform={`rotate(${idx * 35 - 30} ${lx} ${ly})`} fill="#6f8d65" />
        ))}
      </g>
      {/* Baseboard & Warm Wood Floor */}
      <rect y="1340" width="1800" height="26" fill="#f4ebdc" />
      <rect y="1366" width="1800" height="554" fill="url(#floorGrad)" />
      {/* Woven oval rug */}
      <ellipse cx="900" cy="1585" rx="440" ry="108" fill="#ebd9bf" />
      <ellipse cx="900" cy="1585" rx="370" ry="86" fill="none" stroke="#d49e6a" strokeWidth="8" opacity="0.65" />
    </svg>
  );
};

/**
 * Continuous two-room architectural cutaway (2160px wide) so camera pans smoothly
 * past the center dividing wall from the Stress Room (left) to the Baby Nursery (right).
 */
export const SplitStudyStageSVG: React.FC = () => {
  return (
    <svg width="2160" height="1920" viewBox="0 0 2160 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      {/* LEFT ROOM: Cool-Slate Stress Office */}
      <rect x="0" y="0" width="1060" height="1380" fill="#2a3848" />
      <rect x="0" y="1380" width="1060" height="540" fill="#232c38" />
      {/* Office window (night city) */}
      <rect x="330" y="540" width="320" height="440" rx="10" fill="#182230" stroke="#3d4f63" strokeWidth="14" />
      {/* Office desk & glowing laptop */}
      <rect x="190" y="1190" width="380" height="24" rx="8" fill="#5e4b3c" />
      <rect x="220" y="1214" width="22" height="175" fill="#47382d" />
      <rect x="518" y="1214" width="22" height="175" fill="#47382d" />
      <polygon points="310,1190 430,1190 450,1110 330,1110" fill="#89b8d8" opacity="0.85" />

      {/* CENTER ARCHITECTURAL DIVIDING WALL */}
      <rect x="1048" y="0" width="64" height="1920" fill="#1a1715" />
      <rect x="1060" y="0" width="40" height="1920" fill="#3a332d" />

      {/* RIGHT ROOM: Warm Cream Nursery */}
      <rect x="1100" y="0" width="1060" height="1380" fill="#f3e5cf" />
      <rect x="1100" y="1380" width="1060" height="540" fill="#d9b38c" />
      {/* Nursery window */}
      <rect x="1480" y="540" width="320" height="440" rx="10" fill="#fce8c7" stroke="#d5b895" strokeWidth="14" />
      {/* Wooden Crib */}
      <g transform="translate(1390, 1140)">
        <rect x="0" y="0" width="360" height="245" rx="12" fill="none" stroke="#c29061" strokeWidth="18" />
        {[40, 85, 130, 175, 220, 265, 310].map((bx) => (
          <rect key={bx} x={bx} y="10" width="10" height="215" fill="#c29061" />
        ))}
      </g>
      {/* Nursery woven rug */}
      <ellipse cx="1640" cy="1580" rx="310" ry="82" fill="#e5cdb0" />
    </svg>
  );
};

export const GoldenParkSVG: React.FC = () => {
  return (
    <svg width="1440" height="1920" viewBox="0 0 1440 1920" style={{ position: 'absolute', left: -180, top: 0 }}>
      <defs>
        <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d98b62" />
          <stop offset="55%" stopColor="#f4c78e" />
          <stop offset="100%" stopColor="#fae0b4" />
        </linearGradient>
      </defs>
      <rect width="1440" height="1280" fill="url(#sunsetSky)" />
      {/* Soft sunset glow sun */}
      <circle cx="720" cy="960" r="140" fill="#fff3d1" opacity="0.82" />
      {/* Layered hills */}
      <path d="M 0 1180 Q 380 1050 760 1160 T 1440 1120 L 1440 1920 L 0 1920 Z" fill="#8b965d" />
      <path d="M 0 1290 Q 420 1200 840 1310 T 1440 1260 L 1440 1920 L 0 1920 Z" fill="#6f7d49" />
      {/* Winding sunlit path */}
      <path d="M 650 1180 Q 820 1350 560 1560 T 760 1920 L 1040 1920 Q 820 1620 940 1420 T 760 1180 Z" fill="#e5bc8a" />
      {/* Stylized Trees left & right */}
      <g transform="translate(180, 1280)">
        <rect x="-24" y="-320" width="48" height="340" rx="14" fill="#63422c" />
        <circle cx="0" cy="-360" r="155" fill="#9c7a3e" />
        <circle cx="-75" cy="-290" r="115" fill="#7c8748" />
      </g>
      <g transform="translate(1260, 1290)">
        <rect x="-22" y="-300" width="44" height="320" rx="14" fill="#63422c" />
        <circle cx="0" cy="-340" r="145" fill="#7c8748" />
        <circle cx="65" cy="-270" r="105" fill="#b38246" />
      </g>
    </svg>
  );
};
