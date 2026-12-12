"use client";

import styled, { css } from "styled-components";

export type FeedbackTone = "neutral" | "success" | "error" | "warning" | "info";

interface ContainerProps {
  $tone: FeedbackTone;
}

export const FeedbackContainer = styled.div<ContainerProps>`
  border-radius: ${({ theme }) => theme.radii.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  ${({ theme, $tone }) => {
    switch ($tone) {
      case "success":
        return css`
          background-color: ${theme.colors.successBg};
          border-color: ${theme.colors.successBorder};
          color: ${theme.colors.successText};
        `;
      case "error":
        return css`
          background-color: ${theme.colors.errorBg};
          border-color: ${theme.colors.errorBorder};
          color: ${theme.colors.errorText};
        `;
      case "warning":
        return css`
          background-color: ${theme.colors.warningBg};
          border-color: ${theme.colors.warningBorder};
          color: ${theme.colors.warningText};
        `;
      case "info":
        return css`
          background-color: ${theme.colors.infoBg};
          border-color: ${theme.colors.infoBorder};
          color: ${theme.colors.infoText};
        `;
      default:
        return css`
          background-color: ${theme.colors.surfaceMuted};
          border-color: ${theme.colors.border};
          color: ${theme.colors.textSecondary};
        `;
    }
  }}
`;

export const FeedbackHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const IconSlot = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 0.125rem;
`;

export const FeedbackBody = styled.div`
  min-width: 0;
  flex: 1;
`;

export const FeedbackTitle = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.xxs};
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const FeedbackDescription = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
  overflow-wrap: anywhere;
`;

export const ValidationList = styled.ul`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  padding-left: ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  display: grid;
  gap: ${({ theme }) => theme.spacing.xxs};
`;

export const ActionSlot = styled.div`
  margin-top: ${({ theme }) => theme.spacing.xs};
`;
