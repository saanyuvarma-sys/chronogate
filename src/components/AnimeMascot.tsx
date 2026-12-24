import React from 'react';

interface AnimeMascotProps {
  mood?: 'happy' | 'alert';
  size?: 'sm' | 'md';
  caption?: string;
}

/**
 * Cute original anime chibi silicon-spirit mascot ("Chrono-chan")
 * wearing glowing clock-pulse headphones and peach hairpins.
 */
export const AnimeMascot: React.FC<AnimeMascotProps> = ({
  mood = 'happy',
  size = 'md',
  caption,
}) => {
  const isAlert = mood === 'alert';
  const dim = size === 'sm' ? 'h-14 w-14' : 'h-20 w-20';

  return (
    <div className="inline-flex items-center gap-3">
      <div className={`relative shrink-0 ${dim}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#356c9c" />
              <stop offset="100%" stopColor="#244d70" />
            </linearGradient>
            <linearGradient id="peachHoodie" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d96b52" />
              <stop offset="100%" stopColor="#b9442c" />
            </linearGradient>
          </defs>

          {/* Soft Paper Seal Circle */}
          <circle
            cx="50"
            cy="52"
            r="44"
            fill={isAlert ? 'rgba(200, 75, 49, 0.14)' : 'rgba(43, 91, 132, 0.12)'}
            stroke="#d5cab8"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Cute Hoodie Shoulders */}
          <path
            d="M 24 94 C 26 74 36 68 50 68 C 64 68 74 74 76 94 Z"
            fill="url(#peachHoodie)"
            stroke="#fff"
            strokeWidth="2"
          />

          {/* Back Hair */}
          <ellipse cx="50" cy="48" rx="30" ry="29" fill="url(#hairGrad)" />

          {/* Chibi Face */}
          <circle cx="50" cy="50" r="22" fill="#fff1e6" stroke="#fbcfe8" strokeWidth="1.5" />

          {/* Rosy Peach Cheeks */}
          <ellipse cx="35" cy="55" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.7" />
          <ellipse cx="65" cy="55" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.7" />

          {/* Eyes */}
          {isAlert ? (
            <>
              <circle cx="40" cy="48" r="4" fill="none" stroke="#4c1d95" strokeWidth="2" />
              <circle cx="40" cy="48" r="1.5" fill="#4c1d95" />
              <circle cx="60" cy="48" r="4" fill="none" stroke="#4c1d95" strokeWidth="2" />
              <circle cx="60" cy="48" r="1.5" fill="#4c1d95" />
              {/* Cute shocked mouth */}
              <ellipse cx="50" cy="58" rx="3" ry="3.5" fill="#f43f5e" />
            </>
          ) : (
            <>
              {/* Happy sparkling anime eyes */}
              <ellipse cx="40" cy="48" rx="3.4" ry="4.4" fill="#3b0764" />
              <circle cx="38.8" cy="46.4" r="1.4" fill="#ffffff" />
              <circle cx="41.2" cy="49.5" r="0.8" fill="#ffffff" />

              <ellipse cx="60" cy="48" rx="3.4" ry="4.4" fill="#3b0764" />
              <circle cx="58.8" cy="46.4" r="1.4" fill="#ffffff" />
              <circle cx="61.2" cy="49.5" r="0.8" fill="#ffffff" />

              {/* Cute smile */}
              <path
                d="M 46 56 Q 50 60 54 56"
                fill="none"
                stroke="#be185d"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Front Bangs */}
          <path
            d="M 24 44 C 28 24 72 24 76 44 C 66 36 58 42 50 35 C 42 42 34 36 24 44 Z"
            fill="url(#hairGrad)"
          />

          {/* Cute Brass Chip Hairpin */}
          <rect
            x="62"
            y="29"
            width="10"
            height="7"
            rx="2"
            fill="#b7791f"
            stroke="#fbf8f2"
            strokeWidth="1.2"
          />

          {/* Glowing Clock Headphones */}
          <path
            d="M 22 48 C 22 22 78 22 78 48"
            fill="none"
            stroke="#fbf8f2"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="17" y="42" width="8" height="15" rx="4" fill="#2e6f56" stroke="#fbf8f2" strokeWidth="1.5" />
          <rect x="75" y="42" width="8" height="15" rx="4" fill="#2e6f56" stroke="#fbf8f2" strokeWidth="1.5" />
        </svg>
      </div>

      {caption && (
        <div className="rounded-lg bg-[#fbf8f2] border border-[#d5cab8] px-3.5 py-2 shadow-sm text-xs font-medium text-[#3b342b] max-w-[240px] leading-snug">
          {caption}
        </div>
      )}
    </div>
  );
};
