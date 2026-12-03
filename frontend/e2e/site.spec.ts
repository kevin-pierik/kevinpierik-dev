import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the English homepage renders", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Fast, accessible websites. Clear, useful interfaces.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^https:\/\/www\.kevinpierik\.dev\/?$/,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://www.kevinpierik.dev/opengraph-image",
  );
});

test("the posts index handles empty content and opens published posts", async ({
  page,
}) => {
  await page.goto("/posts");

  await expect(
    page.getByRole("heading", { level: 1, name: "Posts" }),
  ).toBeVisible();
  const articleLink = page
    .getByRole("list", { name: "Posts" })
    .getByRole("link")
    .first();
  if ((await articleLink.count()) === 0) {
    await expect(page.getByText("Coming soon")).toBeVisible();
    return;
  }

  await expect(articleLink).toBeVisible();
  await articleLink.click();

  await expect(page).toHaveURL(/\/posts\/[^/]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("main time")).toHaveAttribute("datetime", /.+/);
  const structuredData = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      "{}",
  );
  expect(
    structuredData["@graph"].map((node: { "@type": string }) => node["@type"]),
  ).toContain("BlogPosting");
});

test("the mobile menu returns focus to its button when closed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const open = page.getByRole("button", { name: "Menu", exact: true });
  await open.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.locator(":focus")).toHaveCount(1);

  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});

test("the theme toggle switches and remembers the colour scheme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(0, 0, 0)",
  );

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(0, 0, 0)",
  );
});

test("unknown content returns a noindex 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /^Page not found$/,
  );
  const robotsDirectives = await page
    .locator('meta[name="robots"]')
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("content") ?? ""),
    );
  expect(robotsDirectives.some((content) => content.includes("noindex"))).toBe(
    true,
  );
});

test("public discovery endpoints return canonical content", async ({
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  const feed = await request.get("/feed.xml");
  const robots = await request.get("/robots.txt");

  expect(sitemap.ok()).toBeTruthy();
  const urls = (await sitemap.text()).match(/(?<=<loc>)[^<]+/g) ?? [];
  expect(urls).toContain("https://www.kevinpierik.dev");
  expect(urls).toEqual([...new Set(urls)]);
  expect(feed.ok()).toBeTruthy();
  expect(await feed.text()).toContain("<rss");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Disallow: /api/");
});

test("pages return Markdown only when an agent asks for it", async ({
  request,
}) => {
  const markdown = { Accept: "text/markdown" };

  for (const path of ["/", "/contact"]) {
    const response = await request.get(path, { headers: markdown });
    expect(response.headers()["content-type"]).toContain("text/markdown");
    expect(await response.text()).toMatch(/^# /);
  }

  const html = await request.get("/contact");
  expect(html.headers()["content-type"]).toContain("text/html");

  const robots = await request.get("/robots.txt", { headers: markdown });
  expect(robots.headers()["content-type"]).toContain("text/plain");
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`every sitemap page is accessible in ${colorScheme} mode`, async ({
    page,
    request,
  }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = (sitemap.match(/(?<=<loc>)[^<]+/g) ?? []).map(
      (url) => new URL(url).pathname,
    );
    expect(paths.length).toBeGreaterThan(0);
    test.setTimeout(10_000 + paths.length * 10_000);
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ colorScheme });

    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.getByRole("heading", { level: 1 }), path).toHaveCount(
        1,
      );
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => `${path} ${id}: ${nodes.length}`),
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}
