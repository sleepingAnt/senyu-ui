import { t } from "./locale.js";
import { art } from "./botany.js";
import { icon, esc } from "./ui.js";
import { values } from "./fields.js";
const specimens = ["bud", "marigold", "acorn", "fern", "mushroom", "berry"];

export function segmented(el, a, $) {
  const options = values(a("options"));
  if (!options.length) return;
  el.setAttribute("role", "radiogroup");
  el.setAttribute("aria-label", a("label", t("分段选择")));
  el.innerHTML = options
    .map(
      (text, i) =>
        `<button type="button" role="radio">${art(specimens[i % 6])}${esc(text)}</button>`,
    )
    .join("");
  const buttons = [...el.children];
  function choose(index, fire) {
    buttons.forEach((b, i) => {
      b.tabIndex = i === index ? 0 : -1;
      b.setAttribute("aria-checked", i === index);
    });
    if (fire) buttons[index].focus({ preventScroll: true });
    el.update(
      options[index],
      fire && options[index] !== el.value ? "change" : null,
    );
  }
  buttons.forEach((b, i) => {
    b.onclick = () => choose(i, true);
    b.onkeydown = (e) => {
      const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[
        e.key
      ];
      if (!d) return;
      e.preventDefault();
      choose((i + d + buttons.length) % buttons.length, true);
    };
  });
  choose(Math.max(options.indexOf(a("value")), 0), false);
}

// Keep a single real input so paste, mobile autofill and cursor editing work.
export function pin(el, a, $) {
  const size = Math.min(8, Math.max(3, Math.floor(+a("length")) || 6));
  el.innerHTML =
    `<input inputmode="numeric" autocomplete="one-time-code" aria-label="${esc(a("label", t("验证码")))}" pattern="[0-9]{${size}}" ${el.hasAttribute("required") ? "required" : ""}>` +
    Array.from(
      { length: size },
      () => `<span aria-hidden="true">${art("log")}<b></b></span>`,
    ).join("");
  const input = $("input"),
    slots = [...el.querySelectorAll("b")];
  input.value = el.value;
  function caret() {
    const pos = Math.min(size - 1, input.selectionStart);
    slots.forEach((b, i) =>
      b.parentElement.classList.toggle(
        "nu-at",
        i === pos || (i >= pos && i < input.selectionEnd),
      ),
    );
  }
  function sync() {
    const pos = input.value
      .slice(0, input.selectionStart)
      .replace(/\D/g, "").length;
    const v = input.value.replace(/\D/g, "").slice(0, size);
    if (v !== input.value) {
      input.value = v;
      input.setSelectionRange(pos, pos);
    }
    slots.forEach((b, i) => (b.textContent = v[i] || ""));
    el.secret = v;
    el.formField?.setFormValue(v);
    el.formField?.setValidity(
      input.validity.valid ? {} : { customError: true },
      t("请输入 {n} 位数字").replace("{n}", size),
      input,
    );
    caret();
  }
  input.oninput = sync;
  input.onfocus = input.onkeyup = input.onselect = caret;
  input.onclick = (e) => {
    const pos = Math.floor((e.offsetX / input.offsetWidth) * size);
    input.setSelectionRange(pos, pos);
    caret();
  };
  sync();
}

export function transfer(el, a, $) {
  const options = values(a("options"));
  const saved = new Set(values(a("value")));
  el.innerHTML = `<div role="group" aria-label="${t("可选")}"><b>${t("可选")}</b></div><section><button type="button" aria-label="${t("移入")}">${icon("right")}</button><button type="button" aria-label="${t("移出")}">${icon("left")}</button></section><div role="group" aria-label="${t("已选")}"><b>${t("已选")}</b></div>`;
  const cols = [el.firstElementChild, el.lastElementChild];
  const actions = [...el.querySelectorAll("button")];
  const selected = (col) => [...col.querySelectorAll("input:checked")];
  const paint = () =>
    actions.forEach((b, i) => (b.disabled = !selected(cols[i]).length));
  options.forEach((v, i) => {
    cols[+saved.has(v)].insertAdjacentHTML(
      "beforeend",
      `<label><input type="checkbox" value="${esc(v)}">${art(specimens[i % 6])}<span>${esc(v)}</span></label>`,
    );
  });
  for (const input of el.querySelectorAll("input")) {
    input.oninput = (e) => e.stopPropagation();
    input.onchange = (e) => {
      e.stopPropagation();
      paint();
    };
  }
  const update = (event) =>
    el.update(
      [...cols[1].querySelectorAll("input")]
        .map((node) => node.value)
        .join(","),
      event,
    );
  actions.forEach(
    (b, i) =>
      (b.onclick = () => {
        for (const input of selected(cols[i])) {
          input.checked = false;
          cols[1 - i].append(input.parentElement);
        }
        paint();
        update("change");
        cols[1 - i]
          .querySelector("label:last-child input")
          ?.focus({ preventScroll: true });
      }),
  );
  paint();
  update();
}
export function upload(el, a, $) {
  let label = a("label", t("选择文件"));
  el.innerHTML = `<label>${art("fern")}<input type="file" aria-label="${esc(label)}" accept="${esc(a("accept"))}" ${el.hasAttribute("required") ? "required" : ""}><span></span></label><button type="button" aria-label="${t("移除文件")}">${icon("x")}</button>`;
  const input = $("input"),
    clear = $("button");
  const update = () => {
    const file = input.files[0];
    $("label>span:last-child").textContent = file ? file.name : label;
    clear.hidden = !file;
    el.formField?.setFormValue(file || null);
    el.formField?.setValidity(
      input.validity.valid ? {} : { valueMissing: true },
      t("请选择文件"),
      input,
    );
  };
  clear.onclick = () => {
    input.value = "";
    update();
    input.focus();
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  el.localize = () => {
    label = a("label", t("选择文件"));
    input.setAttribute("aria-label", label);
    clear.setAttribute("aria-label", t("移除文件"));
    update();
  };
  input.oninput = input.onchange = update;
  update();
}
export function timeline(el, a) {
  const notes = a("notes").split("|");
  el.innerHTML =
    "<ol>" +
    a("options")
      .split(",")
      .map(
        (text, i) =>
          `<li>${art(specimens[i % 6])}<b>${esc(text)}</b><span>${esc(notes[i] || "")}</span></li>`,
      )
      .join("") +
    "</ol>";
}
export function alertBox(el, a, $) {
  el.innerHTML = `<div role="status">${art("marigold")}<span>${esc(a("message", t("记录已保存")))}</span><button type="button" aria-label="${t("关闭")}">${icon("x")}</button></div><button type="button" hidden>${t("重新显示")}</button>`;
  const box = $("div"),
    again = el.lastElementChild;
  $("div button").onclick = () => {
    box.hidden = true;
    again.hidden = false;
    again.focus();
    el.dispatchEvent(new CustomEvent("dismiss", { bubbles: true }));
  };
  again.onclick = () => {
    box.hidden = false;
    again.hidden = true;
    $("div button").focus();
  };
}
