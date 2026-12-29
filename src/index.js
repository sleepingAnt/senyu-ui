import { environments, seasons, habitat } from "./habitats.js";
import { art, svgArt, setScene, currentHabitat } from "./botany.js";
import { progress, motion, flexibleLeaf, pond } from "./motion.js";
const paths = {
  wind: "M2 8h9a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 0-3-3 M4 16h9a3 3 0 1 1-3 3",
  sun: "M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
  moon: "M20.9 14A9 9 0 0 1 10 3.1 9.1 9.1 0 1 0 20.9 14Z M17 2.3v5.4M14.3 5h5.4M21 8.5v2.8M19.6 9.9h2.8",
  search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5",
  grid: "M5 3h4q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V5q0-2 2-2ZM15 3h4q2 0 2 2v4q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H5q-2 0-2-2v-4q0-1 1-1ZM15 14h5q1 0 1 1v4q0 2-2 2h-4q-1 0-1-1v-5q0-1 1-1Z",
  tap: "M9 12V7a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v3c0 5-2 7-6 7h-2q-3 0-5-2l-4-5q-1-3 2-3l3 2v-2 M4 8a7 7 0 0 1 13-4",
  form: "M11 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-6M9 15l4-1 9-9-3-3-9 9-1 4Z",
  sign: "M12 2v2m0 5v3m0 5v5M4 4h14l3 2.5L18 9H4ZM20 12H6l-3 2.5L6 17h14Z",
  layers: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  bell: "M5.5 9a6.5 6.5 0 1 1 13 0q0 5 2.5 7 1 2-1 2H4q-2 0-1-2 2.5-2 2.5-7M10 21q2 2 4 0",
  heart:
    "M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 7l-1.1-1.2a5.5 5.5 0 0 0-7.8 7.8l8 7.4q.9.8 1.8 0l8-7.4a5.5 5.5 0 0 0-.1-7.8Z",
  code: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
  expand: "M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6",
  copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5V4q0-1-2-1H5q-2 0-2 2v9q0 2 2 2",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  check: "M4 12l5 5L20 6",
  x: "M6 6l12 12M18 6 6 18",
  up: "M5 11l7-7 7 7M12 4v16",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  reset: "M3 10a9 9 0 1 1 2 8M3 3v7h7",
  calendar:
    "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 11h18M7 15h2m4 0h2",
  leaf: "M20 3C16 6 7 3 4 11s7 13 13 7c4-4 4-10 3-15ZM2 22 14 10",
  eye: "M1.5 12Q12-4 22.5 12 12 28 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  menu: "M3 6h18M3 12h18M3 18h18",
  panel: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM14 4v16",
  send: "M21 3 2 10l8 4 4 8ZM10 14 21 3",
};
const icon = (name) =>
  `<svg class="nu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.x}"/></svg>`;
const esc = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (symbol) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        symbol
      ],
  );
const clamp = (v, lo = 0, hi = 100) =>
  Number.isFinite(v) ? Math.max(lo, Math.min(v, hi)) : lo;

const animate = (el, frames, options) =>
  motion() && el.animate(frames, options);
const stepButton = (iconName, label) =>
  `<button type="button" class="nu-round" aria-label="${label}">${icon(iconName)}</button>`;
