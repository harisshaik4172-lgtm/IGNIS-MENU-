import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-charcoal text-ivory relative overflow-x-hidden">

      {/* ── Cave rock ambient background ── */}
      {/* Warm amber top-left glow — like torchlight on cave ceiling */}
      <div
        className="fixed top-[-15%] left-[-15%] w-[55%] h-[55%] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200,147,10,0.07) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      {/* Deep terracotta warm glow — bottom-right, like distant firelight */}
      <div
        className="fixed bottom-[-15%] right-[-15%] w-[60%] h-[60%] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,80,10,0.06) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      {/* Very subtle centre depth */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.25) 100%)',
        }}
      />

      {/* ── Rock texture noise overlay (very subtle) ── */}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="layoutNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="overlay" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#layoutNoise)" />
      </svg>

      {/* ── App shell ── */}
      <main className="relative z-10 w-full max-w-md mx-auto min-h-screen flex flex-col shadow-2xl shadow-black/60">
        {children}
      </main>
    </div>
  );
};

export default Layout;
