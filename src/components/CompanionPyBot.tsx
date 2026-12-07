import { CompanionMood } from '../types/game';

interface CompanionPyBotProps {
  mood?: CompanionMood;
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  label?: string;
}

export function CompanionPyBot({
  mood = 'idle',
  size = 'md',
  message,
  label = 'PyBot · Bạn đồng hành',
}: CompanionPyBotProps) {
  const dimensions =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';

  const visorColor =
    mood === 'happy' || mood === 'victory'
      ? '#10B981'
      : mood === 'encourage'
        ? '#F59E0B'
        : '#38BDF8';

  return (
    <div className="flex items-start gap-4">
      <div className={`shrink-0 ${dimensions} animate-float-slow`} aria-hidden="true">
        <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-sm">
          {/* Explorer Crown for Victory */}
          {mood === 'victory' && (
            <path
              d="M32 20 L38 8 L50 15 L62 8 L68 20 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          )}

          {/* Antenna */}
          <line
            x1="50"
            y1={mood === 'victory' ? 20 : 12}
            x2="50"
            y2="25"
            stroke="#334155"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {mood !== 'victory' && (
            <circle cx="50" cy="10" r="4.5" fill={visorColor} stroke="#0F172A" strokeWidth="2" />
          )}

          {/* Ear / Compass pods */}
          <rect x="10" y="42" width="10" height="22" rx="4" fill="#1E293B" />
          <rect x="80" y="42" width="10" height="22" rx="4" fill="#1E293B" />

          {/* Main Head */}
          <rect
            x="18"
            y="24"
            width="64"
            height="56"
            rx="16"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="3.5"
          />

          {/* Top Expedition Stripe */}
          <path
            d="M32 24 H68 V31 H32 Z"
            fill="#2563EB"
          />

          {/* Face Screen / Visor */}
          <rect x="26" y="36" width="48" height="30" rx="9" fill="#0F172A" />

          {/* Eyes based on mood */}
          {mood === 'happy' || mood === 'victory' ? (
            <>
              <path
                d="M34 52 Q40 44 46 52"
                fill="none"
                stroke={visorColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M54 52 Q60 44 66 52"
                fill="none"
                stroke={visorColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'encourage' ? (
            <>
              <circle cx="40" cy="49" r="4.2" fill={visorColor} />
              <circle cx="60" cy="49" r="4.2" fill={visorColor} />
              <path
                d="M44 59 Q50 56 56 59"
                fill="none"
                stroke={visorColor}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'thinking' ? (
            <>
              <rect x="34" y="47" width="11" height="4" rx="2" fill={visorColor} />
              <circle cx="60" cy="49" r="4.5" fill={visorColor} />
              <line
                x1="45"
                y1="58"
                x2="55"
                y2="58"
                stroke={visorColor}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="40" cy="49" r="4.5" fill={visorColor} />
              <circle cx="60" cy="49" r="4.5" fill={visorColor} />
              <path
                d="M43 57 Q50 62 57 57"
                fill="none"
                stroke={visorColor}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Explorer Scarf / Collar */}
          <path
            d="M30 80 H70 L66 91 H34 Z"
            fill="#2563EB"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="85.5" r="3" fill="#F59E0B" />
        </svg>
      </div>

      {message && (
        <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 shadow-xs">
          <div className="mb-1 text-xs font-semibold text-slate-500">{label}</div>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}
