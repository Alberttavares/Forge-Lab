import type { ReactNode } from "react";

export type OrbitStop = readonly [
  percent: number,
  xPx: number,
  yPx: number,
  rotateDeg: number,
];

export interface TechnologyPosition {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  width: string;
  height?: string;
}

export interface FloatingTechnologyConfig {
  id: string;
  label: string;
  viewBox: string;
  renderSvgContent: () => ReactNode;
  animationDuration: string;
  animationDelay: string;
  orbitStops: readonly OrbitStop[];
  desktop: TechnologyPosition;
  tablet: TechnologyPosition;
  mobile: TechnologyPosition;
}
