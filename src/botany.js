import { habitat, randomSequence } from "./habitats.js";

const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const num = (n) => +n.toFixed(2);
const pt = (x, y) => num(x) + " " + num(y);
const path = (d, fill, stroke = "none", width = 1, opacity = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line = (d, color, width = 1, opacity = 1) =>
  path(d, "none", color, width, opacity);
const oval = (x, y, rx, ry, fill, opacity = 1) =>
  `<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${fill}" opacity="${opacity}"/>`;
const group = (transform, inside, cls = "") =>
  `<g class="${cls}" transform="${transform}">${inside}</g>`;
const place = (x, y, angle, scale, inside) =>
  group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`, inside);
const dew = (x, y, r) =>
  '<g class="nu-dew" data-x="' +
  x +
  '">' +
  oval(x, y + 1, r, r, "#001d2d", 0.29) +
  oval(x, y, r, r, "url(#@drop)") +
  oval(x - r * 0.31, y - r * 0.48, r * 0.29, r * 0.18, "#fff", 0.93) +
  "</g>";
function gradient(name, colors, radial = false) {
  const tag = radial ? "radialGradient" : "linearGradient";
  return `<${tag} id="@${name}" ${radial ? 'cx=".34" cy=".22" r=".82"' : 'x1=".25" y1="0" x2=".39" y2="1"'}>${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</${tag}>`;
}
const dropFill = ["#ffffff", "#c1e7e1", "#4aa1aa", "#9be6ea", "#42778a"];
const wood = ["#ffd787", "#cd9253", "#905030", "#502914"];
function lamina(shape, colors, winter, season = 1) {
  const [light, mid, dark, edge] = colors;
  const rnd = randomSequence(130);
  const pad = ["prickly", "lotus", "lily"].includes(shape);
  const parallel = [
    "bamboo",
    "reed",
    "kelp",
    "gum",
    "banana",
    "olive",
  ].includes(shape);
  const axis = (t) => 53 - 4 * Math.sin(t * 3.5) - 8 * t;
  const xy = (t, y = 0) => pt(22 + 212 * t, axis(t) + y);
  function height(t, side) {
    const phase = Math.PI * t,
      u = phase * 2;
    let h = Math.sin(phase) ** (pad ? 0.4 : parallel ? 0.82 : 0.63);
    if (shape === "oak")
      h *=
        0.93 +
        0.138 * Math.cos(7 * u + side * 0.65) -
        0.043 * Math.cos(14 * u + side);
    if (["birch", "willow", "avens"].includes(shape))
      h *= 0.97 + 0.036 * Math.sin(u * 34);
    if (shape === "kelp") h *= 0.92 + 0.11 * Math.cos(u * 9);
    if (shape === "banana")
      h *= 0.98 - 0.24 * Math.pow(Math.max(0, Math.sin(u * 7.4 + side)), 12);
    if (shape === "acacia") h *= 0.88 + 0.14 * Math.sin(u * 12);
    if (shape === "milkweed" || shape === "mangrove")
      h *= 1.02 - 0.16 * Math.cos(phase);
    if (shape === "lily" && t < 0.14) h *= 1.36;
    if (shape === "lotus") h *= 0.96 + 0.045 * Math.cos(9 * u + side);
    if (shape === "olive" || shape === "bamboo") h *= 0.83;
    if (shape === "gum") h *= 0.91 + side * 0.23 * Math.sin(phase * 2);
    if (!pad && season === 0) h *= 0.91 + 0.048 * Math.sin(u * 3 + side);
    if (!pad && season === 2)
      h *= 1 - 0.145 * Math.pow(Math.max(0, Math.sin(5 * u + side)), 24);
    if (winter) h *= 0.89;
    return side * (42 + side * 1.7) * h;
  }
  const outline = (side) =>
    "M" +
    xy(0) +
    repeat(144, (i) => {
      const t = (i + 1) / 144;
      return " L" + xy(t, height(t, side));
    });
  const shapePath =
    outline(-1) +
    " " +
    repeat(144, (i) => {
      const t = 1 - (i + 1) / 144;
      return " L" + xy(t, height(t, 1));
    }) +
    "Z";
  let s = gradient("leaf", colors) + path(shapePath, "url(#@leaf)", edge, 1.4);
  s += path(outline(1) + " Q123 42 22 53", edge, "none", 0, 0.17);
  s += line(outline(-1), light, 1.5, 0.82);
  if (shape === "prickly") {
    s += repeat(30, (i) => {
      const t = 0.08 + (i % 8) * 0.116 + Math.floor(i / 8) * 0.01;
      const y = height(t, 1) * (0.49 * Math.floor(i / 8) - 0.72);
      return group(
        "translate(" + xy(t, y) + ")",
        oval(0, 0, 4, 3, edge, 0.54) +
          line("M-4 -5L0 0 3 -8M0 0L6 1", "#ffe5a5", 1.3),
      );
    });
  } else if (pad) {
    s +=
      repeat(22, (i) => {
        const t = ((i % 11) + 0.5) / 11,
          sign = i < 11 ? -1 : 1;
        return line(
          "M109 49 Q" +
            xy((t + 0.4) / 2, height(t, sign) * 0.27) +
            " " +
            xy(t, height(t, sign) * 0.97),
          light,
          1.3,
          0.62,
        );
      }) + oval(109, 49, 5, 3, light);
    if (shape === "lily") s += path("M21 43 L101 49 L22 59Z", edge);
  } else {
    for (const side of [-1, 1]) {
      const n = parallel ? 36 : 10;
      if (parallel && shape !== "banana") {
        s += repeat(12, (i) => {
          let curve = "M" + xy(0);
          for (let j = 1; j <= 36; j++)
            curve += " L" + xy(j / 36, (height(j / 36, side) * i) / 12);
          return line(curve, light, 0.9, 0.34);
        });
      } else {
        s += repeat(n, (i) => {
          const t = (i + 0.85) / n,
            from = t - (shape === "banana" ? 0.065 : 0.21) * (1 - t * 0.62);
          const base = Math.max(0.01, from);
          const y = height(t, side) * 0.98;
          const vein =
            "M" +
            xy(base) +
            " Q" +
            xy((base + t) / 2, y * 0.29) +
            " " +
            xy(t, y);
          let v =
            line(vein, edge, parallel ? 1 : 2.8, 0.21) +
            line(vein, light, parallel ? 0.7 : 1.15, 0.63);
          if (!parallel)
            v += repeat(4, (j) => {
              const f = 0.25 + j * 0.16,
                u = base + (t - base) * f;
              return line(
                "M" +
                  xy(u, y * (0.58 * f + 0.42 * f * f)) +
                  " q8 " +
                  side * 6 +
                  " 16 " +
                  side * 5,
                light,
                0.7,
                0.33,
              );
            });
          return v;
        });
      }
    }
    s +=
      line("M4 61 Q17 53 33 53 Q103 44 230 46", edge, 3.7, 0.86) +
      line("M4 59 Q17 51 33 51 Q103 42 229 46", light, 1.8, 0.85);
  }
  s += repeat(78, () => {
    const t = 0.07 + rnd() * 0.84;
    return oval(
      22 + t * 212,
      axis(t) + height(t, rnd() > 0.5 ? 1 : -1) * rnd() * 0.93,
      rnd() * 1.6,
      0.65,
      light,
      0.31,
    );
  });
  if (winter)
    s +=
      line(outline(-1), "#f1fcff", 4, 0.91) +
      repeat(31, (i) => {
        const t = 0.05 + i * 0.03;
        return oval(
          22 + 212 * t,
          axis(t) + height(t, -1),
          2 + rnd() * 3,
          1 + rnd() * 3,
          "#f7ffff",
          0.85,
        );
      });
  else if (season === 2)
    s += repeat(35, () => {
      const t = 0.13 + rnd() * 0.69;
      return oval(
        22 + t * 212,
        axis(t) + height(t, rnd() > 0.5 ? -1 : 1) * rnd() * 0.84,
        1 + rnd() * 2.5,
        1 + rnd() * 1.4,
        edge,
        0.21,
      );
    });
  else if (shape !== "prickly" && shape !== "kelp")
    s += dew(63, 36, 4) + dew(74, 27, 2) + dew(183, 63, 5.2);
  return s;
}
function flower(type, h) {
  const palette =
    {
      daisy: ["#fffeef", "#fff8df", "#dbcca2", "#bc9d65"],
      cherry: ["#ffe3da", "#ffafae", "#df576c", "#9b2839"],
      sunflower: ["#fff7aa", "#ffc51c", "#e3720b", "#a34004"],
      lotus: ["#fff6f7", "#ffc1d4", "#e75c95", "#891958"],
      orchid: ["#ffced9", "#fb819f", "#c32f65", "#721747"],
      campion: ["#feeaff", "#df9cdc", "#b14a96", "#661952"],
    }[type] || h.bloom;
  const count =
    { cherry: 5, sunflower: 17, daisy: 13, orchid: 5, campion: 5, lotus: 9 }[
      type
    ] || 8;
  const p =
    count === 5
      ? "M0 0 C-16 -8 -36 -35 -7 -48 L0 -42 7 -48 C36 -35 16 -8 0 0"
      : "M0 0 Q-25 -33 0 -48 Q23 -35 0 0";
  const floret =
    path(p, "url(#@petal)", palette[3], 0.6) +
    line(
      "M0 -8L0 -39M-1 -12Q-7 -22 -6 -31M1 -11Q6 -20 7 -30",
      palette[3],
      1,
      0.36,
    );
  const ring = (scale, offset) =>
    repeat(count, (i) =>
      place(
        50,
        50,
        (i * 360) / count + offset,
        scale * (i % 2 ? 0.96 : 1),
        floret,
      ),
    );
  return (
    gradient("petal", palette) +
    gradient("pollen", ["#ffeb80", "#ffb82b", "#9c470a"], true) +
    ring(1, 0) +
    (count >= 8 ? ring(0.78, 180 / count) : "") +
    oval(50, 50, 14, 14, "url(#@pollen)") +
    repeat(32, (i) =>
      oval(
        50 + Math.cos(i * 2.4) * Math.sqrt(i) * 2.4,
        50 + Math.sin(i * 2.4) * Math.sqrt(i) * 2.4,
        1.5,
        1.4,
        i % 2 ? "#ffe67e" : "#b3620b",
      ),
    )
  );
}
function sprout(x, y, a, k = 1, fill = "url(#@green)") {
  return place(
    x,
    y,
    a,
    k,
    path("M0 0 Q-7 -28 26 -36 Q33 -4 0 0", fill, "#39632b", 1) +
      line("M0 0L23 -31 M10 -13L11 -24 M13 -17L21 -19", "#e5f399", 1, 0.8),
  );
}
function frond(type) {
  let s = line("M19 96 Q35 33 83 7", "#386629", 4);
  const thin = type === "pine" || type === "grass";
  if (["pine", "fern", "bamboo", "grass", "kelp", "acacia"].includes(type)) {
    const n = thin ? 17 : type === "bamboo" ? 4 : 10;
    return (
      s +
      repeat(n, (i) => {
        const t = i / n,
          x = 19 + 32 * t + 32 * t * t,
          y = 96 - 126 * t + 37 * t * t;
        return [-1, 1]
          .map((sign) =>
            place(
              x,
              y,
              -5 + sign * 56,
              1,
              path(
                "M0 0 Q" +
                  pt(5, thin ? -4 : -14) +
                  " " +
                  pt(39 - 15 * t, -3) +
                  " Q20 " +
                  (thin ? 2 : 10) +
                  " 0 0",
                "url(#@green)",
                "#31522a",
                0.6,
              ),
            ),
          )
          .join("");
      })
    );
  }
  return (
    s +
    sprout(29, 65, -71, 1.38) +
    sprout(28, 65, 35, 1.4) +
    sprout(44, 37, -15, 0.88)
  );
}
function crossSection(type) {
  const stone = type === "stone",
    frozen = type === "ice",
    bamboo = type === "bamboo";
  const palette = frozen
    ? dropFill
    : bamboo
      ? ["#fbeb9e", "#d0de65", "#729139", "#33552b"]
      : wood;
  const rings = repeat(13, (i) => {
    const r = 4 + i * 3.47;
    return line(
      "M" +
        repeat(100, (j) => {
          const a = (j / 99) * 2 * Math.PI,
            R =
              r *
              (1 + 0.024 * Math.sin(a * 5) + 0.03 * Math.sin(a * 3 + i * 0.19));
          return pt(49 + R * Math.cos(a), 51 + R * Math.sin(a)) + " ";
        }),
      palette[3],
      i % 4 ? 1.1 : 2,
      0.55,
    );
  });
  return (
    gradient("ring", palette, true) +
    oval(50, 50, 48, 48, palette[3]) +
    repeat(35, (i) =>
      place(
        50,
        50,
        (i * 360) / 35,
        1,
        oval(0, 42, 5, 7, i % 3 ? palette[2] : palette[3]),
      ),
    ) +
    oval(50, 50, 42, 42, "url(#@ring)") +
    (stone || frozen
      ? repeat(8, (i) =>
          line("M18 " + (30 + i * 6) + " q25 9 64 -6", "#ffebce", 1.5, 0.5),
        )
      : bamboo
        ? oval(50, 50, 29, 29, "#ffe7a2")
        : rings +
          line(
            "M22 15L34 32 35 28 40 36M72 89L63 73M93 45L79 47",
            "#733910",
            1.7,
          ))
  );
}
function fruit(type) {
  if (type === "seedpod")
    return (
      line("M54 55L59 94", "#48672a", 6) +
      path("M8 34L33 78Q57 90 72 65L93 22Z", "#829534", "#394e1c", 2) +
      group(
        "rotate(-8 50 36)",
        oval(50, 34, 44, 24, "url(#@green)") +
          repeat(13, (i) => {
            const x = 50 + Math.cos(i * 2.4) * 10 * Math.sqrt(i),
              y = 34 + Math.sin(i * 2.4) * 5 * Math.sqrt(i);
            return (
              oval(x, y, 6, 4, "#384618") + oval(x, y - 2, 4, 3, "#c4d370")
            );
          }),
      )
    );

  if (type === "acorn")
    return (
      gradient("nut", ["#ffcd70", "#c9752a", "#984712", "#55230e"], true) +
      group(
        "rotate(25 50 50)",
        path("M19 40 Q17 84 50 97 Q83 84 81 40Z", "url(#@nut)", "#643215", 2) +
          line("M28 57Q28 76 45 86", "#ffe499", 3, 0.6) +
          line("M50 22Q46 11 53 5", "#572919", 7) +
          path("M13 47Q12 13 49 14Q88 12 87 47Q50 59 13 47", "#733b18") +
          repeat(4, (j) =>
            repeat(5 + j, (i) =>
              oval(
                50 + (i - (4 + j) * 0.5) * 9,
                22 + 7 * j + (i % 2) * 2,
                5,
                4,
                "url(#@nut)",
              ),
            ),
          ),
      )
    );
  if (type === "cone" || type === "banksia")
    return (
      gradient(
        "cone",
        type === "cone" ? wood : ["#fff4ae", "#e2a820", "#b6521b"],
        true,
      ) +
      oval(50, 50, 27, 41, "#693c25") +
      repeat(8, (j) =>
        repeat(5, (i) =>
          oval(
            49 + (i - 2) * Math.sin((j + 1) * 0.35) * 13,
            89 - j * 10 - (i % 2) * 3,
            9,
            10,
            "url(#@cone)",
          ),
        ),
      )
    );
  if (type === "pod")
    return (
      path("M7 79Q56 92 90 4Q42 53 7 79", "#789028") +
      repeat(5, (i) =>
        oval(22 + 13 * i, 72 - i * i * 1.8 - i * 4, 7, 7, "url(#@green)"),
      )
    );
  if (type === "mushroom")
    return (
      path(
        "M41 45Q43 73 33 89 Q49 99 68 88Q57 69 59 48",
        "#f7e2b9",
        "#995f39",
        2,
      ) +
      path(
        "M4 51Q13 5 50 6Q88 7 96 51Q54 66 4 51",
        "url(#@red)",
        "#812514",
        2,
      ) +
      repeat(8, (i) =>
        oval(
          22 + (i % 4) * 18,
          28 + 15 * Math.floor(i / 4) + 5 * Math.sin(i),
          4,
          3.3,
          "#fff5d6",
        ),
      )
    );
  if (type === "cotton")
    return (
      frond("grass") +
      repeat(8, (i) =>
        oval(43 + (i % 3) * 11, 20 + Math.floor(i / 3) * 10, 11, 12, "#fffcdf"),
      )
    );
  return (
    line("M23 59Q54 28 61 9", "#74401f", 4) +
    sprout(54, 22, 60, 0.92) +
    repeat(type === "pear" ? 1 : 3, (i) =>
      oval(
        type === "pear" ? 50 : 30 + i * 20,
        55 + (i % 2) * 17,
        type === "pear" ? 30 : 22,
        type === "pear" ? 39 : 21,
        "url(#@red)",
      ),
    )
  );
}

// Mirrored wings are separate joints. Keep the abdomen underneath the elytra.
function visitor(kind) {
  if (kind === "fish") {
    return (
      path(
        "M5 29Q22 47 32 45Q62 16 96 48Q68 81 32 55L5 69Q14 49 5 29",
        "#33726d",
        "#143c3c",
        2,
      ) +
      path("M34 48Q60 25 87 46Q61 37 34 48", "#9fcf80") +
      oval(82, 46, 3, 3, "#122f2b") +
      line("M66 40Q60 50 68 58", "#245351", 2)
    );
  }
  const bee = kind === "bee";
  let result = "";
  for (const sign of [-1, 1]) {
    const wing =
      path(
        bee
          ? "M1 0C-3 -24 35 -46 41 -28Q48 -15 1 0Z"
          : "M0 0Q34 -24 48 -12Q49 -2 0 0Z",
        "#e7fcfa",
        "#506669",
        1.2,
        0.85,
      ) +
      line(
        bee
          ? "M0 0L38 -25M13 -8L22 -25M20 -12L34 -14"
          : "M0 0L43 -10M9 -2L22 -11M26 -5L33 -12",
        "#65978f",
        0.85,
      );
    result += group(
      "translate(50 40) scale(" + sign + " 1)",
      line("M2 2L15 -2 20 -9M4 5L21 9 27 6M2 7L16 22 24 21", "#322a20", 2.2) +
        group("", group("rotate(31)", wing) + wing, "nu-wing") +
        line("M0 -11Q1 -22 11 -25", "#301412", 1.8),
    );
  }
  return (
    result +
    (bee
      ? path("M50 92Q14 47 50 42Q86 47 50 92", "#382511") +
        line("M35 58Q50 52 65 58 M39 72Q50 67 61 72", "#ffc931", 7) +
        oval(50, 39, 15, 14, "#905018") +
        repeat(38, (i) =>
          oval(
            50 + 12 * Math.cos(i * 2.4),
            39 + 12 * Math.sin(i * 2.4),
            1.9,
            2.2,
            i % 3 ? "#f3b836" : "#c37f28",
          ),
        )
      : repeat(
          9,
          (i) =>
            oval(50, 45 + 6 * i, 4 - i * 0.19, 4, "#1d4346") +
            oval(49, 45 + 6 * i, 2.3, 2.5, "#4db4cb"),
        ) + oval(50, 37, 6, 12, "#206479")) +
    oval(50, 25, bee ? 10 : 7, 8, "#282218") +
    repeat(
      2,
      (i) =>
        oval(43 + i * 14, 23, 5, 5, bee ? "#3b3121" : "#0a807c") +
        oval(42 + i * 14, 21, 1.5, 1.4, "#fff"),
    )
  );
}
function animal(type) {
  if (["dragonfly", "bee", "fish"].includes(type)) return visitor(type);
  const bug = type === "ladybug" || type === "beetle";
  if (type === "star")
    return path(
      "M50 4L62 35L98 37L69 60L80 95L50 73L18 95L30 60L2 37L38 35Z",
      "url(#@red)",
    );
  const wing =
    type === "blue" ? "#339dde" : type === "monarch" ? "#ed8a21" : "#fbb638";
  let s = "";
  for (const k of [-1, 1]) {
    const mirror = "translate(50 50) scale(" + k + " 1)";
    if (bug) {
      s += group(
        mirror,
        line(
          "M4 -21L22 -29 30 -26 M6 1L32 -2 40 -9 M9 16L35 24 37 34",
          "#30231b",
          4,
        ) + line("M3 -28Q0 -41 17 -43", "#2f2010", 2.3),
      );
    } else {
      s += group(
        mirror,
        line("M1 -14 Q5 -37 13 -40", "#301d18", 2) +
          group(
            "",
            path(
              "M1 0C5 -34 44 -50 48 -37Q48 -10 27 3C57 23 22 59 4 22Z",
              wing,
              "#261c1b",
              4,
            ) +
              line(
                "M2 1Q30 -14 45 -32M1 0L26 3M4 1Q28 11 32 27M4 3L18 35M5 -5L23 -32M17 -10L37 -10",
                "#281916",
                2,
              ) +
              repeat(6, (i) =>
                oval(38 - i * 5, -37 + i * 3, 1.5, 2, "#fff7ce"),
              ),
            "nu-wing",
          ),
      );
    }
  }
  if (!bug)
    return s + oval(50, 53, 4, 26, "#281c14") + oval(50, 29, 5, 6, "#35291f");
  s +=
    oval(50, 23, 21, 17, "#211e19") +
    oval(50, 59, 32, 36, "#271813") +
    oval(35, 20, 6, 5, "#fff9da") +
    oval(65, 20, 6, 5, "#fff9da");
  for (const k of [-1, 1]) {
    s += group(
      "translate(50 25) scale(" + k + " 1)",
      group(
        "",
        path("M0 0Q41 14 16 68 Q3 50 0 0", "#efdb9e", "#7e5626") +
          line("M3 11L17 53 M8 20L21 28", "#885b31", 1),
        "nu-membrane",
      ) +
        group(
          "",
          path(
            "M0 0Q29 -2 34 30 Q35 70 0 70Z",
            type === "ladybug" ? "url(#@red)" : "url(#@green)",
            "#331713",
            1.8,
          ) +
            oval(12, 14, 6, 6, "#271f1b") +
            oval(23, 33, 7, 7, "#271f1b") +
            oval(12, 52, 5, 5, "#271f1b") +
            line("M8 4Q19 6 24 13", "#fff8de", 2.8, 0.8),
          "nu-shell",
        ),
    );
  }
  return s;
}
function track(on, h) {
  const colors = on ? h.colors : wood;
  const r = randomSequence();
  return (
    gradient("trough", [colors[3], colors[2], colors[1], colors[0]]) +
    `<rect x="2" y="3" width="196" height="87" rx="44" fill="${colors[3]}"/><rect x="3" y="1" width="194" height="84" rx="42" fill="${colors[1]}" stroke="${colors[2]}" stroke-width="2"/><rect x="11" y="10" width="178" height="66" rx="33" fill="url(#@trough)"/>` +
    repeat(on ? 105 : 15, (i) => {
      const y = r() * 60 + 12,
        x = 30 + r() * (on ? 140 : 84);
      return on
        ? oval(
            x,
            y,
            1 + r() * 5,
            1 + r() * 3,
            i % 2 ? colors[0] : colors[2],
            0.62,
          )
        : line(`M${x} ${y}q21 ${r() * 10} 46 0`, "#6a3615", 1.7, 0.43);
    }) +
    (on
      ? sprout(42, 13, -60, 0.7) +
        sprout(43, 14, 16, 0.64) +
        repeat(3, (i) =>
          place(
            47 + i * 13,
            65 + (i % 2) * 8,
            i * 25,
            0.63,
            repeat(5, (j) =>
              place(0, 0, j * 72, 1, oval(0, -6, 3, 6, "#fff8df")),
            ) + oval(0, 0, 4, 4, "#edad12"),
          ),
        )
      : "")
  );
}
function twig(green, h) {
  const c = green ? h.colors : wood;
  let d = "M6 46Q79 48 149 44 T348 45";
  let s =
    line(d, c[3], 11) +
    line(d, c[1], 7) +
    line("M5 43 Q121 44 152 41 T348 42", c[0], 1.7) +
    repeat(23, (i) =>
      line(`M${9 + i * 14} 43l${5 + (i % 4)} ${i % 3}`, c[2], 2, 0.86),
    );
  if (green)
    s += line(
      "M11 43q12 -12 22 1t27 0t30 0t32 0t35 0t40 0t42 0t40 0t40 0",
      c[2],
      2,
    );
  if (h.snow)
    return (
      s +
      line("M11 40Q136 34 245 40T346 39", "#f6fcff", 4) +
      sprout(31, 42, -50, 0.46)
    );
  const bud = place(16, 5, 0, 0.32, flower("cherry", h));
  if (h.id === "sand") return s + place(24, 13, 0, 0.3, frond("grass"));
  if (h.index === 2) return s + place(12, 12, 0, 0.29, fruit("berry"));
  return (
    s +
    sprout(36, 42, -79, 0.71) +
    sprout(35, 43, 6, 0.79) +
    (h.index === 0 ? bud : "")
  );
}
let serial = 0;
const cache = new Map();
function specimen(key, h) {
  let w = 100,
    height = 100;
  const c = h.colors;
  let drawing;
  const item =
    {
      acorn: h.fruit,
      bud: h.symbol,
      seed: h.symbol,
      fern: "fern",
      marigold:
        h.id === "pond" ? "lotus" : h.id === "rain" ? "orchid" : "bloom",
      mushroom: h.id === "forest" ? "mushroom" : h.fruit,
      log:
        h.id === "sand"
          ? "stone"
          : h.id === "bamboo"
            ? "bambooRing"
            : h.snow
              ? "ice"
              : "log",
      accent: "bloom",
      pine: "cone",
      maple: "oak",
      sprig: h.symbol,
      shoot: "seedling",
    }[key] || key;
  if (["leaf", "autumn"].includes(item)) {
    w = 240;
    drawing = lamina(h.shape, item === "leaf" ? c : h.alt, h.snow, h.index);
  } else if (["twig", "vine"].includes(item)) {
    w = 354;
    height = 54;
    drawing = twig(item === "vine", h);
  } else if (["wood", "moss"].includes(item)) {
    w = 200;
    height = 92;
    drawing = track(item === "moss", h);
  } else if (["stone", "ice", "log", "bambooRing"].includes(item)) {
    drawing = crossSection(item === "bambooRing" ? "bamboo" : item);
  } else if (item === "dew" || item === "amber") {
    drawing = dew(50, 49, 46) + line("M70 78Q81 71 85 60", "#fff", 4, 0.85);
  } else if (item === "pebble") {
    const r = randomSequence(83);
    drawing =
      gradient("rock", ["#fffef0", "#eee0bf", "#cbb397", "#917352"], true) +
      oval(50, 50, 47, 47, "url(#@rock)") +
      repeat(42, () => {
        const a = r() * 6.28,
          d = r() * 43;
        return oval(
          50 + d * Math.cos(a),
          50 + d * Math.sin(a),
          1 + r(),
          1,
          "#6f5731",
          0.37,
        );
      });
  } else if (
    [
      "daisy",
      "bloom",
      "cherry",
      "campion",
      "sunflower",
      "orchid",
      "lotus",
      "lily",
    ].includes(item)
  ) {
    drawing = flower(item, h);
  } else if (
    [
      "monarch",
      "ladybug",
      "beetle",
      "blue",
      "orange",
      "star",
      "dragonfly",
      "bee",
      "fish",
    ].includes(item)
  ) {
    drawing = animal(item);
  } else if (
    [
      "acorn",
      "cone",
      "banksia",
      "pear",
      "mushroom",
      "berry",
      "pod",
      "cotton",
      "seedpod",
    ].includes(item)
  ) {
    drawing = fruit(item);
  } else if (item === "flake") {
    drawing = repeat(6, (i) =>
      place(
        50,
        50,
        60 * i,
        1,
        line("M0 0V-44M-13 -32L0 -21 13 -32", "#69a8c4", 5),
      ),
    );
  } else if (item === "bromeliad") {
    drawing =
      repeat(12, (i) =>
        place(
          45,
          85,
          (i - 6) * 13,
          1,
          path("M0 0Q-12 -51 13 -74Q5 -60 6 0", "url(#@green)"),
        ),
      ) +
      line("M49 76V28", c[2], 4) +
      repeat(8, (i) =>
        place(
          49,
          54 - 5 * i,
          (i % 2 ? 1 : -1) * 43,
          0.68,
          path("M0 0Q-12 -14 1 -26Q15 -9 0 0", "url(#@red)"),
        ),
      );
  } else if (item === "cactus") {
    drawing = repeat(3, (i) =>
      place(
        47,
        89,
        (i - 1) * 33,
        i === 1 ? 1 : 0.72,
        path("M-9 0V-65 A11 11 0 0 1 13 -65V0Z", "url(#@green)") +
          line("M1 -72V0", "#ccd975", 2) +
          repeat(5, (j) =>
            line("M-13 " + -j * 12 + "l6 2M12 0l4 -4", "#ce9c3c", 2),
          ),
      ),
    );
  } else if (
    ["oak", "milkweed", "willow", "gum", "olive", "mangrove"].includes(item)
  ) {
    drawing = group(
      "translate(-12 58) rotate(-43) scale(.49 .56)",
      lamina(item, c, false),
    );
  } else drawing = frond(item);
  const defs =
    gradient("green", c) +
    gradient("red", ["#ff9d46", "#ef4421", "#c01e10", "#6a160c"], true) +
    gradient(
      "drop",
      h.tone === "gold" || h.id === "sand"
        ? ["#fffbd7", "#ffdf78", "#cd6e08", "#ffba33", "#ac5305"]
        : dropFill,
      true,
    );
  return { w, height, markup: `<defs>${defs}</defs>${drawing}` };
}
// Static geometries share one symbol per document and season. Animated leaves
// and wings are instantiated locally, so their joints can move independently.
let active = habitat();
let atlas;
const local = new Set([
  "leaf",
  "autumn",
  "ladybug",
  "blue",
  "orange",
  "beetle",
  "bee",
  "dragonfly",
]);
const safeKey = (key) => (/^[a-z]+$/i.test(key) ? key : "bud");
export function svgArt(key, h = active, inline = false) {
  key = safeKey(key);
  const code = h.id + "-" + h.season + "-" + key;
  let record = cache.get(code);
  const instance = inline || local.has(key);
  if (!record || instance) {
    const { w, height, markup } = specimen(key, h);
    const id = "senyu-" + ++serial;
    const body = markup.replaceAll("@", id + "-");
    const vb =
      'viewBox="0 0 ' +
      w +
      " " +
      height +
      '"' +
      (w > 100 ? ' preserveAspectRatio="none"' : "");
    if (instance) return `<svg aria-hidden="true" ${vb}>${body}</svg>`;
    if (!atlas?.isConnected) {
      atlas = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      atlas.setAttribute(
        "style",
        "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none",
      );
      atlas.setAttribute("aria-hidden", "true");
      document.body.prepend(atlas);
    }
    atlas.insertAdjacentHTML(
      "beforeend",
      `<symbol id="${id}" ${vb}>${body}</symbol>`,
    );
    record = `<svg aria-hidden="true" ${vb}><use href="#${id}"/></svg>`;
    cache.set(code, record);
  }
  return record;
}
export function art(key, cls = "") {
  if (!/^[a-zA-Z0-9 _-]*$/.test(cls)) throw new TypeError("Invalid class");
  return `<span aria-hidden="true" class="nu-art ${cls}" data-nature="${safeKey(key)}">${svgArt(key)}</span>`;
}
export function setScene(scene = "forest", season = "spring") {
  const next = habitat(scene, season);
  if (active.id !== scene || active.season !== season) {
    active = next;
    cache.clear();
    atlas?.replaceChildren();
    document
      .querySelectorAll(".nu-art[data-nature]")
      .forEach((el) => (el.innerHTML = svgArt(el.dataset.nature)));
  }
  const root = document.documentElement;
  root.dataset.scene = scene;
  root.dataset.season = season;
  root.dataset.tone = active.tone;
  document.dispatchEvent(
    new CustomEvent("scenechange", { detail: { scene, season } }),
  );
}
export const currentHabitat = () => active;