let uid = 0;
// Every element keeps its native input/button. A change bubbles exactly once.
function define(name, mount) {
  customElements.define(
    "n-" + name,
    class extends HTMLElement {
      static formAssociated = true;
      static get observedAttributes() {
        return [
          "value",
          "checked",
          "status",
          "max",
          "min",
          "step",
          "options",
          "insect",
          "controls",
          "water",
          "tone",
          "required",
          "maxlength",
          "placeholder",
          "label",
          "unit",
          "type",
          "on",
          "off",
          "images",
          "total",
          "notes",
          "duration",
          "confirm",
          "message",
          "count",
        ];
      }
      attributeChangedCallback(key, old, value) {
        if (this.updating || !this.mounted || old === value) return;
        if (this.syncProgress && (key === "value" || key === "status"))
          this.syncProgress();
        else this.redraw();
      }
      constructor() {
        super();
        this.formField = this.attachInternals?.();
        this.uid = "forest-" + ++uid;
      }
      connectedCallback() {
        if (this.mounted) return;
        this.mounted = true;
        this.classList.add("nu");
        this.source ??= this.innerHTML;
        this.original ??= {
          value: this.getAttribute("value"),
          checked: this.hasAttribute("checked"),
        };
        this.replaceChildren();
        const a = (key, fallback = "") => this.getAttribute(key) ?? fallback;
        mount(this, a, (sel) => this.querySelector(sel));
        if (this.hasAttribute("disabled")) this.inert = true;
      }
      disconnectedCallback() {
        this.cleanup?.();
        this.cleanup = null;
        this.mounted = false;
      }
      formResetCallback() {
        this.updating = true;
        if (this.original.value == null) this.removeAttribute("value");
        else this.setAttribute("value", this.original.value);
        this.toggleAttribute("checked", this.original.checked);
        this.updating = false;
        this.redraw();
      }
      formDisabledCallback(disabled) {
        this.inert = disabled;
      }
      redraw() {
        if (!this.isConnected) return;
        this.disconnectedCallback();
        this.connectedCallback();
      }
      get value() {
        return this.getAttribute("value") ?? "";
      }
      set value(v) {
        this.setAttribute("value", v);
      }
      get checked() {
        return this.hasAttribute("checked");
      }
      set checked(v) {
        this.toggleAttribute("checked", v);
      }
      update(value, eventName) {
        this.updating = true;
        const toggle = typeof value === "boolean";
        if (toggle) this.toggleAttribute("checked", value);
        else this.setAttribute("value", value);
        this.updating = false;
        this.formField?.setFormValue(
          toggle ? (value ? this.value || "on" : null) : String(value),
        );
        if (eventName)
          this.dispatchEvent(new Event(eventName, { bubbles: true }));
      }
    },
  );
}

