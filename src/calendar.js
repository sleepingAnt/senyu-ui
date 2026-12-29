import { t, getLocale } from "./locale.js";
import {
  parseDay,
  formatDay,
  localDay,
  parts,
  shiftMonth,
  monthGrid,
} from "./dates.js";
import { art } from "./botany.js";
import { icon } from "./ui.js";

export function calendar({
  el,
  a,
  panel,
  button,
  commit,
  display,
  close,
  position,
}) {
  const locale = getLocale();
  const firstDay = ["en", "ja", "ko"].includes(locale) ? 6 : 0;
  const dateFormat = (opts) =>
    new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...opts });
  const monthName = dateFormat({ month: "short" }),
    yearName = dateFormat({ year: "numeric" }),
    heading = dateFormat({ year: "numeric", month: "long" });
  const full = dateFormat({ dateStyle: "long" }),
    short = dateFormat({ year: "numeric", month: "2-digit", day: "2-digit" });
  const week = dateFormat({
    weekday: ["zh-CN", "ja", "ko"].includes(locale) ? "narrow" : "short",
  });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    week.format(Date.UTC(2024, 0, 1 + firstDay + i)),
  );
  const range = el.localName === "n-date-range";
  const min = parseDay(a("min")) ?? parseDay("1000-01-01");
  const max = Math.max(min, parseDay(a("max")) ?? parseDay("9999-12-31"));
  const inside = (n) => n !== null && n >= min && n <= max;
  const clamp = (n) => Math.min(max, Math.max(min, n));
  const raw = a("value").split(",").map(parseDay);
  let chosen =
    raw.length === (range ? 2 : 1) && raw.every(inside)
      ? raw.sort((x, y) => x - y)
      : [];
  let cursor,
    anchor = null,
    view = "days",
    today;
  function save(fire) {
    const text = chosen.map(formatDay);
    display(
      text.length
        ? range
          ? short.formatRange(chosen[0] * 86400000, chosen[1] * 86400000)
          : short.format(chosen[0] * 86400000)
        : "",
    );
    commit(text.join(","), fire);
  }
  save(false);
  panel.classList.add("nu-calendar");
  const title = panel.querySelector(".nu-caption");
  const body = panel.querySelector(".nu-body");
  const header = title.parentElement;
  const nav = (dir, name) =>
    `<button type="button" data-jump="${dir}" aria-label="${name}">${icon(dir < 0 ? "left" : "right")}</button>`;
  header.insertAdjacentHTML(
    "beforeend",
    `<div class="nu-monthbar">${nav(-1, t("上一页"))}<button type="button" class="nu-period" aria-live="polite"></button>${nav(1, t("下一页"))}</div>`,
  );
  title.hidden = true;
  const period = header.querySelector(".nu-period");
  panel.insertAdjacentHTML(
    "beforeend",
    `<div class="nu-cal-actions"><button type="button" data-clear>${t("清空")}</button><span aria-live="polite"></span><button type="button" data-now>${t("今天")}</button></div>`,
  );
  const tip = panel.querySelector(".nu-cal-actions span");
  const now = panel.querySelector("[data-now]");
  const gridFocus = () =>
    body.querySelector('[tabindex="0"]')?.focus({ preventScroll: true });
  function render(focus = false) {
    const { year, month } = parts(cursor);
    const decade = Math.floor(year / 10) * 10;
    const days = view === "days";
    period.textContent = days
      ? heading.format(cursor * 86400000)
      : view === "months"
        ? yearName.format(cursor * 86400000)
        : decade + " – " + (decade + 9);
    period.setAttribute(
      "aria-label",
      period.textContent +
        " · " +
        (days
          ? t("选择月份")
          : view === "months"
            ? t("选择年份")
            : t("返回日历")),
    );
    const bounds = days
      ? [
          cursor - parts(cursor).day + 1,
          shiftMonth(cursor - parts(cursor).day + 1, 1) - 1,
        ]
      : [
          Date.UTC(view === "months" ? year : decade, 0, 1) / 86400000,
          Date.UTC(view === "months" ? year + 1 : decade + 10, 0, 1) /
            86400000 -
            1,
        ];
    header.querySelector('[data-jump="-1"]').disabled = bounds[0] <= min;
    header.querySelector('[data-jump="1"]').disabled = bounds[1] >= max;
    tip.textContent = range
      ? anchor === null
        ? t("选择开始日期")
        : t("选择结束日期")
      : chosen.map((d) => short.format(d * 86400000)).join("");
    now.disabled = !inside(today);
    if (days) {
      const cells = monthGrid(cursor, firstDay).map((n) => {
        const d = parts(n),
          selected = anchor === null ? chosen.includes(n) : anchor === n;
        const between =
          range && anchor === null && n > chosen[0] && n < chosen[1];
        const iso = inside(n) ? formatDay(n) : "";
        return `<td aria-selected="${selected || between}" class="${between ? "nu-between" : ""}"><button type="button" data-day="${iso}" aria-label="${iso ? full.format(n * 86400000) : t("不可选")}" tabindex="${n === cursor ? 0 : -1}" ${n === today ? 'aria-current="date"' : ""} ${inside(n) ? "" : "disabled"} class="${d.month !== month ? "nu-adjacent " : ""}${selected ? "nu-picked" : ""}">${d.day}</button></td>`;
      });
      const rows = Array.from(
        { length: 6 },
        (_, i) => "<tr>" + cells.slice(i * 7, i * 7 + 7).join("") + "</tr>",
      );
      body.innerHTML = `<table role="grid" aria-label="${period.textContent}" ${range ? 'aria-multiselectable="true"' : ""}><thead><tr>${weekdays.map((v) => '<th scope="col">' + v + "</th>").join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`;
    } else {
      const months = view === "months";
      body.innerHTML =
        '<div class="nu-periods">' +
        Array.from({ length: months ? 12 : 10 }, (_, i) => {
          const start =
            Date.UTC(months ? year : decade + i, months ? i : 0, 1) / 86400000;
          const ok =
            shiftMonth(start, months ? 1 : 12) - 1 >= min && start <= max;
          const current = months ? i === month : decade + i === year;
          return `<button type="button" data-period="${i}" tabindex="${current ? 0 : -1}" aria-pressed="${current}" ${ok ? "" : "disabled"}>${months ? art(["flake", "bud", "cherry", "marigold", "fern", "lotus", "sunflower", "sprig", "acorn", "maple", "cone", "flake"][i]) + monthName.format(Date.UTC(year, i, 1)) : decade + i}</button>`;
        }).join("") +
        "</div>";
    }
    position();
    if (focus) gridFocus();
  }
  function pick(n) {
    if (!inside(n)) return;
    if (range && anchor === null) {
      anchor = n;
      cursor = n;
      render(true);
      return;
    }
    chosen = range ? [Math.min(n, anchor), Math.max(n, anchor)] : [n];
    close(true);
    save(true);
  }
  panel.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.hasAttribute("data-clear")) {
      chosen = [];
      close(true);
      save(true);
      return;
    }
    if (b === now) {
      pick(today);
      return;
    }
    if (b.dataset.day) {
      pick(parseDay(b.dataset.day));
      return;
    }
    if (b === period) {
      view = view === "days" ? "months" : view === "months" ? "years" : "days";
      render();
      return;
    }
    if (b.dataset.jump) {
      cursor = clamp(
        shiftMonth(
          cursor,
          Number(b.dataset.jump) * { days: 1, months: 12, years: 120 }[view],
        ),
      );
      render();
      if (b.disabled) period.focus();
      return;
    }
    if (b.hasAttribute("data-period")) {
      const { year, month } = parts(cursor);
      const months = view === "months";
      cursor = clamp(
        shiftMonth(
          cursor,
          months
            ? +b.dataset.period - month
            : (+b.dataset.period - (year % 10)) * 12,
        ),
      );
      view = months ? "days" : "months";
      render(true);
    }
  };
  body.onpointerover = (e) => {
    const hover = parseDay(e.target.closest("button")?.dataset.day);
    if (anchor === null || hover === null) return;
    for (const b of body.querySelectorAll("[data-day]:enabled")) {
      const n = parseDay(b.dataset.day);
      b.parentElement.classList.toggle(
        "nu-between",
        n >= Math.min(hover, anchor) && n <= Math.max(hover, anchor),
      );
    }
  };
  body.onkeydown = (e) => {
    const weekday = (parts(cursor).weekday - firstDay + 7) % 7;
    const stride = view === "days" ? 7 : 3;
    const jumps = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -stride,
      ArrowDown: stride,
      Home: -weekday,
      End: 6 - weekday,
    };
    if (e.key === "PageUp" || e.key === "PageDown") {
      const stride =
        view === "years" ? 120 : view === "months" || e.shiftKey ? 12 : 1;
      cursor = clamp(shiftMonth(cursor, e.key === "PageUp" ? -stride : stride));
    } else if (Object.hasOwn(jumps, e.key)) {
      const n = jumps[e.key];
      cursor = clamp(
        view === "days"
          ? cursor + n
          : shiftMonth(cursor, view === "months" ? n : n * 12),
      );
    } else return;
    e.preventDefault();
    render(true);
  };
  return () => {
    today = localDay();
    cursor = chosen[0] ?? clamp(today);
    anchor = null;
    view = "days";
    render(true);
  };
}
