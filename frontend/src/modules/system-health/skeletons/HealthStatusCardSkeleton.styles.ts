"use client";

import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% {
    opacity: 0.55;
  }
  50% {
    opacity: 0.9;
  }
  100% {
    opacity: 0.55;
  }
`;

export const SkeletonCard = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};
  display: grid;
  gap: ${({ theme }) => theme.spacing.sm};
`;

interface SkeletonLineProps {
  $width?: string;
  $height?: string;
}

export const SkeletonLine = styled.div<SkeletonLineProps>`
  width: ${({ $width }) => $width ?? "100%"};
  height: ${({ $height }) => $height ?? "0.875rem"};
  border-radius: ${({ theme }) => theme.radii.sm};
  background-color: ${({ theme }) => theme.colors.borderStrong};
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

export const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;
