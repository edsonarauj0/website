"use client";

import type { AppId } from "@/types/window";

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
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cfe3f6" />
            </linearGradient>
          </defs>
          <rect x="5" y="11" width="38" height="26" rx="3" fill="url(#envBody)" stroke="#4c7aa6" strokeWidth="1.5" />
          <path d="M6.5 13l17.5 13.5L41.5 13" stroke="#3c6f9e" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.5 35l11-10.5M41.5 35l-11-10.5" stroke="#85a8ca" strokeWidth="1.4" />
          <circle cx="36" cy="14" r="6" fill="#2ea836" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M33.5 14l1.7 1.8 3.3-3.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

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
  }
}
