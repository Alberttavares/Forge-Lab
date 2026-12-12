"use client";

import styled from "styled-components";

export const FooterScene = styled.div`
  position: relative;
  width: 100%;
  padding-bottom: 5.25rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding-bottom: 4rem;
  }
`;

export const FooterWrapper = styled.footer`
  position: relative;
  z-index: 2;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.glassBg};
  background-image: ${({ theme }) => theme.colors.glassSheen};
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: min(86%, 68rem);
    height: 1px;
    background: ${({ theme }) => theme.colors.glassHighlight};
    pointer-events: none;
    z-index: 3;
  }
`;

export const FooterInner = styled.div`
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.md}`};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.xs};
  }
`;

export const FooterAuthor = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.medium};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const FooterLinks = styled.nav`
  display: flex;  
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.lg};
`;