function burst(origin, type = "bud", count = 7) {
  if (!motion()) return;
  const root = origin.closest("dialog") || document.body;
  const r = origin.getBoundingClientRect(),
    base =
      root === document.body ? { x: 0, y: 0 } : root.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("i");
    const size = i % 3 ? 8 + Math.random() * 8 : 5;
    bit.className = "nu-particle";
    bit.style.cssText = `position:${root === document.body ? "fixed" : "absolute"};left:${r.x - base.x + r.width / 2 - size / 2}px;top:${r.y - base.y + r.height * 0.48 + (root === document.body ? 0 : root.scrollTop)}px;width:${size}px;height:${size}px`;
    if (i % 3) bit.innerHTML = art(type);
    else bit.classList.add("nu-light");
    root.append(bit);
    const dx = (i - (count - 1) / 2) * 22 + Math.random() * 14,
      dy = -35 - Math.random() * 40;
    const frame = (x, y, rotate, scale, opacity) => ({
      transform: `translate(${x}px,${y}px) rotate(${rotate}deg) scale(${scale})`,
      opacity,
    });
    const fall = bit.animate(
      [
        frame(dx * 0.2, 0, 0, 0, 0),
        { ...frame(dx * 0.75, dy, dx * 2, 1, 1), offset: 0.36 },
        frame(dx, dy + 10, dx * 3, 0.8, 0.9),
        frame(dx + 10, dy + 55, dx * 4, 0.25, 0),
      ],
      {
        duration: 690 + Math.random() * 380,
        easing: "cubic-bezier(.17,.6,.38,1)",
        delay: i * 18,
        fill: "both",
      },
    );
    fall.onfinish = fall.oncancel = () => bit.remove();
  }
}
let toastTimer;
function notify(text, kind = "seed") {
  let toast = document.getElementById("nu-notice");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "nu-notice";
    toast.setAttribute("role", "status");
    toast.className = "nu nu-notice";
  }
  const root =
    [...document.querySelectorAll("dialog[open]")].pop() || document.body;
  root.append(toast);
  toast.innerHTML = art(kind) + `<span>${esc(text)}</span>`;
  toast.classList.add("visible");
  animate(
    toast,
    [
      { opacity: 0, transform: "translate(-50%,16px)" },
      { opacity: 1, transform: "translate(-50%,-3px)" },
      { opacity: 1, transform: "translate(-50%,0)" },
    ],
    { duration: 360, easing: "ease-out" },
  );
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}
export { environments, seasons, setScene, currentHabitat, notify, motion };
window.Senyu = {
  environments,
  seasons,
  habitat,
  setScene,
  currentHabitat,
  icon,
  art,
  svgArt,
  notify,
  esc,
  burst,
  motion,
  animate,
};
define("button", (el, a, $) => {
  const gold = a("tone") === "gold";
  el.innerHTML = `<button type="button" class="nu-leaf">${art(gold ? "autumn" : "leaf")}${gold ? "" : art("accent", "nu-accent")}<span>${el.source}</span></button>`;
  const btn = $("button");
  el.cleanup = flexibleLeaf(btn);
  btn.onclick = () => {
    burst(btn, gold ? "maple" : "bud");
    animate(
      btn,
      [
        { transform: "scale(.91) rotate(-3deg)" },
        { transform: "scale(1.055) rotate(2deg)", offset: 0.38 },
        { transform: "scale(.99) rotate(-1deg)" },
        { transform: "scale(1)" },
      ],
      { duration: 470, easing: "ease-out" },
    );
    if (a("message")) notify(a("message"), gold ? "maple" : "bud");
    if (a("type") === "submit") el.formField?.form?.requestSubmit();
  };
});
define("switch", (el, a, $) => {
  el.innerHTML = `<label class="nu-choice">
      <input type="checkbox" role="switch" aria-label="${esc(a("label", "开关"))}">
      <span class="nu-track">${art("wood", "nu-wood")}${art("moss", "nu-moss")}${art("ladybug", "nu-rock")}</span>
      <span class="nu-label"></span></label>`;
  const input = $("input");
  input.checked = el.checked;
  function paint() {
    el.update(input.checked);
    $(".nu-label").textContent = input.checked
      ? a("on", "开启")
      : a("off", "关闭");
  }
  input.onchange = () => {
    paint();
    if (motion()) {
      el.querySelectorAll(".nu-shell,.nu-membrane").forEach((wing) => {
        const shell = wing.classList.contains("nu-shell");
        animate(
          wing,
          [
            { transform: "rotate(0)" },
            {
              transform: "rotate(" + (shell ? -58 : -33) + "deg)",
              offset: 0.34,
            },
            { transform: "rotate(0)" },
          ],
          { duration: 530, easing: "ease-out" },
        );
      });
    }
  };
  paint();
});
define("slider", (el, a, $) => {
  const min = Number(a("min", 0)) || 0,
    max = Math.max(min, Number(a("max", 100)) || 0);
  el.innerHTML = `<div class="nu-slider">
      <div class="nu-rail">${art("twig")}${art("vine")}${art("accent", "nu-tip")}</div>
      <span class="nu-thumb">${art("dew")}<output></output></span>
      <input type="range" min="${min}" max="${max}" step="${+a("step", 1)}" value="${+a("value", 50)}" aria-label="${esc(a("label", "数值"))}">
      <span class="nu-scale"><span>${min}</span><span>${max}</span></span>
    </div>`;
  const input = $("input");
  function paint() {
    const n = (input.valueAsNumber - min) / (max - min || 1);
    el.style.setProperty("--value", n * 100 + "%");
    el.style.setProperty("--turn", n * 270 + "deg");
    $("output").textContent = input.value + a("unit");
    input.setAttribute("aria-valuetext", $("output").textContent);
    el.update(input.value);
  }
  input.oninput = paint;
  if (el.hasAttribute("water")) pond(el, input);
  input.onchange = () =>
    !el.hasAttribute("water") &&
    animate(
      $(".nu-thumb .nu-art"),
      [
        { transform: "scale(1.15,.8)" },
        { transform: "scale(.93,1.12)" },
        { transform: "scale(1)" },
      ],
      { duration: 350 },
    );
  paint();
});
define("checkbox", (el, a, $) => {
  el.innerHTML = `<label class="nu-choice">
      <input type="checkbox"><span class="nu-check">${art("log")}${art("bud")}${icon("check")}</span>
      <span class="nu-label">${el.source}</span></label>`;
  const box = $("input");
  box.checked = el.checked;
  el.update(box.checked);
  box.onchange = () => {
    el.update(box.checked);
    animate(
      $(".nu-check"),
      [
        { transform: "translateY(2px) scale(.9)" },
        { transform: "translateY(-3px) rotate(5deg)" },
        { transform: "none" },
      ],
      { duration: 340, easing: "ease-out" },
    );
  };
});
const options = (a) =>
  a("options")
    .split(",")
    .map((s) => s.trim());
