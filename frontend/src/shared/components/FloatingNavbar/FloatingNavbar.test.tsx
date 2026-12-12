import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppProviders } from "@/app/providers";
import { themeTokens } from "@/styles/theme/tokens";
import { FloatingNavbar } from "./FloatingNavbar";

describe("FloatingNavbar", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("renders project title without legacy API tag and provides external repository link", () => {
    render(
      <AppProviders>
        <FloatingNavbar />
      </AppProviders>
    );

    expect(screen.getByText("Forge Lab")).toBeInTheDocument();
    expect(screen.queryByText(/REST API/i)).not.toBeInTheDocument();

    const repoLink = screen.getByRole("link", { name: "Repository on GitHub" });
    expect(repoLink).toHaveAttribute(
      "href",
      "https://github.com/Alberttavares/Forge-Lab"
    );
    expect(repoLink).toHaveAttribute("target", "_blank");
    expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText("Documentação")).toBeInTheDocument();
  });

  it("applies continuous Squircle clip-path and SVG borders to both navbar and Repository button", () => {
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function (this: HTMLElement) {
        if (this.tagName.toLowerCase() === "a") {
          return {
            width: 112,
            height: 36,
            top: 25,
            left: 928,
            right: 1040,
            bottom: 61,
            x: 928,
            y: 25,
            toJSON: () => ({}),
          };
        }

        return {
          width: 672,
          height: 54,
          top: 16,
          left: 384,
          right: 1056,
          bottom: 70,
          x: 384,
          y: 16,
          toJSON: () => ({}),
        };
      });

    const { container } = render(
      <AppProviders>
        <FloatingNavbar />
      </AppProviders>
    );

    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    const repoLink = screen.getByRole("link", { name: "Repository on GitHub" });

    expect(getComputedStyle(nav).clipPath).toContain("path(");
    expect(getComputedStyle(repoLink).clipPath).toContain("path(");
    const navSvg = container.querySelector("svg[viewBox='0 0 672 54']");
    const repoSvg = container.querySelector("svg[viewBox='0 0 112 36']");
    expect(navSvg).toBeInTheDocument();
    expect(repoSvg).toBeInTheDocument();

    const navBorderPath = navSvg?.querySelector("path");
    const repoBorderPath = repoSvg?.querySelector("path");
    expect(navBorderPath).toBeTruthy();
    expect(repoBorderPath).toBeTruthy();
    expect(getComputedStyle(navBorderPath as Element).stroke).toBe(
      themeTokens.colors.glassBorder
    );
    expect(getComputedStyle(repoBorderPath as Element).stroke).toBe(
      themeTokens.colors.glassActionBorder
    );

    rectSpy.mockRestore();
  });
});
