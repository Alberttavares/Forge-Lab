"use client";

import styled from "styled-components";

export const FooterArtworkContainer = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  background-color: #eef2f6;
  background-image:
    radial-gradient(
      58% 95% at 22% 82%,
      rgba(71, 85, 105, 0.16) 0%,
      rgba(71, 85, 105, 0) 72%
    ),
    radial-gradient(
      64% 110% at 78% 76%,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(255, 255, 255, 0) 70%
    ),
    radial-gradient(
      46% 90% at 50% 62%,
      rgba(15, 23, 42, 0.12) 0%,
      rgba(15, 23, 42, 0) 74%
    ),
    linear-gradient(180deg, #f8fafc 0%, #e9eef4 48%, #d4dde7 100%);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.colors.background} 0%,
      rgba(248, 250, 252, 0.45) 18%,
      rgba(248, 250, 252, 0) 42%
    );
    z-index: 1;
    pointer-events: none;
  }
`;

export const FooterArtworkSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
`;
