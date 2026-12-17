import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

export const CleanBadge: React.FC<{
  text: string;
  sub?: string;
  accent?: string;
  top: number;
}> = ({ text, sub, accent = '#f6c453', top }) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top,
      transform: 'translate(-50%, -50%)',
      background: 'rgba(20, 16, 14, 0.88)',
      border: `2.4px solid ${accent}`,
      borderRadius: 18,
      padding: sub ? '16px 36px' : '14px 34px',
      textAlign: 'center',
      boxShadow: '0 14px 36px rgba(0,0,0,0.48)',
      maxWidth: 920,
    }}
  >
    <div style={{ color: '#fdf8ef', fontSize: 28, fontWeight: 800, letterSpacing: 0.4 }}>{text}</div>
    {sub && <div style={{ color: accent, fontSize: 21, fontWeight: 700, marginTop: 6 }}>{sub}</div>}
  </div>
);

export const DualECGCard: React.FC<{
  frame: number;
  syncProgress: number;
  momLabel: string;
  babyLabel: string;
}> = ({ frame, syncProgress, momLabel, babyLabel }) => {
  const t = frame / 30;
  const buildPath = (rowY: number, rate: number, amp: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const f = i / 90;
      const px = 28 + f * 832;
      const ph = (((f * 3.0 - t * rate) % 1) + 1) % 1;
      let dy = 0;
      if (ph > 0.2 && ph < 0.28) dy = -8 * Math.sin(((ph - 0.2) / 0.08) * Math.PI);
      else if (ph >= 0.36 && ph < 0.40) dy = 10;
      else if (ph >= 0.40 && ph < 0.45) dy = -amp * Math.sin(((ph - 0.40) / 0.05) * Math.PI);
      else if (ph >= 0.45 && ph < 0.50) dy = 16 * Math.sin(((ph - 0.45) / 0.05) * Math.PI);
      else if (ph > 0.62 && ph < 0.78) dy = -11 * Math.sin(((ph - 0.62) / 0.16) * Math.PI);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(rowY + dy).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const babyRate = interpolate(syncProgress, [0, 1], [0.85, 1.55], { extrapolateRight: 'clamp' });
  const babyAmp = interpolate(syncProgress, [0, 1], [24, 42], { extrapolateRight: 'clamp' });
  const babyColor = syncProgress > 0.45 ? '#f59e0b' : '#56bce4';

  return (
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: 1385,
        width: 888,
        height: 235,
        background: 'rgba(18, 14, 12, 0.90)',
        border: '2.5px solid rgba(239, 98, 78, 0.55)',
        borderRadius: 24,
        boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
      }}
    >
      <svg width="888" height="235">
        <text x="28" y="42" fill="#ef624e" fontSize="20" fontWeight="800">{momLabel}</text>
        <path d={buildPath(78, 1.55, 42)} fill="none" stroke="#ef624e" strokeWidth="4" />
        <text x="28" y="142" fill={babyColor} fontSize="20" fontWeight="800">{babyLabel}</text>
        <path d={buildPath(180, babyRate, babyAmp)} fill="none" stroke={babyColor} strokeWidth="4" />
      </svg>
    </div>
  );
};

export const HalfRepairGrid: React.FC<{
  localFrame: number;
  title: string;
  sub: string;
}> = ({ localFrame, title, sub }) => {
  const { fps } = useVideoConfig();
  const statuses = [true, false, true, false, true, false, true, false, true, false];

  return (
    <div
      style={{
        position: 'absolute',
        left: 110,
        top: 1185,
        width: 860,
        padding: '28px 34px',
        background: 'rgba(20, 16, 14, 0.90)',
        border: '2.4px solid rgba(246, 196, 83, 0.45)',
        borderRadius: 24,
        textAlign: 'center',
      }}
    >
      <div style={{ color: '#fdf8ef', fontSize: 30, fontWeight: 800 }}>{title}</div>
      <div style={{ color: '#f6c453', fontSize: 22, fontWeight: 700, marginTop: 6, marginBottom: 24 }}>{sub}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 22 }}>
        {statuses.map((ok, i) => {
          const s = spring({ frame: localFrame - i * 3, fps, config: { damping: 14, stiffness: 180 } });
          return (
            <div
              key={i}
              style={{
                height: 86,
                borderRadius: 18,
                background: ok ? 'rgba(52, 211, 153, 0.22)' : 'rgba(239, 98, 78, 0.18)',
                border: `3px solid ${ok ? '#34d399' : '#ef624e'}`,
                color: ok ? '#34d399' : '#ef624e',
                fontSize: 42,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${s})`,
              }}
            >
              {ok ? '✓' : '×'}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FourMonthChart: React.FC<{
  progress: number;
  title: string;
  sub: string;
}> = ({ progress, title, sub }) => {
  const pts: string[] = [];
  const p = Math.max(0.02, Math.min(1, progress));
  for (let i = 0; i <= 40; i++) {
    const f = (i / 40) * p;
    const px = 48 + f * 720;
    const py = 180 - 140 * Math.pow(f, 0.82);
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 1220,
        width: 880,
        padding: '28px 32px',
        background: 'rgba(20, 16, 14, 0.90)',
        border: '2.4px solid rgba(52, 211, 153, 0.55)',
        borderRadius: 24,
      }}
    >
      <div style={{ color: '#34d399', fontSize: 28, fontWeight: 800 }}>{title}</div>
      <div style={{ color: '#fdf8ef', fontSize: 22, fontWeight: 600, marginTop: 4 }}>{sub}</div>
      <svg width="816" height="230" style={{ marginTop: 12 }}>
        {[35, 95, 155, 195].map((y) => (
          <line key={y} x1="48" y1={y} x2="768" y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
        ))}
        <path d={pts.join(' ')} fill="none" stroke="#34d399" strokeWidth="6.5" strokeLinecap="round" />
        {['M1', 'M2', 'M3', 'M4'].map((m, idx) => (
          <text key={m} x={48 + idx * 240} y="222" fill="rgba(245,240,232,0.8)" fontSize="20" fontWeight="700" textAnchor="middle">{m}</text>
        ))}
      </svg>
    </div>
  );
};

export const ShareFollowCard: React.FC<{
  u: number;
  title: string;
  handle: string;
  sendBtn: string;
  followBtn: string;
}> = ({ u, title, handle, sendBtn, followBtn }) => {
  const sent = u > 0.35;
  const fol = u > 0.55;
  return (
    <div
      style={{
        position: 'absolute',
        left: 150,
        top: 1350,
        width: 780,
        padding: '32px 36px',
        background: 'rgba(20, 16, 14, 0.94)',
        border: '2.5px solid rgba(246, 196, 83, 0.55)',
        borderRadius: 28,
        textAlign: 'center',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
      }}
    >
      <div style={{ color: '#fdf8ef', fontSize: 32, fontWeight: 800 }}>{title}</div>
      <div style={{ color: '#f6c453', fontSize: 23, fontWeight: 600, marginTop: 8 }}>{handle}</div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 28 }}>
        <div
          style={{
            width: 270,
            height: 66,
            borderRadius: 33,
            background: sent ? '#f6c453' : 'rgba(246, 196, 83, 0.22)',
            color: sent ? '#14110f' : '#fdf8ef',
            fontSize: 25,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {sendBtn}
        </div>
        <div
          style={{
            width: 270,
            height: 66,
            borderRadius: 33,
            background: fol ? '#34d399' : 'rgba(52, 211, 153, 0.22)',
            color: fol ? '#14110f' : '#fdf8ef',
            fontSize: 25,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {followBtn}
        </div>
      </div>
    </div>
  );
};