define("radio", (el, a) => {
  const items = options(a);
  el.innerHTML = items
    .map(
      (item, i) => `<label class="nu-choice">
      <input type="radio" form="" name="${el.uid}" value="${esc(item)}" ${a("value", items[0]) === item ? "checked" : ""}>
      <span class="nu-flower">${art("daisy")}${art("marigold")}</span>
      <span class="nu-label">${esc(item)}</span></label>`,
    )
    .join("");
  el.update(a("value", items[0]));
  el.onchange = (e) => el.update(e.target.value);
});
define("rate", (el, a, $) => {
  const max = Math.floor(clamp(+a("max", 5) || 5, 1, 10)),
    initial = clamp(+a("value", 0), 0, max);
  el.innerHTML = `<div class="nu-rating">${Array.from({ length: max }, (_, i) => `<button type="button" aria-label="${i + 1} 分" aria-pressed="false">${art("acorn")}</button>`).join("")}</div><output class="nu-label"></output>`;
  const nuts = [...el.querySelectorAll("button")];
  function preview(n) {
    nuts.forEach((btn, i) => btn.classList.toggle("ripe", i < n));
    $("output").textContent = n + " / " + max;
  }
  function choose(n, emit) {
    nuts.forEach((btn, i) => btn.setAttribute("aria-pressed", i + 1 === n));
    preview(n);
    el.update(n, emit);
  }
  nuts.forEach((btn, i) => {
    btn.onpointerenter = (e) => {
      if (e.pointerType === "mouse") preview(i + 1);
    };
    btn.onclick = () => {
      choose(i + 1, "change");
      nuts
        .slice(0, i + 1)
        .forEach((nut, j) =>
          animate(
            nut,
            [
              { transform: "translateY(0)" },
              { transform: "translateY(-9px) rotate(-10deg)" },
              { transform: "translateY(0)" },
            ],
            { duration: 310, delay: j * 45 },
          ),
        );
    };
  });
  $(".nu-rating").onpointerleave = () => preview(+el.value);
  choose(initial);
});

