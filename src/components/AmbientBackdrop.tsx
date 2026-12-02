export type BackdropMood = 'meadow' | 'peach' | 'lavender';

export const MOOD_OPTIONS: { id: BackdropMood; label: string; swatch: string }[] = [
  { id: 'meadow', label: 'Mint Meadow', swatch: '#BCE0CB' },
  { id: 'peach', label: 'Honey Peach', swatch: '#F7D2BE' },
  { id: 'lavender', label: 'Lavender Mist', swatch: '#D6CEF5' },
];

export function AmbientBackdrop({ mood }: { mood: BackdropMood }) {
  const leafColor =
    mood === 'peach' ? '#E9B9A3' : mood === 'lavender' ? '#C0B7E8' : '#AED4BE';
  const sparkleColor =
    mood === 'peach' ? '#E59A1A' : mood === 'lavender' ? '#7E8CE0' : '#4E9A74';

  return (
    <div className={`ambient-backdrop mood-${mood}`} aria-hidden="true">
      {/* Top-left botanical leaf cluster */}
      <svg
        className="ambient-doodle doodle-tl"
        width="220"
        height="220"
        viewBox="0 0 220 220"
        fill="none"
      >
        <path
          d="M24 170C36 115 84 62 154 44C144 106 96 158 24 170Z"
          fill={leafColor}
          fillOpacity="0.35"
        />
        <path
          d="M24 170C68 124 108 86 150 48"
          stroke={leafColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <circle cx="176" cy="72" r="5" fill={sparkleColor} fillOpacity="0.35" />
        <path
          d="M52 54L56 44L60 54L70 58L60 62L56 72L52 62L42 58L52 54Z"
          fill={sparkleColor}
          fillOpacity="0.28"
        />
      </svg>

      {/* Bottom-right cozy botanical ribbon & sparkles */}
      <svg
        className="ambient-doodle doodle-br"
        width="240"
        height="240"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path
          d="M204 52C194 114 146 168 72 192C86 126 134 74 204 52Z"
          fill={leafColor}
          fillOpacity="0.32"
        />
        <path
          d="M198 58C154 108 116 148 76 188"
          stroke={leafColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
        <circle cx="64" cy="96" r="6" fill={sparkleColor} fillOpacity="0.28" />
        <path
          d="M174 168L177 160L180 168L188 171L180 174L177 182L174 174L166 171L174 168Z"
          fill={sparkleColor}
          fillOpacity="0.32"
        />
      </svg>
    </div>
  );
}
