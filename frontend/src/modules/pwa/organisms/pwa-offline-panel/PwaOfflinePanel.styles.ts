"use client";

import styled from "styled-components";

export const OfflinePanelCard = styled.section`
  width: 100%;
  max-width: 34rem;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const OfflineActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;
