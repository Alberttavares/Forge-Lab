"use client";

import styled, { css, keyframes } from "styled-components";
import type { OrbitStop, TechnologyPosition } from "../../types/welcome.types";

export const createFloatOrbit = (stops: readonly OrbitStop[]) => keyframes`
  ${stops
    .map(
      ([percent, xPx, yPx, rotateDeg]) => `
        ${percent}% {
          transform: translate3d(${xPx}px, ${yPx}px, 0) rotate(${rotateDeg}deg);
        }
      `
    )
    .join("")}
`;

const formatPositionCss = (position: TechnologyPosition) => css`
  top: ${position.top ?? "auto"};
  right: ${position.right ?? "auto"};
  bottom: ${position.bottom ?? "auto"};
  left: ${position.left ?? "auto"};
  width: ${position.width};
  height: ${position.height ?? position.width};
`;

interface FloatingTechLogoSvgProps {
  $desktop: TechnologyPosition;
  $tablet: TechnologyPosition;
  $mobile: TechnologyPosition;
  $animation: ReturnType<typeof keyframes>;
  $animationDuration: string;
  $animationDelay: string;
}

export const FloatingTechLogoSvg = styled.svg<FloatingTechLogoSvgProps>`
  position: absolute;
  display: block;
  overflow: visible;
  pointer-events: none;
  will-change: transform;
  animation: ${({ $animation }) => $animation}
    ${({ $animationDuration }) => $animationDuration} ease-in-out
    ${({ $animationDelay }) => $animationDelay} infinite;

  ${({ $desktop }) => formatPositionCss($desktop)}

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    ${({ $tablet }) => formatPositionCss($tablet)}
  }

  @media (max-width: 640px) {
    ${({ $mobile }) => formatPositionCss($mobile)}
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
