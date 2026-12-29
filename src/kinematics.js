// Distances, not frame count, set the gait. During stance the foot moves
// backwards in body space exactly as fast as the thorax moves forwards.
export function stepAt(distance, phase, stride = 18, duty = 0.61) {
  const u = (((distance / stride + phase) % 1) + 1) % 1;
  if (u < duty) return { x: stride * (duty / 2 - u), y: 0, stance: true };
  const t = (u - duty) / (1 - duty);
  return {
    x: stride * duty * (t * t * (3 - 2 * t) - 0.5),
    y: -3.5 * Math.sin(Math.PI * t) ** 1.65,
    stance: false,
  };
}
export function knee(x, y, footX, footY, a, b, side) {
  const dx = footX - x,
    dy = footY - y,
    d = Math.max(0.0001, Math.hypot(dx, dy));
  const angle =
    Math.atan2(dy, dx) +
    side *
      Math.acos(
        Math.min(1, Math.max(-1, (d * d + a * a - b * b) / (2 * d * a))),
      );
  return [x + a * Math.cos(angle), y + a * Math.sin(angle)];
}
export function ratio(value, max) {
  return Number.isFinite(value) && max > 0 && Number.isFinite(max)
    ? Math.min(1, Math.max(0, value / max))
    : 0;
}
// Approximate a chain of equal lengths with two planted ends.
export function looper(distance) {
  const a = distance / 21,
    t = a - Math.floor(a);
  const ease = (x) => x * x * (3 - 2 * x);
  const tail = 21 * Math.floor(a) + 21 * ease(Math.min(1, t * 2));
  const head = 21 * Math.floor(a) + 37 + 21 * ease(Math.max(0, t * 2 - 1));
  const arch = Math.sqrt(Math.max(0, 37 ** 2 - (head - tail) ** 2)) * 0.49;
  return Array.from({ length: 10 }, (_, i) => {
    const f = i / 9;
    return [tail + (head - tail) * f - 18, -3 - arch * Math.sin(Math.PI * f)];
  });
}
