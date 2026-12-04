import { useState } from "react";
import { ChapterUnit } from "../types/curriculum";

interface UnitVisualBannerProps {
  unit: ChapterUnit;
}

const CHAPTER_IMAGES: Record<string, { src: string; alt: string; caption: string }> = {
  "kapitel-10": {
    src: "/src/assets/images/kapitel_10_sport_1796386664199.jpg",
    alt: "People cycling, jogging, and playing badminton along the Danube Island in Vienna",
    caption: "Donauinsel Wien · Sport & Freizeit",
  },
  "kapitel-11": {
    src: "/src/assets/images/kapitel_11_familie_1796386664233.jpg",
    alt: "Parents and children spending an afternoon together in a sunny Austrian park",
    caption: "Familienalltag · Mütter, Väter, Kinder",
  },
  "kapitel-12": {
    src: "/src/assets/images/kapitel_12_beruf_1796386664721.jpg",
    alt: "Career consultation in a bright Vienna office with diplomas and blueprints",
    caption: "Beratungsstelle · Berufliche Anerkennung",
  },
  "kapitel-13": {
    src: "/src/assets/images/kapitel_13_freiwillig_1796386665088.jpg",
    alt: "Neighbors volunteering together in a community garden and courtyard café",
    caption: "Nachbarschaftshilfe · Freiwilliges Engagement",
  },
  "kapitel-14": {
    src: "/src/assets/images/kapitel_14_zuhause_1796386665891.jpg",
    alt: "Sunlit Viennese apartment living room with wooden parquet floor, plants, and moving boxes",
    caption: "Einzug in Wien · Ein neues Zuhause",
  },
  "kapitel-15": {
    src: "/src/assets/images/kapitel_15_wien_1796386665977.jpg",
    alt: "Vienna cityscape with Stephansdom, red Ringstraße tram, coffeehouse, and Prater Ferris wheel",
    caption: "Ringstraße & Stephansdom · Weltstadt Wien",
  },
};

function HaltestelleRouteSvg({ stopLabel }: { stopLabel: string }) {
  const stops = [
    { x: 64, label: "10", name: "Sport" },
    { x: 140, label: "E", name: "Station E", isStop: true },
    { x: 216, label: "11", name: "Familie" },
    { x: 292, label: "12", name: "Beruf" },
    { x: 368, label: "F", name: "Station F", isStop: true },
    { x: 444, label: "13", name: "Freiwillig" },
    { x: 520, label: "14", name: "Zuhause" },
    { x: 596, label: "G", name: "Station G", isStop: true },
  ];

  return (
    <svg
      viewBox="0 0 660 220"
      className="w-full h-full bg-[#F5F2EB]"
      role="img"
      aria-label={`Haltestelle ${stopLabel} transit route diagram`}
    >
      {/* Subtle architectural grid lines */}
      <g stroke="#E5E0D5" strokeWidth="1">
        <line x1="0" y1="55" x2="660" y2="55" />
        <line x1="0" y1="110" x2="660" y2="110" />
        <line x1="0" y1="165" x2="660" y2="165" />
      </g>

      {/* Tram line track */}
      <line
        x1="50"
        y1="115"
        x2="610"
        y2="115"
        stroke="#27272A"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Active segment highlight */}
      {stops.map((stop) => {
        const isCurrent = stop.label === stopLabel;
        return (
          <g key={stop.label}>
            {isCurrent && (
              <circle
                cx={stop.x}
                cy="115"
                r="22"
                fill="#B91C1C"
                fillOpacity="0.14"
              />
            )}
            <circle
              cx={stop.x}
              cy="115"
              r={stop.isStop ? 11 : 7}
              fill={isCurrent ? "#B91C1C" : stop.isStop ? "#FFFFFF" : "#52525B"}
              stroke={isCurrent ? "#B91C1C" : "#27272A"}
              strokeWidth="2.5"
            />
            <text
              x={stop.x}
              y="88"
              textAnchor="middle"
              fontSize="12"
              fontWeight={isCurrent ? "700" : "500"}
              fontFamily="IBM Plex Mono, monospace"
              fill={isCurrent ? "#B91C1C" : "#3F3F46"}
            >
              {stop.label}
            </text>
            <text
              x={stop.x}
              y="148"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={isCurrent ? "700" : "500"}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fill={isCurrent ? "#18181B" : "#52525B"}
            >
              {stop.name}
            </text>
          </g>
        );
      })}

      {/* Station header sign */}
      <rect x="24" y="18" width="144" height="28" rx="4" fill="#B91C1C" />
      <text
        x="96"
        y="36"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
        fill="#FFFFFF"
      >
        HALTESTELLE {stopLabel}
      </text>
    </svg>
  );
}

function HomecomingSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full bg-[#F5EFE4]"
      role="img"
      aria-label="Illustration of an Austrian town square and mountains representing feeling at home"
    >
      {/* Sky warm sun */}
      <circle cx="515" cy="78" r="34" fill="#F59E0B" fillOpacity="0.28" />
      <circle cx="515" cy="78" r="22" fill="#D97706" fillOpacity="0.45" />

      {/* Distant Alpine silhouettes */}
      <path
        d="M0 245 L95 155 L175 210 L265 130 L370 215 L455 150 L560 205 L640 165 L640 360 L0 360 Z"
        fill="#D6D3C9"
      />
      <path
        d="M0 265 L125 205 L230 245 L340 190 L470 240 L640 205 L640 360 L0 360 Z"
        fill="#C2BEB2"
      />

      {/* Townhouses */}
      <g stroke="#27272A" strokeWidth="2">
        <rect x="65" y="195" width="95" height="125" fill="#E7D8C3" />
        <polygon points="58,195 112,150 167,195" fill="#B91C1C" />
        <rect x="85" y="218" width="22" height="28" fill="#FAF9F6" />
        <rect x="120" y="218" width="22" height="28" fill="#FAF9F6" />
        <rect x="98" y="272" width="28" height="48" fill="#78350F" />

        <rect x="160" y="175" width="120" height="145" fill="#F3EAD8" />
        <polygon points="154,175 220,125 286,175" fill="#9A3412" />
        <rect x="182" y="200" width="24" height="30" fill="#FAF9F6" />
        <rect x="234" y="200" width="24" height="30" fill="#FAF9F6" />
        <rect x="206" y="268" width="30" height="52" fill="#451A03" />

        <rect x="280" y="205" width="105" height="115" fill="#DCE4D9" />
        <polygon points="274,205 332,162 391,205" fill="#3F3F46" />
        <rect x="302" y="226" width="22" height="26" fill="#FAF9F6" />
        <rect x="342" y="226" width="22" height="26" fill="#FAF9F6" />
      </g>

      {/* Park trees */}
      <g>
        <rect x="445" y="245" width="10" height="75" fill="#78350F" />
        <circle cx="450" cy="222" r="34" fill="#4D7C5D" stroke="#27272A" strokeWidth="2" />
        <rect x="530" y="255" width="9" height="65" fill="#78350F" />
        <circle cx="535" cy="235" r="28" fill="#659173" stroke="#27272A" strokeWidth="2" />
      </g>

      {/* Cobblestone foreground */}
      <rect x="0" y="318" width="640" height="42" fill="#E4DFD3" />
      <line x1="0" y1="318" x2="640" y2="318" stroke="#27272A" strokeWidth="2" />
    </svg>
  );
}

export function UnitVisualBanner({ unit }: UnitVisualBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageMeta = CHAPTER_IMAGES[unit.id];

  return (
    <figure className="bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between h-full">
      <div className="relative aspect-[16/9] w-full bg-stone-100 overflow-hidden">
        {imageMeta && !imgFailed ? (
          <img
            src={imageMeta.src}
            alt={imageMeta.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : unit.kind === "haltestelle" ? (
          <HaltestelleRouteSvg stopLabel={unit.numberLabel} />
        ) : (
          <HomecomingSvg />
        )}
      </div>
      <figcaption className="px-4 py-2.5 border-t border-stone-200 bg-stone-50/70 flex items-center justify-between gap-2 text-xs text-zinc-600">
        <span className="truncate font-medium">
          {imageMeta && !imgFailed
            ? imageMeta.caption
            : unit.kind === "haltestelle"
              ? `Haltestelle ${unit.numberLabel} · Wiederholung & Synthese`
              : "Heimat & Alltag · Hier bleibe ich."}
        </span>
        <span className="font-mono tabular-nums text-zinc-500 shrink-0">
          S. {unit.page}
        </span>
      </figcaption>
    </figure>
  );
}
