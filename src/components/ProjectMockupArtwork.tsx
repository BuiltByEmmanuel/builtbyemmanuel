import React from 'react';
import { ProjectShowcaseItem } from '../data/portfolioData';

export const ProjectMockupArtwork: React.FC<{
  variant: ProjectShowcaseItem['variant'];
  imageSrc?: string;
  title?: string;
}> = ({ variant, imageSrc, title }) => {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={title ? `${title} website preview` : 'Project website preview'}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    );
  }
  if (variant === 'mindlink') {
    return (
      <svg viewBox="0 0 460 280" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="mlBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECECEE" />
            <stop offset="100%" stopColor="#DCDCE0" />
          </linearGradient>
        </defs>
        <rect width="460" height="280" fill="url(#mlBg)" />
        <rect x="46" y="22" width="368" height="242" rx="16" fill="#18181B" />
        <rect x="54" y="30" width="352" height="226" rx="11" fill="#F8F9FB" />
        <rect x="54" y="30" width="54" height="226" rx="8" fill="#FFFFFF" />
        <circle cx="70" cy="48" r="5" fill="#4F46E5" />
        <rect x="64" y="68" width="34" height="5" rx="2.5" fill="#18181B" />
        <rect x="64" y="84" width="30" height="4" rx="2" fill="#D4D4D8" />
        <rect x="64" y="96" width="34" height="4" rx="2" fill="#D4D4D8" />
        <rect x="64" y="108" width="26" height="4" rx="2" fill="#D4D4D8" />
        <rect x="118" y="42" width="76" height="28" rx="6" fill="#FFFFFF" />
        <circle cx="128" cy="56" r="5" fill="#10B981" opacity="0.2" />
        <circle cx="128" cy="56" r="2.5" fill="#10B981" />
        <rect x="138" y="51" width="36" height="4" rx="2" fill="#18181B" />
        <rect x="138" y="58" width="24" height="3" rx="1.5" fill="#A1A1AA" />
        <rect x="202" y="42" width="76" height="28" rx="6" fill="#FFFFFF" />
        <circle cx="212" cy="56" r="5" fill="#6366F1" opacity="0.2" />
        <circle cx="212" cy="56" r="2.5" fill="#6366F1" />
        <rect x="222" y="51" width="38" height="4" rx="2" fill="#18181B" />
        <rect x="222" y="58" width="22" height="3" rx="1.5" fill="#A1A1AA" />
        <rect x="286" y="42" width="108" height="92" rx="10" fill="#F59E0B" />
        <text
          x="300"
          y="78"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          32%
        </text>
        <rect x="300" y="90" width="66" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
        <path
          d="M300 120 L322 108 L344 114 L366 96 L382 102"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="118" y="78" width="160" height="84" rx="8" fill="#FFFFFF" />
        <path
          d="M128 144 C144 134, 156 112, 174 118 C192 124, 206 98, 224 106 C242 114, 254 94, 268 100 L268 150 L128 150 Z"
          fill="#8B5CF6"
          opacity="0.18"
        />
        <path
          d="M128 144 C144 134, 156 112, 174 118 C192 124, 206 98, 224 106 C242 114, 254 94, 268 100"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="118" y="170" width="160" height="74" rx="8" fill="#FFFFFF" />
        <rect x="130" y="186" width="90" height="5" rx="2.5" fill="#6366F1" />
        <rect x="130" y="198" width="124" height="5" rx="2.5" fill="#E4E4E7" />
        <rect x="130" y="210" width="76" height="5" rx="2.5" fill="#6366F1" />
        <rect x="130" y="222" width="108" height="5" rx="2.5" fill="#E4E4E7" />
        <rect x="286" y="142" width="108" height="102" rx="8" fill="#FFFFFF" />
        <rect x="298" y="158" width="60" height="5" rx="2.5" fill="#18181B" />
        <rect x="298" y="174" width="84" height="6" rx="3" fill="#FDE68A" />
        <rect x="298" y="188" width="70" height="6" rx="3" fill="#FCD34D" />
        <rect x="298" y="202" width="84" height="6" rx="3" fill="#F59E0B" />
        <rect x="298" y="216" width="54" height="6" rx="3" fill="#FDE68A" />
        <path
          d="M28 158 C42 146, 56 150, 60 166 L62 238 C52 252, 34 252, 24 236 Z"
          fill="#111113"
        />
        <path
          d="M432 154 C418 144, 404 148, 400 164 L398 238 C408 252, 426 252, 436 236 Z"
          fill="#111113"
        />
      </svg>
    );
  }

  if (variant === 'disputefox') {
    return (
      <svg viewBox="0 0 460 280" className="w-full h-full" aria-hidden="true">
        <rect width="460" height="280" fill="#DCDCE0" />
        <g transform="rotate(-4 230 140)">
          <rect x="52" y="26" width="356" height="214" rx="14" fill="#18181B" />
          <rect x="62" y="34" width="336" height="196" rx="8" fill="#FFFFFF" />
          <rect x="62" y="34" width="336" height="26" rx="6" fill="#F9FAFB" />
          <circle cx="78" cy="47" r="4" fill="#16A34A" />
          <rect x="88" y="45" width="46" height="4" rx="2" fill="#18181B" />
          <rect x="78" y="72" width="138" height="142" rx="10" fill="#F9FAFB" />
          <path
            d="M104 148 A44 44 0 1 1 190 148"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M104 148 A44 44 0 0 1 174 114"
            fill="none"
            stroke="#22C55E"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <text
            x="130"
            y="146"
            fill="#18181B"
            fontSize="18"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            903
          </text>
          <rect x="108" y="168" width="78" height="18" rx="9" fill="#18181B" />
          <rect x="228" y="72" width="154" height="66" rx="10" fill="#F9FAFB" />
          <rect x="242" y="86" width="72" height="5" rx="2.5" fill="#18181B" />
          <rect x="242" y="98" width="118" height="4" rx="2" fill="#D1D5DB" />
          <rect x="242" y="110" width="94" height="4" rx="2" fill="#D1D5DB" />
          <rect x="228" y="148" width="154" height="66" rx="10" fill="#F9FAFB" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((col) =>
            [0, 1, 2].map((row) => (
              <circle
                key={`${col}-${row}`}
                cx={246 + col * 16}
                cy={168 + row * 14}
                r="4"
                fill={col < 6 ? '#22C55E' : '#E5E7EB'}
              />
            ))
          )}
        </g>
        <path d="M26 242 L434 218 L442 232 L32 258 Z" fill="#C4C4CA" />
      </svg>
    );
  }

  if (variant === 'notesphere') {
    return (
      <svg viewBox="0 0 460 280" className="w-full h-full" aria-hidden="true">
        <rect width="460" height="280" fill="#D4D4D8" />
        <rect x="44" y="18" width="372" height="218" rx="14" fill="#18181B" />
        <rect x="52" y="26" width="356" height="202" rx="9" fill="#F4F5F7" />
        <defs>
          <linearGradient id="nsBanner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94B5C0" />
            <stop offset="60%" stopColor="#C8D6D5" />
            <stop offset="100%" stopColor="#E6DEC8" />
          </linearGradient>
        </defs>
        <rect x="52" y="26" width="356" height="86" rx="6" fill="url(#nsBanner)" />
        <rect x="210" y="54" width="110" height="10" rx="5" fill="#FFFFFF" opacity="0.85" />
        <rect x="225" y="72" width="80" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6" />
        <rect x="74" y="96" width="116" height="112" rx="10" fill="#FEF08A" />
        <rect x="88" y="114" width="68" height="5" rx="2.5" fill="#18181B" />
        <rect x="88" y="128" width="86" height="4" rx="2" fill="#71717A" />
        <rect x="88" y="140" width="76" height="4" rx="2" fill="#71717A" />
        <rect x="88" y="152" width="82" height="4" rx="2" fill="#71717A" />
        <rect x="206" y="126" width="88" height="82" rx="10" fill="#FFFFFF" />
        <rect x="220" y="144" width="44" height="5" rx="2.5" fill="#18181B" />
        <rect x="220" y="160" width="58" height="28" rx="6" fill="#EEF2FF" />
        <rect x="306" y="126" width="86" height="82" rx="10" fill="#FFFFFF" />
        <rect x="320" y="144" width="48" height="5" rx="2.5" fill="#18181B" />
        <circle cx="348" cy="176" r="16" fill="#DCFCE7" />
        <path d="M18 222 L442 206 L442 280 L18 280 Z" fill="#27272A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 460 280" className="w-full h-full" aria-hidden="true">
      <rect width="460" height="280" fill="#F2F2F5" />
      <rect x="20" y="16" width="86" height="122" rx="12" fill="#FFFFFF" />
      <rect x="32" y="32" width="52" height="5" rx="2.5" fill="#D4D4D8" />
      <rect x="32" y="46" width="62" height="5" rx="2.5" fill="#E4E4E7" />
      <rect x="118" y="16" width="234" height="122" rx="12" fill="#FFFFFF" />
      <text
        x="136"
        y="84"
        fill="#141414"
        fontSize="19"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Optimize,
      </text>
      <text
        x="136"
        y="108"
        fill="#141414"
        fontSize="19"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Outperform
      </text>
      <circle cx="294" cy="64" r="24" fill="#F4F4F5" />
      <rect x="282" y="48" width="24" height="36" rx="4" fill="#141414" />
      <rect x="364" y="16" width="80" height="122" rx="12" fill="#FFFFFF" />
      <rect x="378" y="38" width="48" height="16" rx="8" fill="#141414" />
      <rect x="20" y="150" width="166" height="114" rx="12" fill="#FFFFFF" />
      <rect x="36" y="170" width="86" height="6" rx="3" fill="#D4D4D8" />
      <rect x="36" y="186" width="110" height="6" rx="3" fill="#E4E4E7" />
      <rect x="116" y="212" width="54" height="36" rx="8" fill="#22C55E" />
      <rect x="198" y="150" width="246" height="114" rx="12" fill="#FFFFFF" />
      <rect x="218" y="170" width="136" height="5" rx="2.5" fill="#A1A1AA" />
      <rect x="218" y="182" width="112" height="5" rx="2.5" fill="#D4D4D8" />
      <text
        x="218"
        y="242"
        fill="#141414"
        fontSize="26"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        20%
      </text>
      <path
        d="M312 248 A44 44 0 0 1 404 248"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="16"
        strokeLinecap="round"
      />
    </svg>
  );
};
