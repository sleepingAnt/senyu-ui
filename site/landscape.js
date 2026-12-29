import { randomSequence } from "../src/habitats.js";

// Keep the painted horizon independent of transient pointer/wing animation.
export function installLandscape(host) {
  let current, frame;
  let rendered;
  const render = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!current || !w || !h) return;
    const night = document.documentElement.dataset.theme === "night";
    const key = [
      w,
      h,
      devicePixelRatio,
      current.id,
      current.season,
      night,
    ].join("-");
    if (rendered === key) return;
    rendered = key;
    const canvas = document.createElement("canvas");
    const scale = Math.min(2, devicePixelRatio, 3200 / w);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext("2d");
    ctx.scale(canvas.width / 1440, canvas.height / 280);
    paint(ctx, current, night);
    const layer = document.createElement("div");
    layer.append(canvas);
    if (
      !current.snow &&
      !["sea", "roots", "pond", "flood", "cactus"].includes(current.horizon)
    ) {
      layer.append(windStems(current));
    }
    if (!current.snow && current.horizon !== "dune") {
      const pair =
        current.horizon === "sea"
          ? ["fish", "fish"]
          : current.wet
            ? ["dragonfly", "dragonfly"]
            : current.id === "rain"
              ? ["blue", "bee"]
              : current.id === "prairie"
                ? ["monarch", "bee"]
                : ["orange", "bee"];
      for (const kind of pair) {
        const insect = document.createElement("i");
        insect.className = kind;
        insect.innerHTML = window.Senyu.svgArt(kind, current, true);
        layer.append(insect);
      }
    }
    const old = host.firstElementChild;
    host.replaceChildren(layer);
    if (old && window.Senyu.motion()) {
      host.append(old);
      const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 480,
        easing: "ease-out",
      });
      fade.onfinish = fade.oncancel = () => old.remove();
    }
  };
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  });
  ro.observe(host);
  return (h) => {
    current = h;
    render();
  };
}

// Root each stalk separately. The tips follow the same gust at different phases.
function windStems(h) {
  const r = randomSequence(326);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 1440 280");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.classList.add("wind-stems");
  const blades = [];
  const ear = ["grass", "tundra", "savanna", "dune"].includes(h.horizon);
  for (const start of [30, 205, 1100, 1288]) {
    for (let j = 0; j < 7; j++) {
      const x = start + r() * 105,
        length = (ear ? 1.5 : 1) * (0.43 + r() * 0.65);
      const angle = r() * 57 - 24;
      const seed = ear
        ? '<path d="M0 -70 Q-10 -91 3 -108 Q11 -88 0 -70" fill="#d4a44b"/><path d="M0 -72 L3 -113 M1 -82 l-7 -18 M2 -84 l8 -20" stroke="#f7df98" fill="none"/>'
        : "";
      blades.push(
        '<g transform="translate(' +
          x +
          " 267) rotate(" +
          angle +
          ") scale(" +
          length +
          ')"><g class="stalk" style="animation-delay:-' +
          r() * 6 +
          "s;animation-duration:" +
          (3 + r() * 2) +
          's"><path d="M0 0 Q-7 -57 1 -87 Q6 -55 0 0" fill="' +
          h.colors[1] +
          '"/><path d="M0 0 Q-4 -50 1 -85" fill="none" stroke="' +
          h.colors[0] +
          '"/>' +
          seed +
          "</g></g>",
      );
    }
  }
  svg.innerHTML = blades.join("");
  return svg;
}

