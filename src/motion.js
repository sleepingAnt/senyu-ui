import { t } from "./locale.js";
import { stepAt, knee, looper, ratio } from "./kinematics.js";
import { art } from "./botany.js";
export const motion = () =>
  document.documentElement.dataset.motion !== "off" &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches;
const round = (x) => Math.round(x * 100) / 100;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
function insect(root, worm) {
  // Each drawing unit corresponds to one CSS pixel. Origin is on the rail.
  const legs = times(
    3,
    () => '<path fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
  );
  root.innerHTML = worm
    ? times(
        10,
        (i) =>
          `<circle r="${i === 9 ? 4.5 : 3.8}" fill="${i === 9 ? "#ad5a24" : i % 2 ? "#afcf31" : "#81af28"}" stroke="#405526" stroke-width=".9"/>`,
      ) +
      '<path class="face" stroke="#302213" stroke-width="1.4" stroke-linecap="round" d="M1 -1h.3M2 -4l1 -2"/>'
    : `<g stroke="#87502f" stroke-width="1.45">${legs}</g>
 <g class="thorax" fill="#773218" stroke="#421908" stroke-width="1">
 <ellipse cx="-12" cy="-14" rx="8.4" ry="6.4" fill="#57220e"/>
 <path d="M-15 -19q-5 5 0 10M-10 -20q-4 6 0 11" stroke="#ae5e2d" fill="none"/>
 <path d="M-6 -15l3 -3 -2 -5 5 4 3 -3 1 3q6 1 6 5l-8 3z"/>
 <g class="neck"><g transform="translate(19 -17)"><g class="cargo"><path d="M0 0Q-16 4 -40 -4L-37 -13l6 1 4 -3 5 3 2 -1Q-8 -10 0 0Z" fill="#80b62a" stroke="#345d11"/><path d="M0 0L-37 -8M-14 -3l-5 -6M-24 -5l-5 3M-26 -6l-4 -4M-13 -3l-5 3" stroke="#ceeb6d" fill="none"/></g></g>
 <ellipse cx="12" cy="-17" rx="6.5" ry="6.4" fill="#a74619"/><circle cx="14" cy="-18" r="1.6" fill="#251609"/><circle cx="14" cy="-18.5" r=".62" stroke="none" fill="white"/>
 <path d="M16 -13l5 -4 -1 3z"/><path class="feelers" d="M15 -20l5 -8 6 2M16 -18l8 -5 7 4" fill="none"/>
 </g></g><g stroke="#421c11" stroke-width="1.9">${legs}</g>`;
  const feet = worm
    ? []
    : [...root.firstElementChild.children, ...root.lastElementChild.children];
  const circles = [...root.querySelectorAll("circle")];
  const set = (el, a, x, y) =>
    el.setAttribute("transform", `rotate(${round(a)} ${x} ${y})`);
  const body = root.querySelector(".thorax"),
    head = root.querySelector(".neck"),
    feel = root.querySelector(".feelers"),
    cargo = root.querySelector(".cargo");
  return (dist, finished) => {
    if (worm) {
      const chain = looper(dist);
      chain.forEach(([x, y], i) => {
        circles[i].setAttribute("cx", x - dist);
        circles[i].setAttribute("cy", y);
      });
      root.lastChild.setAttribute(
        "transform",
        `translate(${chain[9][0] - dist} ${chain[9][1]})`,
      );
      return;
    }
    const angle = (dist / 18) * Math.PI * 2,
      bob = Math.sin(angle * 2) * 0.8;
    body.setAttribute("transform", "translate(0 " + bob + ")");
    set(head, 3 * Math.sin(angle), 7, -15);
    set(feel, 7 * Math.sin(angle + 0.9), 15, -19);
    set(cargo, finished ? -5 : 30 + 3 * Math.sin(angle - 0.48), 0, 0);
    feet.forEach((leg, j) => {
      const i = j % 3,
        far = j < 3;
      const step = stepAt(
        dist,
        (i === 1 ? 0.5 : 0) + (far ? 0.5 : 0) + i * 0.015,
      );
      const x = step.x + [17, 1, -17][i] + (far ? -1 : 1);
      const y = step.y;
      const hx = [5, 0, -3][i],
        hy = -14 + bob;
      const ax = x + (i === 2 ? 2 : -2);
      const [kx, ky] = knee(
        hx,
        hy,
        ax,
        y - 1,
        [12, 8, 14][i],
        [11, 11, 12][i],
        i === 0 ? -1 : 1,
      );
      leg.setAttribute(
        "d",
        `M${hx} ${round(hy)}L${round(kx)} ${round(ky)} ${round(ax)} ${round(y - 1)} ${round(x)} ${round(y)}`,
      );
    });
  };
}
export function progress(el, a, $) {
  const max =
    Number(a("max", 100)) > 0 && Number.isFinite(+a("max", 100))
      ? +a("max", 100)
      : 100;
  const worm = a("insect") === "worm",
    demo = el.hasAttribute("controls");
  el.innerHTML = `<progress class="nu-native" max="${max}"></progress>
 <div class="nu-route" aria-hidden="true">${art("twig")}${art("vine")}<b></b><svg class="nu-walker" viewBox="-32 -54 64 54"></svg></div>
 <div class="nu-modify">${demo ? `<button type="button" class="nu-round" aria-label="${t("减少进度")}">−</button>` : ""}<output></output>${demo ? `<button type="button" class="nu-round" aria-label="${t("增加进度")}">+</button><button type="button" class="nu-run"></button>` : ""}</div>`;
  const meter = $("progress"),
    walker = $(".nu-walker"),
    route = $(".nu-route");
  const draw = insect(walker, worm);
  meter.setAttribute("aria-label", a("label", t("任务进度")));
  let shown = 0,
    target = 0,
    frame = 0,
    running = false,
    prev = null,
    visible = false,
    px = 0,
    travel = 0;
  const run = $(".nu-run"),
    [minus, plus] = el.querySelectorAll("button");
  const step = Math.abs(+a("step", 10)) || 10;
  const status = () =>
    ["paused", "error", "indeterminate"].includes(a("status"))
      ? a("status")
      : "active";
  function toggle(play) {
    running = play;
    prev = null;
    if (run) {
      run.textContent = play ? t("暂停") : t("播放");
      run.setAttribute("aria-pressed", play);
    }
    if (play) schedule();
  }
  function schedule() {
    if (!frame && visible && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  function pose() {
    walker.style.left = shown * 100 + "%";
    draw(travel, shown === 1 || status() === "error");
  }
  function tick(now) {
    frame = 0;
    const dt = prev == null ? 0 : Math.min(48, now - prev);
    prev = now;
    if (running) set(Math.min(max, +el.value + (max * dt) / 7000), "input");
    const delta = target - shown;
    const advance =
      Math.min(Math.abs(delta), (dt * 0.105) / Math.max(px, 1)) *
      Math.sign(delta);
    if (!motion() || status() !== "active" || delta < 0 || delta > 0.45)
      shown = target;
    else {
      shown += advance;
      travel += advance * px;
      if (Math.abs(target - shown) < 0.00001) shown = target;
    }
    pose();
    if (running || shown !== target) schedule();
    else prev = null;
  }
  function set(n, event) {
    const unknown = status() === "indeterminate";
    target = ratio(Number(n), max);
    const v = Number.isFinite(+n) ? Math.min(max, Math.max(0, +n)) : 0;
    if (unknown) meter.removeAttribute("value");
    else meter.value = v;
    if (status() === "paused" || unknown || status() === "error") {
      meter.setAttribute(
        "aria-label",
        a("label", t("任务进度")) +
          " · " +
          (unknown
            ? t("处理中")
            : status() === "error"
              ? t("出错")
              : t("已暂停")),
      );
    } else if (!running)
      meter.setAttribute("aria-label", a("label", t("任务进度")));
    const label = unknown
      ? t("处理中")
      : (status() === "error"
          ? t("出错") + " · "
          : status() === "paused"
            ? t("已暂停") + " · "
            : "") +
        (target === 1 ? 100 : Math.floor(target * 100 + 1e-8)) +
        "%";
    if ($("output").textContent !== label) $("output").textContent = label;
    route.style.setProperty("--level", target * 100 + "%");
    if (demo) {
      minus.disabled = unknown || v <= 0;
      plus.disabled = unknown || v >= max;
      run.disabled = status() !== "active";
    }
    if ((target >= 1 || status() !== "active") && running) toggle(false);
    if (
      route.classList.contains("complete") !==
      (target === 1 && status() === "active")
    )
      route.classList.toggle("complete", target === 1 && status() === "active");
    if (
      !motion() ||
      !visible ||
      status() !== "active" ||
      target < shown ||
      target - shown > 0.45
    ) {
      shown = target;
      pose();
    } else if (target !== shown) schedule();
    el.update(v, event);
  }
  el.syncProgress = () => set(+el.value);
  const resize = new ResizeObserver((rows) => {
    px = rows[0].contentRect.width;
    pose();
  });
  resize.observe(route);
  let first = true;
  const observer = new IntersectionObserver((rows) => {
    visible = rows[0].isIntersecting;
    if (visible) {
      if (first && motion() && demo && status() === "active")
        shown = Math.max(0, target - 0.34);
      first = false;
      prev = null;
      schedule();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      prev = null;
    }
  });
  observer.observe(el);
  if (demo) {
    minus.onclick = () => {
      toggle(false);
      set(+el.value - step, "change");
    };
    plus.onclick = () => {
      toggle(false);
      set(+el.value + step, "change");
    };
    run.onclick = () => {
      if (target === 1) set(0, "change");
      toggle(!running);
    };
  }
  el.localize = () => {
    if (run) {
      run.textContent = running ? t("暂停") : t("播放");
      minus.setAttribute("aria-label", t("减少进度"));
      plus.setAttribute("aria-label", t("增加进度"));
    }
    meter.setAttribute("aria-label", a("label", t("任务进度")));
    set(+el.value);
  };
  const wake = () => {
    prev = null;
    if (!document.hidden) schedule();
  };
  document.addEventListener("visibilitychange", wake);
  toggle(false);
  set(+a("value", 0));
  el.cleanup = () => {
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", wake);
    el.syncProgress = null;
  };
}

// Map points on each absolute path to a bent midrib. Text sits on a separate layer.
export function flexibleLeaf(button) {
  let frame = 0,
    deflection = 0,
    velocity = 0,
    goal = 0,
    previous;
  let nodes = [];
  function start(d) {
    if (!motion() && !deflection) return;
    goal = d;
    if (frame) return;
    if (!nodes.length || !button.contains(nodes[0][0])) {
      nodes = [
        ...button.querySelectorAll(".nu-art:first-child > svg > path"),
      ].map((p) => [p, p.getAttribute("d")]);
    }
    previous = performance.now();
    frame = requestAnimationFrame(step);
  }
  function step(now) {
    const dt = Math.min(0.03, (now - previous) / 1000);
    previous = now;
    velocity += (490 * (goal - deflection) - 29 * velocity) * dt;
    deflection += velocity * dt;
    const done =
      !motion() ||
      (Math.abs(velocity) < 0.025 && Math.abs(goal - deflection) < 0.02);
    if (done) deflection = motion() ? goal : 0;
    const warp = (x, y) =>
      deflection * Math.sin((Math.PI * (x - 4)) / 232) * (1 + 0.003 * (y - 50));
    for (const [node, d] of nodes)
      node.setAttribute(
        "d",
        !deflection
          ? d
          : d.replace(
              /(-?[\d.]+) (-?[\d.]+)/g,
              (_, x, y) => x + " " + round(+y + warp(+x, +y)),
            ),
      );
    button
      .querySelectorAll(".nu-art:first-child > svg > ellipse")
      .forEach((e) =>
        e.setAttribute(
          "transform",
          "translate(0 " +
            warp(+e.getAttribute("cx"), +e.getAttribute("cy")) +
            ")",
        ),
      );
    button
      .querySelectorAll(".nu-art:first-child > svg > .nu-dew")
      .forEach((drop, i) => {
        const x = +drop.dataset.x;
        drop.setAttribute(
          "transform",
          "translate(" +
            deflection * (i === 2 ? -0.52 : 0.36) +
            " " +
            warp(x, 50) +
            ")",
        );
      });
    frame = done ? 0 : requestAnimationFrame(step);
  }
  button.onpointerdown = () => start(11);
  function release() {
    velocity = -90;
    start(0);
  }
  button.onpointerup =
    button.onpointercancel =
    button.onlostpointercapture =
      release;
  button.onpointerleave = () => {
    if (goal) release();
  };
  return () => cancelAnimationFrame(frame);
}

export function pond(el, input) {
  const rail = el.querySelector(".nu-rail");
  rail.className = "nu-pond";
  rail.innerHTML = `<svg class="nu-strider" viewBox="0 0 64 40" stroke="#47351f" stroke-linecap="round" stroke-width="1.3" fill="none" aria-hidden="true">
 <path d="M28 20L13 10 3 11M28 20L13 30 3 29M38 20L45 13 50 15M38 20L45 27 50 25"/>
 <g><path d="M32 20L28 6 20 2 M32 20L28 34 20 38"/></g>
 <path d="M19 20 Q33 13 41 20 Q33 27 19 20" fill="#63371b"/><path d="M25 20H36" stroke="#ffc163"/><circle cx="41" cy="20" r="2.2" fill="#22170b"/>
 <path d="M42 20l8 -3m-8 3 8 3"/></svg>`;
  el.querySelector(".nu-thumb .nu-art").remove();
  const legs = rail.querySelector("g");
  let last = 0,
    previous = +input.value;
  input.addEventListener("input", () => {
    const current = input.valueAsNumber;
    rail.querySelector("svg").style.scale =
      current >= previous ? "1 1" : "-1 1";
    previous = current;
    if (!motion() || performance.now() - last < 86) return;
    last = performance.now();
    legs.animate(
      [
        { transform: "scaleX(-.68)" },
        { transform: "scaleX(1.36)" },
        { transform: "scaleX(1)" },
      ],
      { duration: 190 },
    );
    for (const dy of [-10, 10]) {
      const wake = document.createElement("i");
      wake.style.cssText =
        "left:" +
        el.style.getPropertyValue("--value") +
        ";margin-top:" +
        dy +
        "px;";
      rail.append(wake);
      const wave = wake.animate(
        [
          { opacity: 1, transform: "translateX(-50%) scale(.4)" },
          { opacity: 0, transform: "translateX(-50%) scale(3.8)" },
        ],
        { duration: 630, easing: "ease-out" },
      );
      wave.onfinish = wave.oncancel = () => wake.remove();
    }
  });
}
