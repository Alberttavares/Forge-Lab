"use client";

import styled from "styled-components";

export const FooterIcon = styled.svg`
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  display: block;
  transition: transform 180ms ease;
`;

export const FooterLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4375rem;
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;
  padding: 0.25rem 0.125rem;
  transition: color 180ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};

    ${FooterIcon} {
      transform: translateY(-1px);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusRing};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`;
