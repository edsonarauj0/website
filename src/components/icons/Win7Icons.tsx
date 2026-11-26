"use client";

import { useId } from "react";
import { useWindowStore } from "@/store/useWindowStore";
import type { AppId, RecycleFileKind } from "@/types/window";

interface IconProps {
  size?: number;
  className?: string;
}

export function StartOrbIcon({ size = 26, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="orbBase" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#8ef0ff" />
          <stop offset="45%" stopColor="#1b83d1" />
          <stop offset="85%" stopColor="#0b4682" />
          <stop offset="100%" stopColor="#07284d" />
        </radialGradient>
        <linearGradient id="orbGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16.5" fill="url(#orbBase)" stroke="#88d8ff" strokeWidth="1.2" />
      <ellipse cx="18" cy="10.5" rx="12" ry="6.5" fill="url(#orbGloss)" />
      <path d="M10.5 12.2c2.2-1 4.4-1 6.6 0v5.1c-2.2-1-4.4-1-6.6 0v-5.1z" fill="#f25022" />
      <path d="M18.9 12.8c2.2 1 4.4 1 6.6 0v5.1c-2.2 1-4.4 1-6.6 0v-5.1z" fill="#7fba00" />
      <path d="M10.5 18.8c2.2-1 4.4-1 6.6 0v5.1c-2.2-1-4.4-1-6.6 0v-5.1z" fill="#00a4ef" />
      <path d="M18.9 19.4c2.2 1 4.4 1 6.6 0v5.1c-2.2 1-4.4 1-6.6 0v-5.1z" fill="#ffb900" />
    </svg>
  );
}