define("scroll", (el, a, $) => {
  el.innerHTML = `<section class="nu-reading" tabindex="0" aria-label="${esc(a("label", "滚动内容"))}">${el.source}</section>
      <div class="nu-stem" aria-hidden="true">${art("twig")}${art("acorn")}</div>`;
  const pane = $("section"),
    stem = $(".nu-stem");
  function move() {
    const ratio =
      pane.scrollTop / Math.max(pane.scrollHeight - pane.clientHeight, 1);
    el.style.setProperty("--scroll", ratio * 100 + "%");
    stem.hidden = pane.scrollHeight <= pane.clientHeight;
  }
  const observer = new ResizeObserver(move);
  observer.observe(pane);
  pane.onscroll = move;
  const drag = (e) => {
    const r = stem.getBoundingClientRect();
    pane.scrollTop =
      clamp((e.clientY - r.top) / r.height, 0, 1) *
      (pane.scrollHeight - pane.clientHeight);
  };
  stem.onpointerdown = (e) => {
    stem.setPointerCapture(e.pointerId);
    drag(e);
  };
  stem.onpointermove = (e) => {
    if (stem.hasPointerCapture(e.pointerId)) drag(e);
  };
  el.cleanup = () => observer.disconnect();
  requestAnimationFrame(move);
});
define("progress", progress);
const field = (el, a, $) => {
  const type = el.localName.slice(2),
    list = options(a)
      .map((v) => `<option>${esc(v)}</option>`)
      .join("");
  const label = esc(a("label", a("placeholder", type)));
  const attrs = `aria-label="${label}" placeholder="${esc(a("placeholder"))}" maxlength="${+a("maxlength", 60)}" ${el.hasAttribute("required") ? "required" : ""}`;
  const fields = {
    select: `<select ${attrs}>${list}</select>`,
    textarea: `<textarea ${attrs} rows="3"></textarea>`,
    search: `<input type="search" list="${el.uid}" ${attrs}><datalist id="${el.uid}">${list}</datalist>`,
    date: `<input type="date" ${attrs}>`,
    input: `<input type="text" ${attrs}>`,
  };
  const symbol = {
    select: "acorn",
    textarea: "bud",
    date: "marigold",
    input: "seed",
    search: "fern",
  }[type];
  el.innerHTML = `<div class="nu-field">${art(symbol)}${fields[type]}${type === "select" ? icon("down") : type === "search" ? icon("search") : ""}</div>${type === "textarea" ? "<output></output>" : ""}`;
  const ctrl = $("input,textarea,select");
  if (el.hasAttribute("value")) ctrl.value = el.value;
  const update = () => {
    el.update(ctrl.value);
    el.formField?.setValidity(
      ctrl.validity.valid ? {} : { customError: true },
      ctrl.validationMessage,
      ctrl,
    );
    if (type === "textarea")
      $("output").textContent = ctrl.value.length + " / " + ctrl.maxLength;
  };
  ctrl.oninput = ctrl.onchange = update;
  update();
};
["input", "search", "date", "select", "textarea"].forEach((name) =>
  define(name, field),
);
define("number", (el, a, $) => {
  const min = +a("min", 0),
    max = +a("max", 8);
  el.innerHTML = `<div class="nu-colony"></div><div class="nu-modify">${stepButton("minus", "减少")}<output aria-live="polite"></output>${stepButton("plus", "增加")}</div>`;
  const [minus, plus] = el.querySelectorAll("button");
  function set(n, fire) {
    const v = clamp(n, min, max);
    minus.disabled = v <= min;
    plus.disabled = v >= max;
    const colony = $(".nu-colony");
    $("output").textContent = v;
    const count = clamp(Math.floor(v), 0, 12);
    while (colony.childElementCount > count) colony.lastChild.remove();
    while (colony.childElementCount < count) {
      colony.insertAdjacentHTML("beforeend", art("mushroom"));
      if (fire)
        animate(
          colony.lastChild,
          [{ scale: "0.2 0" }, { scale: "1.12 1.25" }, { scale: "1" }],
          { duration: 350, easing: "ease-out" },
        );
    }
    el.update(v, fire);
  }
  minus.onclick = () => set(+el.value - 1, "change");
  plus.onclick = () => set(+el.value + 1, "change");
  set(+a("value", 1));
});
define("tags", (el, a, $) => {
  const choices = [...new Set(options(a).filter(Boolean))];
  let active = [
    ...new Set(
      a("value", a("options"))
        .split(",")
        .map((x) => x.trim())
        .filter((x) => choices.includes(x)),
    ),
  ];
  function draw(fire) {
    el.innerHTML = active
      .map(
        (v) =>
          `<button type="button" aria-label="移除${esc(v)}">${art("berry")}${esc(v)}${icon("x")}</button>`,
      )
      .join("");
    el.querySelectorAll("button").forEach(
      (btn, i) =>
        (btn.onclick = () => {
          active.splice(i, 1);
          draw("change");
        }),
    );
    if (active.length < choices.length) {
      el.insertAdjacentHTML("beforeend", stepButton("plus", "添加标签"));
      $(".nu-round").onclick = () => {
        active.push(choices.find((v) => !active.includes(v)));
        active.sort((a, b) => choices.indexOf(a) - choices.indexOf(b));
        draw("change");
      };
    }
    el.update(active.join(","), fire);
  }
  draw();
});
define("pages", (el, a) => {
  const total = Math.floor(clamp(+a("total", 5), 1, 999));
  function draw(n, fire) {
    const v = Math.floor(clamp(n, 1, total)),
      start = clamp(v - 1, 1, Math.max(1, total - 2));
    el.innerHTML =
      stepButton("left", "上一页") +
      Array.from(
        { length: Math.min(3, total) },
        (_, idx) =>
          `<button type="button" aria-current="${idx + start === v ? "page" : "false"}">${art("pebble")}${start + idx}</button>`,
      ).join("") +
      stepButton("right", "下一页");
    const buttons = el.querySelectorAll("button");
    buttons[0].disabled = v === 1;
    buttons[buttons.length - 1].disabled = v === total;
    buttons.forEach(
      (btn, i) =>
        (btn.onclick = () =>
          draw(
            !i ? v - 1 : i === buttons.length - 1 ? v + 1 : start + i - 1,
            "change",
          )),
    );
    if (fire)
      el.querySelector("[aria-current=page]").focus({ preventScroll: true });
    el.update(v, fire);
  }
  draw(+a("value", 1));
});
// Navigation groups share value, arrow navigation and roving focus.
const nav = (el, a, $) => {
  const items = options(a);
  const type = el.localName.slice(2);
  const names = ["shoot", "sprig", "marigold", "berry"];
  const symbol = (i) =>
    type === "steps"
      ? names[i % names.length]
      : type === "tabs"
        ? ["cherry", "sunflower", "maple", "flake"][i % 4]
        : "bud";
  el.innerHTML = `<div class="nu-nav">${items.map((v, i) => `<button type="button">${art(symbol(i))}${esc(v)}</button>`).join("")}</div><output></output>`;
  const buttons = [...el.querySelectorAll("button")];
  function select(i, fire) {
    buttons.forEach((btn, j) => {
      btn.setAttribute("aria-pressed", j === i);
      btn.classList.toggle("past", j < i);
      btn.tabIndex = j === i ? 0 : -1;
    });
    if (fire) buttons[i].focus({ preventScroll: true });
    $("output").textContent = a("notes").split("|")[i] || "";
    if (fire)
      animate(
        $("output"),
        [
          { opacity: 0.2, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 230 },
      );
    el.update(items[i], fire);
  }
  buttons.forEach((btn, i) => (btn.onclick = () => select(i, "change")));
  el.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      const i = items.indexOf(el.value);
      e.preventDefault();
      select(
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? items.length - 1
            : (i + (e.key === "ArrowLeft" ? -1 : 1) + items.length) %
              items.length,
        "change",
      );
    }
  };
  select(Math.max(0, items.indexOf(a("value"))));
};
["tabs", "steps", "crumb"].forEach((name) => define(name, nav));
define("collapse", (el, a, $) => {
  el.innerHTML = `<details><summary>${art("fern")}${esc(a("label", "展开"))}${icon("down")}</summary><div>${el.source}</div></details>`;
  const details = $("details");
  details.open = el.hasAttribute("open");
  details.ontoggle = () => {
    el.toggleAttribute("open", details.open);
    if (details.open)
      animate(
        $("div"),
        [
          { opacity: 0, transform: "translateY(-7px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320 },
      );
  };
});
define("carousel", (el, a, $) => {
  const items = options(a);
  const images = a("images", "blue,orange,fern")
    .split(",")
    .filter((k) => /^[a-z]+$/.test(k));
  el.innerHTML =
    stepButton("left", "前一个") +
    '<figure aria-live="polite"></figure>' +
    stepButton("right", "后一个");
  const [prev, next] = el.querySelectorAll("button");
  function show(i, dir) {
    const frame = $("figure");
    frame.innerHTML =
      art(images[i % images.length] || "bud") +
      "<figcaption>" +
      esc(items[i]) +
      "</figcaption>";
    if (dir)
      animate(
        frame,
        [
          {
            transform: `translateX(${dir * 27}px) rotate(${dir * 6}deg)`,
            opacity: 0,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 350, easing: "ease-out" },
      );
    el.update(items[i], dir ? "change" : undefined);
  }
  const go = (dir) =>
    show((items.indexOf(el.value) + items.length + dir) % items.length, dir);
  prev.onclick = () => go(-1);
  next.onclick = () => go(1);
  let x = 0;
  $("figure").onpointerdown = (e) => {
    x = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  $("figure").onpointerup = (e) => {
    if (Math.abs(e.clientX - x) > 35) go(e.clientX < x ? 1 : -1);
  };
  show(Math.max(0, items.indexOf(a("value"))), 0);
});
define("badge", (el, a, $) => {
  const count = clamp(+a("count", 3), 1, 99);
  el.innerHTML = `<button type="button">${art("mushroom")}<b></b></button><output></output>`;
  function show(n, fire) {
    $("b").textContent = n;
    $("b").hidden = !n;
    $("output").textContent = n ? "新消息 · " + n : "全部已读";
    $("button").setAttribute("aria-label", n ? "标为已读" : "恢复未读");
    el.update(n, fire);
  }
  $("button").onclick = () => show(+el.value ? 0 : count, "change");
  show(+a("value", count));
});
define("tree", (el, a) => {
  el.innerHTML = `<details open><summary>${icon("down")}${art("bud")}${esc(a("label", "自然笔记"))}</summary><div>${options(
    a,
  )
    .map((v) => `<button type="button">${art("seed")}${esc(v)}</button>`)
    .join("")}</div></details>`;
  const nodes = el.querySelectorAll("button");
  function select(v, fire) {
    nodes.forEach((b) => b.setAttribute("aria-pressed", b.textContent === v));
    el.update(v, fire);
  }
  nodes.forEach(
    (btn) => (btn.onclick = () => select(btn.textContent, "change")),
  );
  select(a("value", options(a)[0]));
});
function popover(el, a, $) {
  const type = el.localName.slice(2);
  const menu = type === "menu";
  const label = esc(menu && el.value ? el.value : a("label", "打开"));
  el.innerHTML = `<button type="button" class="nu-opener" aria-expanded="false">${art(menu ? "bud" : "mushroom")}${label}${menu ? icon("down") : ""}</button><div class="nu-float" id="${el.uid}" hidden></div>`;
  const opener = $(".nu-opener"),
    panel = $(".nu-float");
  panel.innerHTML = menu
    ? options(a)
        .map((v) => `<button type="button">${esc(v)}</button>`)
        .join("")
    : el.source;
  opener.setAttribute(menu ? "aria-controls" : "aria-describedby", el.uid);
  if (!menu) panel.setAttribute("role", "tooltip");
  function open(flag) {
    panel.hidden = !flag;
    opener.setAttribute("aria-expanded", flag);
    if (flag)
      animate(
        panel,
        [
          { opacity: 0, translate: "0 5px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 180 },
      );
  }
  if (menu)
    panel.querySelectorAll("button").forEach(
      (btn) =>
        (btn.onclick = () => {
          opener.childNodes[1].textContent = btn.textContent;
          el.update(btn.textContent, "change");
          open(false);
          opener.focus();
        }),
    );
  else {
    opener.onpointerenter = (e) => {
      if (e.pointerType === "mouse") open(true);
    };
    opener.onpointerleave = () => open(false);
    opener.onfocus = () => {
      if (opener.matches(":focus-visible")) open(true);
    };
  }
  opener.onclick = () => open(menu ? panel.hidden : true);
  el.onkeydown = (e) => {
    if (e.key === "Escape") {
      opener.focus();
      open(false);
    }
  };
  const dismiss = (e) => {
    if (!el.contains(e.target)) open(false);
  };
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
  el.cleanup = () => {
    document.removeEventListener("pointerdown", dismiss);
    document.removeEventListener("focusin", dismiss);
  };
}
["menu", "tooltip"].forEach((key) => define(key, popover));
define("toast", (el, a, $) => {
  el.innerHTML = `<button type="button" class="nu-opener">${art("marigold")}${esc(a("label", "显示提示"))}</button>`;
  $("button").onclick = () => {
    burst($("button"), "daisy", 5);
    notify(a("message", "已完成"), "marigold");
  };
});
function overlay(el, a, $) {
  const drawer = el.localName === "n-drawer";
  const title = esc(a("label", "打开"));
  el.innerHTML = `<button type="button" class="nu-opener" aria-haspopup="dialog">${art(drawer ? "fern" : "seed")}${title}${icon(drawer ? "panel" : "expand")}</button>
      <dialog aria-label="${title}" class="nu-overlay">
        <div class="nu-overlay-body">${stepButton("x", "关闭")}${art(drawer ? "fern" : "seed")}<h3>${title}</h3>
        <div>${el.source}</div><button type="button" class="nu-opener">${esc(a("confirm", "知道了"))}</button></div>
      </dialog>`;
  const panel = $("dialog");
  $(".nu-opener").onclick = () => panel.showModal();
  panel.onclick = (e) => {
    if (e.target === panel) panel.close();
  };
  $(".nu-round").onclick = () => panel.close();
  panel.querySelector(".nu-opener").onclick = () => {
    panel.close();
    el.dispatchEvent(new CustomEvent("confirm", { bubbles: true }));
  };
}
["dialog", "drawer"].forEach((name) => define(name, overlay));
function pending(el, a, $) {
  const flower = el.localName === "n-loading";
  el.innerHTML = `<button type="button" aria-label="重播加载动画">
      <span class="nu-busy">${flower ? '<span class="nu-swarm">' + art("fern") + "<i></i><i></i><i></i></span>" : "<i></i><i></i><i></i>"}</span>
      <span class="nu-complete" hidden>${flower ? art("seed") : art("bud")}${esc(a("label", "加载完成"))}</span>
      <span class="nu-again">${icon("reset")}重播</span></button>`;
  let timer;
  const stop = () => {
    $(".nu-busy").hidden = true;
    $(".nu-complete").hidden = false;
    el.setAttribute("aria-busy", "false");
  };
  const play = () => {
    clearTimeout(timer);
    $(".nu-busy").hidden = false;
    $(".nu-complete").hidden = true;
    el.setAttribute("aria-busy", "true");
    if (a("duration")) timer = setTimeout(stop, +a("duration"));
  };
  $("button").onclick = play;
  const watcher = new IntersectionObserver((items) => {
    if (items[0].isIntersecting) {
      play();
      watcher.disconnect();
    }
  });
  watcher.observe(el);
  el.cleanup = () => {
    watcher.disconnect();
    clearTimeout(timer);
  };
}
["loading", "skeleton"].forEach((name) => define(name, pending));
