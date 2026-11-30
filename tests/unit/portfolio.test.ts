import { render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import HomePage from "../../src/app/page";
import { Footer } from "../../src/components/Shell";
import { caseStudies, featuredCaseStudies, getCaseStudy } from "../../src/data/caseStudies";
import { links } from "../../src/data/links";
import { profile } from "../../src/data/profile";

describe("Portfolio data and indexing", () => {
  it("validates external profile URLs", () => {
    const profileUrls = [
      links.github,
      links.huggingFace,
      links.kaggle,
      links.pypi,
      links.linkedin,
      links.figma,
      links.x,
    ];

    for (const url of profileUrls) {
      expect(() => new URL(url)).not.toThrow();
      expect(new URL(url).protocol).toBe("https:");
    }
  });

  it("keeps flagship and legacy indexed case-study routes available", () => {
    expect(featuredCaseStudies).toHaveLength(5);
    for (const slug of [
      "greenpeft",
      "cohere",
      "vlm-hallucination",
      "fall-detection-wearable",
      "shwapno-security-lab",
      "sprint",
      "chestxray-distillation",
      "nirapod",
    ]) {
      expect(getCaseStudy(slug)).toBeDefined();
    }
  });

  it("avoids arbitrary numbering prefixes in titles and principles", () => {
    for (const principle of profile.principles) {
      expect(principle).not.toMatch(/^\d+\s*·/);
    }
    for (const study of caseStudies) {
      expect(study.eyebrow).not.toContain("·");
    }
  });
});

describe("Homepage and Footer UI", () => {
  it("renders concrete hero content without decorative terminal widget", () => {
    render(createElement(HomePage));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Machine learning systems, biomedical data, and full-stack software.",
    );
    expect(screen.queryByPlaceholderText("Type a command...")).not.toBeInTheDocument();
    expect(screen.queryByText(/available@dhaka/i)).not.toBeInTheDocument();
  });

  it("renders actual availability and Cloudflare link in footer", () => {
    render(createElement(Footer));
    expect(screen.getByText(profile.availability)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Protected and accelerated by Cloudflare" }),
    ).toHaveAttribute("href", "https://www.cloudflare.com");
  });
});
