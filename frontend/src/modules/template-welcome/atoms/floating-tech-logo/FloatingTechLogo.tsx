"use client";

import { useMemo, type ReactNode } from "react";
import type { OrbitStop, TechnologyPosition } from "../../types/welcome.types";
import {
  createFloatOrbit,
  FloatingTechLogoSvg,
} from "./FloatingTechLogo.styles";

interface FloatingTechLogoProps {
  label: string;
  viewBox: string;
  desktop: TechnologyPosition;
  tablet: TechnologyPosition;
  mobile: TechnologyPosition;
  animationDuration: string;
  animationDelay: string;
  orbitStops: readonly OrbitStop[];
  children: ReactNode;
}

export function FloatingTechLogo({
  label,
  viewBox,
  desktop,
  tablet,
  mobile,
  animationDuration,
  animationDelay,
  orbitStops,
  children,
}: FloatingTechLogoProps) {
  const animation = useMemo(() => createFloatOrbit(orbitStops), [orbitStops]);

  return (
    <FloatingTechLogoSvg
      $desktop={desktop}
      $tablet={tablet}
      $mobile={mobile}
      $animation={animation}
      $animationDuration={animationDuration}
      $animationDelay={animationDelay}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={label}
    >
      {children}
    </FloatingTechLogoSvg>
  );
}
