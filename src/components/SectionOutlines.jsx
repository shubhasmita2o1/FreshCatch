import { useId } from 'react';

/**
 * Subtle gradient-stroked fish silhouettes and coastal wave contour outlines
 * placed gently across homepage sections (outside the Hero).
 */
export default function SectionOutlines({ variant = 'dock', dark = false }) {
  const uid = useId().replace(/:/g, '');
  const fishGradId = `fish-grad-${uid}`;
  const waveGradId = `wave-grad-${uid}`;

  const strokeOpacity = dark ? 0.48 : 0.42;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 1440 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fishGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark ? '#4EE1D5' : '#20A6A6'} stopOpacity={strokeOpacity} />
          <stop offset="50%" stopColor="#126A91" stopOpacity={strokeOpacity * 0.8} />
          <stop offset="100%" stopColor={dark ? '#86EFAC' : '#4E9F70'} stopOpacity={strokeOpacity} />
        </linearGradient>
        <linearGradient id={waveGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#20A6A6" stopOpacity="0" />
          <stop offset="30%" stopColor={dark ? '#4EE1D5' : '#20A6A6'} stopOpacity={strokeOpacity * 0.75} />
          <stop offset="70%" stopColor={dark ? '#86EFAC' : '#4E9F70'} stopOpacity={strokeOpacity * 0.65} />
          <stop offset="100%" stopColor="#126A91" stopOpacity="0" />
        </linearGradient>
      </defs>

      {variant === 'dock' && (
        <>
          <path
            d="M-60 95C240 25 520 165 860 80C1140 15 1320 120 1500 65"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.5"
          />
          <path
            d="M-40 520C280 445 580 575 940 495C1200 440 1350 540 1500 485"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.4"
          />
          <g transform="translate(1235, 58) rotate(-12) scale(0.8)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#20A6A6" fillOpacity={strokeOpacity} />
          </g>
          <g transform="translate(42, 470) rotate(10) scale(0.68)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#4E9F70" fillOpacity={strokeOpacity} />
          </g>
        </>
      )}

      {variant === 'categories' && (
        <>
          <circle
            cx="1330"
            cy="120"
            r="155"
            stroke={`url(#${fishGradId})`}
            strokeWidth="1.25"
            strokeDasharray="7 9"
          />
          <circle
            cx="90"
            cy="510"
            r="135"
            stroke={`url(#${fishGradId})`}
            strokeWidth="1.2"
            strokeDasharray="5 9"
          />
          <path
            d="M-50 280C260 215 580 345 920 265C1190 205 1350 300 1500 245"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.35"
          />
          <g transform="translate(1195, 455) rotate(-14) scale(0.75)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#20A6A6" fillOpacity={strokeOpacity} />
          </g>
        </>
      )}

      {variant === 'catch' && (
        <>
          <path
            d="M-60 140C280 70 540 205 880 120C1160 50 1340 165 1500 105"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.45"
          />
          <path
            d="M-40 490C300 420 620 555 980 475C1230 420 1360 510 1500 465"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.35"
          />
          <g transform="translate(75, 85) rotate(-7) scale(0.72)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#20A6A6" fillOpacity={strokeOpacity} />
          </g>
          <g transform="translate(1245, 480) rotate(9) scale(0.78)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#4E9F70" fillOpacity={strokeOpacity} />
          </g>
        </>
      )}

      {variant === 'steps' && (
        <>
          <circle
            cx="140"
            cy="120"
            r="145"
            stroke={`url(#${fishGradId})`}
            strokeWidth="1.25"
            strokeDasharray="6 10"
          />
          <path
            d="M-40 440C280 370 600 510 940 430C1200 370 1350 470 1500 415"
            stroke={`url(#${waveGradId})`}
            strokeWidth="1.4"
          />
          <g transform="translate(1225, 110) rotate(-10) scale(0.74)">
            <path
              d="M0 32C28 6 78 0 124 22C142 30 158 36 178 18C168 34 168 46 178 62C158 44 142 50 124 58C78 80 28 74 0 48L-16 40L0 32Z"
              stroke={`url(#${fishGradId})`}
              strokeWidth="1.7"
            />
            <circle cx="32" cy="37" r="3" fill="#20A6A6" fillOpacity={strokeOpacity} />
          </g>
        </>
      )}
    </svg>
  );
}
