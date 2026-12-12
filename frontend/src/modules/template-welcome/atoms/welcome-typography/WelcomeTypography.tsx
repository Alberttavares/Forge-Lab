"use client";

import type { ReactNode } from "react";
import {
  WelcomeHeadingText,
  WelcomeSubtitleText,
} from "./WelcomeTypography.styles";

interface TypographyProps {
  children: ReactNode;
}

export function WelcomeHeading({ children }: TypographyProps) {
  return <WelcomeHeadingText>{children}</WelcomeHeadingText>;
}

export function WelcomeSubtitle({ children }: TypographyProps) {
  return <WelcomeSubtitleText>{children}</WelcomeSubtitleText>;
}
