"use client";

import {
  HeroBannerContainer,
  HeroCanvasSvg,
} from "./HeroCanvasArtwork.styles";

export function HeroCanvasArtwork() {
  return (
    <HeroBannerContainer aria-hidden="true">
      <HeroCanvasSvg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ribbon-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#334155" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient
            id="ribbon-slate"
            x1="15%"
            y1="100%"
            x2="85%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#94A3B8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.34" />
          </linearGradient>

          <radialGradient id="soft-orb-dark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.26" />
            <stop offset="60%" stopColor="#475569" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="soft-orb-light" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="420" cy="48" rx="340" ry="150" fill="url(#soft-orb-light)" />
        <ellipse cx="920" cy="64" rx="360" ry="145" fill="url(#soft-orb-dark)" />

        <path
          d="M-80,145 C220,10 460,120 760,48 C1040,-18 1240,95 1520,24 L1520,260 L-80,260 Z"
          fill="url(#ribbon-dark)"
        />
        <path
          d="M-60,42 C240,125 490,-12 810,72 C1080,142 1280,18 1510,88 L1510,-20 L-60,-20 Z"
          fill="url(#ribbon-slate)"
        />
        <path
          d="M180,240 C420,90 660,130 910,36 C1130,-48 1310,60 1480,18"
          fill="none"
          stroke="rgba(15, 23, 42, 0.14)"
          strokeWidth="1.25"
        />
        <path
          d="M-40,78 C290,18 520,145 830,68 C1090,4 1270,110 1500,52"
          fill="none"
          stroke="rgba(255, 255, 255, 0.65)"
          strokeWidth="1.25"
        />
      </HeroCanvasSvg>
    </HeroBannerContainer>
  );
}
