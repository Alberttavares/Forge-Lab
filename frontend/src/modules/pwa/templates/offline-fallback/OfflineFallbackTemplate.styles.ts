"use client";

import styled from "styled-components";

export const OfflineShell = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const OfflineMain = styled.main`
  flex: 1;
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: ${({ theme }) => `7rem ${theme.spacing.lg} ${theme.spacing.xxl}`};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
