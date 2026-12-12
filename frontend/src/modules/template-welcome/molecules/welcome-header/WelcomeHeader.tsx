"use client";

import {
  WelcomeHeading,
  WelcomeSubtitle,
} from "../../atoms/welcome-typography";
import { WelcomeHeaderContainer } from "./WelcomeHeader.styles";

interface WelcomeHeaderProps {
  title: string;
  subtitle: string;
}

export function WelcomeHeader({ title, subtitle }: WelcomeHeaderProps) {
  return (
    <WelcomeHeaderContainer>
      <WelcomeHeading>{title}</WelcomeHeading>
      <WelcomeSubtitle>{subtitle}</WelcomeSubtitle>
    </WelcomeHeaderContainer>
  );
}
