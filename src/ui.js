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
export const icon = (name) =>
  `<svg class="nu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.x}"/></svg>`;
export const esc = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (symbol) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        symbol
      ],
  );
