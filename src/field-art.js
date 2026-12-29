import { art, currentHabitat } from "./botany.js";
import { randomSequence } from "./habitats.js";
const series = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");

// The frame stretches with the field. Plants at the edges keep their proportions.
export function frame(id, material, specimen) {
  const random = randomSequence(864);
  const shape =
    material === "wood"
      ? "M3 15 Q8 2 29 4 C76 7 107 1 162 4 S249 1 291 6 Q302 17 296 34 Q299 56 277 56 C193 53 148 61 74 56 Q34 54 16 56 Q0 55 3 39Z"
      : material === "leaf"
        ? "M2 36Q6 3 41 4 Q102 1 177 4 T296 11Q299 55 267 56 Q182 59 99 56T9 50Z"
        : "M3 29Q3 3 32 4Q149 0 269 4Q298 4 297 31Q295 58 267 56Q160 60 26 56Q2 55 3 29Z";
  const texture =
    material === "wood"
      ? series(23, (i) => {
          const y = 2 + i * 2.6;
          return `<path d="M0 ${y} Q43 ${y - 6 * random()} 90 ${y} T181 ${y - 1} Q211 ${y + random() * 9 - 4} 244 ${y} T305 ${y - 1}" opacity="${0.08 + random() * 0.19}" />`;
        }) +
        series(
          6,
          (i) =>
            `<ellipse cx="252" cy="10" rx="${7 + i * 5}" ry="${1 + i * 1.8}" opacity=".25"/>`,
        )
      : material === "water"
        ? series(
            15,
            (i) =>
              `<path d="M${random() * 260} ${random() * 55}q12 2 32 0t37 0" opacity=".24"/>`,
          )
        : series(
            18,
            (i) =>
              `<path d="M${i * 18 - 8} 57q27 -23 32 -56m-19 39l24 -11m-14 -6l-6 -17" opacity=".18"/>`,
          );
  return `<span aria-hidden="true" class="nu-frame" data-material="${material}"><svg viewBox="0 0 300 60" preserveAspectRatio="none">
 <defs><linearGradient id="${id}-wash" x1="0" y1="0" x2=".04" y2="1"><stop stop-color="var(--rim)"/><stop offset=".19" stop-color="var(--sheet)"/><stop offset=".68" stop-color="var(--surface)"/><stop offset="1" stop-color="var(--rim)"/></linearGradient>
 <clipPath id="${id}-cut"><path d="${shape}"/></clipPath></defs>
 <path d="${shape}" fill="url(#${id}-wash)" stroke="var(--line)" stroke-width="1.15"/>
 <g clip-path="url(#${id}-cut)" stroke="var(--line)" stroke-width=".77" fill="none">
 ${texture}
 <path d="${shape}" stroke="var(--glow)" stroke-width="5"/>
 <path d="${shape}" transform="translate(4 3) scale(.973 .90)" opacity=".5"/>
 </g></svg>
 <span class="nu-sprig">${art(material === "water" ? "lotus" : "bud")}${art(specimen)}</span>
 <span class="nu-beads"></span></span>`;
}

// Distant hills and a pair of close branches frame the popup heading.
export function vista() {
  const h = currentHabitat();
  const ridge =
    horizon(h) ||
    series(21, (i) => {
      const x = i < 11 ? i * 8 : 328 - (i - 11) * 8,
        y = 12 + Math.abs(i - 10) * 2 + (i % 3) * 4;
      return `<path transform="translate(${x} 65)" d="M-9 0L0 -${y}L9 0Z" opacity=".${(i % 5) + 2}"/>`;
    });
  return `<span class="nu-vista" aria-hidden="true"><svg viewBox="0 0 328 66" preserveAspectRatio="none">
 <circle cx="245" cy="19" r="12" fill="#ffcb6b" opacity=".67"/>
 <g fill="var(--moss)"><path d="M0 15 Q47 6 91 44T190 51Q225 42 256 29T328 14V66H0" opacity=".16"/>
 <path d="M0 20Q65 39 94 53T200 58Q302 38 328 22V66H0" opacity=".28"/>${ridge}</g>
 <path d="M0 44Q46 50 63 58T194 63Q302 59 328 44V66H0" fill="var(--fern)" opacity=".45"/>
 <path d="M65 12q5 0 7 4q2 -4 7 -4m-22 10q3 0 5 3q2 -3 6 -3" fill="none" stroke="var(--fern)"/>
 </svg>${art(["dune", "cactus", "sea", "pond", "flood"].includes(h.horizon) ? "bud" : "fern")}${art("bud")}${art("marigold")}</span>`;
}

// Paint the horizon for the active biome when opening a picker.
export function horizon(h) {
  const dry = h.horizon === "dune" || h.horizon === "cactus";
  const water = h.wet;
  if (dry)
    return `<path fill="#d99958" opacity=".45" d="M0 30Q39 17 114 59T280 37Q305 22 328 26V66H0Z"/><path stroke="var(--fern)" stroke-width="6" stroke-linecap="round" fill="none" d="M40 61V23M40 43Q29 43 29 34M40 49Q54 48 54 37M282 60V31M282 45Q270 45 270 38"/>`;
  if (water)
    return `<path d="M0 45Q95 67 328 44V66H0" fill="#60a7b8" opacity=".49"/><path stroke="var(--surface)" d="M16 48h50m33 9h19m24 3h55m35 -6h36m-6 -4h28"/><g fill="var(--moss)">${series(7, (i) => `<ellipse cx="${i < 4 ? i * 21 : 320 - 24 * (i - 4)}" cy="${56 + 5 * Math.sin(i * 3.7)}" rx="15" ry="3"/>`)}</g>`;
  if (["alpine", "tundra"].includes(h.horizon))
    return '<path fill="var(--moss)" d="M0 33L42 11 72 35 95 30 138 65H0M328 17L260 53 247 37 189 65H328"/><path fill="#fff" d="M22 22L42 11 62 27 47 21 43 25 40 19Z"/>';
  if (["savanna", "grass"].includes(h.horizon))
    return series(
      12,
      (i) =>
        `<path transform="translate(${i < 6 ? i * 9 : 328 - (i - 6) * 10} 65)" d="M0 0q1 -12 10 -${18 + (i % 3) * 10}" stroke="var(--moss)" stroke-width="2" fill="none"/>`,
    );
  return "";
}
