import { t, getLocale } from "./locale.js";
import { art } from "./botany.js";
import { icon, esc } from "./ui.js";
import { frame, vista } from "./field-art.js";
import { calendar } from "./calendar.js";
import { motion } from "./motion.js";

export const values = (s) => [
  ...new Set(
    s
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean),
  ),
];
const labels = {
  input: "输入文字",
  textarea: "输入内容",
  search: "搜索",
  select: "选择一项",
  "multi-select": "选择多项",
  cascader: "选择路径",
  date: "选择日期",
  "date-range": "选择日期范围",
  time: "选择时间",
  color: "选择颜色",
  password: "密码",
  menu: "菜单",
};
const draws = {
  input: "marigold",
  textarea: "fern",
  search: "dew",
  select: "acorn",
  date: "marigold",
  "date-range": "cherry",
  time: "sunflower",
  "multi-select": "berry",
  color: "marigold",
  password: "cone",
  menu: "bud",
  cascader: "fern",
};

// Listen only while open. The native popover top layer also works inside dialogs.
function popup(el, button, panel) {
  let listeners, enter;
  const calendar = el.localName.startsWith("n-date");
  const toggle = (flag) => button.setAttribute("aria-expanded", String(flag));
  function position() {
    if (panel.hidden) return;
    const rect = button.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) {
      close();
      return;
    }
    const vp = window.visualViewport;
    const top = vp?.offsetTop || 0,
      left = vp?.offsetLeft || 0;
    const width = vp?.width || innerWidth,
      height = vp?.height || innerHeight;
    const below = height + top - rect.bottom - 14,
      above = rect.top - top - 14;
    const w = Math.min(width - 16, Math.max(rect.width, calendar ? 338 : 269));
    panel.style.width = w + "px";
    const size = panel.scrollHeight + 2;
    const up = below < size && above > below;
    const center =
      Math.max(above, below) < Math.min(size, calendar ? 360 : 195);
    const h = Math.min(size, center ? height - 16 : Math.max(above, below));
    panel.style.maxHeight = Math.max(1, h) + "px";
    panel.style.left =
      Math.max(
        left + 8,
        Math.min(rect.left + rect.width / 2 - w / 2, left + width - w - 8),
      ) + "px";
    panel.style.top =
      (center
        ? top + (height - h) / 2
        : up
          ? rect.top - h - 6
          : rect.bottom + 6) + "px";
    panel.style.transformOrigin = up ? "bottom center" : "top center";
  }
  function close(restore = false) {
    if (panel.hidden) return;
    listeners?.abort();
    enter?.cancel();
    if (panel.hidePopover && panel.matches(":popover-open"))
      panel.hidePopover();
    panel.hidden = true;
    toggle(false);
    button.removeAttribute("aria-activedescendant");
    if (restore) button.focus({ preventScroll: true });
  }
  function open() {
    if (!panel.hidden || el.inert) return;
    listeners = new AbortController();
    const listen = (node, type, fn, capture = false) =>
      node?.addEventListener(type, fn, { capture, signal: listeners.signal });
    const outside = (e) => {
      if (!el.contains(e.target)) close();
    };
    listen(document, "pointerdown", outside, true);
    listen(document, "visibilitychange", () => {
      if (document.hidden) close();
    });
    listen(document, "focusin", outside, true);
    listen(el, "keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close(true);
      }
    });
    listen(window, "resize", position);
    listen(window.visualViewport, "resize", position);
    listen(window.visualViewport, "scroll", position);
    listen(
      window,
      "scroll",
      (e) => {
        if (!panel.contains(e.target)) position();
      },
      true,
    );
    panel.querySelector(".nu-vista")?.remove();
    panel.querySelector(".nu-cover").insertAdjacentHTML("afterbegin", vista());
    panel.hidden = false;
    if (panel.showPopover) {
      panel.setAttribute("popover", "manual");
      panel.showPopover();
    }
    if (button.getAttribute("role") === "combobox")
      button.focus({ preventScroll: true });
    toggle(true);
    panel.scrollTop = 0;
    api.prepare();
    position();
    if (motion())
      enter = panel.animate(
        [
          { opacity: 0, transform: "scale(.965) translateY(-4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 215, easing: "cubic-bezier(.19,.85,.27,1)" },
      );
  }
  const api = { position, open, close };
  button.setAttribute("aria-controls", panel.id);
  toggle(false);
  el.cleanup = () => close();
  el.closePanel = close;
  return api;
}

