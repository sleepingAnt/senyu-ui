import assert from "node:assert/strict";
export async function checkFields(page) {
  const click = (s) => page.locator(s).first().click();
  const key = (k) => page.keyboard.press(k);
  const value = (s) =>
    page
      .locator(s)
      .first()
      .evaluate((el) => el.value);
  await click("n-date-range .nu-trigger");
  await click('n-date-range [data-day="2026-04-29"]');
  await click('n-date-range [data-jump="1"]');
  await click('n-date-range [data-day="2026-05-03"]');
  assert.equal(await value("n-date-range"), "2026-04-29,2026-05-03");
  await click("n-date-range .nu-trigger");
  await click('n-date-range [data-day="2026-04-23"]');
  await key("Escape");
  assert.equal(await value("n-date-range"), "2026-04-29,2026-05-03");
  await click("n-cascader .nu-trigger");
  await click("n-cascader .nu-option");
  await key("ArrowLeft");
  await click("n-cascader .nu-option:nth-child(2)");
  await click("n-cascader .nu-option:nth-child(3)");
  assert.equal(await value("n-cascader"), "湿地/红树林");
  await click("n-multi-select .nu-trigger");
  await click("n-multi-select .nu-option:nth-child(2)");
  await click("n-multi-select .nu-cal-actions button:last-child");
  assert.equal(await value("n-multi-select"), "叶片,果实,花瓣");
  await click("n-time .nu-trigger");
  await key("ArrowDown");
  await click("n-time .nu-cal-actions button:last-child");
  assert.equal(await value("n-time"), "09:30");
  await click("n-color .nu-trigger");
  await click('n-color [aria-label="#d79235"]');
  assert.equal(await value("n-color"), "#d79235");
  await click(".cards n-segmented button:last-child");
  assert.equal(await value(".cards n-segmented"), "结果");
  await page.fill("n-pin input", "12x34567");
  assert.equal(await value("n-pin"), "123456");
  await page.fill("n-password input", "demo-only");
  await click("n-password .nu-reveal");
  assert.equal(await page.getAttribute("n-password input", "type"), "text");
  assert.equal(await page.getAttribute("n-password", "value"), null);
  await click("n-transfer input");
  await click('n-transfer [aria-label="移入"]');
  assert.equal(await value("n-transfer"), "银杏,山茶");
  await page.locator("n-upload input").setInputFiles({
    name: "observe.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("date,plant"),
  });
  assert.ok((await page.textContent("n-upload")).includes("observe.csv"));
  await click("n-upload button");
  assert.equal(
    await page.locator("n-upload input").evaluate((n) => n.files.length),
    0,
  );
  await click("n-alert div button");
  assert.ok(await page.isHidden("n-alert div"));
  await click("n-alert > button");
  assert.equal(await page.locator("n-timeline li").count(), 3);
  await page.fill(".cards n-search input", "银");
  await key("ArrowDown");
  await key("Enter");
  assert.equal(await value(".cards n-search"), "银莲花");
  await page.setViewportSize({ width: 350, height: 630 });
  await click(".card:has(n-date) .inspect");
  await click("#details .demo .nu-trigger");
  await click("#details .nu-period");
  await click("#details .nu-period");
  await click('#details [data-period="8"]');
  await click('#details [data-period="1"]');
  await click('#details [data-day="2028-02-29"]');
  assert.equal(await value("#details n-date"), "2028-02-29");
  await click("#details .demo .nu-trigger");
  const box = await page.locator("#details .demo .nu-panel").boundingBox();
  assert.ok(
    box.x >= 0 &&
      box.x + box.width <= 350 &&
      box.y >= 0 &&
      box.y + box.height <= 630,
  );
  await key("Escape");
  assert.ok(await page.isVisible("#details"));
  assert.ok(await page.isHidden("#details .demo .nu-panel"));
  await click("#details .close");
  await page.setViewportSize({ width: 1366, height: 820 });
  console.log(
    "New fields, cascades, popup bounds, leap day and range cancellation OK",
  );
}

export async function checkFormData(page) {
  const result = await page.evaluate(() => {
    const form = document.createElement("form");
    form.innerHTML =
      '<n-date name="date" min="2024-02-10" max="2024-03-01" required></n-date><n-select name="fruit" options="苹果,梨" value="梨"></n-select><n-pin name="pin" length="4"></n-pin>';
    document.body.append(form);
    const date = form.querySelector("n-date");
    date.value = "2024-02-09";
    const invalid = !form.checkValidity();
    date.value = "2024-02-29";
    form.querySelector("n-pin").value = "3529";
    const submitted = Object.fromEntries(new FormData(form));
    form.reset();
    const reset = Object.fromEntries(new FormData(form));
    form.remove();
    return { invalid, submitted, reset };
  });
  assert.deepEqual(result, {
    invalid: true,
    submitted: { date: "2024-02-29", fruit: "梨", pin: "3529" },
    reset: { date: "", fruit: "梨", pin: "" },
  });
}
