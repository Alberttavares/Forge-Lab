"use client";

import styled, { css } from "styled-components";

interface SquircleSurfaceProps {
  $squirclePath: string | null;
}

export const NavWrapper = styled.header`
  position: fixed;
  top: ${({ theme }) => theme.spacing.md};
  left: 0;
  right: 0;
  margin-inline: auto;
  z-index: 40;
  width: min(calc(100% - 2rem), 42rem);
  pointer-events: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    top: ${({ theme }) => theme.spacing.sm};
    width: calc(100% - 1.5rem);
  }
`;

export const NavShadow = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 1.125rem;
  box-shadow: 0 12px 28px -10px rgba(15, 23, 42, 0.16);
  pointer-events: none;
  z-index: 0;
`;

export const NavBar = styled.nav<SquircleSurfaceProps>`
  position: relative;
  z-index: 1;
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: 0.5625rem ${({ theme }) => theme.spacing.md} 0.5625rem
    ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.glassBg};
  background-image: ${({ theme }) => theme.colors.glassSheen};
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  transition:
    background-color 200ms ease,
    opacity 200ms ease;

  ${({ theme, $squirclePath }) =>
    $squirclePath
      ? css`
          clip-path: path("${$squirclePath}");
          border-radius: 0;
          border: none;
        `
      : css`
          border-radius: 1.125rem;
          border: 1px solid ${theme.colors.glassBorder};
        `}

  &::before,
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 82%;
    height: 1px;
    background: ${({ theme }) => theme.colors.glassHighlight};
    pointer-events: none;
    z-index: 2;
  }

  &::before {
    top: 0;
  }

  &::after {
    bottom: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 0.5rem ${({ theme }) => theme.spacing.sm} 0.5rem
      ${({ theme }) => theme.spacing.md};
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

export const SquircleBorderOverlay = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
`;

export const SquircleBorderPath = styled.path<{ $tone: "nav" | "action" }>`
  fill: none;
  stroke: ${({ theme, $tone }) =>
    $tone === "action"
      ? theme.colors.glassActionBorder
      : theme.colors.glassBorder};
  stroke-width: 1;
  transition: stroke 180ms ease;
`;

export const BrandTitle = styled.span`
  position: relative;
  z-index: 2;
  font-family: ${({ theme }) => theme.typography.fontFamilySans};
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.glassText};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`;

export const RepoLink = styled.a<SquircleSurfaceProps>`
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  min-height: 2.25rem;
  padding: 0.375rem 0.875rem;
  background-color: ${({ theme }) => theme.colors.glassActionBg};
  color: ${({ theme }) => theme.colors.glassText};
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  letter-spacing: -0.005em;
  white-space: nowrap;
  flex-shrink: 0;
  touch-action: manipulation;
  transition:
    background-color 180ms ease,
    transform 120ms ease;

  ${({ theme, $squirclePath }) =>
    $squirclePath
      ? css`
          clip-path: path("${$squirclePath}");
          border-radius: 0;
          border: none;
        `
      : css`
          border-radius: 0.6875rem;
          border: 1px solid ${theme.colors.glassActionBorder};
        `}

  &:hover {
    background-color: ${({ theme }) => theme.colors.glassActionBgHover};
    border-color: ${({ theme }) => theme.colors.glassActionBorderHover};

    ${SquircleBorderPath} {
      stroke: ${({ theme }) => theme.colors.glassActionBorderHover};
    }
  }

  &:active {
    transform: translateY(1px);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
  }
`;

export const RepoContent = styled.span`
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const RepoLabel = styled.span`
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: none;
  }
`;