export function SpeakerIcon({ muted = false, size = 16 }: { muted?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 7.5h3.2L10.5 4v12l-4.3-3.5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"
        fill="#eaf6ff"
        stroke="#0e2c4a"
        strokeWidth="0.9"
      />
      {muted ? (
        <path
          d="M13 7.5l4.5 5M17.5 7.5L13 12.5"
          stroke="#ff6b6b"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d="M13 7.2c1.2 1.1 1.2 4.5 0 5.6"
            stroke="#bfe7ff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M15.3 5.2c2.2 2.2 2.2 7.4 0 9.6"
            stroke="#8fd4ff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

export function PurblePairsIcon({ size = 42, className }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const cardBack = `pp-back-${uid}`;
  const cardFront = `pp-front-${uid}`;
  const cloverGrad = `pp-clover-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={cardBack} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9a6ff" />
          <stop offset="50%" stopColor="#8c45d6" />
          <stop offset="100%" stopColor="#521d94" />
        </linearGradient>
        <linearGradient id={cardFront} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7ff" />
          <stop offset="55%" stopColor="#f4dcff" />
          <stop offset="100%" stopColor="#dcb4f8" />
        </linearGradient>
        <radialGradient id={cloverGrad} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c7ff78" />
          <stop offset="55%" stopColor="#4ec736" />
          <stop offset="100%" stopColor="#1b7c1a" />
        </radialGradient>
      </defs>

      {/* Back tilted purple Purble Place card */}
      <g transform="rotate(-10 18 24)">
        <rect x="6" y="7" width="24" height="31" rx="4.5" fill={`url(#${cardBack})`} stroke="#f0d9ff" strokeWidth="1.3" />
        <path d="M8 9h20v8c-6 2.5-14 2.5-20 0V9z" fill="#ffffff" fillOpacity="0.25" />
      </g>

      {/* Front glossy Purble Pairs tile */}
      <g transform="rotate(6 30 25)">
        <rect x="17" y="9" width="25" height="32" rx="5" fill={`url(#${cardFront})`} stroke="#7b38bf" strokeWidth="1.5" />
        <path d="M19 11h21v8c-7 2.5-14 2.5-21 0v-8z" fill="#ffffff" fillOpacity="0.55" />
        {/* Cute 4-leaf Purble clover */}
        <circle cx="26.5" cy="22" r="4.2" fill={`url(#${cloverGrad})`} />
        <circle cx="32.5" cy="22" r="4.2" fill={`url(#${cloverGrad})`} />
        <circle cx="26.5" cy="28" r="4.2" fill={`url(#${cloverGrad})`} />
        <circle cx="32.5" cy="28" r="4.2" fill={`url(#${cloverGrad})`} />
        <path d="M29.5 30.5v5.5" stroke="#1f7f1d" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="29.5" cy="25" r="2.2" fill="#fff078" />
      </g>
    </svg>
  );
}

export function CalculatorIcon({ size = 42, className }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const bodyGrad = `calc-body-${uid}`;
  const lcdGrad = `calc-lcd-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={bodyGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f7fc" />
          <stop offset="100%" stopColor="#b7cde2" />
        </linearGradient>
        <linearGradient id={lcdGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7eefc" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <rect x="9" y="5" width="30" height="38" rx="4" fill={`url(#${bodyGrad})`} stroke="#4f7499" strokeWidth="1.5" />
      <rect x="13" y="9" width="22" height="9" rx="1.8" fill={`url(#${lcdGrad})`} stroke="#6c94ba" strokeWidth="1.2" />
      <path d="M26 14.5h6" stroke="#184775" strokeWidth="1.8" strokeLinecap="round" />

      <rect x="13" y="21" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="19.2" y="21" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="25.4" y="21" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="31.4" y="21" width="3.8" height="4.2" rx="1" fill="#dcebfa" stroke="#648eb8" strokeWidth="0.9" />

      <rect x="13" y="27" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="19.2" y="27" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="25.4" y="27" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="31.4" y="27" width="3.8" height="10.2" rx="1" fill="#469be8" stroke="#1d65ab" strokeWidth="0.9" />

      <rect x="13" y="33" width="11" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
      <rect x="25.4" y="33" width="4.8" height="4.2" rx="1" fill="#ffffff" stroke="#769bc0" strokeWidth="0.9" />
    </svg>
  );
}

export function MyComputerIcon({ size = 42, className }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const screenGrad = `pc-scr-${uid}`;
  const towerGrad = `pc-twr-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={screenGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8ceeff" />
          <stop offset="52%" stopColor="#1f85db" />
          <stop offset="100%" stopColor="#0c4385" />
        </linearGradient>
        <linearGradient id={towerGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#eef5fc" />
          <stop offset="55%" stopColor="#c5d6e8" />
          <stop offset="100%" stopColor="#92abc4" />
        </linearGradient>
      </defs>

      {/* Metallic PC tower behind right */}
      <rect x="29" y="8" width="14" height="32" rx="2.2" fill={`url(#${towerGrad})`} stroke="#4c6b8a" strokeWidth="1.3" />
      <rect x="32" y="12" width="8" height="2.2" rx="0.8" fill="#5e7f9e" />
      <rect x="32" y="16" width="8" height="2.2" rx="0.8" fill="#5e7f9e" />
      <circle cx="36" cy="28" r="2.2" fill="#3bb6ff" stroke="#185b96" strokeWidth="0.9" />
      <circle cx="36" cy="34" r="1.2" fill="#3fd454" />

      {/* Glossy Aero monitor in front */}
      <rect x="4" y="13" width="30" height="21" rx="2.6" fill="#253445" stroke="#c3def5" strokeWidth="1.4" />
      <rect x="6.5" y="15.5" width="25" height="16" rx="1.2" fill={`url(#${screenGrad})`} />
      <path d="M6.5 15.5h25v6.5c-8 2.5-17 2.5-25 0v-6.5z" fill="#ffffff" fillOpacity="0.28" />
      <path d="M15 34h8l1.6 4.5h-11.2L15 34z" fill="#9fb6cc" stroke="#53687e" strokeWidth="1.1" />
      <rect x="11" y="38.5" width="16" height="3" rx="1.2" fill="#dceaf7" stroke="#57708a" strokeWidth="1.1" />
    </svg>
  );
}

export function MsnMessengerIcon({ size = 42, className }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const blueBuddy = `msn-blue-${uid}`;
  const greenBuddy = `msn-green-${uid}`;
  const shine = `msn-shine-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={blueBuddy} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#aef4ff" />
          <stop offset="48%" stopColor="#2ca4ea" />
          <stop offset="100%" stopColor="#0f5ca8" />
        </radialGradient>
        <radialGradient id={greenBuddy} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#d7ff99" />
          <stop offset="45%" stopColor="#65cc29" />
          <stop offset="100%" stopColor="#1f7f1c" />
        </radialGradient>
        <linearGradient id={shine} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Back blue buddy */}
      <circle cx="18.5" cy="14.5" r="6.8" fill={`url(#${blueBuddy})`} stroke="#0e4a87" strokeWidth="1.2" />
      <path
        d="M7.5 34.5c0-6.8 4.8-12.2 11-12.2s11 5.4 11 12.2c0 2-1.4 3.2-3.5 3.2H11c-2.1 0-3.5-1.2-3.5-3.2z"
        fill={`url(#${blueBuddy})`}
        stroke="#0e4a87"
        strokeWidth="1.2"
      />
      <ellipse cx="16.8" cy="12" rx="3.4" ry="2.2" fill={`url(#${shine})`} />

      {/* Front green buddy */}
      <circle cx="30.5" cy="18.5" r="7.4" fill={`url(#${greenBuddy})`} stroke="#196317" strokeWidth="1.25" />
      <path
        d="M18.2 38.6c0-7.4 5.3-13.2 12.3-13.2s12.3 5.8 12.3 13.2c0 2.2-1.6 3.5-3.9 3.5H22.1c-2.3 0-3.9-1.3-3.9-3.5z"
        fill={`url(#${greenBuddy})`}
        stroke="#196317"
        strokeWidth="1.25"
      />
      <ellipse cx="28.6" cy="15.8" rx="3.8" ry="2.4" fill={`url(#${shine})`} />
      <path
        d="M22.2 31.8c2.2-3.2 5-4.7 8.3-4.7 3.3 0 6.1 1.5 8.3 4.7-2.6-1.2-5.4-1.8-8.3-1.8-2.9 0-5.7 0.6-8.3 1.8z"
        fill={`url(#${shine})`}
      />
    </svg>
  );
}

export function MsnNudgeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2.5 7.5c-.8 1.5-.8 3.5 0 5M4.5 6c-.6 2-.6 6 0 8" stroke="#d95b16" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17.5 7.5c.8 1.5.8 3.5 0 5M15.5 6c.6 2 .6 6 0 8" stroke="#d95b16" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="10" cy="6.5" r="2.7" fill="#5dc928" stroke="#1d6e18" strokeWidth="1.1" />
      <path
        d="M6.2 15.2c0-2.6 1.7-4.7 3.8-4.7s3.8 2.1 3.8 4.7c0 .8-.5 1.3-1.3 1.3H7.5c-.8 0-1.3-.5-1.3-1.3z"
        fill="#5dc928"
        stroke="#1d6e18"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function InternetExplorerIcon({ size = 42, className }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const eGrad = `ie-e-${uid}`;
  const glossGrad = `ie-gloss-${uid}`;
  const ringGrad = `ie-ring-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={eGrad} cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#94f1ff" />
          <stop offset="38%" stopColor="#2c9bf0" />
          <stop offset="78%" stopColor="#1261b8" />
          <stop offset="100%" stopColor="#09387a" />
        </radialGradient>
        <linearGradient id={glossGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={ringGrad} x1="6" y1="38" x2="42" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d98b00" />
          <stop offset="35%" stopColor="#ffd740" />
          <stop offset="62%" stopColor="#fff39e" />
          <stop offset="100%" stopColor="#e89c00" />
        </linearGradient>
      </defs>

      {/* Back half of golden orbital ring */}
      <path
        d="M35.5 9.2C40.8 7.5 43.2 10.2 39.2 16.5C34.5 23.8 21.8 34.4 12.2 38.6C6.4 41.1 4.2 38.6 7.8 32.6"
        stroke={`url(#${ringGrad})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Iconic glossy blue lowercase 'e' */}
      <path
        d="M39.8 25.8c0.15-0.85 0.2-1.75 0.2-2.65C40 14.3 33.1 8 24.1 8 15 8 8 14.7 8 23.9c0 9.3 6.9 16.1 16.4 16.1 6.7 0 12.1-3.3 14.5-8.7h-8.1c-1.3 1.7-3.5 2.7-6.3 2.7-4.5 0-7.7-2.7-8.4-6.9h23.7v-1.3zm-23.5-4.3c0.9-4.1 3.9-6.6 7.9-6.6 4.1 0 7 2.5 7.6 6.6H16.3z"
        fill={`url(#${eGrad})`}
        stroke="#0a4082"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Aero top glass highlight on the 'e' */}
      <path
        d="M12.2 18.2c2.2-5.4 6.7-8.2 11.9-8.2 5.3 0 9.6 2.7 11.6 7.5-3.4-2.1-7.4-3.1-11.6-3.1-4.5 0-8.6 1.2-11.9 3.8z"
        fill={`url(#${glossGrad})`}
      />

      {/* Front sweeping golden orbital swoosh */}
      <path
        d="M11.6 37.9C6.2 40.3 4.8 36.6 9.8 29.8c4.5-6.1 15.2-15.4 23.4-19.6 4.7-2.4 7.7-2 6.8 1.2"
        stroke={`url(#${ringGrad})`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M10.8 37.2C6.8 38.9 5.9 36.1 10.2 30.2c4.4-6 14.7-14.9 22.8-19.1"
        stroke="#fffbe0"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function RecycleBinIcon({
  size = 42,
  full = true,
  className,
}: {
  size?: number;
  full?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const backGrad = `rb-back-${uid}`;
  const baseGrad = `rb-base-${uid}`;
  const frontGrad = `rb-front-${uid}`;
  const sheenGrad = `rb-sheen-${uid}`;
  const paperLight = `rb-paper-l-${uid}`;
  const paperMid = `rb-paper-m-${uid}`;
  const clipBody = `rb-clip-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={backGrad} x1="9" y1="12" x2="39" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8f0ff" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#8ec2e8" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#5893c2" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={baseGrad} x1="13" y1="36" x2="35" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bfe3fa" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#6ea6d1" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4375a1" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={frontGrad} x1="9" y1="15" x2="39" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={full ? "0.52" : "0.68"} />
          <stop offset="28%" stopColor="#cdeaff" stopOpacity={full ? "0.24" : "0.4"} />
          <stop offset="68%" stopColor="#7db8e6" stopOpacity={full ? "0.32" : "0.46"} />
          <stop offset="100%" stopColor="#e6f6ff" stopOpacity={full ? "0.55" : "0.66"} />
        </linearGradient>
        <linearGradient id={sheenGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={paperLight} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="62%" stopColor="#eaf3fb" />
          <stop offset="100%" stopColor="#bfd4e8" />
        </linearGradient>
        <linearGradient id={paperMid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5faff" />
          <stop offset="55%" stopColor="#d5e5f4" />
          <stop offset="100%" stopColor="#9ebad6" />
        </linearGradient>
        <clipPath id={clipBody}>
          <path d="M9.5 12.5 L13.8 39.6 A10.2 3.3 0 0 0 34.2 39.6 L38.5 12.5 A14.5 4.4 0 0 1 9.5 12.5 Z" />
        </clipPath>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="24" cy="42.8" rx="12.2" ry="2.5" fill="#071e38" fillOpacity="0.34" />

      {/* Back glass interior */}
      <ellipse cx="24" cy="12.5" rx="14.5" ry="4.4" fill="#c7e6fb" fillOpacity="0.58" />
      <path
        d="M9.5 12.5 L13.8 39.6 A10.2 3.3 0 0 0 34.2 39.6 L38.5 12.5 Z"
        fill={`url(#${backGrad})`}
      />

      {/* Thick beveled glass base */}
      <ellipse cx="24" cy="39.6" rx="10.2" ry="3.3" fill={`url(#${baseGrad})`} stroke="#4c7fa8" strokeWidth="1" />
      <ellipse cx="24" cy="38.5" rx="8.6" ry="2.2" fill="#e6f6ff" fillOpacity="0.45" />

      {/* Back rim arc (behind papers) */}
      <path
        d="M9.5 12.5 A14.5 4.4 0 0 1 38.5 12.5"
        stroke="#e8f7ff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 12.5 A14.5 4.4 0 0 1 38.5 12.5"
        stroke="#578db8"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Crumpled papers when full */}
      {full && (
        <g>
          {/* Left crumpled paper ball peeking above rim */}
          <path
            d="M12.5 15.2 L12.2 10.6 L15.6 7.8 L19.8 8.6 L22.4 6.8 L25.2 9.4 L24.5 15.5 L17.4 17.6 Z"
            fill={`url(#${paperLight})`}
            stroke="#7ca0c2"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          <path
            d="M15.6 7.8 L18.2 12.2 L22.4 6.8 M18.2 12.2 L14.5 14.2"
            stroke="#a8c3dd"
            strokeWidth="0.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right folded document peeking above rim */}
          <path
            d="M21.8 14.8 L24.6 6.2 L32.8 7.5 L35.6 11.4 L34.2 16.4 L26.5 17.8 Z"
            fill={`url(#${paperLight})`}
            stroke="#7399bc"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          <path
            d="M26.2 9.6 L31.6 10.4 M25.6 12.1 L31.2 12.9 M24.6 6.2 L28.4 13.8 L34.8 11.8"
            stroke="#9ab9d6"
            strokeWidth="0.85"
            strokeLinecap="round"
          />

          {/* Papers sitting inside the translucent glass body */}
          <g clipPath={`url(#${clipBody})`}>
            <path
              d="M11.8 16.5 L18.6 13.8 L26.5 16.2 L33.8 14.5 L35.2 26.8 L28.4 33.6 L19.2 34.4 L13.4 27.6 Z"
              fill={`url(#${paperMid})`}
              stroke="#7fa4c7"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M14.2 23.4 L21.4 19.2 L28.8 24.6 L33.4 20.5 L32.2 35.8 L22.8 38.6 L15.4 34.8 Z"
              fill={`url(#${paperLight})`}
              stroke="#89accb"
              strokeWidth="0.85"
              strokeLinejoin="round"
            />
            <path
              d="M18.6 18.2 L22.6 25.4 L28.4 22.8 M17.5 29.2 L24.2 26.8 L29.6 32.4"
              stroke="#9dbbd8"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}

      {/* Front translucent Aero glass body */}
      <path
        d="M9.5 12.5 L13.8 39.6 A10.2 3.3 0 0 0 34.2 39.6 L38.5 12.5 A14.5 4.4 0 0 1 9.5 12.5 Z"
        fill={`url(#${frontGrad})`}
      />

      {/* Curved glass specular highlights */}
      <path d="M12.2 15.8 L15.6 39.4 L20.2 40.5 L17.6 16.7 Z" fill={`url(#${sheenGrad})`} />
      <path d="M34.4 15.4 L31.3 39.4 L33.1 38.8 L36.4 14.7 Z" fill="#ffffff" fillOpacity="0.44" />
      {!full && (
        <path
          d="M18.4 16.8 L20.4 38.4 M29.6 16.8 L27.6 38.4"
          stroke="#ffffff"
          strokeOpacity="0.34"
          strokeWidth="1"
          strokeLinecap="round"
        />
      )}

      {/* Bottom glass refraction rim */}
      <path
        d="M14.5 39.2 A9.8 3 0 0 0 33.5 39.2"
        stroke="#ffffff"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Crisp outer glass contour */}
      <path
        d="M9.5 12.5 L13.8 39.6 A10.2 3.3 0 0 0 34.2 39.6 L38.5 12.5"
        stroke="#467aa6"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Front glossy top rim */}
      <path
        d="M9.5 12.5 A14.5 4.4 0 0 0 38.5 12.5"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9.5 12.5 A14.5 4.4 0 0 0 38.5 12.5"
        stroke="#5288b5"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DynamicRecycleBinIcon({ size, className }: IconProps) {
  const isFull = useWindowStore((s) => s.recycleBinItems.length > 0);
  return <RecycleBinIcon size={size} full={isFull} className={className} />;
}

export function RecycleFileIcon({ kind, size = 18 }: { kind: RecycleFileKind; size?: number }) {
  switch (kind) {
    case "zip":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l1.6 2h8.4A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-11z"
            fill="#ffd666"
            stroke="#b57d14"
            strokeWidth="1.2"
          />
          <rect x="10.5" y="7" width="3" height="12" fill="#8b6b23" fillOpacity="0.35" />
          <path d="M12 8v10" stroke="#5d420d" strokeWidth="1.5" strokeDasharray="1.6 1.6" />
        </svg>
      );
    case "exe":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#f3f8ff" stroke="#4272a3" strokeWidth="1.3" />
          <rect x="3" y="4" width="18" height="4.5" rx="1.5" fill="#2c82cf" />
          <circle cx="12" cy="14" r="3" fill="#59b4ff" stroke="#1b5994" strokeWidth="1.1" />
        </svg>
      );
    case "audio":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#ffffff" stroke="#4d79a6" strokeWidth="1.2" />
          <path d="M10.5 15.5V9.2l5.5-1.2v6.2" stroke="#1d74c7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.2" cy="15.8" r="1.8" fill="#1d74c7" />
          <circle cx="14.7" cy="14.5" r="1.8" fill="#1d74c7" />
        </svg>
      );
    case "html":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#ffffff" stroke="#4e7ca8" strokeWidth="1.2" />
          <circle cx="12" cy="12.5" r="4.5" fill="#52b2ff" stroke="#185c9e" strokeWidth="1.1" />
          <path d="M7.5 12.5h9M12 8c1.5 1.4 1.5 7.6 0 9" stroke="#ffffff" strokeWidth="1" />
        </svg>
      );
    case "code":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#ffffff" stroke="#4e7ca8" strokeWidth="1.2" />
          <path d="M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5" stroke="#d95f18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "doc":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#ffffff" stroke="#4672a1" strokeWidth="1.2" />
          <rect x="4" y="3" width="5.5" height="18" rx="1.5" fill="#2b6cb0" />
          <path d="M11.5 8.5h6M11.5 12h6M11.5 15.5h4.5" stroke="#7ea2c7" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "text":
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" fill="#ffffff" stroke="#5c7fa3" strokeWidth="1.2" />
          <path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h6" stroke="#7da1c4" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ActionFlagIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 3v14" stroke="#eaf6ff" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M5.5 4c2.6-1.2 5.2 1.2 8.8 0v6.6c-3.6 1.2-6.2-1.2-8.8 0V4z"
        fill="#f2f9ff"
        stroke="#174470"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function AppIcon({ id, size = 38, className }: { id: AppId; size?: number; className?: string }) {
  switch (id) {
    case "about":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="monScreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#72e0ff" />
              <stop offset="55%" stopColor="#1b75d0" />
              <stop offset="100%" stopColor="#0f3c78" />
            </linearGradient>
          </defs>
          <rect x="6" y="7" width="36" height="25" rx="3" fill="#2d3b4d" stroke="#b9d6ef" strokeWidth="1.6" />
          <rect x="9" y="10" width="30" height="19" rx="1.5" fill="url(#monScreen)" />
          <path d="M9 10h30v8c-9 3-20 3-30 0v-8z" fill="#ffffff" fillOpacity="0.24" />
          <path d="M19 32h10l2 6H17l2-6z" fill="#9fb6cc" stroke="#53687e" strokeWidth="1.2" />
          <rect x="14" y="38" width="20" height="3.5" rx="1.5" fill="#d5e4f2" stroke="#5a6f85" strokeWidth="1.2" />
        </svg>
      );

    case "projects":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="folderBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe587" />
              <stop offset="100%" stopColor="#e5a928" />
            </linearGradient>
            <linearGradient id="folderFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff2b2" />
              <stop offset="40%" stopColor="#ffd25a" />
              <stop offset="100%" stopColor="#dfa01c" />
            </linearGradient>
          </defs>
          <path
            d="M5 13a3 3 0 0 1 3-3h10.5l3.5 4H40a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V13z"
            fill="url(#folderBack)"
            stroke="#b57d14"
            strokeWidth="1.4"
          />
          <rect x="9" y="15" width="30" height="10" rx="1.5" fill="#ffffff" fillOpacity="0.88" />
          <path
            d="M4.5 19.5A2.5 2.5 0 0 1 7 17h34a2.5 2.5 0 0 1 2.46 2.94l-2.5 18A2.5 2.5 0 0 1 38.5 40h-29a2.5 2.5 0 0 1-2.46-2.06l-2.5-18z"
            fill="url(#folderFront)"
            stroke="#b57d14"
            strokeWidth="1.4"
          />
          <path d="M7 18.5h34v5H7v-5z" fill="#ffffff" fillOpacity="0.35" />
        </svg>
      );

    case "photos":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="photoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3fa9f5" />
              <stop offset="100%" stopColor="#bceaff" />
            </linearGradient>
            <linearGradient id="photoHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8ce24b" />
              <stop offset="100%" stopColor="#2a8a27" />
            </linearGradient>
            <radialGradient id="playBadge" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#9bf2ff" />
              <stop offset="50%" stopColor="#1b83d8" />
              <stop offset="100%" stopColor="#093f7a" />
            </radialGradient>
          </defs>
          <rect
            x="8"
            y="8"
            width="32"
            height="27"
            rx="3"
            fill="#ffffff"
            stroke="#597fa3"
            strokeWidth="1.5"
          />
          <rect x="11" y="11" width="26" height="19" rx="1.5" fill="url(#photoSky)" />
          <circle cx="31" cy="16" r="2.8" fill="#fff7b2" />
          <path d="M11 26.5Q18.5 19 25 24T37 22.5V30H11V26.5Z" fill="url(#photoHill)" />
          <path d="M11 11h26v6c-8 2.5-18 2.5-26 0v-6z" fill="#ffffff" fillOpacity="0.28" />
          <circle cx="35" cy="35" r="8.5" fill="url(#playBadge)" stroke="#d9f4ff" strokeWidth="1.4" />
          <path d="M32.8 31.3l6.2 3.7-6.2 3.7v-7.4z" fill="#ffffff" />
        </svg>
      );

    case "skills":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gearBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a9e6ff" />
              <stop offset="50%" stopColor="#2e89d6" />
              <stop offset="100%" stopColor="#124a84" />
            </linearGradient>
          </defs>
          <rect x="6" y="7" width="36" height="34" rx="5" fill="#eef6fc" stroke="#5b8db8" strokeWidth="1.5" />
          <rect x="6" y="7" width="36" height="10" rx="5" fill="url(#gearBlue)" />
          <circle cx="24" cy="28" r="8.5" fill="url(#gearBlue)" stroke="#0f4173" strokeWidth="1.4" />
          <circle cx="24" cy="28" r="3.5" fill="#eef6fc" />
          <rect x="22.3" y="17" width="3.4" height="4" rx="1" fill="#1d6db5" />
          <rect x="22.3" y="35" width="3.4" height="4" rx="1" fill="#1d6db5" />
          <rect x="13" y="26.3" width="4" height="3.4" rx="1" fill="#1d6db5" />
          <rect x="31" y="26.3" width="4" height="3.4" rx="1" fill="#1d6db5" />
        </svg>
      );

    case "contact":
      return <MsnMessengerIcon size={size} className={className} />;

    case "readme":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="6" width="30" height="36" rx="2.5" fill="#ffffff" stroke="#5c7fa3" strokeWidth="1.5" />
          <rect x="9" y="6" width="30" height="8" rx="2" fill="#3a92d6" />
          <line x1="14" y1="20" x2="34" y2="20" stroke="#7da1c4" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="26" x2="34" y2="26" stroke="#7da1c4" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="32" x2="27" y2="32" stroke="#7da1c4" strokeWidth="2" strokeLinecap="round" />
          <circle cx="15" cy="10" r="1.4" fill="#d9f0ff" />
          <circle cx="20" cy="10" r="1.4" fill="#d9f0ff" />
          <circle cx="25" cy="10" r="1.4" fill="#d9f0ff" />
        </svg>
      );

    case "minesweeper":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mineTile" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9de6ff" />
              <stop offset="50%" stopColor="#2f8ae0" />
              <stop offset="100%" stopColor="#0f478a" />
            </linearGradient>
            <radialGradient id="mineSphere" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#7b93ab" />
              <stop offset="45%" stopColor="#263547" />
              <stop offset="100%" stopColor="#0b131e" />
            </radialGradient>
          </defs>
          <rect x="6" y="6" width="36" height="36" rx="6" fill="url(#mineTile)" stroke="#d9f3ff" strokeWidth="1.5" />
          <path d="M8 8h32v11c-10 4-22 4-32 0V8z" fill="#ffffff" fillOpacity="0.28" />
          <line x1="24" y1="11" x2="24" y2="37" stroke="#0d1826" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="11" y1="24" x2="37" y2="24" stroke="#0d1826" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="15" y1="15" x2="33" y2="33" stroke="#0d1826" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="33" y1="15" x2="15" y2="33" stroke="#0d1826" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="9.5" fill="url(#mineSphere)" stroke="#070e18" strokeWidth="1.2" />
          <circle cx="20.8" cy="20.6" r="2.6" fill="#ffffff" fillOpacity="0.85" />
        </svg>
      );

    case "browser":
      return <InternetExplorerIcon size={size} className={className} />;

    case "memoryGame":
      return <PurblePairsIcon size={size} className={className} />;

    case "calculator":
      return <CalculatorIcon size={size} className={className} />;

    case "computer":
      return <MyComputerIcon size={size} className={className} />;

    case "recycleBin":
      return <DynamicRecycleBinIcon size={size} className={className} />;
  }
}
