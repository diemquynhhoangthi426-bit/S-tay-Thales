export type OwlMood = 'welcome' | 'think' | 'happy' | 'hint' | 'celebrate';

interface OwlMascotProps {
  mood?: OwlMood;
  size?: number;
  className?: string;
}

/**
 * Friendly geometric vector Wise Owl ("Cú mèo thông thái") companion
 * crafted specifically for Grade 8 MathBook digital notebook aesthetic.
 */
export function OwlMascot({ mood = 'welcome', size = 84, className = '' }: OwlMascotProps) {
  const eyeColor = mood === 'celebrate' ? '#4338CA' : '#1E293B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Chú cú mèo thông thái"
      role="img"
    >
      {/* Vibrant sunlit circular backdrop */}
      <defs>
        <linearGradient id="owlBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="52%" stopColor="#EDE9FE" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="owlBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="62" r="52" fill="url(#owlBgGrad)" />
      <circle cx="60" cy="62" r="52" stroke="#A5B4FC" strokeWidth="2" />

      {/* Cheerful accent stars */}
      {(mood === 'celebrate' || mood === 'happy' || mood === 'welcome') && (
        <>
          <path
            d="M21 29L23 34L28 36L23 38L21 43L19 38L14 36L19 34L21 29Z"
            fill="#FACC15"
          />
          <path
            d="M99 28L100.8 32.5L105.5 34.3L100.8 36.1L99 40.5L97.2 36.1L92.5 34.3L97.2 32.5L99 28Z"
            fill="#0EA5E9"
          />
          {mood === 'celebrate' && (
            <circle cx="101" cy="76" r="4" fill="#F472B6" />
          )}
        </>
      )}

      {/* Question mark floating on think / hint */}
      {mood === 'think' && (
        <text
          x="92"
          y="36"
          fill="#DB2777"
          fontSize="20"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ?
        </text>
      )}
      {mood === 'hint' && (
        <g transform="translate(88, 18)">
          <circle cx="10" cy="10" r="10" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.8" />
          <path
            d="M10 5.5C8.3 5.5 7 6.8 7 8.4C7 9.6 7.7 10.6 8.6 11.1V12.5H11.4V11.1C12.3 10.6 13 9.6 13 8.4C13 6.8 11.7 5.5 10 5.5Z"
            fill="#EA580C"
          />
          <rect x="8.6" y="13.2" width="2.8" height="1.5" rx="0.7" fill="#9A3412" />
        </g>
      )}

      {/* Owl feet */}
      <path d="M46 102L42 108M46 102L46 109M46 102L50 108" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M74 102L70 108M74 102L74 109M74 102L78 108" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />

      {/* Left and Right Wings */}
      <path
        d={
          mood === 'celebrate'
            ? 'M29 64C18 52 16 39 24 36C31 33 37 46 37 59'
            : 'M31 62C22 69 22 86 34 94C38 84 39 73 37 62'
        }
        fill="#0284C7"
      />
      <path
        d={
          mood === 'celebrate'
            ? 'M91 64C102 52 104 39 96 36C89 33 83 46 83 59'
            : 'M89 62C98 69 98 86 86 94C82 84 81 73 83 62'
        }
        fill="#0284C7"
      />

      {/* Owl body */}
      <ellipse cx="60" cy="70" rx="29" ry="33" fill="url(#owlBodyGrad)" />
      {/* Belly */}
      <ellipse cx="60" cy="77" rx="19" ry="22" fill="#FEF9C3" />
      {/* Subtle geometric feather arcs */}
      <path d="M51 74C54 77 57 77 60 74C63 77 66 77 69 74" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M53 84C56 87 58 87 60 84C62 87 64 87 67 84" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />

      {/* Head / Ear tufts */}
      <path d="M35 39L32 23L47 32Z" fill="#0284C7" />
      <path d="M85 39L88 23L73 32Z" fill="#0284C7" />
      <ellipse cx="60" cy="46" rx="27" ry="21" fill="url(#owlBodyGrad)" />

      {/* Graduation cap */}
      <polygon points="60,11 91,22 60,32 29,22" fill="#0F172A" />
      <rect x="44" y="25" width="32" height="6" rx="2" fill="#1E293B" />
      <path d="M89 23V36" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="89" cy="37" r="3.4" fill="#F59E0B" />

      {/* Face discs */}
      <circle cx="48" cy="47" r="11.5" fill="#FFFFFF" />
      <circle cx="72" cy="47" r="11.5" fill="#FFFFFF" />

      {/* Cheerful rosy cheeks */}
      <ellipse cx="36" cy="54" rx="4" ry="2.4" fill="#F9A8D4" opacity="0.7" />
      <ellipse cx="84" cy="54" rx="4" ry="2.4" fill="#F9A8D4" opacity="0.7" />

      {/* Vibrant sky-blue scholar glasses */}
      <circle cx="48" cy="47" r="12.5" stroke="#38BDF8" strokeWidth="2.5" />
      <circle cx="72" cy="47" r="12.5" stroke="#38BDF8" strokeWidth="2.5" />
      <path d="M60.5 47H59.5" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Eyes based on mood */}
      {mood === 'happy' || mood === 'celebrate' ? (
        <>
          <path d="M42.5 48C44.5 43.5 51.5 43.5 53.5 48" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M66.5 48C68.5 43.5 75.5 43.5 77.5 48" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={mood === 'think' ? '49.5' : '48'} cy={mood === 'think' ? '45.5' : '47'} r="5" fill={eyeColor} />
          <circle cx={mood === 'think' ? '73.5' : '72'} cy={mood === 'think' ? '45.5' : '47'} r="5" fill={eyeColor} />
          <circle cx={mood === 'think' ? '51' : '49.8'} cy={mood === 'think' ? '44' : '45.2'} r="1.9" fill="#FFFFFF" />
          <circle cx={mood === 'think' ? '75' : '73.8'} cy={mood === 'think' ? '44' : '45.2'} r="1.9" fill="#FFFFFF" />
        </>
      )}

      {/* Bright beak */}
      <path d="M54.5 53L60 61.5L65.5 53Z" fill="#FB923C" />
    </svg>
  );
}

interface OwlTipProps {
  mood?: OwlMood;
  title?: string;
  children: React.ReactNode;
  tone?: 'blue' | 'violet' | 'amber' | 'emerald';
}

export function OwlTip({ mood = 'welcome', title, children, tone = 'blue' }: OwlTipProps) {
  const toneClasses = {
    blue: 'bg-gradient-to-r from-sky-50 via-blue-50/90 to-indigo-50/80 border-sky-300/80 text-sky-950 shadow-sm',
    violet: 'bg-gradient-to-r from-violet-50 via-purple-50/90 to-fuchsia-50/80 border-violet-300/80 text-violet-950 shadow-sm',
    amber: 'bg-gradient-to-r from-amber-50 via-yellow-50/90 to-orange-50/75 border-amber-300/90 text-amber-950 shadow-sm',
    emerald: 'bg-gradient-to-r from-emerald-50 via-teal-50/90 to-cyan-50/75 border-emerald-300/80 text-emerald-950 shadow-sm',
  }[tone];

  return (
    <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border-2 p-4 sm:p-5 ${toneClasses}`}>
      <OwlMascot mood={mood} size={66} />
      <div className="min-w-0 flex-1 space-y-1">
        {title && <p className="text-sm font-extrabold tracking-tight">{title}</p>}
        <div className="text-sm leading-relaxed opacity-95">{children}</div>
      </div>
    </div>
  );
}
