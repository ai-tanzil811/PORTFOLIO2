import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage loads with SEO, accessibility, and new UI intact", async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: Error[] = [];
  const insecureAssetRequests: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error));
  page.on("request", (request) => {
    const assetTypes = new Set([
      "document",
      "stylesheet",
      "script",
      "image",
      "font",
      "media",
    ]);
    const url = new URL(request.url());
    if (
      assetTypes.has(request.resourceType()) &&
      url.protocol === "http:" &&
      url.hostname !== "127.0.0.1" &&
      url.hostname !== "localhost"
    ) {
      insecureAssetRequests.push(request.url());
    }
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  await expect(page).toHaveTitle(/Ashraful Islam Tanzil/);

  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  expect(description).not.toBeNull();
  expect(description!.length).toBeGreaterThan(25);
  expect(description!.length).toBeLessThan(165);

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://aitanzil.me/",
  );
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Protected and accelerated by Cloudflare" }),
  ).toHaveAttribute("href", "https://www.cloudflare.com");

  const structuredData = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(structuredData).not.toBeNull();
  const person = JSON.parse(structuredData!);
  expect(person["@type"]).toBe("Person");
  expect(person.name).toBe("Ashraful Islam Tanzil");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText(
    "AI/ML pipelines and full-stack software.",
  );
  await expect(page.locator("footer")).toContainText(
    "Open to AI/ML Engineer, Research Engineer, and Full-Stack roles.",
  );

  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(insecureAssetRequests).toEqual([]);

  const accessibility = await new AxeBuilder({ page }).analyze();
  const criticalViolations = accessibility.violations.filter(
    (violation) => violation.impact === "critical",
  );
  expect(criticalViolations).toEqual([]);
});

test("all indexed and new routes return 200 with canonical URLs", async ({ page }) => {
  const routes = [
    ["/cv/", "https://aitanzil.me/cv/"],
    ["/work/greenpeft/", "https://aitanzil.me/work/greenpeft/"],
    ["/work/cohere/", "https://aitanzil.me/work/cohere/"],
    ["/work/vlm-hallucination/", "https://aitanzil.me/work/vlm-hallucination/"],
    ["/work/fall-detection-wearable/", "https://aitanzil.me/work/fall-detection-wearable/"],
    ["/work/shwapno-security-lab/", "https://aitanzil.me/work/shwapno-security-lab/"],
    ["/work/chestxray-distillation/", "https://aitanzil.me/work/chestxray-distillation/"],
    ["/work/nirapod/", "https://aitanzil.me/work/nirapod/"],
    ["/work/sprint/", "https://aitanzil.me/work/sprint/"],
  ] as const;

  for (const [route, canonical] of routes) {
    const response = await page.goto(route);
    expect(response?.status(), `status for ${route}`).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical,
    );
  }
});

test("mobile viewport has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
