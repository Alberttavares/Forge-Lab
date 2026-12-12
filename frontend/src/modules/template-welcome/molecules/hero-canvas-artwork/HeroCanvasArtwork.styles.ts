"use client";

import styled from "styled-components";

export const HeroBannerContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 0;
  width: 100%;
  height: 15.5rem;
  overflow: hidden;
  pointer-events: none;
  background-color: #eef2f6;
  background-image:
    radial-gradient(
      62% 110% at 24% 20%,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(255, 255, 255, 0) 70%
    ),
    radial-gradient(
      52% 105% at 76% 24%,
      rgba(15, 23, 42, 0.14) 0%,
      rgba(15, 23, 42, 0) 72%
    ),
    radial-gradient(
      48% 90% at 48% 32%,
      rgba(71, 85, 105, 0.18) 0%,
      rgba(71, 85, 105, 0) 72%
    ),
    linear-gradient(135deg, #f8fafc 0%, #e2e8f0 48%, #cbd5e1 100%);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(248, 250, 252, 0) 56%,
      ${({ theme }) => theme.colors.background} 100%
    );
    pointer-events: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    height: 12.5rem;
  }
`;

export const HeroCanvasSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
`;
