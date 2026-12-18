import type { CSSProperties } from "react";
import { company } from "@/data/company";

const HORIZON = 204;
const SUN_X = 262;

/**
 * Pantulan matahari di laut: [lebar, jarak dari cakrawala, opasitas].
 * Sengaja berhenti di 52 unit agar tidak menyentuh teks koordinat pada layar sempit.
 */
const reflections: Array<[number, number, number]> = [
  [72, 8, 0.62],
  [50, 17, 0.5],
  [80, 28, 0.38],
  [42, 40, 0.27],
  [58, 52, 0.17],
];

const stars: Array<[number, number, number, number]> = [
  [38, 34, 0.9, 0.55],
  [96, 62, 0.7, 0.4],
  [148, 26, 1, 0.6],
  [204, 78, 0.7, 0.35],
  [318, 40, 0.9, 0.5],
  [372, 88, 0.7, 0.35],
  [414, 30, 1, 0.55],
  [436, 108, 0.6, 0.3],
  [70, 112, 0.6, 0.3],
];

/** Ilustrasi senja ungu di Selat Dampier — murni SVG agar tajam di semua ukuran layar. */
export default function HeroArt() {
  return (
    <figure className="relative isolate aspect-[5/3] overflow-hidden rounded-lg border border-line bg-panel md:aspect-[2/1] lg:aspect-[456/340]">
      <svg
        viewBox="0 0 456 340"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Ilustrasi matahari terbenam di cakrawala Selat Dampier, Sorong"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="senja-langit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d0720" />
            <stop offset="0.45" stopColor="#1e0f4e" />
            <stop offset="0.82" stopColor="#3d2294" />
            <stop offset="1" stopColor="#6a45d6" />
          </linearGradient>
          <linearGradient id="senja-laut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c1770" />
            <stop offset="0.35" stopColor="#190d3e" />
            <stop offset="1" stopColor="#0b0618" />
          </linearGradient>
          <radialGradient id="senja-pendar" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#b79bff" stopOpacity="0.72" />
            <stop offset="0.45" stopColor="#8a5cf0" stopOpacity="0.26" />
            <stop offset="1" stopColor="#7b4ce0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="senja-surya" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dccfff" />
            <stop offset="1" stopColor="#8a5cf0" />
          </linearGradient>
          <clipPath id="senja-cakrawala">
            <rect width="456" height={HORIZON} />
          </clipPath>
        </defs>

        {/* Langit dan bintang */}
        <rect width="456" height={HORIZON} fill="url(#senja-langit)" />
        <g fill="#efe9fb">
          {stars.map(([cx, cy, r, opacity]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} opacity={opacity} />
          ))}
        </g>

        {/* Matahari setengah terbenam beserta pendarnya */}
        <g clipPath="url(#senja-cakrawala)">
          <circle cx={SUN_X} cy={HORIZON} r="156" fill="url(#senja-pendar)" />
          <circle cx={SUN_X} cy={HORIZON} r="38" fill="url(#senja-surya)" />
        </g>

        {/* Siluet pulau-pulau karst */}
        <path
          d="M96 204C110 198 121 191 137 191C151 191 161 198 178 204Z"
          fill="#170c36"
        />
        <path
          d="M0 204V186C14 184 24 174 42 174C58 174 64 184 80 187C94 190 102 189 114 195C124 200 134 203 146 204Z"
          fill="#0c061c"
        />
        <path
          d="M306 204C318 201 328 195 342 193C356 191 364 180 382 179C398 178 406 187 420 188C434 189 444 184 456 185V204Z"
          fill="#0c061c"
        />

        {/* Laut, garis cakrawala, dan pantulan */}
        <rect y={HORIZON} width="456" height={340 - HORIZON} fill="url(#senja-laut)" />
        <rect y={HORIZON - 0.5} width="456" height="1" fill="#c8b8f5" opacity="0.38" />
        <g className="hero-shimmer" fill="#b79bff">
          {reflections.map(([width, offset, opacity], index) => (
            <rect
              key={offset}
              x={SUN_X - width / 2}
              y={HORIZON + offset}
              width={width}
              height="2.5"
              rx="1.25"
              style={{ "--o": opacity, animationDelay: `${index * -0.9}s` } as CSSProperties}
            />
          ))}
        </g>
      </svg>

      <figcaption className="absolute bottom-3 left-4 right-4 text-[10px] font-medium uppercase leading-snug tracking-[0.14em] text-lilac/85 sm:bottom-4 sm:left-5">
        {company.coordinates}
      </figcaption>
    </figure>
  );
}
