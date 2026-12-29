import { tr, installLanguage, staticLabels, translateDemo } from "./lang.js";
const main = document.querySelector("main");
const source = document.querySelector("template").content;
const habitats = Object.values(Senyu.environments);
const place = source.querySelector("#place");
const season = source.querySelector("#season");
place.setAttribute("options", habitats.map((h) => h.title).join(","));
place.setAttribute("images", habitats.map((h) => h.symbol).join(","));
const controls = [...source.querySelectorAll("nav > *, form div > *")].map(
  (el) => [el, el.outerHTML],
);
main.append(source);
const update = staticLabels(document.body);
const form = document.querySelector("form");
const note = document.querySelector("#note");
let entry;
function render() {
  update();
  renderEntry();
  document.title = tr("自然观察札记") + " · " + tr("森语 UI");
}
document.addEventListener("senyu:localizing", () => {
  for (const [el, markup] of controls)
    translateDemo({ children: [el] }, markup);
});
document.addEventListener("localechange", render);
installLanguage();
render();
function change() {
  const index = (el) => el.getAttribute("options").split(",").indexOf(el.value);
  Senyu.setScene(habitats[index(place)].id, Senyu.seasons[index(season)]);
}
document.querySelector("nav").onchange = change;
change();
document.querySelector("#clear-note").onclick = () => {
  form.reset();
  entry = null;
  note.textContent = tr("这份示例只在当前页面生成记录。");
};
form.onsubmit = (event) => {
  event.preventDefault();
  const data = new FormData(form);
  // Keep the submitted snapshot separate from any edits made afterwards.
  const index = (name) =>
    form
      .querySelector('[name="' + name + '"]')
      .getAttribute("options")
      .split(",")
      .indexOf(data.get(name));
  entry = {
    place: data.get("place"),
    date: data.get("date"),
    species: index("species"),
    time: index("time"),
    humidity: data.get("humidity"),
    breeze: data.has("breeze"),
  };
  renderEntry();
  Senyu.notify(tr("观察记录已生成"));
};
function renderEntry() {
  if (!entry) return;
  const option = (name) =>
    form
      .querySelector('[name="' + name + '"]')
      .getAttribute("options")
      .split(",")[entry[name]];
  const date =
    entry.date &&
    new Intl.DateTimeFormat(Senyu.getLocale(), { timeZone: "UTC" }).format(
      new Date(entry.date),
    );
  note.textContent = [
    entry.place,
    date,
    option("species"),
    option("time"),
    tr("空气湿度") + " " + entry.humidity + "%",
    tr(entry.breeze ? "微风" : "无风"),
  ]
    .filter(Boolean)
    .join(" · ");
}
