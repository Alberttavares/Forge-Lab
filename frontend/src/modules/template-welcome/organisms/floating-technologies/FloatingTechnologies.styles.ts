"use client";

import styled from "styled-components";

export const ConstellationLayer = styled.aside`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(96vw, 88rem);
  pointer-events: none;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    top: 0;
    bottom: 0;
    width: min(96vw, 56rem);
  }

  @media (max-width: 640px) {
    top: 0;
    bottom: 0;
    width: min(96vw, 28rem);
  }
`;
