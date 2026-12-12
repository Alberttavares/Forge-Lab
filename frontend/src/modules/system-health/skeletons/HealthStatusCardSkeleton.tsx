"use client";

import {
  SkeletonCard,
  SkeletonGrid,
  SkeletonLine,
} from "./HealthStatusCardSkeleton.styles";

export function HealthStatusCardSkeleton() {
  return (
    <SkeletonCard aria-label="Loading health status" role="status">
      <SkeletonLine $width="40%" $height="1rem" />
      <SkeletonGrid>
        <SkeletonLine $width="80%" />
        <SkeletonLine $width="65%" />
        <SkeletonLine $width="70%" />
        <SkeletonLine $width="85%" />
      </SkeletonGrid>
    </SkeletonCard>
  );
}
