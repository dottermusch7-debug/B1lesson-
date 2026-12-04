import { ChapterUnit } from "../types/curriculum";

interface UnitVisualBannerProps {
  unit: ChapterUnit;
}

function BuergeramtIllustrationSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full bg-[#F5F2EA]"
      role="img"
      aria-label="Editorial illustration of a German Bürgeramt office counter with an appointment ticket, passport, and registration form"
    >
      {/* Wall & Window */}
      <rect x="0" y="0" width="640" height="248" fill="#F5F2EA" />
      <rect x="34" y="28" width="166" height="154" rx="4" fill="#E3EDF5" stroke="#27272A" strokeWidth="2.5" />
      <line x1="117" y1="28" x2="117" y2="182" stroke="#27272A" strokeWidth="2" />
      <line x1="34" y1="105" x2="200" y2="105" stroke="#27272A" strokeWidth="2" />

      {/* Rathaus Clock Tower outside window */}
      <rect x="86" y="64" width="38" height="118" fill="#D6CFC2" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="82,64 105,36 128,64" fill="#B91C1C" stroke="#27272A" strokeWidth="1.5" />
      <circle cx="105" cy="86" r="10" fill="#FAF9F6" stroke="#27272A" strokeWidth="1.5" />
      <line x1="105" y1="86" x2="105" y2="80" stroke="#27272A" strokeWidth="1.5" />
      <line x1="105" y1="86" x2="110" y2="88" stroke="#27272A" strokeWidth="1.5" />

      {/* Digital Queue Display & Wall Sign */}
      <rect x="236" y="34" width="174" height="58" rx="6" fill="#18181B" stroke="#27272A" strokeWidth="2" />
      <text x="254" y="56" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#A1A1AA">
        SCHALTER 04
      </text>
      <text x="254" y="79" fontSize="20" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#FDE047">
        A-14 · BITTE
      </text>

      {/* Office Board */}
      <rect x="442" y="34" width="164" height="112" rx="4" fill="#FFFFFF" stroke="#27272A" strokeWidth="2" />
      <rect x="442" y="34" width="164" height="24" fill="#B91C1C" />
      <text x="524" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#FFFFFF">
        BÜRGERAMT
      </text>
      <text x="456" y="76" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" fill="#27272A">
        • Anmeldung
      </text>
      <text x="456" y="96" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" fill="#27272A">
        • Meldebescheinigung
      </text>
      <text x="456" y="116" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" fill="#27272A">
        • Reisepass &amp; Termin
      </text>
      <text x="456" y="136" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#71717A">
        Mo–Fr 08:00–16:00
      </text>

      {/* Wooden Service Counter */}
      <rect x="0" y="236" width="640" height="22" fill="#D4A373" stroke="#27272A" strokeWidth="2.5" />
      <rect x="0" y="258" width="640" height="102" fill="#E6D5B8" />

      {/* Anmeldeformular Sheet on Desk */}
      <g transform="translate(214, 178)">
        <rect x="0" y="0" width="150" height="84" rx="3" fill="#FFFFFF" stroke="#27272A" strokeWidth="2" />
        <text x="12" y="19" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#18181B">
          ANMELDUNG
        </text>
        <line x1="12" y1="28" x2="136" y2="28" stroke="#D4D4D8" strokeWidth="2" />
        <line x1="12" y1="40" x2="112" y2="40" stroke="#D4D4D8" strokeWidth="2" />
        <line x1="12" y1="52" x2="128" y2="52" stroke="#D4D4D8" strokeWidth="2" />
        {/* Official Red Stamp */}
        <circle cx="118" cy="64" r="14" fill="none" stroke="#B91C1C" strokeWidth="2" />
        <text x="118" y="67" textAnchor="middle" fontSize="7" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#B91C1C">
          GEPRÜFT
        </text>
      </g>

      {/* Reisepass */}
      <g transform="translate(394, 186)">
        <rect x="0" y="0" width="62" height="72" rx="5" fill="#7F1D1D" stroke="#27272A" strokeWidth="2" />
        <text x="31" y="22" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#FDE68A">
          PASS
        </text>
        <circle cx="31" cy="44" r="10" fill="none" stroke="#FDE68A" strokeWidth="1.5" />
      </g>

      {/* Desk Stamp & Pen Holder */}
      <g transform="translate(492, 192)">
        <rect x="0" y="34" width="38" height="14" rx="2" fill="#27272A" />
        <rect x="13" y="14" width="12" height="20" rx="2" fill="#52525B" />
        <circle cx="19" cy="11" r="9" fill="#B91C1C" stroke="#27272A" strokeWidth="2" />
      </g>

      {/* Plant on left corner */}
      <g transform="translate(76, 174)">
        <polygon points="10,62 46,62 40,34 16,34" fill="#B45309" stroke="#27272A" strokeWidth="2" />
        <path d="M28 34 Q12 10 4 20 Q18 28 28 34" fill="#4D7C5D" stroke="#27272A" strokeWidth="1.5" />
        <path d="M28 34 Q28 2 44 10 Q42 26 28 34" fill="#3F6E50" stroke="#27272A" strokeWidth="1.5" />
        <path d="M28 34 Q48 18 54 30 Q40 36 28 34" fill="#659173" stroke="#27272A" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function CelebrationIllustrationSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full bg-[#FDF6EB]"
      role="img"
      aria-label="Editorial illustration of a festive celebration table with lanterns, birthday cake, invitation card, and gifts"
    >
      {/* Warm Evening Sky & Garden Backdrop */}
      <rect x="0" y="0" width="640" height="248" fill="#FDF6EB" />
      <circle cx="540" cy="68" r="28" fill="#F59E0B" fillOpacity="0.22" />

      {/* Festive String Lights / Pennants */}
      <path d="M0 44 Q160 92 320 50 Q480 92 640 44" fill="none" stroke="#27272A" strokeWidth="2" />
      {[
        { x: 65, y: 61, color: "#B91C1C" },
        { x: 135, y: 71, color: "#D97706" },
        { x: 205, y: 69, color: "#047857" },
        { x: 275, y: 56, color: "#0369A1" },
        { x: 365, y: 58, color: "#B91C1C" },
        { x: 435, y: 70, color: "#D97706" },
        { x: 505, y: 70, color: "#047857" },
        { x: 575, y: 58, color: "#0369A1" },
      ].map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y + 8} r="10" fill={b.color} stroke="#27272A" strokeWidth="1.5" />
          <circle cx={b.x} cy={b.y + 8} r="16" fill={b.color} fillOpacity="0.14" />
        </g>
      ))}

      {/* Paper Banner */}
      <polygon points="150,92 174,92 162,118" fill="#B91C1C" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="196,98 220,98 208,124" fill="#F59E0B" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="242,100 266,100 254,126" fill="#047857" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="374,100 398,100 386,126" fill="#0369A1" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="420,98 444,98 432,124" fill="#B91C1C" stroke="#27272A" strokeWidth="1.5" />
      <polygon points="466,92 490,92 478,118" fill="#F59E0B" stroke="#27272A" strokeWidth="1.5" />

      {/* Festive Table */}
      <rect x="44" y="232" width="552" height="22" rx="4" fill="#FFFFFF" stroke="#27272A" strokeWidth="2.5" />
      <rect x="54" y="254" width="532" height="106" fill="#EDE4D3" />

      {/* Birthday / Celebration Cake */}
      <g transform="translate(248, 134)">
        {/* Stand */}
        <rect x="18" y="90" width="108" height="8" rx="3" fill="#E4E4E7" stroke="#27272A" strokeWidth="2" />
        <rect x="64" y="98" width="16" height="10" fill="#D4D4D8" stroke="#27272A" strokeWidth="1.5" />
        {/* Bottom Tier */}
        <rect x="22" y="54" width="100" height="36" rx="4" fill="#FDE68A" stroke="#27272A" strokeWidth="2" />
        <path d="M22 64 Q36 74 50 64 Q64 74 78 64 Q92 74 106 64 Q116 70 122 64 L122 54 L22 54 Z" fill="#B91C1C" />
        {/* Top Tier */}
        <rect x="42" y="24" width="60" height="30" rx="4" fill="#FEF3C7" stroke="#27272A" strokeWidth="2" />
        {/* Candles */}
        {[54, 72, 90].map((cx, idx) => (
          <g key={idx}>
            <rect x={cx - 2} y="6" width="4" height="18" fill="#0369A1" stroke="#27272A" strokeWidth="1" />
            <ellipse cx={cx} cy="2" rx="3" ry="5" fill="#F59E0B" />
          </g>
        ))}
      </g>

      {/* Invitation Card on Table */}
      <g transform="translate(88, 174)">
        <rect x="0" y="0" width="112" height="62" rx="4" fill="#FFFFFF" stroke="#27272A" strokeWidth="2" />
        <text x="56" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#B91C1C">
          EINLADUNG
        </text>
        <line x1="20" y1="36" x2="92" y2="36" stroke="#D4D4D8" strokeWidth="2" />
        <line x1="28" y1="47" x2="84" y2="47" stroke="#D4D4D8" strokeWidth="2" />
      </g>

      {/* Wrapped Gift Box */}
      <g transform="translate(442, 166)">
        <rect x="0" y="16" width="74" height="50" rx="3" fill="#047857" stroke="#27272A" strokeWidth="2" />
        <rect x="-4" y="6" width="82" height="14" rx="2" fill="#059669" stroke="#27272A" strokeWidth="2" />
        <rect x="32" y="6" width="10" height="60" fill="#FDE047" stroke="#27272A" strokeWidth="1.5" />
        <circle cx="30" cy="4" r="6" fill="none" stroke="#FDE047" strokeWidth="2.5" />
        <circle cx="44" cy="4" r="6" fill="none" stroke="#FDE047" strokeWidth="2.5" />
      </g>

      {/* Toast Glasses */}
      <g transform="translate(538, 180)">
        <path d="M4 0 L24 0 L20 26 L8 26 Z" fill="#FDE68A" stroke="#27272A" strokeWidth="2" />
        <line x1="14" y1="26" x2="14" y2="46" stroke="#27272A" strokeWidth="2" />
        <line x1="6" y1="46" x2="22" y2="46" stroke="#27272A" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function UnitVisualBanner({ unit }: UnitVisualBannerProps) {
  return (
    <figure className="bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between h-full">
      <div className="relative aspect-[16/9] w-full bg-stone-100 overflow-hidden">
        {unit.id === "lektion-15" ? (
          <BuergeramtIllustrationSvg />
        ) : (
          <CelebrationIllustrationSvg />
        )}
      </div>
      <figcaption className="px-4 py-2.5 border-t border-stone-200 bg-stone-50/70 flex items-center justify-between gap-2 text-xs text-zinc-600">
        <span className="truncate font-medium">
          {unit.id === "lektion-15"
            ? "Bürgeramt & Behörden · Formulare, Termine & Anträge"
            : "Feste, Traditionen & Einladungen · Das feiern wir!"}
        </span>
        <span className="font-mono tabular-nums text-zinc-500 shrink-0">
          S. {unit.page}
        </span>
      </figcaption>
    </figure>
  );
}