export function field(el, a, $) {
  const type = el.localName.slice(2),
    label = a("label", a("placeholder", t(labels[type])));
  const search = type === "search",
    text = ["input", "search", "textarea", "password"].includes(type);
  const hasPanel = !text || search;
  const isDate = type.startsWith("date");
  const material =
    search || type === "time"
      ? "water"
      : ["select", "menu", "multi-select", "cascader", "password"].includes(
            type,
          )
        ? "wood"
        : isDate
          ? "petal"
          : "leaf";
  const placeholder = a("placeholder", a("label", t(labels[type])));
  const control = text
    ? type === "textarea"
      ? '<textarea rows="3"></textarea>'
      : `<input type="${type === "password" ? "password" : search ? "search" : "text"}">`
    : `<button type="button" class="nu-trigger"><span></span>${icon(isDate ? "calendar" : "down")}</button>`;
  const more = search
    ? icon("search")
    : type === "password"
      ? `<button class="nu-reveal" type="button" aria-label="${t("显示密码")}" aria-pressed="false">${icon("eye")}</button>`
      : "";
  el.innerHTML = `<div class="nu-field">${frame(el.uid, material, draws[type])}${control}${more}</div>${type === "textarea" ? "<output></output>" : ""}`;
  const button = $("input,textarea,button");
  const needed = el.hasAttribute("required");
  button.setAttribute("aria-label", label);
  if (needed) button.setAttribute("aria-required", "true");
  const commit = (v, fire) => {
    const changed = v !== el.value;
    if (type === "password") {
      el.secret = v;
      el.formField?.setFormValue(v);
    } else el.update(v);
    const missing = needed && !v;
    el.formField?.setValidity(
      missing ? { valueMissing: true } : {},
      missing ? t("请填写") + " · " + label : "",
      button,
    );
    if (fire && changed)
      for (const event of ["input", "change"])
        el.dispatchEvent(new Event(event, { bubbles: true }));
  };
  function display(value) {
    if (text) {
      button.value = value;
      return;
    }
    const name = button.querySelector("span");
    name.textContent = value || placeholder;
    button.classList.toggle("nu-blank", !value);
    button.setAttribute(
      "aria-label",
      value ? label + (getLocale() === "zh-CN" ? "，" : ", ") + value : label,
    );
  }
  if (text) {
    button.placeholder = a("placeholder");
    button.maxLength = Math.min(
      100000,
      Math.max(
        1,
        Math.floor(+a("maxlength", type === "password" ? 256 : 60)) || 60,
      ),
    );
    button.required = needed;
    if (search) button.autocomplete = "off";
    if (type === "password") {
      button.autocomplete = a("autocomplete", "current-password");
      const reveal = $(".nu-reveal");
      reveal.onclick = () => {
        const show = button.type === "password";
        button.type = show ? "text" : "password";
        reveal.setAttribute("aria-label", show ? t("隐藏密码") : t("显示密码"));
        reveal.setAttribute("aria-pressed", show);
        button.focus();
      };
    }
    button.value = el.value;
    const sync = () => {
      commit(button.value, false);
      if (type === "textarea")
        $("output").textContent =
          button.value.length + " / " + button.maxLength;
    };
    button.oninput = button.onchange = sync;
    sync();
  }
  if (!hasPanel) return;
  el.insertAdjacentHTML(
    "beforeend",
    `<div hidden class="nu-panel" id="${el.uid}"><div class="nu-cover"><b class="nu-caption">${esc(label)}</b></div><div class="nu-body"></div></div>`,
  );
  const panel = $(".nu-panel");
  const api = popup(el, button, panel);
  const ctx = { ...api, el, a, panel, button, commit, display, label };
  const list = ["select", "multi-select", "search"].includes(type);
  button.setAttribute("aria-haspopup", list ? "listbox" : "dialog");
  if (!list) {
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", label);
  }
  api.prepare = isDate
    ? calendar(ctx)
    : type === "color"
      ? palette(ctx)
      : type === "time"
        ? timePicker(ctx)
        : choices(ctx, type);
  if (!search) {
    button.onclick = () => (panel.hidden ? api.open() : api.close(true));
    button.addEventListener("keydown", (e) => {
      if (panel.hidden && ["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        api.open();
      }
    });
  }
}

function choices(
  { el, a, panel, button, commit, display, open, close, position, label },
  type,
) {
  const all = values(a("options")),
    multi = type === "multi-select",
    search = type === "search",
    cascade = type === "cascader",
    menu = type === "menu";
  const list = !cascade && !menu;
  const body = panel.querySelector(".nu-body"),
    title = panel.querySelector(".nu-caption");
  const names = [
    "bud",
    "fern",
    "marigold",
    "acorn",
    "mushroom",
    "lotus",
    "sprig",
    "berry",
  ];
  const images = a("images")
    .split(",")
    .map((s) => s.trim());
  const specimens = new Map(
    all.map((option, i) => [option, images[i] || names[i % names.length]]),
  );
  let path = [],
    active = 0,
    items = [],
    matches = [],
    query = "",
    lastKey = 0;
  if (list) {
    button.setAttribute("role", "combobox");
    if (search) button.setAttribute("aria-autocomplete", "list");
    body.id = el.uid + "-list";
    button.setAttribute("aria-controls", body.id);
    body.setAttribute("role", "listbox");
    body.setAttribute("aria-label", label);
    if (multi) body.setAttribute("aria-multiselectable", "true");
  }
  const initial =
    a("value") || (type === "select" && !a("placeholder") ? all[0] || "" : "");
  let selected = multi
    ? values(initial).filter((v) => all.includes(v))
    : all.includes(initial)
      ? [initial]
      : [];
  function save(fire) {
    const text = cascade
      ? selected.join("").replaceAll("/", " › ")
      : selected.join(["ja", "zh-CN"].includes(getLocale()) ? "、" : ", ");
    if (type === "select" && a("images")) {
      const chosen = specimens.get(selected[0]) || "acorn";
      el.querySelector(".nu-sprig").lastElementChild.outerHTML = art(chosen);
    }
    display(
      multi && text.length > 12
        ? t("已选 {n} 项").replace("{n}", selected.length)
        : text,
    );
    commit(selected.join(","), fire);
  }
  if (!search) save(false);
  if (multi) {
    panel.insertAdjacentHTML(
      "beforeend",
      `<div class="nu-cal-actions"><button type="button">${t("清空")}</button><span aria-live="polite"></span><button type="button">${t("完成")}</button></div>`,
    );
    const actions = panel.lastElementChild;
    actions.firstElementChild.onclick = () => {
      selected = [];
      save(true);
      render();
    };
    actions.lastElementChild.onclick = () => close(true);
  }
  function highlight(index, scroll) {
    active = Math.max(0, Math.min(items.length - 1, index));
    items.forEach((node, i) =>
      node.classList.toggle("nu-current", i === active),
    );
    if (!items.length) {
      button.removeAttribute("aria-activedescendant");
      return;
    }
    const item = items[active];
    if (list) button.setAttribute("aria-activedescendant", item.id);
    else if (scroll) item.focus({ preventScroll: true });
    if (scroll) item.scrollIntoView({ block: "nearest" });
  }
  function select(i) {
    const v = matches[i];
    if (v == null) return;
    if (cascade) {
      if (v === "..") {
        path.pop();
        render();
        return;
      }
      const key = [...path, v].join("/");
      if (!all.includes(key)) {
        path.push(v);
        render();
        return;
      }
      selected = [key];
    } else if (multi) {
      selected = selected.includes(v)
        ? selected.filter((x) => x !== v)
        : [...selected, v];
      save(true);
      render(i);
      return;
    } else selected = [v];
    close(true);
    save(true);
  }
  function render(index) {
    const prefix = path.length ? path.join("/") + "/" : "";
    matches = cascade
      ? [
          ...(path.length ? [".."] : []),
          ...new Set(
            all
              .filter((s) => s.startsWith(prefix))
              .map((s) => s.slice(prefix.length).split("/")[0]),
          ),
        ]
      : search
        ? all.filter((s) =>
            s.toLowerCase().includes(button.value.trim().toLowerCase()),
          )
        : all;
    if (cascade) title.textContent = path.join(" › ") || label;
    if (multi)
      panel.querySelector(".nu-cal-actions span").textContent = t(
        "已选 {n} 项",
      ).replace("{n}", selected.length);
    const chosen = search ? button.value : selected[0];
    body.innerHTML =
      matches
        .map((v, i) => {
          const back = cascade && v === "..";
          const on = search ? v === chosen : selected.includes(prefix + v);
          const child = cascade && !back && !all.includes(prefix + v);
          return `<button type="button" id="${el.uid}-o-${i}" ${list ? 'role="option" aria-selected="' + on + '" tabindex="-1"' : ""} class="nu-option ${on ? "nu-picked" : ""}" style="--order:${Math.min(6, i)}">${back ? icon("left") : art(specimens.get(prefix + v) || names[i % names.length])}<span>${back ? t("返回上级") : esc(v)}</span>${child ? icon("right") : on ? icon("check") : ""}</button>`;
        })
        .join("") ||
      `<div class="nu-empty" role="status">${t("没有匹配的选项")}</div>`;
    items = [...body.querySelectorAll("button")];
    items.forEach((node, i) => {
      if (list) node.onmousedown = (e) => e.preventDefault();
      node.onpointermove = () => {
        if (i !== active) highlight(i, false);
      };
      node.onclick = () => select(i);
    });
    position();
    highlight(index ?? matches.indexOf(chosen), true);
  }
  if (search) {
    button.addEventListener("click", () => {
      if (panel.hidden) open();
    });
    button.addEventListener("input", (e) => {
      if (!e.isComposing) panel.hidden ? open() : render();
    });
    button.addEventListener("compositionend", () =>
      panel.hidden ? open() : render(),
    );
  }
  const keydown = (e) => {
    if (e.isComposing) return;
    if (panel.hidden) {
      if (search && ["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        open();
      }
      return;
    }
    if (e.key === "Tab" && list) {
      close();
      return;
    }
    if (
      !search &&
      e.key.length === 1 &&
      e.key !== " " &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const time = performance.now();
      query = (time - lastKey < 650 ? query : "") + e.key.toLocaleLowerCase();
      lastKey = time;
      const index = matches.findIndex((v) =>
        v.toLocaleLowerCase().startsWith(query),
      );
      if (index >= 0) {
        e.preventDefault();
        highlight(index, true);
      }
      return;
    }
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      highlight(
        (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
          Math.max(1, items.length),
        true,
      );
    } else if (!search && ["Home", "End"].includes(e.key)) {
      e.preventDefault();
      highlight(e.key === "Home" ? 0 : items.length - 1, true);
    } else if (list && (e.key === "Enter" || (!search && e.key === " "))) {
      e.preventDefault();
      if (matches.length) select(active);
      else close();
    } else if (cascade && path.length && e.key === "ArrowLeft") {
      e.preventDefault();
      path.pop();
      render();
    } else if (cascade && e.key === "ArrowRight") {
      e.preventDefault();
      select(active);
    }
  };
  (list ? button : body).addEventListener("keydown", keydown);
  return () => {
    path = [];
    render();
  };
}

function timePicker({ a, panel, commit, display, close, position }) {
  const body = panel.querySelector(".nu-body");
  const two = (n) => String(n).padStart(2, "0");
  const step = Math.min(59, Math.max(1, Math.floor(+a("step", 1)) || 1));
  let saved = /^([01]\d|2[0-3]):[0-5]\d$/.test(a("value")) ? a("value") : "";
  let draft;
  const save = (v, fire) => {
    saved = v;
    display(v);
    commit(v, fire);
  };
  if (saved && Number(saved.slice(3)) % step) saved = "";
  save(saved, false);
  const groups = [t("小时"), t("分钟")];
  body.classList.add("nu-clock");
  body.innerHTML = groups
    .map(
      (label, i) =>
        `<div><b>${label}</b><div role="group" aria-label="${label}">${Array.from({ length: i ? Math.ceil(60 / step) : 24 }, (_, n) => `<button type="button">${two(i ? n * step : n)}</button>`).join("")}</div></div>`,
    )
    .join("");
  const columns = [...body.querySelectorAll("[role=group]")];
  function update(i, v) {
    draft[i] = v;
    for (const node of columns[i].children) {
      const on = node.textContent === v;
      node.tabIndex = on ? 0 : -1;
      node.setAttribute("aria-pressed", on);
      if (on) columns[i].scrollTop = node.offsetTop - 55;
    }
  }
  columns.forEach((col, i) => {
    col.onclick = (e) => {
      if (e.target.matches("button")) update(i, e.target.textContent);
    };
    col.onkeydown = (e) => {
      if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      const next =
        e.key === "ArrowDown"
          ? e.target.nextElementSibling
          : e.target.previousElementSibling;
      if (next) {
        update(i, next.textContent);
        next.focus();
      }
    };
  });
  panel.insertAdjacentHTML(
    "beforeend",
    `<div class="nu-cal-actions"><button type="button">${t("清空")}</button><button type="button">${t("确定")}</button></div>`,
  );
  panel.lastElementChild.firstElementChild.onclick = () => {
    close(true);
    save("", true);
  };
  panel.lastElementChild.lastElementChild.onclick = () => {
    close(true);
    save(draft.join(":"), true);
  };
  return () => {
    draft = (saved || "08:00").split(":");
    draft[1] = two(Math.floor(+draft[1] / step) * step);
    position();
    draft.forEach((v, i) => update(i, v));
    body.querySelector('[tabindex="0"]').focus({ preventScroll: true });
  };
}
function palette({ a, button, panel, commit, display, close, position }) {
  const body = panel.querySelector(".nu-body");
  const colors = values(
    a(
      "options",
      "#315f46,#6c9540,#afc655,#d79235,#df773b,#ba4838,#d98691,#ac739a,#725e97,#3c7794,#50a4a2,#90bcbb,#ab9264,#805437,#5d594f,#344454",
    ),
  ).filter((v) => /^#[a-f\d]{6}$/i.test(v));
  const mark = document.createElement("i");
  button.prepend(mark);
  function save(v, fire) {
    mark.style.background = v || "transparent";
    display(v);
    commit(v, fire);
  }
  save(colors.includes(a("value")) ? a("value") : "", false);
  body.className += " nu-palette";
  body.innerHTML = colors
    .map(
      (v) =>
        `<button type="button" style="--pigment:${v}" aria-label="${v}" title="${v}">${icon("check")}</button>`,
    )
    .join("");
  const swatches = [...body.children];
  swatches.forEach(
    (b, i) =>
      (b.onclick = () => {
        close(true);
        save(colors[i], true);
      }),
  );
  return () => {
    swatches.forEach((b, i) =>
      b.setAttribute("aria-pressed", colors[i] === a("value")),
    );
    position();
    (swatches[colors.indexOf(a("value"))] || swatches[0])?.focus({
      preventScroll: true,
    });
  };
}
