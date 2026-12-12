"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { StyledButton, type ButtonVariant } from "./Button.styles";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  isLoading = false,
  loadingLabel = "Loading...",
  disabled = false,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton
      type={type}
      $variant={variant}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...rest}
    >
      {isLoading ? loadingLabel : children}
    </StyledButton>
  );
}
