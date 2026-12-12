"use client";

import styled from "styled-components";

export const WelcomeHeadingText = styled.h1`
  margin: 0;
  font-size: clamp(2.125rem, 5vw, 3.625rem);
  font-weight: ${({ theme }) => theme.typography.fontWeights.bold};
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-align: center;
  text-wrap: balance;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const WelcomeSubtitleText = styled.p`
  margin: 0;
  max-width: 34rem;
  font-size: clamp(1.0625rem, 1.8vw, 1.3125rem);
  font-weight: ${({ theme }) => theme.typography.fontWeights.regular};
  line-height: 1.5;
  letter-spacing: -0.01em;
  text-align: center;
  text-wrap: balance;
  color: ${({ theme }) => theme.colors.textMuted};
`;
