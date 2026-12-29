(() => {
  // src/habitats.js
  var records = [
    [
      "forest",
      "\u6E29\u5E26\u680E\u6797",
      "\u82F1\u56FD",
      "oak",
      "oak",
      "oak",
      "acorn",
      "\u680E\u53F6",
      "\u65B0\u82BD \u6625\u82B1 / \u6797\u836B \u9752\u679C / \u6A61\u5B9E \u843D\u53F6 / \u51AC\u82BD \u8584\u96EA",
      "lime leaf gold ice"
    ],
    [
      "rain",
      "\u70ED\u5E26\u96E8\u6797",
      "\u5DF4\u62FF\u9A6C",
      "tropical",
      "banana",
      "bromeliad",
      "orchid",
      "\u9614\u53F6",
      "\u65F1\u5B63\u672B \u6797\u7A97 / \u96E8\u5B63\u521D \u84C4\u6C34 / \u591A\u96E8\u671F \u9644\u751F\u8568 / \u8F6C\u65F1\u671F \u6668\u96FE",
      "leaf jade moss teal"
    ],
    [
      "sand",
      "\u4ED9\u4EBA\u638C\u8352\u6F20",
      "\u7D22\u8BFA\u5170",
      "cactus",
      "prickly",
      "cactus",
      "pear",
      "\u4ED9\u4EBA\u638C",
      "\u767D\u82B1 \u521D\u7EFD / \u5B63\u98CE \u719F\u679C / \u5E72\u679C \u9000\u70ED / \u51AC\u96E8 \u4F11\u7720",
      "sage leaf copper teal"
    ],
    [
      "pond",
      "\u6C5F\u5357\u8377\u5858",
      "\u4E1C\u4E9A",
      "pond",
      "lotus",
      "lotus",
      "lotus",
      "\u8377\u53F6",
      "\u5377\u53F6 \u51FA\u6C34 / \u8377\u82B1 \u76DB\u653E / \u83B2\u84EC \u6210\u719F / \u6B8B\u8377 \u5BD2\u9732",
      "lime jade gold ice"
    ],
    [
      "bamboo",
      "\u6BDB\u7AF9\u6797",
      "\u4E2D\u56FD\u5357\u65B9",
      "bamboo",
      "bamboo",
      "bamboo",
      "bamboo",
      "\u7AF9\u53F6",
      "\u6625\u7B0B \u7834\u571F / \u65B0\u7AF9 \u5C55\u53F6 / \u7AF9\u5F71 \u6E05\u6717 / \u51AC\u7B0B \u85CF\u571F",
      "lime leaf moss sage"
    ],
    [
      "boreal",
      "\u5317\u65B9\u9488\u53F6\u6797",
      "\u963F\u62C9\u65AF\u52A0",
      "pine",
      "birch",
      "pine",
      "cone",
      "\u6866\u53F6",
      "\u878D\u96EA \u521D\u82BD / \u4E91\u6749 \u65B0\u68A2 / \u6866\u53F6 \u91D1\u9EC4 / \u9488\u53F6 \u8D1F\u96EA",
      "sage jade gold ice"
    ],
    [
      "med",
      "\u5730\u4E2D\u6D77\u704C\u4E1B",
      "\u610F\u5927\u5229",
      "scrub",
      "olive",
      "olive",
      "berry",
      "\u6A44\u6984\u53F6",
      "\u82B1\u5E8F \u91CE\u8702 / \u6691\u65F1 \u8721\u53F6 / \u521D\u96E8 \u679C\u5B9E / \u51AC\u96E8 \u5E38\u7EFF",
      "lime sage moss teal"
    ],
    [
      "gum",
      "\u786C\u53F6\u6797",
      "\u6FB3\u5927\u5229\u4E9A",
      "gum",
      "gum",
      "gum",
      "banksia",
      "\u6849\u53F6",
      "\u65B0\u68A2 \u5377\u53F6 / \u76DB\u590F \u53F6\u5F71 / \u6728\u8D28 \u679C\u5E8F / \u51AC\u82B1 \u6696\u9633",
      "sage teal copper leaf"
    ],
    [
      "prairie",
      "\u9AD8\u8349\u8349\u539F",
      "\u5317\u7F8E",
      "grass",
      "milkweed",
      "grass",
      "monarch",
      "\u4E73\u8349\u53F6",
      "\u8349\u82BD \u840C\u53D1 / \u4E73\u8349 \u82B1\u7403 / \u8349\u7A57 \u98DE\u7D6E / \u5E72\u79C6 \u971C\u767D",
      "lime leaf gold ice"
    ],
    [
      "savanna",
      "\u7A00\u6811\u8349\u539F",
      "\u4E1C\u975E",
      "savanna",
      "acacia",
      "acacia",
      "pod",
      "\u91D1\u5408\u6B22",
      "\u96E8\u671F \u8FD4\u9752 / \u65F1\u671F \u758F\u5F71 / \u77ED\u96E8 \u65B0\u8349 / \u5E72\u8349 \u679C\u835A",
      "lime moss jade gold"
    ],
    [
      "namib",
      "\u6D77\u5CB8\u96FE\u6C99\u6F20",
      "\u7EB3\u7C73\u6BD4\u4E9A",
      "dune",
      "reed",
      "grass",
      "beetle",
      "\u6C99\u4E18\u8349",
      "\u6668\u96FE \u6C99\u810A / \u70ED\u6C99 \u77ED\u5F71 / \u53F6\u9762 \u96C6\u6C34 / \u6D77\u96FE \u51DD\u73E0",
      "sage gold copper teal"
    ],
    [
      "tundra",
      "\u6781\u5730\u82D4\u539F",
      "\u963F\u62C9\u65AF\u52A0",
      "tundra",
      "willow",
      "grass",
      "cotton",
      "\u77EE\u67F3\u53F6",
      "\u878D\u96EA \u6D45\u6EE9 / \u679C\u6BDB \u98D8\u626C / \u77EE\u6866 \u8F6C\u8272 / \u98CE\u96EA \u8986\u5730",
      "sage leaf copper ice"
    ],
    [
      "alpine",
      "\u9AD8\u5C71\u8349\u7538",
      "\u843D\u57FA\u5C71",
      "alpine",
      "avens",
      "pine",
      "campion",
      "\u82B1\u53F6",
      "\u96EA\u7F18 \u840C\u82BD / \u57AB\u72B6 \u82B1\u7C07 / \u8349\u7538 \u7EA2\u53F6 / \u5C71\u810A \u79EF\u96EA",
      "sage lime copper ice"
    ],
    [
      "flood",
      "\u6D2A\u6CDB\u5E73\u539F",
      "\u6F58\u5854\u7EB3\u5C14",
      "flood",
      "lily",
      "lily",
      "lily",
      "\u7761\u83B2\u53F6",
      "\u6CB3\u6C34 \u521D\u6DA8 / \u6D6E\u53F6 \u6269\u5C55 / \u6C34\u7EBF \u56DE\u843D / \u6C34\u6E7E \u8349\u5730",
      "lime jade moss sage"
    ],
    [
      "mangrove",
      "\u6F6E\u95F4\u7EA2\u6811\u6797",
      "\u4E1C\u5357\u4E9A",
      "roots",
      "mangrove",
      "mangrove",
      "pod",
      "\u6D77\u6851\u53F6",
      "\u65B0\u68A2 \u4F4E\u6F6E / \u6E7F\u6DA6 \u6797\u51A0 / \u79CD\u5B50 \u6F02\u6D41 / \u9634\u5929 \u6F2B\u5C04\u5149",
      "leaf jade moss teal"
    ],
    [
      "kelp",
      "\u5DE8\u85FB\u68EE\u6797",
      "\u5317\u592A\u5E73\u6D0B",
      "sea",
      "kelp",
      "kelp",
      "star",
      "\u5DE8\u85FB",
      "\u65B0\u53F6 \u840C\u53D1 / \u8868\u5C42 \u85FB\u51A0 / \u6D77\u6D41 \u7F3A\u523B / \u6D8C\u6D6A \u6446\u52A8",
      "jade teal moss sage"
    ]
  ];
  var environments = Object.freeze(
    Object.fromEntries(
      records.map(
        ([
          id,
          title,
          place,
          horizon,
          shape,
          symbol,
          fruit,
          plant,
          notes,
          tones
        ]) => [
          id,
          {
            id,
            title,
            place,
            horizon,
            shape,
            symbol,
            fruit,
            plant,
            notes: notes.split(" / "),
            tones: tones.split(" ")
          }
        ]
      )
    )
  );
  function randomSequence(seed = 19043) {
    return () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  }

  // site/landscape.js
  function installLandscape(host) {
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
        night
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
      if (!current.snow && !["sea", "roots", "pond", "flood", "cactus"].includes(current.horizon)) {
        layer.append(windStems(current));
      }
      if (!current.snow && current.horizon !== "dune") {
        const pair = current.horizon === "sea" ? ["fish", "fish"] : current.wet ? ["dragonfly", "dragonfly"] : current.id === "rain" ? ["blue", "bee"] : current.id === "prairie" ? ["monarch", "bee"] : ["orange", "bee"];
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
          easing: "ease-out"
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
        const x = start + r() * 105, length = (ear ? 1.5 : 1) * (0.43 + r() * 0.65);
        const angle = r() * 57 - 24;
        const seed = ear ? '<path d="M0 -70 Q-10 -91 3 -108 Q11 -88 0 -70" fill="#d4a44b"/><path d="M0 -72 L3 -113 M1 -82 l-7 -18 M2 -84 l8 -20" stroke="#f7df98" fill="none"/>' : "";
        blades.push(
          '<g transform="translate(' + x + " 267) rotate(" + angle + ") scale(" + length + ')"><g class="stalk" style="animation-delay:-' + r() * 6 + "s;animation-duration:" + (3 + r() * 2) + 's"><path d="M0 0 Q-7 -57 1 -87 Q6 -55 0 0" fill="' + h.colors[1] + '"/><path d="M0 0 Q-4 -50 1 -85" fill="none" stroke="' + h.colors[0] + '"/>' + seed + "</g></g>"
        );
      }
    }
    svg.innerHTML = blades.join("");
    return svg;
  }
  function paint(c, h, night) {
    const k = h.horizon, desert = ["cactus", "dune"].includes(k), sea = k === "sea", snow = h.snow;
    const field = ["tundra", "alpine", "grass", "savanna", "dune"].includes(k);
    const [sun, mid, deep, shade] = h.colors;
    const rng = randomSequence(921 + k.charCodeAt(0) * 721);
    const rand = (a, b) => a + (b - a) * rng(), pick = (a) => a[Math.floor(rand(0, a.length))];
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
      colors.forEach(
        (color, i) => g.addColorStop(i / (colors.length - 1), color)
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
        night ? ["#122842", "#32566a", "#77a993"] : sea ? ["#83cdbd", "#d7f1d8", "#3c8989"] : desert ? ["#f9ddb6", "#fff6d4", "#f6c380"] : ["#cde7e2", "#fff9df", "#ffe5a8"]
      )
    );
    for (let i = 0; i < 70; i++) {
      const x = rand(0, 1440), y = rand(6, 136), w = rand(25, 165), r = rand(1, 13);
      if (night) oval(x, y, w / 120, r / 9, "#ffffcacc");
      else oval(x, y, w, r, "#fffef331");
    }
    const sky = c.createRadialGradient(1030, 70, 5, 1030, 70, 100);
    sky.addColorStop(0, night ? "#d0f6ffaf" : "#fffde7");
    sky.addColorStop(1, "#fff4ab00");
    oval(1030, 70, 100, 100, sky);
    oval(1030, 70, 27, 27, night ? "#fffde2" : "#fffde6");
    for (let j = 0; j < (sea ? 0 : 4); j++) {
      const base = 115 + j * 31, amp = k === "alpine" ? 96 : desert ? 51 : 42;
      const height = (x) => base + Math.sin(x / 87 + 5 * j) * amp * 0.6 + Math.cos(x / 182 + j * 6) * amp * (desert ? 0.33 : 0.8) + (desert ? 0 : Math.sin(x / 29 + j) * 8 + Math.sin(x / 11) * 3);
      const color = (night ? ["#426079", "#325568", "#26475a", "#1b3b48"] : desert ? ["#f4c882", "#eca465", "#d4794c", "#b75e39"] : snow ? ["#dae6ee", "#b1cbd7", "#7ea7b4", "#51768b"] : ["#b8d4c3", "#83b5a5", "#569584", "#34756c"])[j];
      c.beginPath();
      c.moveTo(0, 280);
      for (let x = 0; x <= 1440; x += 3)
        c.lineTo(x, height(x) + rng() * (desert ? 0 : 3));
      c.lineTo(1440, 280);
      c.fillStyle = wash(base - 46, base + 65, [
        color,
        night ? "#5c767e" : "#fff4d5"
      ]);
      c.fill();
      if (j > 0 && !desert && !field && !sea) {
        for (let x = 0; x < 1440; x += rand(4, 11)) {
          let y = height(x) + 6;
          const s = rand(5, 15) * j;
          if (["pine", "oak", "bamboo"].includes(k))
            draw(
              "M" + x + " " + y + "l" + s * 0.19 + " -" + s + " " + s * 0.16 + " " + s,
              color + "b0"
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
          night ? ["#426b78", "#284658", "#122b54"] : ["#afd4bb", "#75b3aa", "#509b93"]
        )
      );
      for (let j = 0; j < 160; j++)
        oval(
          rand(0, 1440),
          rand(190, 267),
          rand(5, 72),
          rand(0.2, 1.6),
          "#ffffd777"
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
      [1, 0]
    ])
      haze.addColorStop(
        p,
        (night ? "rgba(20,38,43," : "rgba(255,250,232,") + a + ")"
      );
    rect(0, 280, haze);
    function blade(x, y, a, len, width, color, detail = false) {
      local(x, y, a, 1, () => {
        const d = "M0 0Q" + -width + " " + -len * 0.44 + " 2 " + -len + "Q" + width + " " + -len * 0.44 + " 0 0";
        draw(d, color);
        if (detail) {
          draw(
            "M0 0Q" + -width + " " + -len * 0.44 + " 2 " + -len + "L0 0",
            "#ffef9538"
          );
          draw("M0 0L2 " + -len * 0.94, "#fff6b781", 0.77);
          for (let i = 1; i < 6; i++)
            for (const sign of [-1, 1]) {
              const t = i / 7;
              draw(
                "M" + 2 * t + " " + -len * t + "l" + sign * width * Math.sin(t * 3) * 0.38 + " " + -len * 0.14,
                "#fff5b355",
                0.55
              );
            }
        }
      });
    }
    function bloom(x, y, s, color, n = 8) {
      local(x, y, rng(), s, () => {
        for (let i = 0; i < n; i++) {
          const a = 6.28 * i / n;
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
        const a = rand(0, 6.28), r = rng() * size;
        const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.55;
        oval(X, Y, size * 0.33, size * 0.22, pick([deep, mid, shade, mid]));
        for (let m = 0; m < 18; m++)
          oval(
            X + rand(-0.31, 0.31) * size,
            Y + rand(-0.25, 0.12) * size,
            rand(2, 9),
            rand(1, 4),
            pick([mid, sun, deep, "#ffef8c88"]),
            rand(-0.76, 0.76)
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
            depth * 0.95
          );
          fork(0, -length, -rand(0.25, 0.81), length * 0.76, depth - 1);
          fork(0, -length, rand(0.18, 0.69), length * 0.69, depth - 1);
        } else oval(0, -length, 1.8, 3, "#974421");
      });
    }
    function tree(x, y, s) {
      local(x, y, rand(-0.08, 0.08), s, () => {
        const trunk = snow ? "M-32 4 Q-6 -15 -9 -81 T-21 -238 L-12 -244 Q-7 -125 11 -66 Q14 -6 38 5Z" : "M-32 4 Q-6 -15 -9 -81 T-22 -246 L2 -256 Q-7 -125 11 -66 Q14 -6 38 5Z";
        draw(trunk, wash(-210, 10, ["#543d29", "#89603a", "#47321e"]));
        if (snow) {
          fork(-18, -235, -0.44, 38, 3);
          fork(-13, -233, 0.69, 26, 3);
        }
        for (let i = -7; i < 8; i += 2)
          draw(
            "M" + i * 2 + " 0Q" + (i - 5) + " -80 " + (i - 4) + " -143T" + (i - 14) + " -231",
            i % 3 ? "#e3b46d65" : "#321f16bb",
            rand(0.6, 2.4)
          );
        for (let i = 0; i < 6; i++) {
          const sign = i % 2 ? 1 : -1, X = rand(36, 103) * sign, Y = rand(-245, -158);
          draw(
            "M-5 -91 Q" + X * 0.2 + " " + (Y + 45) + " " + X + " " + Y + "Q" + X * 0.22 + " " + (Y + 53) + " 5 -70",
            "#62432a"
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
          const t = i / 18, side = 17 * Math.sin(t * 2.64);
          for (const sign of [-1, 1])
            blade(
              side,
              -t * 111,
              0.28 + sign * (1.35 - 0.95 * t),
              11 + Math.sin(Math.PI * t) * 22,
              6.5 * (1 - t) + 2,
              sign === 1 ? sun : mid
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
          ["M0 0V-199", 35]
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
            1.2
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
          const x = rand(0, 355), y = rand(11, 224), r = rand(1.4, 7);
          oval(x, y, r, r, "#dffeff63");
          oval(x - r * 0.29, y - r * 0.33, r * 0.33, r * 0.2, "white");
        }
      }
      if (!sea)
        for (let i = 0; i < 3; i++) {
          const x = 314 + i * 44 + side * 634, y = (side ? 76 : 54) - i * 9;
          local(
            x,
            y,
            rand(-0.4, 0.4),
            rand(0.5, 0.9),
            () => draw("M-13 -4Q-4 -5 0 2Q6 -5 13 -4Q4 -2 0 5Q-5 -1 -13 -4", "#536c5c")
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
              const y = -237 + i * 21, w = 19 + i * 6;
              draw(
                "M0 " + y + "l" + w + " 57 -" + w + " -9 -" + w + " 9Z",
                i % 2 ? deep : shade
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
                  pick([mid, deep, sun])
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
          wash(168, 269, desert ? ["#ffc879", "#c66e38"] : [mid, shade])
        );
      for (let j = 0; j < 140; j++) {
        let x = rand(0, 408), y = rand(202, 242) + 28e-5 * x * x;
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
            rand(-0.13, 0.13)
          );
          continue;
        }
        blade(
          x,
          y,
          rand(-0.64, 1.1),
          rand(11, field ? 133 : 57),
          rand(2, field ? 6 : 15),
          pick([sun, mid, deep, shade])
        );
        if (field && j % 5 === 0) {
          const Y = y - rand(73, 143);
          draw(
            "M" + x + " " + y + "Q" + x + " " + (Y + 19) + " " + (x + 24) + " " + Y,
            deep,
            1.6
          );
          oval(x + 24, Y, 4, 19, k === "tundra" ? "#fffdf0" : "#e8b763", 0.61);
        }
      }
      if (!desert && !field && !h.wet)
        for (let j = 0; j < 4; j++)
          fern(105 + j * 37, 265, rand(-0.3, 1.36), rand(0.75, 1.27));
      for (let j = 0; j < 43; j++) {
        const x = rand(-20, 370), y = rand(231, 278) + x * 17e-5 * x;
        if (sea) {
          const z = rand(30, 300) * (1 - x / 550);
          draw(
            "M" + x + " " + y + "q-46 -40 0 -" + z * 0.48 + "t1 -" + z * 0.52,
            pick([deep, shade, mid]),
            rand(5, 18)
          );
          oval(x + 11, y - z * 0.5, 6, 11, sun, 0.35);
        } else if (k === "roots") {
          if (j % 3 === 0) {
            const root = "M" + x * 0.49 + " 161 Q" + (x - 23) + " 172 " + x + " " + y;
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
                const a = 6.28 * m / 16;
                draw(
                  "M0 -4L" + 42 * Math.cos(a) + " " + (11 * Math.sin(a) - 4),
                  sun,
                  0.72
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
                "#573720"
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
                true
              );
        } else
          blade(
            x,
            y,
            rand(-1.48, 1.4),
            rand(32, k === "tropical" ? 177 : 89),
            rand(11, k === "tropical" ? 71 : 31),
            pick([mid, deep, shade]),
            true
          );
      }
      if (!sea && !snow && !h.wet && k !== "dune")
        for (let j = 0; j < (h.index === 0 ? 36 : h.index === 1 ? 28 : h.index === 2 ? 12 : 6); j++) {
          const x = rand(0, 340), y = rand(157, 247) + x * 25e-5 * x;
          draw("M" + x + " " + y + "q-9 31 6 110", deep, 1.8);
          bloom(
            x,
            y,
            rand(0.43, 1.22),
            pick(["#fffdfa", "#ffcc39", "#fffbe9", "#f88776", h.bloom[0]]),
            pick([5, 8, 10])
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
            true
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
        const x = (j % 2 ? 1110 : 0) + rng() * 324, y = rand(130, 259);
        const glow = c.createRadialGradient(x, y, 1, x, y, 10);
        glow.addColorStop(0, "#fff88fb8");
        glow.addColorStop(1, "#e2f84100");
        oval(x, y, 10, 10, glow);
        oval(x, y, 1.4, 1.4, "#fffecd");
      }
    }
  }

  // site/index.js
  (() => {
    const { icon, esc, burst, notify, motion, animate } = window.Senyu;
    const $ = (sel) => document.querySelector(sel);
    const all = (sel) => [...document.querySelectorAll(sel)];
    const root = document.documentElement;
    const read = (key, fallback) => {
      try {
        return JSON.parse(localStorage.getItem("senyu-" + key)) ?? fallback;
      } catch {
        return fallback;
      }
    };
    function save(key, val) {
      try {
        localStorage.setItem("senyu-" + key, JSON.stringify(val));
      } catch {
      }
    }
    const { environments: environments2, seasons, setScene } = Senyu;
    const locationButton = $("#habitat"), places = $("#places");
    const seasonNames = ["\u6625", "\u590F", "\u79CB", "\u51AC"];
    const seasonImages = ["cherry", "sunflower", "maple", "flake"];
    const known = read("landscape", {});
    let scene = Object.hasOwn(environments2, known.scene) ? known.scene : "forest";
    let season = seasons.includes(known.season) ? known.season : "spring";
    const bio = (key, h = Senyu.habitat()) => '<span class="bio" aria-hidden="true">' + Senyu.svgArt(key, h, true) + "</span>";
    $(".emblem").innerHTML = bio("oak") + bio("acorn");
    $("#empty").insertAdjacentHTML("afterbegin", Senyu.art("seed"));
    const landscape = installLandscape($(".landscape"));
    const labelFor = (key) => bio(environments2[key].symbol, Senyu.habitat(key, "spring")) + environments2[key].title;
    function toggleMenu(show) {
      places.hidden = !show;
      locationButton.setAttribute("aria-expanded", show);
      if (show)
        animate(
          places,
          [
            { transform: "translateY(-4px)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 }
          ],
          { duration: 200 }
        );
    }
    for (const id of Object.keys(environments2)) {
      const b = document.createElement("button");
      b.dataset.place = id;
      b.innerHTML = labelFor(id) + icon("check");
      b.onclick = () => {
        toggleMenu(false);
        locationButton.focus();
        chooseClimate(id, season);
      };
      places.append(b);
    }
    locationButton.onclick = () => toggleMenu(places.hidden);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".habitat")) toggleMenu(false);
    });
    document.addEventListener("focusin", (e) => {
      if (!e.target.closest(".habitat")) toggleMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !places.hidden) {
        toggleMenu(false);
        locationButton.focus();
      }
      if (places.contains(e.target) && [
        "ArrowDown",
        "ArrowUp",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End"
      ].includes(e.key)) {
        e.preventDefault();
        const allPlaces = [...places.children];
        const columns = getComputedStyle(places).gridTemplateColumns.split(" ").length;
        const offset = {
          ArrowDown: columns,
          ArrowUp: -columns,
          ArrowLeft: -1,
          ArrowRight: 1
        }[e.key];
        const index = e.key === "Home" ? 0 : e.key === "End" ? allPlaces.length - 1 : allPlaces.indexOf(e.target) + offset;
        allPlaces[(index + allPlaces.length) % allPlaces.length].focus();
      }
      if (e.key === "ArrowDown" && e.target === locationButton) {
        e.preventDefault();
        toggleMenu(true);
        places.querySelector("[aria-pressed=true]").focus();
      }
    });
    seasons.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.innerHTML = bio(seasonImages[i], Senyu.habitat("forest", s)) + seasonNames[i];
      btn.setAttribute("aria-label", seasonNames[i] + "\u5B63");
      btn.onclick = () => chooseClimate(scene, s);
      $("#seasons").append(btn);
    });
    function materialName(name, id) {
      const h = Senyu.currentHabitat();
      if (id === "Button") return h.plant + "\u6309\u94AE";
      if (id === "Checkbox")
        return (h.id === "sand" ? "\u7802\u5CA9" : h.id === "bamboo" ? "\u7AF9\u8282" : h.snow ? "\u51B0\u6676" : "\u5E74\u8F6E") + "\u590D\u9009\u6846";
      if (id === "Stepper" && scene === "forest") return name;
      if (id === "Rate" || id === "Stepper")
        return ({
          acorn: "\u6A61\u679C",
          seedpod: "\u83B2\u84EC",
          lotus: "\u8377\u82B1",
          cone: "\u677E\u679C",
          pear: "\u4ED9\u4EBA\u638C\u679C",
          berry: "\u6D46\u679C",
          pod: "\u79CD\u835A",
          bamboo: "\u7AF9\u53F6",
          star: "\u6D77\u661F",
          banksia: "\u4F5B\u5854\u82B1",
          orchid: "\u5170\u82B1",
          cotton: "\u68C9\u8349",
          campion: "\u8747\u5B50\u8349",
          monarch: "\u6591\u8776",
          beetle: "\u7532\u866B",
          lily: "\u7761\u83B2"
        }[h.fruit] || "\u679C\u5B9E") + (id === "Rate" ? "\u8BC4\u5206" : "\u8BA1\u6570\u5668");
      return name;
    }
    function atmosphere() {
      const climate = $(".weather");
      const rain = scene === "rain" && season === "summer";
      const snow = Senyu.currentHabitat().snow;
      const leaves = !["sand", "namib", "kelp"].includes(scene) && (season === "autumn" || season === "spring");
      climate.className = "weather " + (rain ? "rain" : snow ? "snow" : leaves ? "leaves" : "sunlit");
      const count = rain ? 42 : snow ? 28 : leaves ? 9 : 0;
      climate.replaceChildren();
      for (let i = 0; i < count; i++) {
        const bit = document.createElement("i");
        const size = rain ? 1 : snow ? 2 + i % 4 : 6 + i % 5;
        const seconds = rain ? 0.75 + i % 5 / 10 : 6 + i % 5;
        const x = (i % 2 ? 70 : 0) + i * 13.21 % 29;
        bit.style.cssText = `left:${x}%;width:${size}px;animation-delay:-${i * 1.24}s;animation-duration:${seconds}s`;
        climate.append(bit);
      }
    }
    function chooseClimate(s, t, init = false) {
      if (!init && s === scene && t === season) return;
      scene = s;
      season = t;
      setScene(scene, season);
      save("landscape", { scene, season });
      const index = seasons.indexOf(t);
      landscape(Senyu.currentHabitat());
      atmosphere();
      locationButton.innerHTML = labelFor(s) + icon("down");
      const h = Senyu.currentHabitat();
      locationButton.title = h.place + " \xB7 " + h.note;
      $("#hero-caption").textContent = init ? "\u4E00\u5957\u968F\u5730\u57DF\u4E0E\u56DB\u5B63\u53D8\u5316\u7684\u81EA\u7136\u4EA4\u4E92\u7EC4\u4EF6\u5E93" : h.place + " \xB7 " + h.title + "   /   " + h.note;
      locationButton.setAttribute(
        "aria-label",
        "\u5207\u6362\u573A\u666F\uFF0C\u5F53\u524D\u4E3A" + environments2[s].title
      );
      all("#places button").forEach(
        (b) => b.setAttribute("aria-pressed", b.dataset.place === s)
      );
      all("#seasons button").forEach(
        (b, i) => b.setAttribute("aria-pressed", i === index)
      );
      if (init) return;
      cards.forEach((card) => {
        const [name, id] = cardData.get(card);
        card.querySelector("h2").firstChild.textContent = materialName(name, id);
      });
      syncSaved();
      filter();
      if (!$("#spec").hidden) renderDesign();
      if (!motion()) return;
      const visible = all(".card:not([hidden]) .demo").filter(
        (el) => el.getBoundingClientRect().top < innerHeight
      );
      visible.forEach(
        (demo, i) => animate(
          demo,
          [
            { opacity: 0.4, transform: "translateY(5px) scale(.97)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 400, delay: i * 32, easing: "ease-out", fill: "backwards" }
        )
      );
      all(".falling").forEach((el) => el.remove());
      for (let k = 0; k < 10; k++) {
        const petal = document.createElement("span");
        const x = (k % 2 ? 68 : 0) + Math.random() * 29;
        petal.className = "falling";
        petal.innerHTML = Senyu.svgArt(
          Senyu.currentHabitat().snow ? "flake" : Senyu.currentHabitat().symbol,
          Senyu.currentHabitat(),
          true
        );
        petal.style.cssText = `width:${9 + Math.random() * 14}px;left:${x}%`;
        $(".motes").append(petal);
        const f = animate(
          petal,
          [
            { transform: "translateY(0)", opacity: 0 },
            { opacity: 0.94, offset: 0.25 },
            { transform: "translate(35px,140px) rotate(135deg)", offset: 0.55 },
            { transform: "translate(-8px,310px) rotate(300deg)", opacity: 0 }
          ],
          { duration: 1300 + Math.random() * 800, delay: k * 56, fill: "both" }
        );
        f.onfinish = f.oncancel = () => petal.remove();
      }
    }
    chooseClimate(scene, season, true);
    const stored = read("saved", []);
    const saved = new Set(Array.isArray(stored) ? stored : []);
    const groups = [
      ["\u5168\u90E8\u7EC4\u4EF6", "grid"],
      ["\u57FA\u7840\u64CD\u4F5C", "tap"],
      ["\u8868\u5355\u8F93\u5165", "form"],
      ["\u5BFC\u822A", "sign"],
      ["\u6570\u636E\u5C55\u793A", "layers"],
      ["\u53CD\u9988", "bell"]
    ];
    const entries = [
      [
        "\u53F6\u7247\u6309\u94AE",
        "Button",
        1,
        `<n-button>\u786E\u8BA4</n-button>
<n-button tone="gold">\u53D6\u6D88</n-button>`,
        "\u5DE6\u4FA7\u4E3A\u4E3B\u64CD\u4F5C\uFF0C\u53F3\u4FA7\u4E3A\u6B21\u64CD\u4F5C\u3002\u4EE5\u53F6\u67C4\u4E3A\u652F\u70B9\uFF0C\u6309\u4E0B\u65F6\u53F6\u7247\u5FAE\u5377\uFF0C\u677E\u624B\u65F6\u7EC6\u53F6\u6563\u5F00\u3002",
        "\u6811\u53F6 \u786E\u5B9A \u53D6\u6D88"
      ],
      [
        "\u5207\u53F6\u8681\u8FDB\u5EA6\u6761",
        "Progress",
        4,
        '<n-progress value="60" step="10" controls></n-progress>',
        "\u70B9\u64AD\u653E\uFF0C\u5207\u53F6\u8681\u80CC\u7740\u53F6\u7247\u6CBF\u679D\u6761\u884C\u8D70\u3002\u523B\u7EBF\u59CB\u7EC8\u663E\u793A\u5B9E\u9645\u8FDB\u5EA6\u3002controls \u5F00\u542F\u6F14\u793A\u64CD\u4F5C\uFF0C\u63A5\u5165\u771F\u5B9E\u4EFB\u52A1\u65F6\u53EF\u79FB\u9664\u3002",
        "\u8FDB\u5EA6 \u6606\u866B \u8682\u8681"
      ],
      [
        "\u74E2\u866B\u5F00\u5173",
        "Switch",
        1,
        `<n-switch checked label="\u6668\u5149"></n-switch>
<n-switch label="\u665A\u98CE"></n-switch>`,
        "\u74E2\u866B\u6CBF\u7740\u679D\u69FD\u79FB\u52A8\uFF0C\u7ECF\u8FC7\u7684\u5730\u65B9\u957F\u51FA\u82D4\u85D3\u3002checked \u63A7\u5236\u5F00\u5173\uFF0Con \u548C off \u53EF\u6539\u5199\u4E24\u79CD\u72B6\u6001\u7684\u6587\u5B57\u3002",
        "\u77F3\u5934 toggle \u5207\u6362"
      ],
      [
        "\u9732\u73E0\u6ED1\u5757",
        "Slider",
        1,
        `<n-slider value="65" unit="%"></n-slider>`,
        "\u62E8\u52A8\u9732\u73E0\uFF0C\u7EC6\u85E4\u6CBF\u7740\u679D\u6761\u4F38\u5C55\u3002\u53EF\u7528\u65B9\u5411\u952E\u5FAE\u8C03\uFF0C\u4E5F\u53EF\u901A\u8FC7 min\u3001max \u548C step \u8BBE\u7F6E\u8303\u56F4\u4E0E\u6B65\u957F\u3002",
        "\u6ED1\u52A8\u6761 \u62D6\u52A8 \u85E4\u8513 range"
      ],
      [
        "\u6C34\u9EFE\u6ED1\u5757",
        "WaterSlider",
        1,
        '<n-slider water value="36" unit="%"></n-slider>',
        "\u62D6\u52A8\u6C34\u9EFE\uFF0C\u6C34\u9762\u6F3E\u5F00\u4E24\u9053\u6CE2\u7EB9\u3002\u65B9\u5411\u952E\u53EF\u9010\u683C\u79FB\u52A8\u3002",
        "\u6606\u866B \u6C34\u9762 \u62D6\u52A8 range"
      ],
      [
        "\u5C3A\u8816\u8FDB\u5EA6\u6761",
        "LoopProgress",
        4,
        '<n-progress insect="worm" controls value="35" step="5"></n-progress>',
        "\u64AD\u653E\u65F6\uFF0C\u5C3A\u8816\u5148\u56FA\u5B9A\u524D\u8DB3\uFF0C\u518D\u62F1\u80CC\u6536\u8179\uFF0C\u6700\u540E\u5411\u524D\u63A2\u51FA\u5934\u90E8\u3002",
        "\u8FDB\u5EA6 \u6606\u866B \u6BDB\u6BDB\u866B"
      ],
      [
        "\u53F6\u8109\u8F93\u5165\u6846",
        "Input",
        2,
        `<n-input placeholder="\u4E3A\u690D\u7269\u53D6\u4E2A\u540D\u5B57"></n-input>`,
        "\u53F6\u8109\u6CBF\u7740\u5E95\u7EB9\u5C55\u5F00\uFF0C\u805A\u7126\u65F6\u9732\u73E0\u6ED1\u5411\u53F6\u5C16\u3002\u53EF\u8BBE\u7F6E maxlength\u3001required \u548C name\uFF0C\u7528\u4E8E\u539F\u751F\u8868\u5355\u3002",
        "\u6587\u672C textfield"
      ],
      [
        "\u679C\u5B9E\u9009\u62E9\u5668",
        "Select",
        2,
        `<n-select label="\u89C2\u6D4B\u5730\u70B9" options="\u5C71\u8C37\u6EAA\u8FB9,\u6797\u95F4\u7A7A\u5730,\u6E56\u5FC3\u5C0F\u5C9B" images="acorn,fern,lotus"></n-select>`,
        "\u89E6\u78B0\u6728\u7EB9\u94ED\u724C\uFF0C\u5C55\u5F00\u6797\u95F4\u9009\u5355\u3002\u65B9\u5411\u952E\u9884\u89C8\u9009\u9879\uFF0C\u56DE\u8F66\u9009\u53D6\uFF0CEscape \u53D6\u6D88\u3002",
        "\u4E0B\u62C9\u6846 dropdown"
      ],
      [
        "\u82B1\u671F\u65E5\u5386",
        "DatePicker",
        2,
        `<n-date label="\u89C2\u5BDF\u65E5\u671F" value="2026-04-12"></n-date>`,
        "\u70B9\u51FB\u5E74\u6708\u6807\u9898\u5207\u6362\u6708\u4EFD\u548C\u5E74\u4EFD\u3002\u65B9\u5411\u952E\u79FB\u52A8\u4E00\u5929\u6216\u4E00\u5468\uFF0CPageUp \u548C PageDown \u7FFB\u6708\u3002\u53EF\u8BBE\u7F6E min\u3001max \u9650\u5236\u53EF\u9009\u65E5\u671F\u3002",
        "\u65E5\u671F \u65F6\u95F4"
      ],
      [
        "\u6797\u95F4\u641C\u7D22\u6846",
        "Search",
        2,
        `<n-search placeholder="\u641C\u7D22\u690D\u7269" options="\u94F6\u674F,\u94F6\u83B2\u82B1,\u96EA\u677E,\u7EA2\u67AB,\u9752\u82D4" images="bud,daisy,cone,maple,fern"></n-search>`,
        "\u6C34\u6CE2\u95F4\u6572\u5165\u6587\u5B57\uFF0C\u6309\u4E0A\u4E0B\u952E\u9884\u89C8\u5EFA\u8BAE\uFF0C\u56DE\u8F66\u9009\u4E2D\u3002\u4E5F\u80FD\u8F93\u5165\u5217\u8868\u4EE5\u5916\u7684\u540D\u79F0\u3002",
        "\u67E5\u627E \u8054\u60F3"
      ],
      [
        "\u53F6\u7B3A\u6587\u672C\u57DF",
        "Textarea",
        2,
        `<n-textarea placeholder="\u8BB0\u5F55\u6B64\u523B\u7684\u98CE\u666F\u2026" maxlength="80"></n-textarea>`,
        "\u5728\u53F6\u7B3A\u4E0A\u5199\u4E00\u6BB5\u89C2\u5BDF\u7B14\u8BB0\uFF0C\u53F3\u4E0B\u65B9\u5B9E\u65F6\u663E\u793A\u5DF2\u7528\u5B57\u6570\u3002",
        "\u591A\u884C \u8F93\u5165\u6846"
      ],
      [
        "\u91C7\u96C6\u591A\u9009\u6846",
        "MultiSelect",
        2,
        '<n-multi-select label="\u91C7\u96C6\u7269" options="\u53F6\u7247,\u82B1\u74E3,\u679C\u5B9E,\u79CD\u5B50,\u82D4\u85D3" images="bud,cherry,berry,acorn,fern" value="\u53F6\u7247,\u679C\u5B9E"></n-multi-select>',
        "\u9010\u4E2A\u52FE\u9009\u91C7\u96C6\u7269\uFF0C\u6BCF\u6B21\u52FE\u9009\u90FD\u4F1A\u66F4\u65B0\u503C\u3002\u5B8C\u6210\u6536\u8D77\u83DC\u5355\uFF0C\u6E05\u7A7A\u79FB\u9664\u5168\u90E8\u9009\u62E9\u3002",
        "\u590D\u9009 \u4E0B\u62C9 \u591A\u9009"
      ],
      [
        "\u6797\u5F84\u7EA7\u8054",
        "Cascader",
        2,
        '<n-cascader label="\u9009\u62E9\u751F\u5883" options="\u5C71\u5730/\u9AD8\u5C71\u8349\u7538,\u5C71\u5730/\u9488\u53F6\u6797,\u6E7F\u5730/\u8377\u5858,\u6E7F\u5730/\u7EA2\u6811\u6797,\u6D77\u6D0B/\u5DE8\u85FB\u68EE\u6797"></n-cascader>',
        "\u659C\u7EBF\u8868\u793A\u5C42\u7EA7\uFF0C\u9017\u53F7\u5206\u9694\u4E0D\u540C\u8DEF\u5F84\u3002\u5C55\u5F00\u5206\u652F\u540E\u70B9\u9009\u672B\u7EA7\uFF0C\u6216\u7528\u5DE6\u65B9\u5411\u952E\u8FD4\u56DE\u3002",
        "\u8054\u52A8 \u4E8C\u7EA7\u83DC\u5355 \u4E0B\u62C9 \u5206\u7C7B"
      ],
      [
        "\u7269\u5019\u65E5\u671F\u8303\u56F4",
        "DateRange",
        2,
        '<n-date-range label="\u89C2\u5BDF\u5468\u671F" value="2026-04-12,2026-04-18"></n-date-range>',
        "\u5148\u70B9\u5F00\u59CB\u65E5\uFF0C\u518D\u9009\u7ED3\u675F\u65E5\u3002\u53EF\u8DE8\u6708\u6216\u9006\u5E8F\u9009\u62E9\uFF0C\u6309 Escape \u653E\u5F03\u5C1A\u672A\u5B8C\u6210\u7684\u8303\u56F4\u3002",
        "\u65E5\u5386 \u65F6\u95F4\u6BB5 \u533A\u95F4"
      ],
      [
        "\u65E5\u6677\u65F6\u95F4\u9009\u62E9",
        "TimePicker",
        2,
        '<n-time label="\u51FA\u53D1\u65F6\u95F4" value="08:30" step="5"></n-time>',
        "\u5206\u5217\u9009\u62E9\u5C0F\u65F6\u548C\u5206\u949F\uFF0C\u70B9\u786E\u5B9A\u540E\u63D0\u4EA4\u3002step \u662F\u5206\u949F\u95F4\u9694\uFF0C\u652F\u6301\u65B9\u5411\u952E\u3002",
        "\u65F6\u5206 \u65F6\u95F4\u9009\u62E9\u5668"
      ],
      [
        "\u82B1\u8272\u9009\u62E9\u5668",
        "ColorPicker",
        2,
        '<n-color value="#315f46" label="\u6807\u8BB0\u8272"></n-color>',
        "\u4ECE\u53F6\u7247\u8272\u6837\u4E2D\u9009\u62E9\u4E00\u79CD\u989C\u8272\u3002\u53EF\u901A\u8FC7 options \u6307\u5B9A\u4E00\u7EC4\u9017\u53F7\u5206\u9694\u7684\u516D\u4F4D\u5341\u516D\u8FDB\u5236\u8272\u503C\u3002",
        "\u989C\u8272 \u8C03\u8272\u677F \u8272\u5361"
      ],
      [
        "\u677E\u679C\u5BC6\u7801\u6846",
        "Password",
        2,
        '<n-password label="\u5BC6\u7801" placeholder="\u8F93\u5165\u793A\u4F8B\u5BC6\u7801"></n-password>',
        "\u70B9\u51FB\u773C\u775B\u5207\u6362\u53EF\u89C1\u6027\u3002\u6F14\u793A\u8BF7\u4F7F\u7528\u865A\u6784\u5185\u5BB9\uFF0C\u9875\u9762\u4E0D\u4F1A\u4FDD\u5B58\u8F93\u5165\u3002",
        "\u5BC6\u7801\u6846 \u663E\u793A \u9690\u85CF"
      ],
      [
        "\u5E74\u8F6E\u9A8C\u8BC1\u7801",
        "PinInput",
        2,
        '<n-pin length="6" label="\u516D\u4F4D\u9A8C\u8BC1\u7801"></n-pin>',
        "\u5728\u5E74\u8F6E\u4E0A\u8F93\u5165\u6216\u7C98\u8D34\u6570\u5B57\uFF0C\u652F\u6301\u79FB\u52A8\u7AEF\u81EA\u52A8\u586B\u5145\u3002length \u652F\u6301 3 \u5230 8 \u4F4D\u3002",
        "OTP \u6570\u5B57 \u9A8C\u8BC1\u7801"
      ],
      [
        "\u679D\u95F4\u7A7F\u68AD\u6846",
        "Transfer",
        2,
        '<n-transfer options="\u5C71\u8336,\u767D\u6866,\u680E\u6811,\u94F6\u674F" value="\u94F6\u674F"></n-transfer>',
        "\u5728\u4EFB\u610F\u4E00\u680F\u52FE\u9009\u6807\u672C\uFF0C\u70B9\u51FB\u4E2D\u95F4\u7684\u7BAD\u5934\u79FB\u52A8\u3002\u53F3\u4FA7\u4EE3\u8868\u9009\u4E2D\u7684\u6761\u76EE\u3002",
        "\u7A7F\u68AD \u79FB\u52A8\u5217\u8868"
      ],
      [
        "\u6807\u672C\u6587\u4EF6\u9009\u62E9",
        "FileUpload",
        2,
        '<n-upload label="\u9009\u62E9\u89C2\u5BDF\u8BB0\u5F55" accept=".csv,.txt,.json"></n-upload>',
        "\u672C\u5730\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6\uFF0C\u53EF\u79FB\u9664\u6216\u66F4\u6362\u3002\u7528 name \u63A5\u5165 FormData\uFF0C\u4F20\u8F93\u7531\u4E1A\u52A1\u65B9\u81EA\u884C\u5904\u7406\u3002",
        "\u4E0A\u4F20\u9644\u4EF6 \u6587\u4EF6"
      ],
      [
        "\u6797\u95F4\u5206\u6BB5\u9009\u62E9",
        "Segmented",
        2,
        '<n-segmented label="\u9636\u6BB5" options="\u840C\u82BD,\u5F00\u82B1,\u7ED3\u679C" value="\u5F00\u82B1"></n-segmented>',
        "\u70B9\u51FB\u6216\u7528\u65B9\u5411\u952E\u9009\u62E9\u4E00\u4E2A\u9636\u6BB5\u3002\u5F53\u524D\u9009\u62E9\u968F\u8868\u5355\u63D0\u4EA4\u3002",
        "\u5355\u9009 \u5206\u6BB5\u5207\u6362"
      ],
      [
        "\u751F\u957F\u65F6\u95F4\u7EBF",
        "Timeline",
        4,
        '<n-timeline options="\u4E09\u6708,\u56DB\u6708,\u4E5D\u6708" notes="\u5E7C\u82BD\u7834\u571F|\u82B1\u5E8F\u8212\u5C55|\u679C\u5B9E\u6210\u719F"></n-timeline>',
        "\u6CBF\u4E3B\u830E\u6392\u5217\u4E8B\u4EF6\u3002options \u7528\u9017\u53F7\u5206\u9694\u65F6\u95F4\uFF0Cnotes \u7528\u7AD6\u7EBF\u5206\u9694\u8BF4\u660E\u3002",
        "\u8BB0\u5F55 \u65F6\u95F4\u8F74"
      ],
      [
        "\u82B1\u4FE1\u63D0\u9192",
        "Alert",
        5,
        '<n-alert message="\u82B1\u671F\u5C06\u81F3\uFF0C\u8BB0\u5F97\u590D\u8BBF"></n-alert>',
        "\u5728\u9875\u9762\u4E2D\u6301\u7EED\u663E\u793A\u4E00\u6761\u63D0\u9192\uFF0C\u5173\u95ED\u65F6\u53D1\u51FA dismiss \u4E8B\u4EF6\u3002",
        "\u8B66\u544A \u63D0\u9192 \u6A2A\u5E45"
      ],
      [
        "\u5E74\u8F6E\u590D\u9009\u6846",
        "Checkbox",
        2,
        `<n-checkbox checked>\u5FAE\u98CE</n-checkbox>
<n-checkbox>\u7EC6\u96E8</n-checkbox>
<n-checkbox checked>\u6696\u9633</n-checkbox>`,
        "\u52FE\u9009\u65F6\u6CBF\u7EB9\u7406\u523B\u4E0B\u5BF9\u53F7\uFF0C\u6728\u7247\u8FB9\u7F18\u62BD\u51FA\u4E00\u7247\u5AE9\u53F6\u3002\u6BCF\u679A\u6728\u7247\u90FD\u80FD\u72EC\u7ACB\u9009\u62E9\u3002",
        "\u52FE\u9009 \u6811\u6869 \u591A\u9009"
      ],
      [
        "\u82B1\u6735\u5355\u9009\u6846",
        "Radio",
        2,
        `<n-radio options="\u6E05\u6668,\u5348\u540E,\u9EC4\u660F" value="\u5348\u540E"></n-radio>`,
        "\u9009\u4E2D\u7684\u82B1\u6735\u8F6C\u52A8\u5E76\u8212\u5C55\u82B1\u74E3\u3002options \u4E2D\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u9009\u9879\uFF0C\u540C\u4E00\u7EC4\u53EA\u6709\u4E00\u6735\u5F69\u8272\u7684\u82B1\u3002",
        "\u96CF\u83CA \u9009\u62E9"
      ],
      [
        "\u6A61\u679C\u8BC4\u5206",
        "Rate",
        2,
        `<n-rate value="4"></n-rate>`,
        "\u5212\u8FC7\u6807\u672C\u53EF\u4EE5\u9884\u89C8\u5206\u6570\uFF0C\u70B9\u9009\u540E\u4F9D\u6B21\u8DC3\u8D77\u3002\u7528 max \u8BBE\u7F6E\u6700\u9AD8\u5206\uFF0C\u7528 value \u8BBE\u7F6E\u5DF2\u9009\u5206\u6570\u3002",
        "rating \u6253\u5206 \u661F\u7EA7"
      ],
      [
        "\u6811\u679D\u6EDA\u52A8\u6761",
        "ScrollView",
        1,
        `<n-scroll label="\u6797\u95F4\u65E5\u8BB0">
  <p>\u6E05\u6668\uFF0C\u7B2C\u4E00\u6EF4\u9732\u6C34\u4ECE\u53F6\u5C16\u6EDA\u843D\u3002\u6CBF\u7740\u5C0F\u5F84\u5411\u524D\u8D70\uFF0C\u9E1F\u9E23\u4ECE\u6811\u68A2\u4E00\u58F0\u58F0\u4F20\u6765\u3002</p>
  <p>\u9633\u5149\u7A7F\u8FC7\u679D\u53F6\uFF0C\u5728\u77F3\u9636\u4E0A\u843D\u4E0B\u7EC6\u788E\u7684\u5149\u6591\u3002\u98CE\u6380\u5F00\u4E00\u7247\u53F6\u5B50\uFF0C\u80CC\u9762\u85CF\u7740\u4E00\u53EA\u74E2\u866B\u3002</p>
  <p>\u508D\u665A\u7684\u5929\u7A7A\u9010\u6E10\u67D3\u6210\u871C\u8272\uFF0C\u8FDC\u5904\u4F20\u6765\u6D41\u6C34\u7684\u58F0\u97F3\u3002\u5408\u4E0A\u4ECA\u5929\u7684\u81EA\u7136\u7B14\u8BB0\uFF0C\u660E\u5929\u518D\u6765\u3002</p>
</n-scroll>`,
        "\u6EDA\u52A8\u6587\u5B57\uFF0C\u6216\u6CBF\u679D\u6761\u62D6\u52A8\u679C\u5B9E\u3002\u9605\u8BFB\u4F4D\u7F6E\u4E0E\u679C\u5B9E\u9AD8\u5EA6\u540C\u6B65\uFF0C\u4E5F\u80FD\u805A\u7126\u6587\u5B57\u540E\u7528\u65B9\u5411\u952E\u7FFB\u9605\u3002",
        "\u6EDA\u52A8\u89C6\u56FE \u6EDA\u52A8\u5BB9\u5668 scrollbar"
      ],
      [
        "\u8611\u83C7\u8BA1\u6570\u5668",
        "Stepper",
        1,
        `<n-number value="3" min="0" max="6"></n-number>`,
        "\u6309\u4E00\u6B21\u52A0\u53F7\u5C31\u591A\u51FA\u4E00\u4E2A\u5C0F\u4F19\u4F34\uFF0C\u5230\u8FBE\u6570\u91CF\u8FB9\u754C\u65F6\u5BF9\u5E94\u6309\u94AE\u505C\u6B62\u54CD\u5E94\u3002",
        "\u589E\u51CF \u6570\u5B57 inputnumber"
      ],
      [
        "\u6D46\u679C\u6807\u7B7E",
        "Tag",
        4,
        `<n-tags options="\u6E7F\u6DA6,\u5411\u9633,\u8010\u5BD2"></n-tags>`,
        "\u70B9\u51FB\u4E00\u9897\u6D46\u679C\u79FB\u9664\u5C5E\u6027\uFF0C\u70B9\u52A0\u53F7\u6309\u539F\u9009\u9879\u987A\u5E8F\u8865\u56DE\u3002",
        "\u6807\u7B7E chips"
      ],
      [
        "\u5375\u77F3\u5206\u9875",
        "Pagination",
        3,
        `<n-pages total="8" value="2"></n-pages>`,
        "\u6DF1\u8272\u5375\u77F3\u6807\u8BB0\u5F53\u524D\u9875\u3002\u7FFB\u9875\u65F6\u4FDD\u7559\u90BB\u8FD1\u9875\u7801\uFF0C\u7528\u65B9\u5411\u6309\u94AE\u9010\u9875\u524D\u8FDB\u6216\u540E\u9000\u3002",
        "\u9875\u7801 page"
      ],
      [
        "\u56DB\u5B63\u9875\u7B7E",
        "Tabs",
        3,
        `<n-tabs options="\u6625,\u590F,\u79CB,\u51AC" notes="\u679D\u5934\u7684\u7B2C\u4E00\u6735\u82B1|\u9633\u5149\u7A7F\u8FC7\u5C42\u5C42\u7EFF\u53F6|\u679C\u5B9E\u538B\u5F2F\u4E86\u6811\u679D|\u971C\u82B1\u843D\u5728\u7A97\u8FB9"></n-tabs>`,
        "\u6BCF\u4E2A\u5B63\u8282\u5BF9\u5E94\u4E00\u9875\u77ED\u7B3A\u3002\u70B9\u51FB\u6216\u6309\u5DE6\u53F3\u65B9\u5411\u952E\u5207\u6362\uFF0C\u7AD6\u7EBF\u5206\u9694\u5404\u9875\u5185\u5BB9\u3002",
        "\u6807\u7B7E \u5207\u6362 \u5206\u6BB5 segmented"
      ],
      [
        "\u751F\u957F\u6B65\u9AA4\u6761",
        "Steps",
        3,
        `<n-steps options="\u53D1\u82BD,\u5C55\u53F6,\u5F00\u82B1,\u7ED3\u679C" value="\u5C55\u53F6"></n-steps>`,
        "\u6CBF\u751F\u957F\u8F68\u8FF9\u70B9\u9009\u6B65\u9AA4\uFF0C\u5DF2\u8D70\u8FC7\u7684\u9636\u6BB5\u4FDD\u6301\u5F69\u8272\uFF0C\u672A\u5230\u7684\u9636\u6BB5\u6DE1\u51FA\u3002",
        "\u6D41\u7A0B \u6B65\u8FDB"
      ],
      [
        "\u5C0F\u5F84\u5BFC\u822A",
        "Breadcrumb",
        3,
        `<n-crumb options="\u56FE\u9274,\u690D\u7269,\u53F6\u7247" value="\u53F6\u7247" notes="\u6D4F\u89C8\u5168\u90E8\u81EA\u7136\u8BB0\u5F55|\u67E5\u770B\u690D\u7269\u5206\u7C7B|\u67E5\u770B\u53F6\u7247\u7EC6\u8282"></n-crumb>`,
        "\u70B9\u9009\u8DEF\u5F84\u4E2D\u7684\u4E00\u6BB5\uFF0C\u7EFF\u53F6\u79FB\u52A8\u5230\u5F53\u524D\u5C42\u7EA7\u3002\u901A\u8FC7 change \u4E8B\u4EF6\u63A5\u5165\u9875\u9762\u8DEF\u7531\u3002",
        "\u9762\u5305\u5C51 \u8DEF\u5F84"
      ],
      [
        "\u679D\u53F6\u83DC\u5355",
        "Menu",
        3,
        `<n-menu label="\u9009\u62E9\u5C0F\u5F84" options="\u6CBF\u6EAA\u800C\u884C,\u7A7F\u8FC7\u6811\u6797,\u767B\u4E0A\u5C71\u9876"></n-menu>`,
        "\u70B9\u51FB\u5C55\u5F00\u8DEF\u5F84\uFF0C\u9009\u4E2D\u4E00\u9879\u66F4\u65B0\u6309\u94AE\u6587\u5B57\u3002\u6309 Escape \u6216\u70B9\u7A7A\u767D\u5904\u6536\u8D77\u3002",
        "\u4E0B\u62C9 \u83DC\u5355"
      ],
      [
        "\u8568\u53F6\u6298\u53E0\u9762\u677F",
        "Collapse",
        4,
        `<n-collapse label="\u8568\u53F6\u5982\u4F55\u5C55\u5F00\uFF1F">
  \u65B0\u751F\u7684\u8568\u53F6\u5377\u6210\u5C0F\u5C0F\u7684\u87BA\u65CB\uFF0C\u968F\u7740\u751F\u957F\u9010\u6E10\u8212\u5C55\u3002
</n-collapse>`,
        "\u8F7B\u89E6\u6807\u9898\uFF0C\u5185\u5BB9\u4F1A\u50CF\u8568\u53F6\u4E00\u6837\u5411\u4E0B\u8212\u5C55\u5F00\u3002\u4F7F\u7528\u539F\u751F details \u4FDD\u7559\u952E\u76D8\u4EA4\u4E92\u3002",
        "\u5C55\u5F00 \u624B\u98CE\u7434 accordion"
      ],
      [
        "\u8776\u7FFC\u8F6E\u64AD",
        "Carousel",
        4,
        `<n-carousel options="\u84DD\u8776,\u6A59\u8776,\u91D1\u9F9F\u5B50,\u871C\u8702,\u873B\u8713" images="blue,orange,beetle,bee,dragonfly"></n-carousel>`,
        "\u5DE6\u53F3\u6ED1\u52A8\u6807\u672C\u6216\u70B9\u51FB\u4E24\u4FA7\u7BAD\u5934\u5FAA\u73AF\u7FFB\u9605\u3002images \u4E2D\u7684\u7ED8\u5236\u540D\u79F0\u6309\u987A\u5E8F\u5BF9\u5E94 options \u4E2D\u7684\u6587\u5B57\u3002",
        "\u7FFB\u9875 \u8D70\u9A6C\u706F swiper"
      ],
      [
        "\u7EA2\u679C\u5FBD\u6807",
        "Badge",
        4,
        `<n-badge count="3"></n-badge>`,
        "\u7528\u4E00\u679A\u7EA2\u679C\u63D0\u793A\u672A\u8BFB\u6570\u91CF\uFF0C\u70B9\u51FB\u5207\u6362\u5DF2\u8BFB\u4E0E\u672A\u8BFB\u72B6\u6001\u3002",
        "\u89D2\u6807 \u6D88\u606F"
      ],
      [
        "\u5206\u679D\u6811\u5F62\u63A7\u4EF6",
        "Tree",
        4,
        `<n-tree label="\u81EA\u7136\u7B14\u8BB0" options="\u82B1\u6735,\u53F6\u7247,\u679C\u5B9E"></n-tree>`,
        "\u5C55\u5F00\u4E3B\u679D\u67E5\u770B\u5B50\u9879\uFF0C\u9009\u62E9\u5176\u4E2D\u4E00\u9879\u5207\u6362\u8BB0\u5F55\u7C7B\u522B\u3002",
        "\u76EE\u5F55 \u5217\u8868 \u5C42\u7EA7"
      ],
      [
        "\u8424\u706B\u866B\u52A0\u8F7D",
        "Loading",
        5,
        `<n-loading duration="3200" label="\u5DF2\u70B9\u4EAE"></n-loading>`,
        "\u8424\u706B\u866B\u4EA4\u66FF\u53D1\u5149\u8868\u793A\u7B49\u5F85\uFF0C\u5B8C\u6210\u540E\u957F\u51FA\u65B0\u82BD\u3002duration \u4EE5\u6BEB\u79D2\u8BA1\uFF0C\u7701\u7565\u65F6\u6301\u7EED\u7B49\u5F85\u3002",
        "\u7B49\u5F85 loading spinner"
      ],
      [
        "\u82B1\u4FE1\u8F7B\u63D0\u793A",
        "Toast",
        5,
        `<n-toast label="\u6536\u96C6\u82B1\u7C89" message="\u5DF2\u6536\u96C6\u4E00\u4EFD\u82B1\u7C89"></n-toast>`,
        "\u82B1\u7C89\u6563\u5F00\u7684\u540C\u65F6\uFF0C\u5728\u5E95\u90E8\u77ED\u6682\u663E\u793A\u64CD\u4F5C\u7ED3\u679C\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u8C03\u7528 Senyu.notify \u663E\u793A\u81EA\u5B9A\u4E49\u6D88\u606F\u3002",
        "\u6D88\u606F \u63D0\u9192 \u63D0\u793A"
      ],
      [
        "\u65B0\u82BD\u5BF9\u8BDD\u6846",
        "Dialog",
        5,
        `<n-dialog label="\u79CD\u4E0B\u79CD\u5B50" confirm="\u64AD\u79CD">
  \u7ED9\u79CD\u5B50\u7559\u4E00\u5BF8\u677E\u8F6F\u7684\u571F\u58E4\uFF0C\u7B49\u5F85\u5B83\u957F\u51FA\u7B2C\u4E00\u7247\u53F6\u5B50\u3002
</n-dialog>`,
        "\u6253\u5F00\u65F6\u7126\u70B9\u79FB\u5230\u5BF9\u8BDD\u6846\u4E2D\uFF0C\u53EF\u6309 Escape \u9000\u51FA\u3002\u4E3B\u6309\u94AE\u53D1\u51FA confirm \u4E8B\u4EF6\u3002",
        "\u5F39\u7A97 \u6A21\u6001\u6846 modal"
      ],
      [
        "\u53F6\u5F71\u62BD\u5C49",
        "Drawer",
        5,
        `<n-drawer label="\u89C2\u5BDF\u624B\u518C" confirm="\u6536\u8D77\u624B\u518C">
  \u6E05\u6668\u89C2\u5BDF\u53F6\u9762\u4E0A\u7684\u9732\u73E0\uFF0C\u5348\u540E\u8BB0\u5F55\u82B1\u6735\u671D\u5411\uFF0C\u508D\u665A\u7559\u610F\u679D\u5934\u7684\u8BBF\u5BA2\u3002
</n-drawer>`,
        "\u4FA7\u8FB9\u62BD\u5C49\u627F\u8F7D\u8865\u5145\u5185\u5BB9\uFF0C\u50CF\u7FFB\u5F00\u4E00\u672C\u7530\u91CE\u624B\u518C\u3002\u5173\u95ED\u540E\u7126\u70B9\u56DE\u5230\u539F\u6765\u7684\u6309\u94AE\u3002",
        "\u4FA7\u8FB9\u680F \u9762\u677F"
      ],
      [
        "\u6797\u95F4\u6C14\u6CE1",
        "Tooltip",
        5,
        `<n-tooltip label="\u89C2\u5BDF\u6807\u672C">\u4E00\u679A\u6765\u81EA\u5C71\u91CE\u7684\u81EA\u7136\u6807\u672C</n-tooltip>`,
        "\u60AC\u505C\u3001\u70B9\u51FB\u6216\u7528\u952E\u76D8\u805A\u7126\u6807\u672C\uFF0C\u67E5\u770B\u7B80\u77ED\u6CE8\u91CA\u3002\u6309 Escape \u6536\u8D77\u3002",
        "\u6587\u5B57\u63D0\u793A \u6C14\u6CE1 popover"
      ],
      [
        "\u6668\u96FE\u9AA8\u67B6\u5C4F",
        "Skeleton",
        5,
        `<n-skeleton duration="3200" label="\u7B14\u8BB0\u5DF2\u8F7D\u5165"></n-skeleton>`,
        "\u67D4\u5149\u626B\u8FC7\u9519\u843D\u7684\u5360\u4F4D\u884C\uFF0C\u51CF\u5C11\u5185\u5BB9\u52A0\u8F7D\u524D\u7684\u5E03\u5C40\u8DF3\u52A8\u3002\u53EF\u968F\u65F6\u91CD\u64AD\u3002",
        "\u5360\u4F4D \u52A0\u8F7D"
      ]
    ];
    const sprig = `<svg width="52" height="22" viewBox="0 0 52 22" fill="currentColor" aria-hidden="true"><path d="M1 5Q22 14 51 11" stroke="currentColor" fill="none"/><path d="M14 9C8 9 4 6 1 3Q10 3 14 9M24 10Q16 11 12 1Q22 4 24 10M34 11Q26 11 24 3Q32 5 34 11M42 11Q36 12 34 6Q40 7 42 11M20 10Q14 17 6 15Q10 10 20 10M31 11Q25 20 16 20Q22 12 31 11M41 11Q36 17 29 18Q34 12 41 11"/></svg>`;
    all(".spray").forEach((node) => node.innerHTML = sprig);
    all("[data-icon]").forEach(
      (node) => node.innerHTML = icon(node.dataset.icon)
    );
    for (let i = 0; i < 17; i++) {
      const particle = document.createElement("i");
      particle.style.cssText = `left:${i * 59 % 99}%;top:${i * 23 % 85 + 12}%;animation-duration:${6 + i % 5}s;animation-delay:-${i * 1.8}s`;
      $(".motes").append(particle);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function setMotion(on) {
      root.dataset.motion = on ? "on" : "off";
      $("#motion").setAttribute("aria-checked", on);
      if (!on) document.getAnimations().forEach((anim) => anim.cancel());
      $("#motion").disabled = reduced.matches;
      $("#motion").title = reduced.matches ? "\u5DF2\u8DDF\u968F\u7CFB\u7EDF\u51CF\u5C11\u52A8\u6001\u6548\u679C" : "\u4EA4\u4E92\u52A8\u6548";
    }
    function setTheme(night) {
      root.dataset.theme = night ? "night" : "day";
      landscape(Senyu.currentHabitat());
      $("#theme").innerHTML = icon(night ? "sun" : "moon");
      $("#theme").title = night ? "\u5207\u6362\u65E5\u95F4\u6A21\u5F0F" : "\u5207\u6362\u591C\u95F4\u6A21\u5F0F";
      $("#theme").setAttribute("aria-label", $("#theme").title);
      $('meta[name="theme-color"]').content = night ? "#16251f" : "#faf8ef";
    }
    setMotion(!reduced.matches && read("motion", true));
    setTheme(read("night", false));
    reduced.onchange = () => setMotion(!reduced.matches && read("motion", true));
    $("#motion").onclick = () => {
      setMotion(root.dataset.motion === "off");
      save("motion", root.dataset.motion === "on");
    };
    $("#theme").onclick = () => {
      const night = root.dataset.theme !== "night";
      setTheme(night);
      save("night", night);
      if (page === "design") renderDesign();
    };
    let group = 0, page = "gallery";
    const finder = $(".finder input");
    const filterBar = $(".filters");
    const dialog = $("#details");
    const cardData = /* @__PURE__ */ new Map();
    const cards = [];
    function syncSaved() {
      $("#saved-count").textContent = saved.size || "";
      cards.forEach((card) => {
        const [baseName, id] = cardData.get(card);
        const name = materialName(baseName, id);
        card.querySelector(".inspect").setAttribute("aria-label", name + "\u9884\u89C8\u4E0E\u7528\u6CD5");
        const btn = card.querySelector(".favorite");
        btn.setAttribute("aria-pressed", saved.has(id));
        btn.title = (saved.has(id) ? "\u53D6\u6D88\u6536\u85CF" : "\u6536\u85CF") + name;
        btn.setAttribute("aria-label", btn.title);
      });
    }
    entries.forEach((entry) => {
      const [baseName, id, , example] = entry;
      const name = materialName(baseName, id);
      const card = document.createElement("article");
      card.className = "card";
      cardData.set(card, entry);
      cards.push(card);
      card.innerHTML = `<header><h2>${name}<small>${id}</small></h2>
      <button class="favorite">${icon("heart")}</button>
      <button class="inspect" title="\u9884\u89C8\u4E0E\u7528\u6CD5" aria-label="${name}\u9884\u89C8\u4E0E\u7528\u6CD5">${icon("expand")}</button>
    </header><div class="demo" data-kind="${id}">${example}</div>`;
      card.querySelector(".favorite").onclick = (e) => {
        if (saved.has(id)) saved.delete(id);
        else {
          saved.add(id);
          burst(e.currentTarget, "maple", 3);
        }
        save("saved", [...saved]);
        syncSaved();
        if (page === "favorites") filter();
      };
      card.querySelector(".inspect").onclick = () => inspect(entry);
      $(".cards").append(card);
    });
    syncSaved();
    groups.forEach(([name, symbol], i) => {
      const btn = document.createElement("button");
      btn.innerHTML = icon(symbol) + name;
      btn.onclick = () => {
        group = i;
        if (page === "gallery")
          history.replaceState(null, "", i === 2 ? "#forms" : "#gallery");
        filter(true);
        if (filterBar.scrollWidth > filterBar.clientWidth)
          filterBar.scrollTo({
            left: btn.offsetLeft - 22,
            behavior: motion() ? "smooth" : "instant"
          });
      };
      filterBar.append(btn);
    });
    function filter(enter = false) {
      const text = finder.value.toLowerCase().trim();
      $(".clear").hidden = !finder.value;
      $(".finder kbd").hidden = !!finder.value;
      all(".filters button").forEach(
        (btn, i) => btn.setAttribute("aria-pressed", i === group)
      );
      let count = 0;
      cards.forEach((card) => {
        const [title, id, category, , , keywords] = cardData.get(card);
        card.hidden = !!(page === "favorites" && !saved.has(id) || group && group !== category || !(title + materialName(title, id) + id + keywords).toLowerCase().includes(text));
        if (!card.hidden) {
          if (enter && count < 9)
            animate(
              card,
              [
                { opacity: 0.2, transform: "translateY(8px)" },
                { opacity: 1, transform: "none" }
              ],
              {
                duration: 285,
                delay: 25 * count,
                fill: "backwards",
                easing: "ease-out"
              }
            );
          count++;
        }
      });
      $("#search-status").textContent = `\u5171 ${count} \u4E2A\u7EC4\u4EF6`;
      $("#empty").hidden = !!count;
      const none = page === "favorites" && !saved.size;
      $("#empty h2").textContent = none ? "\u8FD8\u6CA1\u6709\u6536\u85CF" : "\u6CA1\u6709\u627E\u5230\u76F8\u5173\u7EC4\u4EF6";
      $("#empty p").textContent = none ? "\u70B9\u51FB\u7EC4\u4EF6\u53F3\u4E0A\u89D2\u7684\u7231\u5FC3\uFF0C\u5C31\u80FD\u5728\u8FD9\u91CC\u627E\u5230\u5B83\u3002" : "\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u7EC4\u4EF6\u5206\u7C7B\u3002";
      $("#empty button").textContent = none ? "\u6D4F\u89C8\u56FE\u9274" : "\u6E05\u9664\u7B5B\u9009";
      $("#empty button").onclick = () => {
        if (none) location.hash = "gallery";
        else {
          finder.value = "";
          group = 0;
          filter(true);
        }
      };
    }
    finder.oninput = () => filter();
    $(".clear").onclick = () => {
      finder.value = "";
      filter();
      finder.focus();
    };
    document.addEventListener("keydown", (e) => {
      if ($("dialog[open]") || $("input:focus, textarea:focus, select:focus") || page === "design")
        return;
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        finder.focus();
      }
    });
    function inspect([name, id, , example, concept]) {
      $("#detail-title").innerHTML = materialName(name, id) + "<small>" + id + "</small>";
      const demo = $("#details .demo");
      demo.dataset.kind = id;
      demo.innerHTML = example;
      $(".concept").textContent = concept;
      const states = $("#progress-states");
      const progress = demo.querySelector("n-progress");
      states.hidden = !progress;
      if (progress) {
        const select = states.querySelector("select");
        select.value = "active";
        select.onchange = () => {
          progress.setAttribute("status", select.value);
          const sample = document.createElement("div");
          sample.setAttribute("value", Math.round(+progress.value));
          if (progress.hasAttribute("insect"))
            sample.setAttribute("insect", "worm");
          sample.setAttribute("status", select.value);
          $("#details pre code").textContent = "<n-progress " + [...sample.attributes].map((a) => a.name + '="' + a.value + '"').join(" ") + "></n-progress>";
          $("#copy").innerHTML = icon("copy") + "\u590D\u5236\u4EE3\u7801";
        };
      }
      $("#details pre code").textContent = example;
      $("#copy").innerHTML = icon("copy") + "\u590D\u5236\u4EE3\u7801";
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    $(".close").onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.onclose = () => {
      if (!dialog.open) {
        $("#details .demo").replaceChildren();
        $("#progress-states select").onchange = null;
      }
    };
    $("#copy").onclick = async () => {
      const selection = window.getSelection(), range = document.createRange();
      try {
        await navigator.clipboard.writeText($("#details pre code").textContent);
      } catch {
        range.selectNodeContents($("#details pre code"));
        selection.removeAllRanges();
        selection.addRange(range);
        if (!document.execCommand("copy")) {
          notify("\u4EE3\u7801\u5DF2\u9009\u4E2D\uFF0C\u8BF7\u6309\u590D\u5236\u5FEB\u6377\u952E");
          return;
        }
        selection.removeAllRanges();
      }
      $("#copy").innerHTML = icon("check") + "\u5DF2\u590D\u5236";
    };
    const snippet = () => `<link rel="stylesheet" href="./nature.css">
<script src="./nature.js" defer><\/script>

<n-button>\u786E\u8BA4</n-button>
<n-switch checked name="light"></n-switch>
<n-slider value="65" unit="%"></n-slider>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    Senyu.setScene('${scene}', '${season}');
  });
<\/script>`;
    function renderDesign() {
      const colors = {
        ink: "\u6B63\u6587",
        fern: "\u5F3A\u8C03",
        moss: "\u70B9\u7F00",
        paper: "\u7EB8\u8272",
        surface: "\u5361\u7247",
        edge: "\u8FB9\u7EBF"
      };
      const styles = getComputedStyle(root);
      const colorChips = Object.entries(colors).map(([key, name]) => {
        const color = styles.getPropertyValue("--" + key).trim().toUpperCase();
        return `<button class="chip" data-color="${color}" title="\u590D\u5236\u8272\u503C ${color}"><i style="background:var(--${key})"></i>${name}<small>${color}</small></button>`;
      }).join("");
      $("#spec").innerHTML = `
      <article class="intro">
        <h2>\u68EE\u8BED UI <small>Nature UI Kit</small></h2>
        <p>\u68EE\u8BED\u628A\u5E38\u89C1\u7684\u7F51\u9875\u63A7\u4EF6\u505A\u6210\u53EF\u4EE5\u89E6\u78B0\u7684\u81EA\u7136\u7269\u3002\u53F6\u7247\u6309\u4E0B\u4F1A\u56DE\u5F39\uFF0C\u9732\u73E0\u6CBF\u7740\u85E4\u8513\u6EDA\u52A8\uFF0C\u82B1\u6735\u5728\u9009\u4E2D\u65F6\u7EFD\u5F00\u3002\u5171 42 \u4E2A\u81EA\u5B9A\u4E49\u5143\u7D20\u3001${entries.length} \u4E2A\u6F14\u793A\uFF0C\u63D0\u4F9B 16 \u79CD\u573A\u666F\u548C\u56DB\u4E2A\u5B63\u8282\u3002</p>
        <div class="intro-links"><a href="./docs/research/index.html">\u751F\u6001\u8C03\u7814</a><a class="primary" href="./senyu-ui.zip" download>${icon("down")}\u4E0B\u8F7D\u7EC4\u4EF6\u5E93</a><a href="#gallery">\u4F53\u9A8C\u5168\u90E8\u7EC4\u4EF6 ${icon("right")}</a></div>
      </article>
      <article class="palette"><h2>${environments2[scene].title} \xB7 ${seasonNames[seasons.indexOf(season)]}<small>\u4E3B\u9898\u914D\u8272</small></h2>
        <p>${Senyu.currentHabitat().place} \xB7 ${Senyu.currentHabitat().note} \u70B9\u51FB\u8272\u5757\u590D\u5236\u8272\u503C\u3002</p><div class="samples">${colorChips}</div>
      </article>
      <article class="guide-motion"><h2>\u4EA4\u4E92\u8282\u594F <small>Motion</small></h2>
        <p>\u52A8\u4F5C\u4ECE\u89E6\u70B9\u5F00\u59CB\u3002\u77ED\u6309\u8BA9\u53F6\u7247\u4E0B\u6C89\uFF0C\u5207\u6362\u8BA9\u74E2\u866B\u79FB\u52A8\uFF0C\u9009\u4E2D\u8BA9\u82B1\u74E3\u5C55\u5F00\u3002\u5173\u95ED\u9876\u90E8\u52A8\u6548\u540E\uFF0C\u6240\u6709\u72B6\u6001\u4F1A\u76F4\u63A5\u5207\u6362\u3002</p>
        <div class="guide-examples"><div><n-button>\u8F7B\u89E6</n-button><small>\u56DE\u5F39 \xB7 470 ms</small></div><div><n-switch checked on="" off=""></n-switch><small>\u5C55\u7FC5 \xB7 530 ms</small></div><div><n-radio options=" "></n-radio><small>\u8212\u5C55 \xB7 480 ms</small></div></div>
      </article>
      <article class="start"><h2>\u5FEB\u901F\u63A5\u5165 <small>Web Components</small></h2>
        <p>\u4E0B\u8F7D\u5E76\u89E3\u538B\u540E\uFF0C\u5C06 nature.css \u548C nature.js \u653E\u5728\u7F51\u9875\u540C\u7EA7\u76EE\u5F55\u3002\u4F7F\u7528\u81EA\u5B9A\u4E49\u5143\u7D20\u63D2\u5165\u63A7\u4EF6\u3002\u4E0B\u65B9\u4EE3\u7801\u4F1A\u8DDF\u968F\u5F53\u524D\u573A\u666F\u4E0E\u5B63\u8282\u66F4\u65B0\u3002</p>
        <pre tabindex="0"><code>${esc(snippet())}</code></pre>
        <p>\u7528 <code>value</code> \u8BFB\u53D6\u5F53\u524D\u503C\uFF0C\u7528 <code>checked</code> \u8BFB\u53D6\u5F00\u5173\u548C\u590D\u9009\u6846\u72B6\u6001\u3002\u76D1\u542C <code>input</code> \u53EF\u8DDF\u8E2A\u62D6\u52A8\uFF0C\u76D1\u542C <code>change</code> \u53EF\u83B7\u53D6\u6700\u7EC8\u9009\u62E9\u3002</p>
      </article>`;
      all(".chip").forEach(
        (b) => b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(b.dataset.color);
            notify("\u5DF2\u590D\u5236\u8272\u503C " + b.dataset.color);
          } catch {
            const range = document.createRange();
            range.selectNodeContents(b.querySelector("small"));
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            notify("\u5DF2\u9009\u4E2D\u8272\u503C " + b.dataset.color);
          }
        }
      );
    }
    const views = {
      gallery: [
        "\u81EA\u7136\u63A7\u4EF6\u56FE\u9274",
        "Nature UI Kit",
        "\u4E00\u5957\u968F\u5730\u57DF\u4E0E\u56DB\u5B63\u53D8\u5316\u7684\u81EA\u7136\u4EA4\u4E92\u7EC4\u4EF6\u5E93"
      ],
      design: [
        "\u8BBE\u8BA1\u89C4\u8303",
        "Design Language",
        "\u4ECE\u6797\u95F4\u53D6\u8272\uFF0C\u4EE5\u8349\u6728\u7684\u751F\u957F\u8282\u594F\u56DE\u5E94\u89E6\u78B0"
      ],
      favorites: [
        "\u6211\u7684\u6536\u85CF",
        "My Collection",
        "\u628A\u559C\u6B22\u7684\u81EA\u7136\u63A7\u4EF6\uFF0C\u6536\u8FDB\u81EA\u5DF1\u7684\u56FE\u9274"
      ]
    };
    function route() {
      const hash = location.hash.slice(1);
      page = Object.hasOwn(views, hash) ? hash : "gallery";
      const [title, en, caption] = views[page];
      $("h1").textContent = title;
      $("#subtitle").textContent = en;
      $("#hero-caption").textContent = caption;
      document.title = title + " \xB7 \u68EE\u8BED UI";
      $("#library").hidden = page === "design";
      $("#spec").hidden = page !== "design";
      if (page === "design") renderDesign();
      all("nav a").forEach(
        (x) => x.setAttribute("aria-current", x.hash === "#" + page ? "page" : "false")
      );
      group = hash === "forms" ? 2 : 0;
      finder.value = "";
      filterBar.scrollLeft = 0;
      filter();
      window.scrollTo(0, 0);
    }
    window.onhashchange = route;
    route();
    $("#up").onclick = () => window.scrollTo({ top: 0, behavior: motion() ? "smooth" : "instant" });
    window.addEventListener(
      "scroll",
      () => $("#up").hidden = window.scrollY < 560,
      { passive: true }
    );
  })();
})();
