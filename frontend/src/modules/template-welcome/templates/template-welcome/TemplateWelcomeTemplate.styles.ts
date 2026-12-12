"use client";

import styled from "styled-components";

export const PageShell = styled.div`
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const PageMain = styled.main`
  position: relative;
  z-index: 2;
  flex: 1;
  width: 100%;
  max-width: 88rem;
  margin: 0 auto;
  padding-top: 6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding-top: 5.25rem;
  }
`;

export const WelcomeStage = styled.div`
  position: relative;
  flex: 1;
  width: 100%;
  min-height: 28rem;
  padding: ${({ theme }) => `${theme.spacing.lg} 0`};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    min-height: 32rem;
    padding: ${({ theme }) => `${theme.spacing.xl} 0`};
  }

  @media (max-width: 640px) {
    min-height: 29rem;
    padding: ${({ theme }) => `${theme.spacing.lg} 0`};
  }
`;
