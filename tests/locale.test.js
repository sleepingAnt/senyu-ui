import test from "node:test";
import assert from "node:assert/strict";
import { languages, resolveLocale, catalog, t } from "../src/locale.js";
import { phenology, words } from "../site/words.js";
import { environments, seasons } from "../src/habitats.js";

test("Language tags use supported base languages and a predictable fallback", () => {
  assert.equal(resolveLocale("en-GB"), "en");
  assert.equal(resolveLocale("ko_KR"), "ko");
  assert.equal(resolveLocale("FR-ca"), "fr");
  assert.equal(resolveLocale("zh-Hans-CN"), "zh-CN");
  assert.equal(resolveLocale("und"), "zh-CN");
  assert.equal(t("选择日期", "de"), "Datum wählen");
  assert.throws(() => catalog("invalid|columns"));
});
test("Every habitat includes a region and four seasonal descriptions in each language", () => {
  for (const locale of Object.keys(languages)) {
    for (const [id, h] of Object.entries(environments)) {
      const [place, ...notes] =
        locale === "zh-CN"
          ? [h.place, ...h.notes]
          : phenology(id, locale).split("~");
      assert.ok(place);
      assert.equal(notes.length, seasons.length, id + " " + locale);
      assert.ok(notes.every((note) => note.trim()));
      if (!["zh-CN", "ja"].includes(locale))
        assert.notEqual(words(h.title, locale), h.title);
    }
  }
});
