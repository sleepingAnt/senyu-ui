import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseDay,
  formatDay,
  parts,
  shiftMonth,
  monthGrid,
  localDay,
} from "../src/dates.js";
test("strict ISO inputs and leap centuries", () => {
  for (const s of [
    "1900-02-29",
    "2026-02-29",
    "2024-04-31",
    "invalid",
    "2026-1-01",
    "2026-00-31",
  ])
    assert.equal(parseDay(s), null);
  assert.equal(formatDay(parseDay("2000-02-29")), "2000-02-29");
  assert.equal(formatDay(localDay(new Date(2024, 2, 1, 0, 1))), "2024-03-01");
});
test("month boundaries clamp to final day without spilling into next month", () => {
  assert.equal(formatDay(shiftMonth(parseDay("2024-01-31"), 1)), "2024-02-29");
  assert.equal(formatDay(shiftMonth(parseDay("2024-02-29"), 12)), "2025-02-28");
  assert.equal(formatDay(shiftMonth(parseDay("2025-01-01"), -1)), "2024-12-01");
});
test("Monday-first grids include every day of each month", () => {
  for (let i = 0; i < 480; i++) {
    const start = shiftMonth(parseDay("1990-01-01"), i);
    const grid = monthGrid(start);
    assert.equal(parts(grid[0]).weekday, 0);
    assert.equal(grid.length, 42);
    assert.equal(grid.at(-1) - grid[0], 41);
    assert.ok(grid.includes(start) && grid.includes(shiftMonth(start, 1) - 1));
  }
});