function paint(c, h, night) {
  const k = h.horizon,
    desert = ["cactus", "dune"].includes(k),
    sea = k === "sea",
    snow = h.snow;
  const field = ["tundra", "alpine", "grass", "savanna", "dune"].includes(k);
  const [sun, mid, deep, shade] = h.colors;
  const rng = randomSequence(921 + k.charCodeAt(0) * 721);
  const rand = (a, b) => a + (b - a) * rng(),
    pick = (a) => a[Math.floor(rand(0, a.length))];
  const local = (x, y, a, s, fn) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    fn();
    c.restore();
  };
  const oval = (x, y, w, r, color, angle = 0) => {
    c.beginPath();
    c.ellipse(x, y, w, r, angle, 0, 7);
    c.fillStyle = color;
    c.fill();
  };
  const draw = (d, color, width = 0) => {
    const p = new Path2D(d);
    if (width) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(p);
    } else {
      c.fillStyle = color;
      c.fill(p);
    }
  };
  const wash = (y, z, colors) => {
    const g = c.createLinearGradient(0, y, 0, z);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  };
  const rect = (y, z, color) => {
    c.fillStyle = color;
    c.fillRect(0, y, 1440, z - y);
  };
  c.lineJoin = c.lineCap = "round";
  rect(
    0,
    280,
    wash(
      0,
      280,
      night
        ? ["#122842", "#32566a", "#77a993"]
        : sea
          ? ["#83cdbd", "#d7f1d8", "#3c8989"]
          : desert
            ? ["#f9ddb6", "#fff6d4", "#f6c380"]
            : ["#cde7e2", "#fff9df", "#ffe5a8"],
    ),
  );
  for (let i = 0; i < 70; i++) {
    const x = rand(0, 1440),
      y = rand(6, 136),
      w = rand(25, 165),
      r = rand(1, 13);
    if (night) oval(x, y, w / 120, r / 9, "#ffffcacc");
    else oval(x, y, w, r, "#fffef331");
  }
  const sky = c.createRadialGradient(1030, 70, 5, 1030, 70, 100);
  sky.addColorStop(0, night ? "#d0f6ffaf" : "#fffde7");
  sky.addColorStop(1, "#fff4ab00");
  oval(1030, 70, 100, 100, sky);
  oval(1030, 70, 27, 27, night ? "#fffde2" : "#fffde6");
  for (let j = 0; j < (sea ? 0 : 4); j++) {
    const base = 115 + j * 31,
      amp = k === "alpine" ? 96 : desert ? 51 : 42;
    const height = (x) =>
      base +
      Math.sin(x / 87 + 5 * j) * amp * 0.6 +
      Math.cos(x / 182 + j * 6) * amp * (desert ? 0.33 : 0.8) +
      (desert ? 0 : Math.sin(x / 29 + j) * 8 + Math.sin(x / 11) * 3);
    const color = (
      night
        ? ["#426079", "#325568", "#26475a", "#1b3b48"]
        : desert
          ? ["#f4c882", "#eca465", "#d4794c", "#b75e39"]
          : snow
            ? ["#dae6ee", "#b1cbd7", "#7ea7b4", "#51768b"]
            : ["#b8d4c3", "#83b5a5", "#569584", "#34756c"]
    )[j];
    c.beginPath();
    c.moveTo(0, 280);
    for (let x = 0; x <= 1440; x += 3)
      c.lineTo(x, height(x) + rng() * (desert ? 0 : 3));
    c.lineTo(1440, 280);
    c.fillStyle = wash(base - 46, base + 65, [
      color,
      night ? "#5c767e" : "#fff4d5",
    ]);
    c.fill();
    if (j > 0 && !desert && !field && !sea) {
      for (let x = 0; x < 1440; x += rand(4, 11)) {
        let y = height(x) + 6;
        const s = rand(5, 15) * j;
        if (["pine", "oak", "bamboo"].includes(k))
          draw(
            "M" +
              x +
              " " +
              y +
              "l" +
              s * 0.19 +
              " -" +
              s +
              " " +
              s * 0.16 +
              " " +
              s,
            color + "b0",
          );
        else oval(x, y - 4, s * 0.42, s * 0.65, color + "ae");
      }
    }
  }
  if (!desert && !field && !sea) {
    rect(
      189,
      280,
      wash(
        189,
        280,
        night
          ? ["#426b78", "#284658", "#122b54"]
          : ["#afd4bb", "#75b3aa", "#509b93"],
      ),
    );
    for (let j = 0; j < 160; j++)
      oval(
        rand(0, 1440),
        rand(190, 267),
        rand(5, 72),
        rand(0.2, 1.6),
        "#ffffd777",
      );
  }
  const haze = c.createLinearGradient(0, 0, 1440, 0);
  for (const [p, a] of [
    [0, 0],
    [0.14, 0.13],
    [0.25, 0.62],
    [0.36, 0.98],
    [0.5, 1],
    [0.64, 0.98],
    [0.75, 0.62],
    [0.86, 0.13],
    [1, 0],
  ])
    haze.addColorStop(
      p,
      (night ? "rgba(20,38,43," : "rgba(255,250,232,") + a + ")",
    );
  rect(0, 280, haze);
  function blade(x, y, a, len, width, color, detail = false) {
    local(x, y, a, 1, () => {
      const d =
        "M0 0Q" +
        -width +
        " " +
        -len * 0.44 +
        " 2 " +
        -len +
        "Q" +
        width +
        " " +
        -len * 0.44 +
        " 0 0";
      draw(d, color);
      if (detail) {
        draw(
          "M0 0Q" + -width + " " + -len * 0.44 + " 2 " + -len + "L0 0",
          "#ffef9538",
        );
        draw("M0 0L2 " + -len * 0.94, "#fff6b781", 0.77);
        for (let i = 1; i < 6; i++)
          for (const sign of [-1, 1]) {
            const t = i / 7;
            draw(
              "M" +
                2 * t +
                " " +
                -len * t +
                "l" +
                sign * width * Math.sin(t * 3) * 0.38 +
                " " +
                -len * 0.14,
              "#fff5b355",
              0.55,
            );
          }
      }
    });
  }
  function bloom(x, y, s, color, n = 8) {
    local(x, y, rng(), s, () => {
      for (let i = 0; i < n; i++) {
        const a = (6.28 * i) / n;
        local(0, 0, a, 1, () => {
          oval(0, -6, 3.4, 6.4, color);
          oval(-0.8, -7, 1.3, 4, "#fffbdf88");
          oval(0.7, -4, 0.35, 3, "#bd613c55");
        });
      }
      oval(0, 0, 4.3, 4, "#b96c19");
      oval(-0.5, -1, 3.5, 3, "#ffbf10");
      for (let i = 0; i < 7; i++)
        oval(rand(-2, 2), rand(-3, 1), 0.55, 0.5, "#fff7be");
    });
  }
  function canopy(x, y, size) {
    for (let j = 0; j < 23; j++) {
      const a = rand(0, 6.28),
        r = rng() * size;
      const X = x + Math.cos(a) * r,
        Y = y + Math.sin(a) * r * 0.55;
      oval(X, Y, size * 0.33, size * 0.22, pick([deep, mid, shade, mid]));
      for (let m = 0; m < 18; m++)
        oval(
          X + rand(-0.31, 0.31) * size,
          Y + rand(-0.25, 0.12) * size,
          rand(2, 9),
          rand(1, 4),
          pick([mid, sun, deep, "#ffef8c88"]),
          rand(-0.76, 0.76),
        );
    }
  }
  function fork(x, y, angle, length, depth) {
    local(x, y, angle, 1, () => {
      const branch = "M0 0 q-5 " + -length * 0.57 + " 0 " + -length;
      draw(branch, "#5e4536", depth * 1.55 + 0.65);
      if (depth > 0) {
        draw(
          "M-2 0 q-5 " + -length * 0.57 + " 0 " + -length,
          "#f8feff",
          depth * 0.95,
        );
        fork(0, -length, -rand(0.25, 0.81), length * 0.76, depth - 1);
        fork(0, -length, rand(0.18, 0.69), length * 0.69, depth - 1);
      } else oval(0, -length, 1.8, 3, "#974421");
    });
  }
  function tree(x, y, s) {
    local(x, y, rand(-0.08, 0.08), s, () => {
      const trunk = snow
        ? "M-32 4 Q-6 -15 -9 -81 T-21 -238 L-12 -244 Q-7 -125 11 -66 Q14 -6 38 5Z"
        : "M-32 4 Q-6 -15 -9 -81 T-22 -246 L2 -256 Q-7 -125 11 -66 Q14 -6 38 5Z";
      draw(trunk, wash(-210, 10, ["#543d29", "#89603a", "#47321e"]));
      if (snow) {
        fork(-18, -235, -0.44, 38, 3);
        fork(-13, -233, 0.69, 26, 3);
      }
      for (let i = -7; i < 8; i += 2)
        draw(
          "M" +
            i * 2 +
            " 0Q" +
            (i - 5) +
            " -80 " +
            (i - 4) +
            " -143T" +
            (i - 14) +
            " -231",
          i % 3 ? "#e3b46d65" : "#321f16bb",
          rand(0.6, 2.4),
        );
      for (let i = 0; i < 6; i++) {
        const sign = i % 2 ? 1 : -1,
          X = rand(36, 103) * sign,
          Y = rand(-245, -158);
        draw(
          "M-5 -91 Q" +
            X * 0.2 +
            " " +
            (Y + 45) +
            " " +
            X +
            " " +
            Y +
            "Q" +
            X * 0.22 +
            " " +
            (Y + 53) +
            " 5 -70",
          "#62432a",
        );
        if (k === "roots")
          draw("M0 -80 Q" + X * 0.6 + " -48 " + X + " 12", "#60432c", 6);
        if (snow) fork(X, Y, sign * 0.92, rand(28, 43), 3);
        else canopy(X, Y, rand(48, 86));
      }
    });
  }
  function fern(x, y, a, s) {
    local(x, y, a, s, () => {
      for (let i = 0; i < 18; i++) {
        const t = i / 18,
          side = 17 * Math.sin(t * 2.64);
        for (const sign of [-1, 1])
          blade(
            side,
            -t * 111,
            0.28 + sign * (1.35 - 0.95 * t),
            11 + Math.sin(Math.PI * t) * 22,
            6.5 * (1 - t) + 2,
            sign === 1 ? sun : mid,
          );
      }
      draw("M0 3Q31 -65 5 -115", "#e9de8c", 1.7);
    });
  }
  function cactus(x, y, s) {
    local(x, y, 0, s, () => {
      for (const [d, w] of [
        ["M-2 -46Q-44 -46 -44 -74V-101", 20],
        ["M4 -80Q39 -80 39 -104V-138", 18],
        ["M0 0V-199", 35],
      ]) {
        draw(d, shade, w);
        draw(d, deep, w * 0.83);
        draw(d, mid, w * 0.53);
        draw(d, sun, w * 0.18);
      }
      for (let i = 0; i < 75; i++)
        draw(
          "M" + rand(-15, 15) + " " + rand(-193, -4) + "l-1 -2",
          "#fff6be",
          1.2,
        );
      if (h.index < 2) bloom(0, -216, 0.91, "#fffceb");
    });
  }
  for (let side = 0; side < 2; side++) {
    c.save();
    if (side) {
      c.translate(1440, 0);
      c.scale(-1, 1);
    }
    if (sea) {
      for (let i = 0; i < 8; i++)
        draw("M" + i * 51 + " 0l-79 244 49 0 70 -244", "#effff42b");
      for (let i = 0; i < 63; i++) {
        const x = rand(0, 355),
          y = rand(11, 224),
          r = rand(1.4, 7);
        oval(x, y, r, r, "#dffeff63");
        oval(x - r * 0.29, y - r * 0.33, r * 0.33, r * 0.2, "white");
      }
    }
    if (!sea)
      for (let i = 0; i < 3; i++) {
        const x = 314 + i * 44 + side * 634,
          y = (side ? 76 : 54) - i * 9;
        local(x, y, rand(-0.4, 0.4), rand(0.5, 0.9), () =>
          draw("M-13 -4Q-4 -5 0 2Q6 -5 13 -4Q4 -2 0 5Q-5 -1 -13 -4", "#536c5c"),
        );
      }
    if (["oak", "tropical", "gum", "roots", "scrub"].includes(k)) {
      tree(168 - side * 41, 233, 0.67);
      tree(40, 235, 1.15);
      if (!snow && k !== "scrub") canopy(120, -9, 108);
    }
    if (k === "pine")
      for (let j = 0; j < 6; j++)
        local(j * 46, 236, 0, 1 - j * 0.11, () => {
          draw("M0 8V-229", "#5d4533", 10);
          for (let i = 0; i < 10; i++) {
            const y = -237 + i * 21,
              w = 19 + i * 6;
            draw(
              "M0 " + y + "l" + w + " 57 -" + w + " -9 -" + w + " 9Z",
              i % 2 ? deep : shade,
            );
            if (snow) oval(-8, y + 33, w * 0.59, 6, "#f6fcff", -0.52);
          }
        });
    if (k === "bamboo")
      for (let i = 0; i < 8; i++)
        local(i * 29, 240, rand(-0.14, 0.25), 1, () => {
          for (let j = 0; j < 7; j++) {
            draw("M0 " + -j * 45 + "v-39", deep, 18);
            draw("M4 " + -j * 45 + "v-39", mid, 8);
            for (let n = 0; n < 7; n++)
              blade(
                0,
                -j * 45,
                rand(-2.1, 2.1),
                rand(24, 93),
                10,
                pick([mid, deep, sun]),
              );
          }
        });
    if (k === "savanna") {
      draw("M95 252Q104 179 87 124M99 184L179 111M97 176L21 125", "#503a2a", 9);
      for (let i = 0; i < 6; i++) canopy(i * 41, 100 + Math.abs(3 - i) * 8, 60);
    }
    if (k === "cactus") {
      cactus(232, 217, 0.53);
      cactus(79, 244, 1);
    }
    if (!h.wet)
      draw(
        "M0 154 Q113 222 278 224T503 290H0Z",
        wash(168, 269, desert ? ["#ffc879", "#c66e38"] : [mid, shade]),
      );
    for (let j = 0; j < 140; j++) {
      let x = rand(0, 408),
        y = rand(202, 242) + 0.00028 * x * x;
      if (k === "roots") {
        if (j % 4 === 0) {
          const height = rand(9, 40);
          draw("M" + x + " " + y + "q-7 -10 0 -" + height, "#5a4227", 3);
          oval(x, y, rand(6, 21), 1, "#e0f5d5a8");
        }
        continue;
      }
      if (h.wet && !sea) {
        oval(
          x,
          y,
          rand(8, 40),
          rand(2, 9),
          pick([mid, deep, shade, sun]),
          rand(-0.13, 0.13),
        );
        continue;
      }
      blade(
        x,
        y,
        rand(-0.64, 1.1),
        rand(11, field ? 133 : 57),
        rand(2, field ? 6 : 15),
        pick([sun, mid, deep, shade]),
      );
      if (field && j % 5 === 0) {
        const Y = y - rand(73, 143);
        draw(
          "M" +
            x +
            " " +
            y +
            "Q" +
            x +
            " " +
            (Y + 19) +
            " " +
            (x + 24) +
            " " +
            Y,
          deep,
          1.6,
        );
        oval(x + 24, Y, 4, 19, k === "tundra" ? "#fffdf0" : "#e8b763", 0.61);
      }
    }
    if (!desert && !field && !h.wet)
      for (let j = 0; j < 4; j++)
        fern(105 + j * 37, 265, rand(-0.3, 1.36), rand(0.75, 1.27));
    for (let j = 0; j < 43; j++) {
      const x = rand(-20, 370),
        y = rand(231, 278) + x * 0.00017 * x;
      if (sea) {
        const z = rand(30, 300) * (1 - x / 550);
        draw(
          "M" + x + " " + y + "q-46 -40 0 -" + z * 0.48 + "t1 -" + z * 0.52,
          pick([deep, shade, mid]),
          rand(5, 18),
        );
        oval(x + 11, y - z * 0.5, 6, 11, sun, 0.35);
      } else if (k === "roots") {
        if (j % 3 === 0) {
          const root =
            "M" + x * 0.49 + " 161 Q" + (x - 23) + " 172 " + x + " " + y;
          draw(root, "#553621", rand(8, 14));
          draw(root, "#bf8852", 2);
          oval(x, y, 19, 1.5, "#ffefbd98");
        }
      } else if (h.wet && j % 3 === 0) {
        const z = rand(51, 154);
        draw("M" + x + " " + y + "v-" + z, deep, 2);
        if (j % 2) {
          local(x, y - z, rand(-0.28, 0.28), rand(0.68, 1.3), () => {
            oval(0, 0, 48, 15, deep);
            oval(0, -4, 44, 12, mid);
            for (let m = 0; m < 16; m++) {
              const a = (6.28 * m) / 16;
              draw(
                "M0 -4L" + 42 * Math.cos(a) + " " + (11 * Math.sin(a) - 4),
                sun,
                0.72,
              );
            }
            oval(0, -4, 3, 1.3, sun);
          });
        } else if (h.index > 1) {
          draw("M" + (x - 17) + " " + (y - z) + " l10 14h13l10 -14", "#795124");
          oval(x, y - z, 17, 7, "#c78b37");
          for (let m = 0; m < 9; m++)
            oval(
              x + Math.cos(2.4 * m) * Math.sqrt(m) * 5,
              y - z + Math.sin(2.4 * m) * Math.sqrt(m) * 1.8,
              1.8,
              1.1,
              "#573720",
            );
        } else
          for (let b = -3; b <= 3; b++)
            blade(
              x,
              y - z,
              b * 0.37,
              rand(25, 39),
              18,
              b % 2 ? "#ee8b94" : "#ffcfbf",
              true,
            );
      } else
        blade(
          x,
          y,
          rand(-1.48, 1.4),
          rand(32, k === "tropical" ? 177 : 89),
          rand(11, k === "tropical" ? 71 : 31),
          pick([mid, deep, shade]),
          true,
        );
    }
    if (!sea && !snow && !h.wet && k !== "dune")
      for (
        let j = 0;
        j < (h.index === 0 ? 36 : h.index === 1 ? 28 : h.index === 2 ? 12 : 6);
        j++
      ) {
        const x = rand(0, 340),
          y = rand(157, 247) + x * 0.00025 * x;
        draw("M" + x + " " + y + "q-9 31 6 110", deep, 1.8);
        bloom(
          x,
          y,
          rand(0.43, 1.22),
          pick(["#fffdfa", "#ffcc39", "#fffbe9", "#f88776", h.bloom[0]]),
          pick([5, 8, 10]),
        );
      }
    if (snow && k === "oak") {
      draw("M-10 8 Q136 2 260 28", "#573a27", 8);
      draw("M-10 3 Q136 -3 260 23", "#fff", 5);
      for (let j = 0; j < 5; j++) fork(36 + j * 48, 8 + j * 4, 2.2, 23, 2);
    } else if (["oak", "tropical", "gum", "roots", "scrub"].includes(k)) {
      draw("M-15 11Q133 -8 295 15", "#473820", 5);
      for (let i = 0; i < 32; i++) {
        const x = rand(0, 296);
        blade(
          x,
          x * 0.04 - 3,
          rand(1.25, 3.5),
          rand(29, 91) * (1 - x / 485),
          rand(12, 29),
          pick([sun, deep, mid, shade]),
          true,
        );
      }
    }
    if (snow)
      for (let i = 0; i < 140; i++)
        oval(rand(0, 353), rand(0, 244), rand(0.8, 3), 2, "#ffffffab");
    c.restore();
  }
  if (night) {
    rect(0, 280, wash(0, 280, ["#17205613", "#16264522", "#0b192f6b"]));
    for (let j = 0; j < 45; j++) {
      const x = (j % 2 ? 1110 : 0) + rng() * 324,
        y = rand(130, 259);
      const glow = c.createRadialGradient(x, y, 1, x, y, 10);
      glow.addColorStop(0, "#fff88fb8");
      glow.addColorStop(1, "#e2f84100");
      oval(x, y, 10, 10, glow);
      oval(x, y, 1.4, 1.4, "#fffecd");
    }
  }
}
