import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import { TemplateWelcomeTemplate } from "./TemplateWelcomeTemplate";

describe("TemplateWelcomeTemplate", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("renders navbar, minimalist welcome panel, floating technologies, and footer", () => {
    render(
      <AppProviders>
        <TemplateWelcomeTemplate />
      </AppProviders>
    );

    expect(
      screen.getByRole("navigation", { name: "Primary navigation" })
    ).toBeInTheDocument();
    expect(screen.getByText("Forge Lab")).toBeInTheDocument();

    const welcomeSection = screen.getByRole("region", {
      name: "Painel de boas-vindas",
    });
    expect(
      within(welcomeSection).getByRole("heading", {
        level: 1,
        name: "Bem-vindo ao meu template",
      })
    ).toBeInTheDocument();
    expect(
      within(welcomeSection).getByText(
        "Uma base sólida para tirar seus próximos projetos do papel."
      )
    ).toBeInTheDocument();
    expect(
      within(welcomeSection).queryByText(/Este repositório foi desenvolvido/i)
    ).not.toBeInTheDocument();
    expect(
      within(welcomeSection).queryByText(/Laravel \+ Next\.js Starter/i)
    ).not.toBeInTheDocument();

    expect(screen.getByText("Albert Tavares")).toBeInTheDocument();

    const githubLink = screen.getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/alberttavares"
    );
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(githubLink.querySelector("svg")).toHaveAttribute("fill", "#000000");

    const linkedinLink = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/albert-tavares"
    );
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(linkedinLink.querySelector("svg")).toHaveAttribute("fill", "#0A66C2");

    expect(screen.getByRole("img", { name: "React" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "PHPUnit" })).toBeInTheDocument();
  });
});
