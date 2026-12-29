import { checkLocales } from "./locales.js";
import { checkFields, checkFormData } from "./fields.js";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
(async () => {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "chrome",
    headless: true,
  });
  const errors = [];
  try {
    const page = await browser.newPage({
      locale: "zh-CN",
      viewport: { width: 1366, height: 820 },
    });
    page.setDefaultTimeout(3500);
    page.on("pageerror", (e) => errors.push(e.stack));
    page.on("requestfailed", (r) => errors.push(r.url()));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const url = pathToFileURL("index.html").href;
    const click = (sel) => page.locator(sel).first().click();
    const val = (sel) =>
      page
        .locator(sel)
        .first()
        .evaluate((el) => el.value);
    const visibleCount = () => page.locator(".card:visible").count();
    await page.goto(url);
    assert.equal(await visibleCount(), 44);
    // Exercise an interrupted press across two render cycles, including a long hold.
    const leaf = page.locator("n-button button").first();
    const outline = leaf.locator("svg > path").first();
    const initial = await outline.getAttribute("d");
    await leaf.hover();
    await page.mouse.down();
    await page.waitForTimeout(880);
    assert.notEqual(await outline.getAttribute("d"), initial);
    await page.mouse.up();
    await page.waitForFunction(
      (d) =>
        document
          .querySelector("n-button button svg > path")
          .getAttribute("d") === d,
      initial,
    );
    assert.equal(await page.locator("n-progress .thorax").count(), 1);
    assert.equal(
      await page.locator("n-progress .thorax + g > path").count(),
      3,
    );
    const checks = await page.evaluate(() => {
      const bar = document.createElement("n-progress");
      document.body.append(bar);
      const values = [0, 1, 50, 99, 100, 101, -1].map((v) => {
        bar.value = v;
        return [
          bar.querySelector("progress").value,
          bar.querySelector("output").textContent,
        ];
      });
      bar.remove();
      return values;
    });
    assert.deepEqual(
      checks,
      [0, 1, 50, 99, 100, 100, 0].map((n) => [n, n + "%"]),
    );
    await click(".cards n-switch input");
    await click("n-checkbox:nth-child(2) input");
    await click('n-radio input[value="清晨"]');
    await click("n-rate button:nth-child(3)");
    assert.equal(await val("n-rate"), "3");
    await page.locator("n-slider input").first().press("ArrowRight");
    assert.equal(await val("n-slider"), "66");
    await page.fill("n-input input", "蕨苗");
    await page.locator("n-scroll section").evaluate((e) => (e.scrollTop = 40));
    const getState = () =>
      page.evaluate(() =>
        [
          ".cards n-switch",
          "n-checkbox:nth-child(2)",
          "n-radio",
          "n-rate",
          "n-input",
          "n-slider",
          "n-scroll section",
        ].map((selector) => {
          const el = document.querySelector(selector);
          return [el.checked, el.value, el.scrollTop];
        }),
      );
    const data = await getState();
    console.log("State", data);
    await page.locator("n-slider[water] input").press("End");
    assert.equal(await val("n-slider[water]"), "100");
    await click("n-progress .nu-run");
    await page.waitForFunction(
      () => +document.querySelector("n-progress").value > 60,
    );
    const interval = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const frames = [];
          function frame(time) {
            frames.push(time);
            if (frames.length < 61) {
              requestAnimationFrame(frame);
              return;
            }
            const delta = frames
              .slice(1)
              .map((n, i) => n - frames[i])
              .sort((a, b) => a - b);
            resolve({
              median: delta[29].toFixed(1),
              p95: delta[56].toFixed(1),
            });
          }
          requestAnimationFrame(frame);
        }),
    );
    console.log("Animation frame intervals in ms (local smoke test)", interval);
    await click("n-progress .nu-run");
    await page.evaluate(() => {
      const meter = document.querySelector("n-progress");
      meter.value = 60;
      meter.setAttribute("status", "indeterminate");
    });
    assert.equal(
      await page.locator("n-progress progress").first().getAttribute("value"),
      null,
    );
    await page.evaluate(() =>
      document.querySelector("n-progress").removeAttribute("status"),
    );
    const keys = new Set();
    for (const [index, scene] of (
      await page.evaluate(() => Object.keys(Senyu.environments))
    ).entries()) {
      await click("#habitat .nu-trigger");
      await page.locator("#habitat .nu-option").nth(index).click();
      assert.equal(await page.getAttribute("html", "data-scene"), scene);
      for (let season = 1; season <= 4; season++) {
        await click("#seasons button:nth-child(" + season + ")");

        assert.deepEqual(data, await getState());
        if (errors.length) throw Error(errors[0]);
        const key = await page.evaluate(() => {
          const { id, season } = Senyu.currentHabitat();
          assertRendered();
          function assertRendered() {
            if (
              document.images.length ||
              !document.querySelector(".landscape canvas").width
            )
              throw new Error("Unexpected media");
            if (
              [...document.querySelectorAll("use")].some(
                (e) =>
                  !document.getElementById(e.getAttribute("href").slice(1)),
              )
            )
              throw new Error("Missing symbol");
          }
          return id + "-" + season;
        });
        keys.add(key);
      }
    }
    assert.equal(keys.size, 64);
    console.log("64 scenes OK");
    await click("#motion input");
    assert.equal(await page.getAttribute("html", "data-motion"), "off");
    await click("#theme");
    await click("n-button button");
    await click("n-number button:last-child");
    assert.equal(await val("n-number"), "4");
    await click('n-progress [aria-label="增加进度"]');
    assert.equal(await val("n-progress"), "70");
    await click(".cards n-select .nu-trigger");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal(await val(".cards n-select"), "林间空地");
    await page.fill(".cards n-search input", "银杏");
    await page.keyboard.press("Escape");
    await click("n-date .nu-trigger");
    await page.keyboard.press("Shift+PageUp");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("PageDown");
    await click('n-date [data-day="2025-06-20"]');
    assert.equal(await val("n-date"), "2025-06-20");
    await checkFields(page);
    await page.fill("n-textarea textarea", "四季变换");
    await click("n-tags button");
    await click("n-tags button.nu-round");
    await click("n-pages button:last-child");
    assert.equal(await val("n-pages"), "3");
    await click(".cards n-tabs button:nth-child(4)");
    assert.equal(await val(".cards n-tabs"), "冬");
    await click("n-steps button:last-child");
    await click("n-crumb button");
    await click("n-menu .nu-trigger");
    await click("n-menu .nu-option");
    await click("n-collapse summary");
    await click("n-carousel button:last-child");
    await click("n-badge button");
    await click("n-tree button:nth-child(2)");
    await click("n-loading button");
    await click("n-toast button");
    await click("n-dialog > button");
    await click("n-dialog dialog .nu-opener");
    await click("n-drawer > button");
    await page.keyboard.press("Escape");
    await click("n-tooltip > button");
    await click("n-skeleton button");
    console.log("Interactions OK");
    await click(".favorite");
    await click('nav [href="#favorites"]');
    await page.waitForFunction(
      () =>
        document.querySelector("nav [aria-current=page]").hash ===
        location.hash,
    );
    assert.equal(await visibleCount(), 1);
    await click('nav [href="#design"]');
    await page.waitForFunction(
      () =>
        document.querySelector("nav [aria-current=page]").hash ===
        location.hash,
    );
    assert.equal(await page.locator("#spec article:visible").count(), 4);
    await click('nav [href="#gallery"]');
    await page.waitForFunction(
      () =>
        document.querySelector("nav [aria-current=page]").hash ===
        location.hash,
    );
    await page.fill(".finder input", "Radio");
    await page.keyboard.press("Enter");
    assert.equal(await visibleCount(), 1);
    await click(".clear");
    await click(".filters button:nth-child(2)");
    assert.equal(await visibleCount(), 6);
    await click(".filters button");
    await page.reload();
    assert.equal(await page.getAttribute("html", "data-scene"), "kelp");
    assert.equal(await page.getAttribute("html", "data-season"), "winter");
    console.log("Persistence and navigation OK");
    for (const w of [
      1440, 1140, 1030, 1001, 980, 768, 700, 626, 480, 390, 375, 350, 320,
    ]) {
      await page.setViewportSize({ width: w, height: 820 });
      const issues = await page.evaluate(() => {
        let result = [];
        const $ = (s) => document.querySelector(s);
        if (document.documentElement.scrollWidth > innerWidth)
          result.push("scrollWidth=" + document.documentElement.scrollWidth);
        for (const card of document.querySelectorAll(".card")) {
          const label = card.querySelector("small").innerText;
          const bounds = card.getBoundingClientRect();
          const controls = [
            ...card.querySelectorAll(
              "button,summary,select,input:not([type=checkbox]),textarea",
            ),
          ];
          if (
            controls.some((el) => {
              const r = el.getBoundingClientRect();
              return (
                r.width &&
                (r.right > bounds.right + 2 || r.left < bounds.left - 2)
              );
            })
          )
            result.push(label);
        }
        if (
          $(".toolbar").getBoundingClientRect().right <
          $(".finder").getBoundingClientRect().right - 3
        )
          result.push("toolbar");
        return result;
      });
      assert.deepEqual(issues, [], String(w) + "px " + issues);
    }
    await page.setViewportSize({ width: 375, height: 750 });
    for (let i = 1; i <= 44; i++) {
      await click(".card:nth-child(" + i + ") .inspect");
      const result = await page.evaluate(() => {
        const d = document.querySelector("#details");
        return [
          d.open,
          d.scrollWidth - d.clientWidth,
          d.querySelector(".demo").childElementCount,
        ];
      });
      assert.deepEqual(result.slice(0, 2), [true, 0], "details " + i);
      assert.ok(result[2] > 0);
      if (await page.locator("#details n-progress").count()) {
        for (const state of ["paused", "error", "indeterminate", "active"]) {
          await click("#progress-states .nu-trigger");
          await page
            .locator("#progress-states .nu-option")
            .nth(["active", "paused", "indeterminate", "error"].indexOf(state))
            .click();
          assert.equal(
            await page.getAttribute("#details n-progress", "status"),
            state,
          );
          assert.ok((await page.textContent("#details code")).includes(state));
          assert.equal(
            await page.evaluate(() =>
              document
                .querySelector("#details n-progress progress")
                .hasAttribute("value"),
            ),
            state !== "indeterminate",
          );
        }
      }
      if (await page.locator("#details n-dialog").count()) {
        await click("#details n-dialog>button");
        assert.equal(await page.locator("dialog[open]").count(), 2);
        await page.keyboard.press("Escape");
      }
      await click("#details .close");
    }
    console.log("44 details OK");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(pathToFileURL("example.html").href);
    assert.equal(
      await page.evaluate(() => document.querySelector("form").checkValidity()),
      false,
    );
    await checkFormData(page);
    await page.fill("n-input input", "雪松");
    assert.equal(
      await page.evaluate(() => document.querySelector("form").checkValidity()),
      true,
    );
    assert.equal(await page.evaluate(() => Senyu.motion()), false);
    assert.equal(
      await page.evaluate(() =>
        new FormData(document.querySelector("form")).get("place"),
      ),
      "雪松",
    );
    await click('n-button[type="submit"] button');
    assert.ok((await page.textContent("#note")).includes("雪松"));
    await click("#clear-note");
    assert.notEqual(await val("n-input"), "雪松");
    await checkLocales(page);
    await page.goto(pathToFileURL("docs/research/index.html").href);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForFunction(
      () => +document.querySelector(".reader n-progress").value > 99,
    );
    await click("n-checkbox input");
    assert.equal(
      await page.locator("n-checkbox input").first().isChecked(),
      true,
    );
    await page.goto(pathToFileURL("docs/research/ant-study.html").href);
    await click("#terrain button:last-child");
    assert.equal(await val("#terrain"), "上坡");
    const range = page.locator("#phase input");
    await range.press("Home");
    await range.press("ArrowRight");
    assert.equal(await val("#phase"), "1");
    await click("#mark input");
    assert.equal(await page.isHidden("#points"), true);
    console.log("Research controls OK");
  } finally {
    console.log("errors:", errors);
    await browser.close();
    if (errors.length) process.exitCode = 1;
  }
})();
