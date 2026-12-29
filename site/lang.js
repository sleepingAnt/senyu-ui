import { words, demo, journal } from "./words.js";
const api = window.Senyu;
export const language = () => api.getLocale();
export const zh = () => language() === "zh-CN";
export function tr(key) {
  if (zh()) return key;
  if (key === "搜索组件…") return tr("搜索组件") + "…";
  for (const lookup of [words, demo, journal]) {
    const translated = lookup(key, language());
    if (translated !== key) return translated;
  }
  return api.t(key);
}
// Translate only authored UI strings. Keep text entered by a visitor out of the catalog.
export const localMarkup = (markup) =>
  zh()
    ? markup
    : markup.replace(/[\p{Script=Han}][\p{Script=Han}，。…？、]*/gu, (key) =>
        api.esc(tr(key)),
      );
export function translateDemo(container, source) {
  const template = document.createElement("template");
  template.innerHTML = localMarkup(source);
  const next = template.content.children;
  Array.from(container.children).forEach((el, i) => {
    if (!el.mounted || !next[i]) return;
    const replacement = next[i];
    const options = el.getAttribute("options")?.split(",");
    const updated = replacement.getAttribute("options")?.split(",");
    el.updating = true;
    try {
      if (
        options &&
        updated &&
        !["n-search", "n-timeline"].includes(el.localName)
      ) {
        const map = (v) => updated[options.indexOf(v)] ?? v;
        const convert = (v) => v.split(",").map(map).join(",");
        if (el.value) el.setAttribute("value", convert(el.value));
        if (el.original.value) el.original.value = convert(el.original.value);
      }
      for (const attr of replacement.attributes)
        if (!["value", "checked", "name"].includes(attr.name))
          el.setAttribute(attr.name, attr.value);
      el.source = replacement.innerHTML;
    } finally {
      el.updating = false;
    }
  });
}
export function installLanguage() {
  const select = document.querySelector("#language");
  const names = Object.values(api.languages);
  const ids = Object.keys(api.languages);
  select.setAttribute("options", names.join(","));
  let saved;
  try {
    saved = localStorage.getItem("senyu-locale");
  } catch {}
  const query = new URLSearchParams(location.search).get("lang");
  const preferred = api.resolveLocale(query || saved || navigator.language);
  api.setLocale(preferred);
  const update = () => {
    select.setAttribute("label", tr("语言"));
    select.value = api.languages[language()];
    select.setAttribute("aria-label", tr("语言"));
    select.title = tr("语言");
    select.dataset.lang = language().split("-")[0].toUpperCase();
    select.style.setProperty(
      "--locale-id",
      JSON.stringify(select.dataset.lang),
    );
  };
  update();
  document.addEventListener("localechange", update);
  select.onchange = () => {
    api.setLocale(ids[names.indexOf(select.value)]);
    try {
      localStorage.setItem("senyu-locale", language());
    } catch {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", language());
      history.replaceState(null, "", url.href);
    }
  };
}
// Capture just static labels before injecting dynamic content into the page.
export function staticLabels(scope) {
  const writes = [];
  for (const el of scope.querySelectorAll("*")) {
    if (el.matches("script,style,template") || el.closest(".nu")) continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const key = node.data.trim();
      if (!/[\p{Script=Han}]/u.test(key)) continue;
      const source = node.data;
      writes.push(() => (node.data = source.replace(key, tr(key))));
    }
    for (const attr of ["title", "aria-label", "placeholder"]) {
      const key = el.getAttribute(attr);
      if (key) writes.push(() => el.setAttribute(attr, tr(key)));
    }
  }
  return () => writes.forEach((write) => write());
}
