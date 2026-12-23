import React from 'react';

/**
 * GPU-accelerated animated pastel peach & lavender aurora + floating sparkle backdrop.
 */
export const AnimatedBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Drifting Peach & Lavender Aurora Orbs */}
      <div
        className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl animate-float-slow"
        style={{
          background: 'radial-gradient(circle, rgba(255,181,167,0.75) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/4 -right-28 h-[460px] w-[460px] rounded-full opacity-55 blur-3xl animate-float-reverse"
        style={{
          background: 'radial-gradient(circle, rgba(196,181,253,0.78) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-28 left-1/3 h-[440px] w-[440px] rounded-full opacity-55 blur-3xl animate-float-slow"
        style={{
          background: 'radial-gradient(circle, rgba(253,164,175,0.65) 0%, transparent 70%)',
        }}
      />

      {/* Twinkling Anime Sparkles */}
      {[
        { top: '12%', left: '18%', delay: '0s', size: 10 },
        { top: '24%', left: '78%', delay: '0.8s', size: 12 },
        { top: '58%', left: '10%', delay: '1.5s', size: 9 },
        { top: '72%', left: '86%', delay: '0.4s', size: 11 },
        { top: '42%', left: '52%', delay: '1.1s', size: 8 },
        { top: '84%', left: '34%', delay: '1.9s', size: 10 },
      ].map((sp, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute animate-twinkle"
          style={{
            top: sp.top,
            left: sp.left,
            width: sp.size,
            height: sp.size,
            animationDelay: sp.delay,
          }}
        >
          <path
            d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z"
            fill="rgba(255, 255, 255, 0.85)"
          />
        </svg>
      ))}
    </div>
  );
};
