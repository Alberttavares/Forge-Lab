"use client";

import styled from "styled-components";

export const BannerContainer = styled.aside`
  position: fixed;
  right: ${({ theme }) => theme.spacing.md};
  bottom: ${({ theme }) => theme.spacing.md};
  z-index: 35;
  width: min(calc(100% - 2rem), 22.5rem);
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.lg};
  background-color: rgba(255, 255, 255, 0.86);
  background-image: ${({ theme }) => theme.colors.glassSheen};
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  box-shadow: ${({ theme }) => theme.shadows.glass};
  backdrop-filter: blur(20px) saturate(160%);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    left: 0;
    right: 0;
    margin-inline: auto;
    bottom: ${({ theme }) => theme.spacing.sm};
    width: calc(100% - 1.5rem);
  }
`;

export const BannerMessage = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const BannerActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;
