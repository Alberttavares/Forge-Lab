"use client";

import {
  FooterArtworkContainer,
  FooterArtworkSvg,
} from "./FooterCanvasArtwork.styles";

export function FooterCanvasArtwork() {
  return (
    <FooterArtworkContainer aria-hidden="true">
      <FooterArtworkSvg
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id="footer-ribbon-slate"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="15%"
          >
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
            <stop offset="52%" stopColor="#475569" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient
            id="footer-ribbon-mist"
            x1="85%"
            y1="100%"
            x2="10%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.58" />
          </linearGradient>

          <radialGradient id="footer-orb-light" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="footer-orb-slate" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
            <stop offset="58%" stopColor="#334155" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse
          cx="1040"
          cy="148"
          rx="360"
          ry="120"
          fill="url(#footer-orb-light)"
        />
        <ellipse
          cx="390"
          cy="160"
          rx="340"
          ry="118"
          fill="url(#footer-orb-slate)"
        />

        <path
          d="M-60,64 C210,165 520,76 840,148 C1120,210 1320,104 1520,168 L1520,240 L-60,240 Z"
          fill="url(#footer-ribbon-slate)"
        />
        <path
          d="M-80,188 C180,98 480,192 780,106 C1060,26 1280,144 1520,74 L1520,240 L-80,240 Z"
          fill="url(#footer-ribbon-mist)"
        />
        <path
          d="M-40,136 C260,188 580,82 880,150 C1140,208 1330,118 1500,152"
          fill="none"
          stroke="rgba(15, 23, 42, 0.14)"
          strokeWidth="1.25"
        />
        <path
          d="M120,210 C410,112 720,174 1020,86 C1230,24 1370,96 1500,66"
          fill="none"
          stroke="rgba(255, 255, 255, 0.65)"
          strokeWidth="1.25"
        />
      </FooterArtworkSvg>
    </FooterArtworkContainer>
  );
}
