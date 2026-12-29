import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { knee, stepAt, looper, ratio } from "../src/kinematics.js";
import { svgArt } from "../src/botany.js";
import {
  environments,
  seasons,
  habitat,
  randomSequence,
} from "../src/habitats.js";

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + " vs " + b);
test("support feet stay planted throughout stance, swing clears the substrate", () => {
  for (let phase of [0, 0.5, 0.015, 0.53]) {
    let planted = 0,
      lifted = 0;
    for (let i = -1800; i < 1800; i++) {
      const d = i / 100,
        step = stepAt(d, phase),
        next = stepAt(d + 0.009, phase);
      if (step.stance && next.stance) {
        close(step.x + d, next.x + d + 0.009);
        close(step.y, 0);
        planted++;
      } else if (!step.stance) {
        assert.ok(step.y <= 0);
        lifted++;
      }
      close(step.x, stepAt(d + 18, phase).x);
    }
    assert.ok(planted > 1800 && lifted > 900);
  }
});
test("reachable two-link leg preserves bone lengths and handles degenerate targets", () => {
  for (let direction of [-1, 1]) {
    const [x, y] = knee(0, -14, 8, 0, 11, 10, direction);
    close(Math.hypot(x, y + 14), 11);
    close(Math.hypot(x - 8, y), 10);
    for (let x of [0, 100])
      assert.ok(knee(0, 0, x, 0, 7, 9, direction).every(Number.isFinite));
  }
});
test("looper alternates stationary head and tail, never jumps at cycle boundaries", () => {
  for (let i = -2; i <= 3; i++) {
    const start = looper(21 * i),
      middle = looper(21 * i + 10.5),
      end = looper(21 * i + 21);
    close(start.at(-1)[0], middle.at(-1)[0]);
    close(middle[0][0], end[0][0]);
    assert.ok(middle[4][1] < start[4][1]);
    close(end[0][0] - start[0][0], 21);
    close(looper(21 * i - 1e-6)[0][0], start[0][0]);
  }
});
test("clamp numeric progress without conflating 99% with completion", () => {
  assert.deepEqual(
    [0, 1, 50, 99, 100, 110, -1, NaN, Infinity].map((v) => ratio(v, 100)),
    [0, 0.01, 0.5, 0.99, 1, 1, 0, 0, 0],
  );
  for (const max of [0, -1, Infinity, NaN]) assert.equal(ratio(1, max), 0);
});
test("64 profiles generate deterministic paths and all local SVG references resolve", () => {
  assert.equal(Object.keys(environments).length, 16);
  const rng = randomSequence(42),
    other = randomSequence(42);
  for (const id of Object.keys(environments)) {
    const leaves = new Set();
    for (const season of seasons) {
      const h = habitat(id, season);
      assert.ok(h.note && h.colors.length === 4);
      assert.equal(rng(), other());
      for (const key of [
        "leaf",
        "autumn",
        "twig",
        "vine",
        "wood",
        "moss",
        "bud",
        "log",
        "marigold",
        "acorn",
        "ladybug",
        h.fruit,
        h.symbol,
      ]) {
        const svg = svgArt(key, h, true);
        assert.doesNotMatch(
          svg,
          /NaN|Infinity|undefined|<image|<script|foreignObject|data:image/,
        );
        for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g))
          assert.ok(svg.includes('id="' + ref + '"'), ref);
        if (key === "leaf") leaves.add(svg.replaceAll(/senyu-[0-9]+-/g, ""));
      }
    }
    assert.equal(leaves.size, 4, id);
  }
  assert.throws(() => habitat("constructor", "summer"), RangeError);
  assert.throws(() => habitat("forest", "__proto__"), RangeError);
});
test("library and site contain no image resources, texture sampling or external requests", async () => {
  for (const file of [
    "index.html",
    "gallery.css",
    "nature.css",
    "nature.js",
    "gallery.js",
    "example.html",
    "example.js",
  ]) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(
      source,
      /<img\b|<image\b|data:image|drawImage\(|createPattern\(|new Image\(|fetch\(|\.(png|gif|jpeg|webp|avif)\b|url\(["']?https?:/i,
      file,
    );
  }
});
