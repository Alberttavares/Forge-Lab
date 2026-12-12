"use client";

import type { ReactNode } from "react";
import { FooterIcon, FooterLink } from "./SocialLink.styles";

interface SocialLinkProps {
  href: string;
  label: string;
  viewBox: string;
  iconColor: string;
  children: ReactNode;
}

export function SocialLink({
  href,
  label,
  viewBox,
  iconColor,
  children,
}: SocialLinkProps) {
  return (
    <FooterLink href={href} target="_blank" rel="noopener noreferrer">
      <FooterIcon viewBox={viewBox} fill={iconColor} aria-hidden="true">
        {children}
      </FooterIcon>
      <span>{label}</span>
    </FooterLink>
  );
}
