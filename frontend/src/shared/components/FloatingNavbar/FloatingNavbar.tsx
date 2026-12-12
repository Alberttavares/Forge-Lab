"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { getSvgPath } from "figma-squircle";
import {
  BrandTitle,
  NavBar,
  NavShadow,
  NavWrapper,
  RepoContent,
  RepoLabel,
  RepoLink,
  SquircleBorderOverlay,
  SquircleBorderPath,
} from "./FloatingNavbar.styles";

const REPOSITORY_URL =
  "https://github.com/Alberttavares/Forge-Lab";

const NAV_SQUIRCLE_RADIUS = 18;
const REPO_SQUIRCLE_RADIUS = 11;
const SQUIRCLE_SMOOTHING = 0.6;

interface Dimensions {
  width: number;
  height: number;
}

interface SquircleGeometry {
  width: number;
  height: number;
  clipPath: string;
  borderPath: string;
}

function useElementDimensions<T extends HTMLElement>(
  ref: RefObject<T | null>
): Dimensions | null {
  const [size, setSize] = useState<Dimensions | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      const nextWidth = Math.round(rect.width);
      const nextHeight = Math.round(rect.height);

      if (nextWidth > 0 && nextHeight > 0) {
        setSize((prev) =>
          prev && prev.width === nextWidth && prev.height === nextHeight
            ? prev
            : { width: nextWidth, height: nextHeight }
        );
      }
    };

    updateSize();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return size;
}

function createSquircleGeometry(
  size: Dimensions | null,
  desiredRadius: number
): SquircleGeometry | null {
  if (!size || size.width < 4 || size.height < 4) {
    return null;
  }

  const radius = Math.min(
    desiredRadius,
    Math.floor(size.width / 2),
    Math.floor(size.height / 2)
  );

  return {
    width: size.width,
    height: size.height,
    clipPath: getSvgPath({
      width: size.width,
      height: size.height,
      cornerRadius: radius,
      cornerSmoothing: SQUIRCLE_SMOOTHING,
      preserveSmoothing: true,
    }),
    borderPath: getSvgPath({
      width: size.width - 1,
      height: size.height - 1,
      cornerRadius: Math.max(0, radius - 0.5),
      cornerSmoothing: SQUIRCLE_SMOOTHING,
      preserveSmoothing: true,
    }),
  };
}

function SquircleBorder({
  geometry,
  tone,
}: {
  geometry: SquircleGeometry | null;
  tone: "nav" | "action";
}) {
  if (!geometry) return null;

  return (
    <SquircleBorderOverlay
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g transform="translate(0.5 0.5)">
        <SquircleBorderPath d={geometry.borderPath} $tone={tone} />
      </g>
    </SquircleBorderOverlay>
  );
}

export function FloatingNavbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const repoRef = useRef<HTMLAnchorElement | null>(null);

  const navSize = useElementDimensions(navRef);
  const repoSize = useElementDimensions(repoRef);

  const navGeometry = useMemo(
    () => createSquircleGeometry(navSize, NAV_SQUIRCLE_RADIUS),
    [navSize]
  );
  const repoGeometry = useMemo(
    () => createSquircleGeometry(repoSize, REPO_SQUIRCLE_RADIUS),
    [repoSize]
  );

  return (
    <NavWrapper>
      <NavShadow aria-hidden="true" />
      <NavBar
        ref={navRef}
        aria-label="Primary navigation"
        $squirclePath={navGeometry?.clipPath ?? null}
      >
        <SquircleBorder geometry={navGeometry} tone="nav" />

        <BrandTitle>Forge Lab</BrandTitle>

        <RepoLink
          ref={repoRef}
          href={REPOSITORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Repository on GitHub"
          $squirclePath={repoGeometry?.clipPath ?? null}
        >
          <SquircleBorder geometry={repoGeometry} tone="action" />
          <RepoContent>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <RepoLabel>Documentação</RepoLabel>
          </RepoContent>
        </RepoLink>
      </NavBar>
    </NavWrapper>
  );
}
