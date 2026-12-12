"use client";

import styled from "styled-components";

export const WelcomePanelSection = styled.section`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 40rem;
  padding: ${({ theme }) => `0 ${theme.spacing.md}`};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;
