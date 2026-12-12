import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import {
  FLOATING_TECHNOLOGIES_CONFIG,
  FloatingTechnologies,
} from "./FloatingTechnologies";

describe("FloatingTechnologies", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("renders all twelve official technology SVG logos from centralized config with no text labels", () => {
    const { container } = render(
      <AppProviders>
        <FloatingTechnologies />
      </AppProviders>
    );

    expect(FLOATING_TECHNOLOGIES_CONFIG).toHaveLength(12);

    for (const tech of FLOATING_TECHNOLOGIES_CONFIG) {
      expect(screen.getByRole("img", { name: tech.label })).toBeInTheDocument();
      expect(screen.queryByText(tech.label)).not.toBeInTheDocument();
    }

    const svgLogos = container.querySelectorAll("aside svg");
    expect(svgLogos).toHaveLength(FLOATING_TECHNOLOGIES_CONFIG.length);
  });
});
