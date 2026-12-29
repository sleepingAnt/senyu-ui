import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

export async function checkLocales(page) {
  const url = pathToFileURL("index.html").href;
  await page.goto(url + "?lang=en-GB");
  const selector = page.locator("#language");
  async function languageSelect(locale) {
    await selector.locator(".nu-trigger").click();
    const name = await page.evaluate((key) => Senyu.languages[key], locale);
    await selector.getByRole("option", { name, exact: true }).click();
  }
  assert.equal(await page.getAttribute("html", "lang"), "en");
  await page.locator("n-input input").fill("Acer · 枫");
  await page.locator("n-password input").fill("sample");
  await page.locator(".cards n-select .nu-trigger").click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.locator("n-upload input").setInputFiles({
    name: "leaf.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("leaf"),
  });
  const titles = {
    en: "Nature UI Gallery",
    "zh-CN": "自然控件图鉴",
    ja: "自然の UI 図鑑",
    ko: "자연 UI 도감",
    fr: "Galerie nature",
    de: "Naturgalerie",
    es: "Galería natural",
  };
  const heads = new Set();
  for (const [locale, title] of Object.entries(titles)) {
    await languageSelect(locale);
    const heading = await page.textContent("h1");
    assert.equal(heading, title);
    heads.add(heading);
    assert.equal(await page.getAttribute("html", "lang"), locale);
    assert.equal(await page.locator("n-input input").inputValue(), "Acer · 枫");
    assert.equal(await page.locator("n-password input").inputValue(), "sample");
    assert.equal(
      await page.locator("n-upload input").evaluate((e) => e.files[0]?.name),
      "leaf.txt",
    );
    assert.ok(
      await page
        .locator(".cards n-select")
        .evaluate((e) => e.value === e.getAttribute("options").split(",")[1]),
    );
    await page.locator("n-date .nu-trigger").click();
    const first = await page
      .locator("n-date [data-day]")
      .first()
      .getAttribute("data-day");
    assert.equal(
      new Date(first).getUTCDay(),
      ["en", "ja", "ko"].includes(locale) ? 0 : 1,
    );
    assert.equal(await page.getAttribute("n-date", "value"), "2026-04-12");
    await page.keyboard.press("Escape");
    if (!["zh-CN", "ja"].includes(locale)) {
      const untranslated = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "body *:not(#language,#language *,script,style)",
          ),
        ]
          .flatMap((e) => [
            ...[...e.childNodes]
              .filter((n) => n.nodeType === 3)
              .map((n) => n.data),
            ...["aria-label", "title", "placeholder"].map((a) =>
              e.getAttribute(a),
            ),
          ])
          .filter(
            (s) => s && (/[\p{Script=Han}]/u.test(s) || s.includes("${")),
          ),
      );
      assert.deepEqual(
        untranslated,
        [],
        locale + " untranslated labels " + untranslated.slice(0, 8),
      );
    }
    await page.locator(".card:has(n-date) .inspect").click();
    assert.ok((await page.textContent(".concept")).length > 8);
    await page.locator("#details .close").click();
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        locale + " width " + width,
      );
    }
  }
  assert.equal(heads.size, 7);
  await page.goto(url + "#design");
  assert.equal(await page.getAttribute("html", "lang"), "es");
  assert.match(await page.textContent("#spec pre"), /setLocale\('es'\)/);
  await page.goto(pathToFileURL("example.html").href + "?lang=de");
  await page.locator("n-input input").fill("Sakura");
  await page.locator('n-button[type="submit"] button').click();
  await languageSelect("ja");
  assert.match(await page.textContent("#note"), /Sakura.*湿度/);
  assert.equal(await page.locator("n-input input").inputValue(), "Sakura");
  assert.equal(await page.textContent("h1"), "自然観察ノート");
  console.log("7 locales, calendar, field state, persistence and layouts OK");
}
