// 생성물: tools/vendor-funnest.mjs 가 core.js·ui.js 로 만든다. Funnest Charts, Apache-2.0 (LICENSE·NOTICE)
(function () {
'use strict';
const core = (function () {
// src/i18n.ts
function localize(text, locale) {
  return text[locale] ?? text[baseLanguage(locale)] ?? text.en;
}
function baseLanguage(locale) {
  const dash = locale.indexOf("-");
  return dash > 0 ? locale.slice(0, dash) : locale;
}
var intlChecked = /* @__PURE__ */ new Map();
function intlLocale(locale) {
  if (locale === "ko") return "ko-KR";
  if (locale === "en") return "en-US";
  let checked = intlChecked.get(locale);
  if (checked === void 0) {
    try {
      checked = Intl.getCanonicalLocales(locale)[0] ?? "en-US";
    } catch {
      checked = "en-US";
    }
    intlChecked.set(locale, checked);
  }
  return checked;
}
var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var EN = {
  high: "High",
  low: "Low",
  replay: "Replay",
  trading: { buy: "Buy", sell: "Sell", position: "Avg", alert: "Alert" },
  tooltip: { buy: "Buy", sell: "Sell", liquidation: "Liquidation", fills: (n) => `${n} fills`, price: "Price", avg: "Avg", qty: "Qty" },
  legend: { open: "O", high: "H", low: "L", close: "C", volume: "Vol", volumePane: "Volume" },
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  axisYear: (y) => String(y),
  axisMonth: (m) => MONTHS_EN[m - 1] ?? String(m),
  axisDay: (d) => String(d),
  closeDate: (p) => `${p.month} ${p.day} (${p.weekday})`,
  closeDateMonth: "short",
  compactUnits: [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"]
  ],
  preMarket: "Pre-market",
  afterHours: "After-hours",
  delayed: (m) => `${m} min delayed`,
  interval: {
    ticks: (n) => `${n}T`,
    seconds: (n) => `${n}s`,
    minutes: (n) => `${n}m`,
    hours: (n) => `${n}h`,
    days: (n) => `${n}D`,
    weeks: (n) => `${n}W`,
    months: (n) => `${n}M`,
    years: (n) => `${n}Y`
  },
  bars: (n) => `${n} bars`,
  span: { days: "d", hours: "h", minutes: "m" }
};
var KO = {
  high: "\uCD5C\uACE0",
  low: "\uCD5C\uC800",
  replay: "\uB9AC\uD50C\uB808\uC774",
  trading: { buy: "\uB9E4\uC218", sell: "\uB9E4\uB3C4", position: "\uD3C9\uADE0\uB2E8\uAC00", alert: "\uC54C\uB9BC" },
  tooltip: { buy: "\uB9E4\uC218", sell: "\uB9E4\uB3C4", liquidation: "\uCCAD\uC0B0", fills: (n) => `${n}\uAC74`, price: "\uCCB4\uACB0\uAC00", avg: "\uD3C9\uADE0\uAC00", qty: "\uC218\uB7C9" },
  legend: { open: "\uC2DC", high: "\uACE0", low: "\uC800", close: "\uC885", volume: "\uAC70\uB798\uB7C9", volumePane: "\uAC70\uB798\uB7C9" },
  weekdays: ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"],
  axisYear: (y) => `${y}\uB144`,
  axisMonth: (m) => `${m}\uC6D4`,
  axisDay: (d) => `${d}\uC77C`,
  closeDate: (p) => `${p.month}. ${p.day}. (${p.weekday})`,
  closeDateMonth: "numeric",
  compactUnits: [
    [1e12, "\uC870"],
    [1e8, "\uC5B5"],
    [1e4, "\uB9CC"]
  ],
  preMarket: "\uD504\uB9AC\uB9C8\uCF13",
  afterHours: "\uC560\uD504\uD130\uB9C8\uCF13",
  delayed: (m) => `${m}\uBD84 \uC9C0\uC5F0`,
  interval: {
    ticks: (n) => `${n}\uD2F1`,
    seconds: (n) => `${n}\uCD08`,
    minutes: (n) => `${n}\uBD84`,
    hours: (n) => `${n}\uC2DC\uAC04`,
    days: (n, long) => n === 1 && !long ? "\uC77C" : `${n}\uC77C`,
    weeks: (n, long) => n === 1 && !long ? "\uC8FC" : `${n}\uC8FC`,
    months: (n, long) => n === 1 && !long ? "\uC6D4" : `${n}\uAC1C\uC6D4`,
    years: (n) => `${n}\uB144`
  },
  bars: (n) => `${n}\uBD09`,
  span: { days: "\uC77C", hours: "\uC2DC\uAC04", minutes: "\uBD84" }
};
var CHART_STRINGS = { ko: KO, en: EN };
var registered = /* @__PURE__ */ new Map();
function registerChartStrings(locale, strings) {
  const base = locale === "ko" ? KO : EN;
  registered.set(locale, {
    ...base,
    ...strings,
    trading: { ...base.trading, ...strings.trading },
    tooltip: { ...base.tooltip, ...strings.tooltip },
    legend: { ...base.legend, ...strings.legend },
    interval: { ...base.interval, ...strings.interval },
    span: { ...base.span, ...strings.span }
  });
}
function chartStrings(locale) {
  const base = baseLanguage(locale);
  return registered.get(locale) ?? registered.get(base) ?? (base === "ko" ? KO : EN);
}

// src/resolution.ts
var MINUTE = 6e4;
var DAY_MS = 864e5;
function tickCount(resolution) {
  const match = /^(\d+)T$/i.exec(resolution.trim());
  return match ? Number(match[1]) : null;
}
function resolutionToMs(resolution) {
  if (tickCount(resolution) !== null) return 1e3;
  const match = /^(\d*)([SDWM]?)$/i.exec(resolution.trim());
  if (!match) throw new Error(`funnest-charts: invalid resolution "${resolution}"`);
  const n = match[1] ? Number(match[1]) : 1;
  switch ((match[2] ?? "").toUpperCase()) {
    case "S":
      return n * 1e3;
    case "D":
      return n * DAY_MS;
    case "W":
      return n * 7 * DAY_MS;
    case "M":
      return n * 30 * DAY_MS;
    default:
      return n * MINUTE;
  }
}
function isIntradayResolution(resolution) {
  return resolutionToMs(resolution) < DAY_MS;
}
function delayLabel(minutes, locale) {
  return chartStrings(locale).delayed(minutes);
}
function resolutionLabel(resolution, locale, form = "short") {
  const ticks = tickCount(resolution);
  const words = chartStrings(locale).interval;
  if (ticks !== null) return words.ticks(ticks);
  const match = /^(\d*)([SDWM]?)$/i.exec(resolution.trim());
  if (!match) return resolution;
  const n = match[1] ? Number(match[1]) : 1;
  const unit = (match[2] ?? "").toUpperCase();
  const long = form === "long";
  switch (unit) {
    case "S":
      return words.seconds(n);
    case "D":
      return words.days(n, long);
    case "W":
      return words.weeks(n, long);
    case "M":
      if (n % 12 === 0) return words.years(n / 12);
      return words.months(n, long);
    default:
      if (n >= 60 && n % 60 === 0) return words.hours(n / 60);
      return words.minutes(n);
  }
}

// src/datafeed/derived.ts
function parse(resolution) {
  const m = /^(\d*)([SDWM]?)$/i.exec(resolution.trim());
  if (!m) return null;
  const n = m[1] ? Number(m[1]) : 1;
  const unit = (m[2] ?? "").toUpperCase();
  if (unit === "S" || !(n >= 1)) return null;
  return { family: unit === "" ? "minutes" : unit, n };
}
function derivedBase(target, supported) {
  if (!supported?.length || supported.includes(target)) return null;
  const t = parse(target);
  if (!t) return null;
  if (t.family === "minutes") {
    const bases = supported.map((r) => ({ r, p: parse(r) })).filter((x) => x.p?.family === "minutes" && x.p.n < t.n && t.n % x.p.n === 0).sort((a, b) => b.p.n - a.p.n);
    return bases[0]?.r ?? null;
  }
  if (t.n < 2) return null;
  const one = `1${t.family}`;
  return supported.includes(one) ? one : null;
}
var dayIndex = (time) => Math.floor((time + DAY_MS / 2) / DAY_MS);
var weekday = (day) => ((day + 3) % 7 + 7) % 7;
var yearOf = (day) => new Date(day * DAY_MS).getUTCFullYear();
var jan1 = (year) => Date.UTC(year, 0, 1) / DAY_MS;
function weekdaysBetween(from, to) {
  const weeks = Math.floor((to - from) / 7);
  let n = weeks * 5;
  for (let d = from + weeks * 7; d < to; d++) if (weekday(d) < 5) n++;
  return n;
}
var monthIndex = (time) => {
  const d = new Date(time + 3 * DAY_MS);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};
function groupKey(time, target, everyDay = true) {
  const t = parse(target);
  switch (t.family) {
    case "minutes": {
      const size = resolutionToMs(target);
      return Math.floor(time / size) * size;
    }
    case "D": {
      const day = dayIndex(time);
      const year = yearOf(day);
      const i = everyDay ? day - jan1(year) : weekdaysBetween(jan1(year), day);
      return year * 1e3 + Math.floor(i / t.n);
    }
    case "W": {
      const monday = dayIndex(time) - weekday(dayIndex(time));
      const year = yearOf(monday);
      const first = jan1(year) + (7 - weekday(jan1(year))) % 7;
      return year * 100 + Math.floor((monday - first) / 7 / t.n);
    }
    case "M": {
      const m = monthIndex(time);
      return Math.floor(m / 12) * 12 + Math.floor(m % 12 / t.n) * t.n;
    }
  }
}
var everyDayOf = (info) => !info.session || info.session === "24x7";
var merge = (a, b) => ({
  time: a.time,
  open: a.open,
  high: Math.max(a.high, b.high),
  low: Math.min(a.low, b.low),
  close: b.close,
  ...a.volume !== void 0 || b.volume !== void 0 ? { volume: (a.volume ?? 0) + (b.volume ?? 0) } : {}
});
function candleOf(g, target) {
  const bar2 = g.parts.reduce(merge);
  return parse(target).family === "minutes" ? { ...bar2, time: g.key } : bar2;
}
function groupBars(base, target, everyDay = true) {
  const groups = [];
  for (const bar2 of [...base].sort((a, b) => a.time - b.time)) {
    const key = groupKey(bar2.time, target, everyDay);
    const last = groups.at(-1);
    if (last?.key === key) last.parts.push(bar2);
    else groups.push({ key, parts: [bar2] });
  }
  return { bars: groups.map((g) => candleOf(g, target)), groups };
}
var perCandle = (target, base) => Math.max(1, Math.ceil(resolutionToMs(target) / resolutionToMs(base)));
function withDerivedResolutions(feed) {
  const latest = /* @__PURE__ */ new Map();
  const keyOf = (info, resolution) => `${info.symbol}|${resolution}`;
  const wrapped = {};
  for (let o = feed; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
    for (const k of Object.getOwnPropertyNames(o)) {
      if (k === "constructor" || k in wrapped) continue;
      const v = feed[k];
      wrapped[k] = typeof v === "function" ? v.bind(feed) : v;
    }
  }
  wrapped.getBars = async (info, resolution, req) => {
    const base = derivedBase(resolution, info.supportedResolutions);
    if (!base) return feed.getBars(info, resolution, req);
    const k = perCandle(resolution, base);
    const r = await feed.getBars(info, base, { ...req, ...req.countBack ? { countBack: req.countBack * k + k } : {} });
    const { bars, groups } = groupBars(r.bars, resolution, everyDayOf(info));
    const newest = groups.at(-1);
    if (newest && req.to >= Date.now() - 2 * resolutionToMs(resolution)) latest.set(keyOf(info, resolution), { key: newest.key, parts: [...newest.parts] });
    if (!r.noMoreData && bars.length > 1) return { bars: bars.slice(1), noMoreData: false };
    return { bars, noMoreData: r.noMoreData };
  };
  wrapped.subscribeBars = (info, resolution, onBar, onResetCache, onConnection) => {
    const base = derivedBase(resolution, info.supportedResolutions);
    if (!base) return feed.subscribeBars(info, resolution, onBar, onResetCache, onConnection);
    const key = keyOf(info, resolution);
    return feed.subscribeBars(
      info,
      base,
      (part) => {
        const g = groupKey(part.time, resolution, everyDayOf(info));
        let cur = latest.get(key);
        if (!cur || cur.key !== g) {
          if (cur && g < cur.key) return;
          cur = { key: g, parts: [] };
          latest.set(key, cur);
        }
        const i = cur.parts.findIndex((p) => p.time === part.time);
        if (i >= 0) cur.parts[i] = part;
        else cur.parts.push(part);
        cur.parts.sort((a, b) => a.time - b.time);
        onBar(candleOf(cur, resolution));
      },
      onResetCache,
      onConnection
    );
  };
  return wrapped;
}

// src/events.ts
var Emitter = class {
  listeners = /* @__PURE__ */ new Map();
  on(event, listener) {
    let set = this.listeners.get(event);
    if (!set) this.listeners.set(event, set = /* @__PURE__ */ new Set());
    set.add(listener);
    return () => set.delete(listener);
  }
  emit(event, payload) {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const listener of set) listener(payload);
  }
  has(event) {
    return (this.listeners.get(event)?.size ?? 0) > 0;
  }
  clear() {
    this.listeners.clear();
  }
};

// src/feed-session.ts
var FeedSession = class {
  constructor(feed, on) {
    this.feed = feed;
    this.on = on;
  }
  feed;
  on;
  /** Bumped by every load, reload, pause and stop. */
  generation = 0;
  /**
   * What the latest load asked for, until it lands (or fails). The chart's load() and save() go
   * by it rather than what's still on screen: a layout switched away and back before a slow
   * symbol arrives must not keep — or save — the one it was leaving.
   */
  requested = null;
  /** Latest market stats (merged), for the symbol `quoteSymbol`. */
  quote = null;
  connection = null;
  /** Let go of the feed (a hidden tab) until it shows again. */
  paused = false;
  bars = null;
  quotes = null;
  quoteSymbol = null;
  quoteToken = 0;
  /** Whether work started under `token` (a generation) is still wanted. */
  current(token) {
    return token === this.generation;
  }
  /**
   * A new symbol or interval: realtime bars stop (and anything loading is stale). The same
   * symbol at another interval keeps its quote stream — market stats don't change with the
   * interval, so the market bar doesn't blank out.
   */
  begin(symbol, resolution) {
    const token = ++this.generation;
    this.paused = false;
    this.requested = { symbol, resolution };
    this.dropBars();
    const keepQuotes = this.quotes !== null && this.quoteSymbol === symbol;
    if (!keepQuotes) this.dropQuotes();
    return { token, keepQuotes };
  }
  /** The load `token` is done (in or failed): nothing is being requested any more. */
  settle(token) {
    if (this.current(token)) this.requested = null;
  }
  /** Reloading what's shown (a reconnect, a tab back): realtime bars stop; quotes stay if still followed. */
  restart(symbol) {
    const token = ++this.generation;
    this.dropBars();
    return { token, keepQuotes: this.quotes !== null && this.quoteSymbol === symbol };
  }
  /** The latest page of bars, `count` of them back from now. */
  latest(info, resolution, count, msPerBar) {
    const feed = this.requireFeed();
    const to = Date.now();
    return feed.getBars(info, resolution, { from: to - msPerBar * count, to, countBack: count });
  }
  /** Follows the feed's realtime bars (and its quotes, unless `keepQuotes`: still subscribed) for the load `token`. */
  follow(info, resolution, token, keepQuotes) {
    const feed = this.requireFeed();
    this.bars = feed.subscribeBars(
      info,
      resolution,
      (bar2) => {
        if (this.current(token)) this.on.bar(bar2);
      },
      () => {
        if (this.current(token)) this.on.reconnect();
      },
      (state) => {
        if (!this.current(token)) return;
        this.connection = state;
        this.on.connection(state);
      }
    );
    if (keepQuotes) return;
    const quoteToken = ++this.quoteToken;
    this.quoteSymbol = info.symbol;
    this.quotes = feed.subscribeQuotes?.(info, (quote) => {
      if (quoteToken !== this.quoteToken) return;
      const before = this.quote?.extended;
      this.quote = { ...this.quote, ...quote };
      const after = this.quote.extended;
      this.on.quote(this.quote, before?.price !== after?.price || before?.session !== after?.session);
    }) ?? null;
  }
  /** Lets go of the feed for a hidden tab: nothing is followed and loads in flight are stale. */
  pause() {
    this.paused = true;
    this.generation++;
    this.dropBars();
    this.dropQuotes(false);
    this.connection = { status: "paused" };
    this.on.connection(this.connection);
  }
  /** The chart is going away. */
  stop() {
    this.generation++;
    this.dropBars();
    this.dropQuotes(false);
  }
  dropBars() {
    this.bars?.();
    this.bars = null;
  }
  /** Stops the quote stream; `forget` also clears the last quote (another symbol is coming). */
  dropQuotes(forget = true) {
    this.quoteToken++;
    this.quotes?.();
    this.quotes = null;
    if (!forget) return;
    this.quote = null;
    this.quoteSymbol = null;
  }
  requireFeed() {
    if (!this.feed) throw new Error("funnest-charts: setSymbol() requires the `datafeed` option");
    return this.feed;
  }
};

// src/realtime.ts
var offsetFormatters = /* @__PURE__ */ new Map();
var offsetMemo = /* @__PURE__ */ new Map();
var QUARTER_MS = 15 * 6e4;
var OFFSETS_MAX = 5e4;
function timeZoneOffset(time, timeZone) {
  if (timeZone === "UTC") return 0;
  const q = Math.floor(time / QUARTER_MS);
  let memo = offsetMemo.get(timeZone);
  const hit = memo?.get(q);
  if (hit !== void 0) return hit;
  const offset = intlOffset(q * QUARTER_MS, timeZone);
  if (!memo) offsetMemo.set(timeZone, memo = /* @__PURE__ */ new Map());
  if (memo.size >= OFFSETS_MAX) memo.clear();
  memo.set(q, offset);
  return offset;
}
function intlOffset(time, timeZone) {
  let dtf = offsetFormatters.get(timeZone);
  if (!dtf) {
    dtf = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    });
    offsetFormatters.set(timeZone, dtf);
  }
  const p = {};
  for (const { type, value } of dtf.formatToParts(time)) p[type] = Number(value);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
  return Math.round((asUtc - Math.floor(time / 1e3) * 1e3) / 6e4) * 6e4;
}
function bucketStart(time, resolution, timeZone = "UTC") {
  const offset = timeZoneOffset(time, timeZone);
  const local = time + offset;
  const unit = resolution.trim().slice(-1).toUpperCase();
  if (unit === "M") {
    const n = Number(resolution.slice(0, -1)) || 1;
    const d = new Date(local);
    const months = d.getUTCFullYear() * 12 + d.getUTCMonth();
    const start = months - months % n;
    return Date.UTC(Math.floor(start / 12), start % 12, 1) - offset;
  }
  if (unit === "W") {
    const days = Math.floor(local / DAY_MS);
    const sinceMonday = ((days + 3) % 7 + 7) % 7;
    return (days - sinceMonday) * DAY_MS - offset;
  }
  const size = resolutionToMs(resolution);
  return Math.floor(local / size) * size - offset;
}
var TickAggregator = class {
  constructor(resolution, timeZone = "UTC") {
    this.resolution = resolution;
    this.timeZone = timeZone;
  }
  resolution;
  timeZone;
  current = null;
  /** Start from the latest historical bar so the first tick updates it instead of opening a new one. */
  seed(bar2) {
    this.current = bar2 ? { ...bar2, volume: bar2.volume ?? 0 } : null;
  }
  /** Returns the updated bar, or null for a tick belonging to an already-closed bar. */
  push(tick) {
    const start = bucketStart(tick.time, this.resolution, this.timeZone);
    const bar2 = this.current;
    const volume = tick.volume ?? 0;
    if (!bar2 || start > bar2.time) {
      this.current = { time: start, open: tick.price, high: tick.price, low: tick.price, close: tick.price, volume };
    } else if (start === bar2.time) {
      bar2.high = Math.max(bar2.high, tick.price);
      bar2.low = Math.min(bar2.low, tick.price);
      bar2.close = tick.price;
      bar2.volume = (bar2.volume ?? 0) + volume;
    } else {
      return null;
    }
    return { ...this.current };
  }
};

// src/interaction.ts
var LONG_PRESS_MS = 400;
var MOVE_SLOP = 8;
var DOUBLE_TAP_MS = 300;
var DOUBLE_TAP_SLOP = 24;
var VELOCITY_WINDOW_MS = 100;
var KINETIC_MIN_VELOCITY = 0.15;
var KINETIC_STOP_VELOCITY = 0.02;
var KINETIC_FRICTION = 0.995;
var SMOOTH_KINETIC_MIN_VELOCITY = 0.05;
var SMOOTH_KINETIC_FRICTION = 0.9965;
var SMOOTH_EASE = 0.28;
var WHEEL_ZOOM_SPEED = 7e-4;
var WHEEL_LINE_PX = 33;
var PINCH_WHEEL_ZOOM_SPEED = 0.01;
var AXIS_DRAG_SPEED = 4e-3;
var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var Interaction = class {
  constructor(host, el) {
    this.host = host;
    this.el = el;
    el.style.touchAction = "pan-y";
    el.style.cursor = host.plotCursor();
    this.listen("pointerdown", this.onPointerDown);
    this.listen("pointermove", this.onPointerMove);
    this.listen("pointerup", this.onPointerUp);
    this.listen("pointercancel", this.onPointerCancel);
    this.listen("pointerleave", this.onPointerLeave);
    this.listen("wheel", this.onWheel, { passive: false });
    this.listen("dblclick", this.onDoubleClick);
    this.listen("touchmove", this.onTouchMove, { passive: false });
    this.listen("contextmenu", this.onContextMenu);
    const onKey = (e) => {
      if (e.key === "Shift") this.shiftChanged(e.shiftKey);
    };
    const win = this.view();
    win.addEventListener("keydown", onKey);
    win.addEventListener("keyup", onKey);
    this.cleanups.push(() => {
      win.removeEventListener("keydown", onKey);
      win.removeEventListener("keyup", onKey);
    });
  }
  host;
  el;
  pointers = /* @__PURE__ */ new Map();
  mode = "idle";
  touch = false;
  moved = false;
  start = { x: 0, y: 0 };
  last = { x: 0, y: 0 };
  region = { area: "none", pane: null };
  longPressTimer;
  /**
   * A long-press crosshair stays after the finger lifts (as on TradingView's app): its price can be
   * read, and the + at the price axis pressed (an alert there). The next touch takes it away — that
   * touch does nothing else unless it moves (a pan).
   */
  stuck = false;
  dismissing = false;
  samples = [];
  kineticFrame = 0;
  /** 부드러운 스크롤·확대: wheel zoom (log factor) and scroll (px) still to apply, eased in per frame. */
  easeZoom = 0;
  easePan = 0;
  easeAnchor = 0;
  easeFrame = 0;
  pinchDistance = 0;
  pinchMid = { x: 0, y: 0 };
  lastTap = { t: 0, x: 0, y: 0 };
  /** Touch: the drawing (not selected) under the press. A tap selects it; a drag pans. */
  tapDrawing = null;
  /** The object pressed (mode 'object'). */
  pressed = null;
  /** The last tap on a drawing, for a double-tap on it (taps on objects don't reach handleTap). */
  drawingTap = { t: 0, id: "" };
  cleanups = [];
  /** Shift is held (from the last pointer or key event). */
  shift = false;
  /** Where the mouse last was over the chart (null once it left), to redo a preview when Shift changes. */
  mouseAt = null;
  shiftChanged(shift) {
    if (shift === this.shift) return;
    this.shift = shift;
    const p = this.mode === "idle" ? this.mouseAt : this.pointers.size === 1 ? this.last : null;
    if (!p || this.touch) return;
    if (this.mode === "draw" || this.mode === "idle" && this.host.toolActive() && this.host.hitTest(p.x, p.y).area === "plot") this.host.drawPreview(p.x, p.y, shift);
    else if (this.mode === "object") this.host.objectMove(p.x, p.y, shift);
  }
  destroy() {
    this.stopKinetic();
    this.stopEase();
    clearTimeout(this.longPressTimer);
    for (const cleanup of this.cleanups) cleanup();
    this.cleanups.length = 0;
  }
  listen(type, handler, options) {
    const bound = handler.bind(this);
    this.el.addEventListener(type, bound, options);
    this.cleanups.push(() => this.el.removeEventListener(type, bound, options));
  }
  local(e) {
    const rect = this.el.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  // ── Pointer lifecycle ────────────────────────────────────────────────
  onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    this.stopKinetic();
    this.stopEase();
    const p = this.local(e);
    this.shift = e.shiftKey;
    this.pointers.set(e.pointerId, p);
    this.el.setPointerCapture?.(e.pointerId);
    this.touch = e.pointerType !== "mouse";
    this.dismissing = false;
    if (this.stuck) {
      this.stuck = false;
      this.host.clearCrosshair();
      this.dismissing = true;
    }
    if (this.pointers.size === 2) {
      this.beginPinch();
      return;
    }
    if (this.pointers.size > 2) return;
    this.start = p;
    this.last = p;
    this.moved = false;
    this.samples = [{ t: this.view().performance.now(), x: p.x }];
    this.region = this.host.hitTest(p.x, p.y);
    this.tapDrawing = null;
    switch (this.region.area) {
      case "priceAxis":
        this.mode = "priceScale";
        break;
      case "timeAxis":
        this.mode = "timeScale";
        break;
      case "paneBorder":
        this.mode = "paneResize";
        break;
      case "plot": {
        if (this.host.toolActive()) {
          this.mode = "draw";
          this.host.drawAt(p.x, p.y, this.shift);
          this.drawingCrosshair(p);
          break;
        }
        const hit = this.host.hitObject(p.x, p.y, this.touch);
        if (hit && this.touch && hit.kind === "drawing" && !this.host.drawingSelected(hit)) this.tapDrawing = hit;
        else if (hit) {
          this.mode = "object";
          this.pressed = hit;
          this.host.objectDown(hit, p.x, p.y);
          if (hit.kind === "drawing") this.drawingCrosshair(p);
          break;
        }
        this.host.clearSelection();
        if (this.touch) {
          this.mode = "pending";
          this.longPressTimer = setTimeout(() => this.onLongPress(), LONG_PRESS_MS);
        } else {
          this.mode = "pan";
          this.el.style.cursor = "grabbing";
        }
        break;
      }
      default:
        this.mode = "idle";
    }
  }
  /**
   * Placing or dragging a drawing: the crosshair where the point goes — a finger's too, which
   * showed none (members asked for it on 피보나치 되돌림 · 확장, 2026-12-19).
   */
  drawingCrosshair(p) {
    this.host.setCrosshair(p.x, p.y, this.touch ? "touch" : "mouse");
  }
  onLongPress() {
    if (this.mode !== "pending") return;
    this.mode = "crosshair";
    this.host.setCrosshair(this.last.x, this.last.y, "touch");
    navigator.vibrate?.(8);
  }
  onPointerMove(e) {
    const p = this.local(e);
    this.shift = e.shiftKey;
    if (e.pointerType === "mouse") this.mouseAt = p;
    if (!this.pointers.has(e.pointerId)) {
      if (e.pointerType === "mouse" && this.mode === "idle") this.hover(p);
      return;
    }
    this.pointers.set(e.pointerId, p);
    if (!this.moved && dist(p, this.start) > MOVE_SLOP) this.moved = true;
    switch (this.mode) {
      case "pinch":
        this.updatePinch();
        return;
      case "draw":
        this.host.drawPreview(p.x, p.y, this.shift);
        this.drawingCrosshair(p);
        break;
      case "object":
        this.host.objectMove(p.x, p.y, this.shift);
        if (this.pressed?.kind === "drawing") this.drawingCrosshair(p);
        break;
      case "pending":
        if (!this.moved) return;
        clearTimeout(this.longPressTimer);
        this.mode = "pan";
        this.pan(p);
        break;
      case "pan":
        this.pan(p);
        if (!this.touch) this.host.setCrosshair(p.x, p.y, "mouse");
        break;
      case "crosshair":
        this.host.setCrosshair(p.x, p.y, "touch");
        break;
      case "priceScale":
        if (this.region.pane) this.host.scalePrice(this.region.pane, Math.exp((p.y - this.last.y) * AXIS_DRAG_SPEED));
        break;
      case "timeScale":
        this.host.zoomTime(this.host.plotWidth(), Math.exp((p.x - this.last.x) * AXIS_DRAG_SPEED));
        break;
      case "paneResize":
        if (this.region.border) this.host.resizePane(this.region.border, p.y - this.last.y);
        break;
    }
    this.last = p;
  }
  onPointerUp(e) {
    if (!this.pointers.has(e.pointerId)) return;
    const p = this.local(e);
    this.pointers.delete(e.pointerId);
    clearTimeout(this.longPressTimer);
    if (this.mode === "pinch") {
      this.endPinch();
      return;
    }
    this.shift = e.shiftKey;
    if (this.mode === "draw") this.host.drawRelease(p.x, p.y, this.moved, this.shift);
    if (this.mode === "object") {
      this.host.objectUp(this.moved);
      const hit = this.pressed;
      if (this.touch && !this.moved && hit?.kind === "drawing") this.tapOnDrawing(hit.id);
    }
    if (this.touch && (this.mode === "draw" || this.mode === "object" && this.pressed?.kind === "drawing")) this.host.clearCrosshair();
    this.pressed = null;
    const tapped = this.tapDrawing;
    this.tapDrawing = null;
    if (tapped && this.mode === "pending" && !this.moved) {
      this.host.objectDown(tapped, this.start.x, this.start.y);
      this.host.objectUp(false);
      if (tapped.kind === "drawing") this.tapOnDrawing(tapped.id);
      this.mode = "idle";
      return;
    }
    const dismissed = this.dismissing && !this.moved && this.mode === "pending";
    this.dismissing = false;
    const tapModes = ["pending", "priceScale", "timeScale", "paneResize"];
    if (!dismissed && this.touch && !this.moved && tapModes.includes(this.mode)) this.handleTap(p);
    if (!dismissed && !this.moved && (this.mode === "pan" || this.mode === "pending") && this.region.area === "plot") this.host.plotClick?.(p.x, p.y, this.touch);
    if (this.mode === "pan") this.startKinetic();
    if (this.mode === "crosshair") {
      if (this.touch) this.stuck = true;
      else this.host.clearCrosshair();
    }
    this.mode = "idle";
    if (!this.touch) this.hover(p);
  }
  onPointerCancel(e) {
    this.pointers.delete(e.pointerId);
    clearTimeout(this.longPressTimer);
    this.tapDrawing = null;
    if (this.mode === "pinch" && this.pointers.size > 0) {
      this.endPinch();
      return;
    }
    if (this.mode === "object") this.host.objectUp(this.moved);
    if (this.mode === "crosshair" || this.touch) this.host.clearCrosshair();
    this.stuck = false;
    this.dismissing = false;
    this.mode = "idle";
  }
  onPointerLeave(e) {
    if (e.pointerType === "mouse") this.mouseAt = null;
    if (e.pointerType === "mouse" && this.mode === "idle") {
      this.host.clearCrosshair();
      this.host.hoverObject(null);
    }
  }
  hover(p) {
    const region = this.host.hitTest(p.x, p.y);
    let cursor = region.area === "priceAxis" ? "ns-resize" : region.area === "timeAxis" ? "ew-resize" : region.area === "paneBorder" ? "row-resize" : this.host.plotCursor();
    let hovered = null;
    if (region.area === "plot") {
      if (this.host.toolActive()) {
        this.host.drawPreview(p.x, p.y, this.shift);
      } else {
        const hit = this.host.hitObject(p.x, p.y, false);
        hovered = hit;
        if (hit?.kind === "order") cursor = hit.part === "cancel" ? "pointer" : "ns-resize";
        else if (hit?.kind === "pull") cursor = "move";
        else if (hit?.kind === "action") cursor = "pointer";
        else if (hit?.kind === "execution") cursor = "pointer";
        else if (hit?.kind === "drawing" && this.host.erasing()) cursor = this.host.plotCursor();
        else if (hit) cursor = hit.part === "body" ? "move" : hit.cursor ?? "grab";
        else if (this.host.indicatorAt?.(p.x, p.y)) cursor = "pointer";
      }
    }
    this.host.hoverObject(hovered);
    this.el.style.cursor = cursor;
    if (region.area === "plot") this.host.setCrosshair(p.x, p.y, "mouse");
    else this.host.clearCrosshair();
  }
  pan(p) {
    this.host.panTime(p.x - this.last.x);
    if (this.region.pane) this.host.panPrice(this.region.pane, p.y - this.last.y, { dx: p.x - this.start.x, dy: p.y - this.start.y });
    const t = this.view().performance.now();
    this.samples.push({ t, x: p.x });
    while (this.samples.length > 2 && t - this.samples[0].t > VELOCITY_WINDOW_MS) this.samples.shift();
  }
  /** A finger's second tap on the same drawing, soon after the first: a double-tap on it. */
  tapOnDrawing(id) {
    const t = this.view().performance.now();
    if (this.drawingTap.id === id && t - this.drawingTap.t < DOUBLE_TAP_MS) {
      this.drawingTap = { t: 0, id: "" };
      this.host.drawingDoubleClick?.(id);
    } else this.drawingTap = { t, id };
  }
  handleTap(p) {
    const t = this.view().performance.now();
    const isDouble = t - this.lastTap.t < DOUBLE_TAP_MS && dist(p, this.lastTap) < DOUBLE_TAP_SLOP;
    if (isDouble) {
      this.lastTap.t = 0;
      if (this.region.area === "plot" && this.host.indicatorDoubleClick?.(p.x, p.y, true)) return;
      if (this.region.area === "priceAxis" && this.region.pane) this.host.resetPriceScale(this.region.pane);
      else if (this.region.area === "paneBorder") this.host.resetPaneSizes();
      else if (this.region.area === "plot" && this.region.pane && this.host.togglePaneSize(this.region.pane)) return;
      else this.host.resetView();
    } else {
      this.lastTap = { t, x: p.x, y: p.y };
    }
  }
  // ── Pinch ───────────────────────────────────────────────────────────
  pinchPoints() {
    const [a, b] = [...this.pointers.values()];
    return [a, b];
  }
  beginPinch() {
    clearTimeout(this.longPressTimer);
    this.host.clearCrosshair();
    this.mode = "pinch";
    const [a, b] = this.pinchPoints();
    this.pinchDistance = dist(a, b);
    this.pinchMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }
  updatePinch() {
    if (this.pointers.size < 2) return;
    const [a, b] = this.pinchPoints();
    const d = dist(a, b);
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    if (this.pinchDistance > 0 && d > 0) this.host.zoomTime(mid.x, d / this.pinchDistance, true);
    this.host.panTime(mid.x - this.pinchMid.x);
    this.pinchDistance = d;
    this.pinchMid = mid;
  }
  endPinch() {
    const remaining = [...this.pointers.values()][0];
    if (remaining) {
      this.mode = "pan";
      this.moved = true;
      this.last = remaining;
      this.start = remaining;
      this.region = this.host.hitTest(remaining.x, remaining.y);
      this.samples = [];
    } else {
      this.mode = "idle";
    }
  }
  // ── Inertia ─────────────────────────────────────────────────────────
  /** The chart's own window (frames run there, even when it is a picture-in-picture window). */
  view() {
    return this.el.ownerDocument.defaultView ?? window;
  }
  startKinetic() {
    const first = this.samples[0];
    const last = this.samples[this.samples.length - 1];
    if (!first || !last || last.t - first.t <= 0 || this.view().performance.now() - last.t > 50) return;
    let velocity = (last.x - first.x) / (last.t - first.t);
    if (!this.touch && !this.host.inertia()) return;
    const smooth = !this.touch;
    if (Math.abs(velocity) < (smooth ? SMOOTH_KINETIC_MIN_VELOCITY : KINETIC_MIN_VELOCITY)) return;
    const friction = smooth ? SMOOTH_KINETIC_FRICTION : KINETIC_FRICTION;
    let prev = this.view().performance.now();
    const step2 = (now) => {
      const dt = Math.max(0, Math.min(32, now - prev));
      prev = now;
      this.host.panTime(velocity * dt);
      velocity *= friction ** dt;
      this.kineticFrame = Math.abs(velocity) > KINETIC_STOP_VELOCITY ? this.view().requestAnimationFrame(step2) : 0;
    };
    this.kineticFrame = this.view().requestAnimationFrame(step2);
  }
  stopKinetic() {
    if (this.kineticFrame) this.view().cancelAnimationFrame(this.kineticFrame);
    this.kineticFrame = 0;
  }
  /** Wheel zoom / scroll for 부드러운 스크롤·확대: added to what's still to go, applied over a few frames. */
  ease(zoomLog, panPx, anchorX) {
    this.easeZoom += zoomLog;
    this.easePan += panPx;
    this.easeAnchor = anchorX;
    if (this.easeFrame) return;
    const step2 = () => {
      const done = Math.abs(this.easeZoom) < 15e-4 && Math.abs(this.easePan) < 0.5;
      const z = done ? this.easeZoom : this.easeZoom * SMOOTH_EASE;
      const p = done ? this.easePan : this.easePan * SMOOTH_EASE;
      if (z) this.host.zoomTime(this.easeAnchor, Math.exp(z));
      if (p) this.host.panTime(p);
      this.easeZoom -= z;
      this.easePan -= p;
      this.easeFrame = done ? 0 : this.view().requestAnimationFrame(step2);
    };
    this.easeFrame = this.view().requestAnimationFrame(step2);
  }
  stopEase() {
    if (this.easeFrame) this.view().cancelAnimationFrame(this.easeFrame);
    this.easeFrame = 0;
    this.easeZoom = 0;
    this.easePan = 0;
  }
  // ── Wheel / misc ────────────────────────────────────────────────────
  onWheel(e) {
    e.preventDefault();
    this.stopKinetic();
    const p = this.local(e);
    const unit = e.deltaMode === 1 ? WHEEL_LINE_PX : e.deltaMode === 2 ? this.el.clientHeight : 1;
    let dx = e.deltaX * unit;
    const dy = e.deltaY * unit;
    const region = this.host.hitTest(p.x, p.y);
    if (region.area === "priceAxis" && region.pane) {
      this.host.scalePrice(region.pane, Math.exp(dy * 2e-3));
      return;
    }
    if (e.ctrlKey) {
      this.host.zoomTime(p.x, Math.exp(-dy * PINCH_WHEEL_ZOOM_SPEED));
      return;
    }
    if (e.shiftKey && dx === 0) dx = dy;
    const sideways = Math.abs(dx) > Math.abs(dy) || e.shiftKey;
    const anchor = Math.min(p.x, this.host.plotWidth());
    if (sideways) {
      if (this.host.inertia()) this.ease(0, -dx, anchor);
      else this.host.panTime(-dx);
    } else if (this.host.zoomEase()) this.ease(-dy * WHEEL_ZOOM_SPEED, 0, anchor);
    else this.host.zoomTime(anchor, Math.exp(-dy * WHEEL_ZOOM_SPEED));
  }
  onDoubleClick(e) {
    if (this.touch) return;
    const p = this.local(e);
    const hit = this.host.hitObject(p.x, p.y, false);
    if (hit) {
      if (hit.kind === "drawing") this.host.drawingDoubleClick?.(hit.id);
      return;
    }
    const region = this.host.hitTest(p.x, p.y);
    if (region.area === "plot" && this.host.indicatorDoubleClick?.(p.x, p.y, false)) return;
    if (region.area === "priceAxis" && region.pane) this.host.resetPriceScale(region.pane);
    else if (region.area === "paneBorder") this.host.resetPaneSizes();
    else if (region.area === "plot" && region.pane && this.host.togglePaneSize(region.pane)) return;
    else if (region.area !== "none") this.host.resetView();
  }
  onTouchMove(e) {
    if (this.mode !== "idle" && this.mode !== "pending") e.preventDefault();
  }
  onContextMenu(e) {
    if (this.touch) {
      e.preventDefault();
      return;
    }
    const p = this.local(e);
    if (this.host.contextMenu(p.x, p.y)) e.preventDefault();
  }
};

// src/model/bar-store.ts
function normalize(bars) {
  let sorted = true;
  for (let i = 1; i < bars.length; i++) {
    if (bars[i].time <= bars[i - 1].time) {
      sorted = false;
      break;
    }
  }
  if (sorted) return bars.slice();
  const copy = bars.slice().sort((a, b) => a.time - b.time);
  const out = [];
  for (const bar2 of copy) {
    if (out.length > 0 && out[out.length - 1].time === bar2.time) out[out.length - 1] = bar2;
    else out.push(bar2);
  }
  return out;
}
var BarStore = class {
  items = [];
  get bars() {
    return this.items;
  }
  get length() {
    return this.items.length;
  }
  at(index) {
    return this.items[index];
  }
  first() {
    return this.items[0];
  }
  last() {
    return this.items[this.items.length - 1];
  }
  set(bars) {
    this.items = normalize(bars);
  }
  /** Adds older bars in front. Bars not strictly older than the current first bar are dropped. Returns the count added. */
  prepend(bars) {
    const first = this.first();
    const older = normalize(first ? bars.filter((b) => b.time < first.time) : bars);
    if (older.length > 0) this.items = older.concat(this.items);
    return older.length;
  }
  /**
   * Newer than the last bar → append. Same time as any existing bar → update in place
   * (late/out-of-order WebSocket messages can still correct a closed bar).
   * Older time that doesn't exist → ignored (use `merge` to fill gaps).
   */
  upsert(bar2) {
    const last = this.last();
    if (!last || bar2.time > last.time) {
      this.items.push(bar2);
      return "append";
    }
    const index = bar2.time === last.time ? this.items.length - 1 : this.indexOfTime(bar2.time);
    if (index < 0) return "ignored";
    this.items[index] = bar2;
    return "update";
  }
  /**
   * Merges a batch that may overlap, extend, or fill gaps in the series
   * (e.g. bars re-fetched after a WebSocket reconnect). Incoming bars win on equal time.
   */
  merge(bars) {
    if (bars.length === 0) return;
    this.items = normalize(this.items.concat(bars));
  }
  /** Index of the bar containing `time` (largest bar.time <= time); -1 if before the first bar. */
  indexAtOrBefore(time) {
    let lo = 0;
    let hi = this.items.length - 1;
    let found = -1;
    while (lo <= hi) {
      const mid = lo + hi >> 1;
      if (this.items[mid].time <= time) {
        found = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return found;
  }
  /**
   * Fractional index for any timestamp: interpolated between bars, extrapolated
   * beyond either end using `interval` (ms per bar). Lets drawings anchor to time.
   */
  indexFloatOfTime(time, interval) {
    const n = this.items.length;
    if (n === 0) return Number.NaN;
    const first = this.items[0];
    const last = this.items[n - 1];
    if (time <= first.time) return (time - first.time) / interval;
    if (time >= last.time) return n - 1 + (time - last.time) / interval;
    const i = this.indexAtOrBefore(time);
    const t0 = this.items[i].time;
    const t1 = this.items[i + 1].time;
    return i + (time - t0) / (t1 - t0);
  }
  /** Inverse of `indexFloatOfTime`. */
  timeOfIndexFloat(index, interval) {
    const n = this.items.length;
    if (n === 0) return Number.NaN;
    if (index <= 0) return this.items[0].time + index * interval;
    if (index >= n - 1) return this.items[n - 1].time + (index - (n - 1)) * interval;
    const i = Math.floor(index);
    const t0 = this.items[i].time;
    return t0 + (index - i) * (this.items[i + 1].time - t0);
  }
  /** Binary search for an exact timestamp; -1 when absent. */
  indexOfTime(time) {
    let lo = 0;
    let hi = this.items.length - 1;
    while (lo <= hi) {
      const mid = lo + hi >> 1;
      const t = this.items[mid].time;
      if (t === time) return mid;
      if (t < time) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  }
};

// src/model/price-bars.ts
var PRICE_BAR_KINDS = ["renko", "kagi", "lineBreak", "pnf"];
function niceStep(v) {
  if (!(v > 0) || !Number.isFinite(v)) return 0;
  const p = 10 ** Math.floor(Math.log10(v));
  const m = v / p;
  return (m < 1.5 ? 1 : m < 2.25 ? 2 : m < 3.5 ? 2.5 : m < 7.5 ? 5 : 10) * p;
}
function atrBox(bars, period = 14) {
  if (bars.length < 2) return niceStep((bars[0]?.close ?? 0) * 0.01);
  let atr = 0;
  for (let i = 1; i < bars.length; i++) {
    const b = bars[i];
    const prev = bars[i - 1].close;
    const tr = Math.max(b.high - b.low, Math.abs(b.high - prev), Math.abs(b.low - prev));
    atr = i <= period ? atr + (tr - atr) / i : atr + (tr - atr) / period;
  }
  return niceStep(atr) || niceStep(bars[bars.length - 1].close * 0.01);
}
function times() {
  let last = Number.NEGATIVE_INFINITY;
  return (t) => last = Math.max(t, last + 1);
}
var bar = (time, open, close, volume) => ({ time, open, close, high: Math.max(open, close), low: Math.min(open, close), volume });
function renko(src2, box) {
  const out = [];
  if (!src2.length || !(box > 0)) return { bars: out, box };
  const at = times();
  let hi = Math.round(src2[0].close / box) * box;
  let lo = hi;
  let volume = 0;
  for (const b of src2) {
    volume += b.volume ?? 0;
    while (b.close >= hi + box) {
      out.push(bar(at(b.time), hi, hi + box, volume));
      volume = 0;
      lo = hi;
      hi += box;
    }
    while (b.close <= lo - box) {
      out.push(bar(at(b.time), lo, lo - box, volume));
      volume = 0;
      hi = lo;
      lo -= box;
    }
  }
  return { bars: out, box };
}
function lineBreak(src2, lines = 3) {
  const out = [];
  if (!src2.length) return { bars: out, box: 0 };
  const at = times();
  const first = src2[0];
  let volume = 0;
  let start = 0;
  while (start < src2.length && src2[start].close === first.open) volume += src2[start++].volume ?? 0;
  if (start >= src2.length) return { bars: out, box: 0 };
  out.push(bar(at(src2[start].time), first.open, src2[start].close, volume + (src2[start].volume ?? 0)));
  volume = 0;
  for (let i = start + 1; i < src2.length; i++) {
    const b = src2[i];
    volume += b.volume ?? 0;
    const last = out[out.length - 1];
    const up = last.close > last.open;
    const recent = out.slice(-lines);
    const high = Math.max(...recent.map((x) => x.high));
    const low = Math.min(...recent.map((x) => x.low));
    if (up ? b.close > last.close : b.close < last.close) {
      out.push(bar(at(b.time), last.close, b.close, volume));
      volume = 0;
    } else if (up ? b.close < low : b.close > high) {
      out.push(bar(at(b.time), last.open, b.close, volume));
      volume = 0;
    }
  }
  return { bars: out, box: 0 };
}
function kagi(src2, reversal) {
  const out = [];
  const yang = [];
  const cross = [];
  if (!src2.length || !(reversal > 0)) return { bars: out, box: reversal };
  const at = times();
  let start = src2[0].close;
  let end = start;
  let dir = 0;
  let time = src2[0].time;
  let volume = 0;
  let thick = true;
  let shoulder = Number.NaN;
  let waist = Number.NaN;
  const push = () => {
    let turn = Number.NaN;
    if (dir > 0 && !thick && end > shoulder) [turn, thick] = [shoulder, true];
    else if (dir < 0 && thick && end < waist) [turn, thick] = [waist, false];
    out.push(bar(at(time), start, end, volume));
    yang.push(thick ? 1 : 0);
    cross.push(turn);
    volume = 0;
    if (dir > 0) shoulder = end;
    else waist = end;
  };
  for (const b of src2) {
    volume += b.volume ?? 0;
    const c = b.close;
    if (dir === 0) {
      if (Math.abs(c - start) >= reversal) {
        dir = c > start ? 1 : -1;
        thick = dir > 0;
        end = c;
      }
      continue;
    }
    if (dir > 0 ? c > end : c < end) end = c;
    else if (dir > 0 ? end - c >= reversal : c - end >= reversal) {
      push();
      start = end;
      end = c;
      dir = -dir;
      time = b.time;
    }
  }
  if (dir !== 0) push();
  return { bars: out, box: reversal, yang: Uint8Array.from(yang), cross: Float64Array.from(cross) };
}
function pnf(src2, box, reversal = 3) {
  const out = [];
  if (!src2.length || !(box > 0)) return { bars: out, box };
  const at = times();
  const level = (p) => Math.floor(p / box + 1e-9);
  let dir = 0;
  let top = level(src2[0].close);
  let bottom = top;
  let time = src2[0].time;
  let volume = 0;
  const column = () => dir > 0 ? bar(time, bottom * box, (top + 1) * box, volume) : bar(time, (top + 1) * box, bottom * box, volume);
  const closed = [];
  for (const b of src2) {
    volume += b.volume ?? 0;
    const k = level(b.close);
    if (dir === 0) {
      if (k > top) [dir, top] = [1, k];
      else if (k < bottom) [dir, bottom] = [-1, k];
      continue;
    }
    if (dir > 0) {
      if (k > top) top = k;
      else if (k <= top - reversal) {
        closed.push(column());
        volume = 0;
        [dir, top, bottom, time] = [-1, top - 1, k, b.time];
      }
    } else if (k < bottom) bottom = k;
    else if (k >= bottom + reversal) {
      closed.push(column());
      volume = 0;
      [dir, bottom, top, time] = [1, bottom + 1, k, b.time];
    }
  }
  if (dir !== 0) closed.push(column());
  for (const c of closed) out.push({ ...c, time: at(c.time) });
  return { bars: out, box };
}
function priceBars(kind, src2, box = 0) {
  const size = box > 0 ? box : atrBox(src2);
  if (kind === "renko") return renko(src2, size);
  if (kind === "kagi") return kagi(src2, size);
  if (kind === "pnf") return pnf(src2, size);
  return lineBreak(src2);
}
var PriceBarStore = class extends BarStore {
  constructor(raw, kind, box = 0) {
    super();
    this.raw = raw;
    this.kind = kind;
    this.box = box;
    this.rebuild();
  }
  raw;
  kind;
  box;
  meta = { box: 0 };
  rebuild() {
    if (!(this.box > 0) && this.raw.length > 0) this.box = atrBox(this.raw.bars);
    const { bars, ...meta } = priceBars(this.kind, this.raw.bars, this.box);
    this.meta = meta;
    super.set(bars);
  }
  set(bars) {
    this.raw.set(bars);
    this.box = 0;
    this.rebuild();
  }
  prepend(bars) {
    const before = this.length;
    this.raw.prepend(bars);
    this.rebuild();
    return Math.max(0, this.length - before);
  }
  merge(bars) {
    this.raw.merge(bars);
    this.rebuild();
  }
  upsert(b) {
    const before = this.length;
    if (this.raw.upsert(b) === "ignored") return "ignored";
    this.rebuild();
    return this.length > before ? "append" : "update";
  }
};

// src/price.ts
function decimalsOf(value) {
  if (!Number.isFinite(value) || Number.isInteger(value)) return 0;
  const [mantissa = "", exp] = value.toExponential().split("e");
  const fraction = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, fraction - Number(exp));
}
function resolveTickSize(tickSize, price) {
  return typeof tickSize === "function" ? tickSize(price) : tickSize;
}
function roundToTick(price, tickSize) {
  const tick = resolveTickSize(tickSize, price);
  if (!(tick > 0)) return price;
  const decimals = decimalsOf(tick);
  const scale = 10 ** decimals;
  const scaledTick = Math.round(tick * scale);
  const scaledPrice = Number((price * scale).toPrecision(15));
  return Math.round(scaledPrice / scaledTick) * scaledTick / scale;
}
function krxTickSize(price) {
  if (price < 2e3) return 1;
  if (price < 5e3) return 5;
  if (price < 2e4) return 10;
  if (price < 5e4) return 50;
  if (price < 2e5) return 100;
  if (price < 5e5) return 500;
  return 1e3;
}
function formatPrice(price, precision, { thousandsSeparator = true } = {}) {
  if (!Number.isFinite(price)) return "";
  const fixed = Math.abs(price).toFixed(precision);
  const [int = "0", frac] = fixed.split(".");
  const intPart = thousandsSeparator ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : int;
  const sign = price < 0 && Number(fixed) !== 0 ? "-" : "";
  return sign + (frac ? `${intPart}.${frac}` : intPart);
}
function formatCompact(value, locale = "ko") {
  if (!Number.isFinite(value)) return "";
  const abs = Math.abs(value);
  for (const [unit, suffix] of chartStrings(locale).compactUnits) {
    if (abs >= unit) {
      const scaled = value / unit;
      const digits = Math.abs(scaled) < 10 ? 2 : Math.abs(scaled) < 100 ? 1 : 0;
      return trimFractionZeros(formatPrice(scaled, digits)) + suffix;
    }
  }
  return trimFractionZeros(formatPrice(value, abs < 10 && !Number.isInteger(value) ? 2 : 0));
}
function trimFractionZeros(s) {
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s;
}

// src/model/price-scale.ts
var PriceScale = class {
  constructor(margins) {
    this.margins = margins;
  }
  margins;
  height = 0;
  mode = "normal";
  /** Upside down: higher prices lower on the screen (눈금 뒤집기). */
  inverted = false;
  /** Pixels reserved at the top for overlays (e.g. a legend); margins apply below it. */
  insetTop = 0;
  autoScale = true;
  /**
   * The lowest value the pane ever needs (거래량: 0). Dragged or stretched, its bottom stops there:
   * there is nothing under it to show (TradingView's volume does the same). null: no floor.
   */
  floor = null;
  lo = 0;
  hi = 1;
  get min() {
    return this.lo;
  }
  get max() {
    return this.hi;
  }
  setRange(min, max) {
    if (!Number.isFinite(min) || !Number.isFinite(max)) return;
    if (max < min) [min, max] = [max, min];
    if (this.mode === "log" && min <= 0) min = max > 0 ? max / 1e3 : LOG_FLOOR;
    if (max - min < 1e-12) {
      const pad = Math.abs(max) * 0.01 || 1;
      min -= pad;
      max += pad;
    }
    this.lo = min;
    this.hi = max;
  }
  /** Height left after the inset (never less than half the pane, so tiny panes still show data). */
  get available() {
    return Math.max(this.height / 2, this.height - this.insetTop);
  }
  get innerTop() {
    return this.height - this.available + this.available * this.margins.top;
  }
  get innerHeight() {
    return Math.max(1, this.available * (1 - this.margins.top - this.margins.bottom));
  }
  /** Price → the space the axis is linear in (log prices in log mode). */
  toAxis(price) {
    return this.mode === "log" ? Math.log(Math.max(price, LOG_FLOOR)) : price;
  }
  fromAxis(v) {
    return this.mode === "log" ? Math.exp(v) : v;
  }
  priceToY(price) {
    const lo = this.toAxis(this.lo);
    const hi = this.toAxis(this.hi);
    const v = this.toAxis(price);
    return this.innerTop + (this.inverted ? v - lo : hi - v) / (hi - lo) * this.innerHeight;
  }
  yToPrice(y) {
    const lo = this.toAxis(this.lo);
    const hi = this.toAxis(this.hi);
    const f = (y - this.innerTop) / this.innerHeight * (hi - lo);
    return this.fromAxis(this.inverted ? lo + f : hi - f);
  }
  /** Sets the range in axis space (log prices in log mode). */
  setAxisRange(lo, hi) {
    this.setRange(this.fromAxis(lo), this.fromAxis(hi));
  }
  /** How much of the axis (log prices in log mode) one pixel of the pane stands for. */
  get axisPerPixel() {
    return (this.toAxis(this.hi) - this.toAxis(this.lo)) / this.innerHeight;
  }
  /** Shows `perPixel` axis units per pixel around the same center. Disables auto-scale. */
  setAxisPerPixel(perPixel) {
    if (!(perPixel > 0) || !Number.isFinite(perPixel)) return;
    const lo = this.toAxis(this.lo);
    const hi = this.toAxis(this.hi);
    const center = (lo + hi) / 2;
    const half = perPixel * this.innerHeight / 2;
    this.setAxisRange(center - half, center + half);
    this.autoScale = false;
  }
  /** Scales around the center. factor > 1 shows a wider price range. Disables auto-scale. */
  zoom(factor) {
    const lo = this.toAxis(this.lo);
    const hi = this.toAxis(this.hi);
    const center = (lo + hi) / 2;
    const half = (hi - lo) / 2 * factor;
    const floor = this.floorAxis();
    if (floor !== null && (center - half < floor || Math.abs(lo - floor) <= (hi - lo) * 1e-9)) {
      const bottom = Math.min(lo, floor);
      this.setAxisRange(bottom, bottom + half * 2);
    } else this.setAxisRange(center - half, center + half);
    this.autoScale = false;
  }
  /** The floor on the axis (a log axis: only a positive one), or null. */
  floorAxis() {
    if (this.floor === null || this.mode === "log" && !(this.floor > 0)) return null;
    return this.toAxis(this.floor);
  }
  /** Moves the content by `dy` pixels (positive = content moves down). Disables auto-scale. */
  pan(dy) {
    const lo = this.toAxis(this.lo);
    const hi = this.toAxis(this.hi);
    let delta = (this.inverted ? -dy : dy) / this.innerHeight * (hi - lo);
    const floor = this.floorAxis();
    if (floor !== null && lo + delta < floor) delta = Math.max(delta, Math.min(0, floor - lo));
    this.setAxisRange(lo + delta, hi + delta);
    this.autoScale = false;
  }
};
var LOG_FLOOR = 1e-12;
var NICE_MULTIPLIERS = [1, 2, 2.5, 5, 10];
function logTicks(scale, spacing, minStep = 0) {
  const ticks = [];
  for (let y = scale.height - spacing / 2; y > 0; y -= spacing) {
    const raw = scale.yToPrice(y);
    if (!(raw > 0)) continue;
    const local = Math.abs(scale.yToPrice(y - spacing) - raw);
    const mag = 10 ** Math.floor(Math.log10(local));
    let step2 = NICE_MULTIPLIERS.map((m) => m * mag).find((s) => s >= local * 0.75) ?? 10 * mag;
    if (minStep > 0) step2 = Math.max(minStep, Math.round(step2 / minStep) * minStep);
    const best = Number((Math.round(raw / step2) * step2).toPrecision(12));
    if (!(best > 0)) continue;
    const prev = ticks[ticks.length - 1];
    if (prev === void 0 || Math.abs(scale.priceToY(best) - scale.priceToY(prev)) >= spacing * 0.6) ticks.push(best);
  }
  return ticks;
}
function niceTicks(min, max, maxCount, minStep = 0) {
  if (!(max > min) || maxCount < 1) return [];
  const rough = (max - min) / maxCount;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const fits = (step3) => minStep <= 0 || Math.abs(step3 / minStep - Math.round(step3 / minStep)) < 1e-6;
  let step2 = Number.NaN;
  for (let mag = magnitude; Number.isNaN(step2); mag *= 10) {
    for (const m of NICE_MULTIPLIERS) {
      const candidate = m * mag;
      if (candidate >= rough && candidate >= minStep && fits(candidate)) {
        step2 = candidate;
        break;
      }
    }
  }
  if (step2 > rough * 1.6) {
    for (const m of [...NICE_MULTIPLIERS].reverse()) {
      const candidate = m * magnitude;
      if (candidate < step2 && candidate >= rough * 0.75 && candidate >= minStep && fits(candidate)) {
        step2 = candidate;
        break;
      }
    }
  }
  step2 = Number(step2.toPrecision(12));
  const decimals = decimalsOf(step2);
  const ticks = [];
  const first = Math.ceil(min / step2 - 1e-9);
  const last = Math.floor(max / step2 + 1e-9);
  for (let k = first; k <= last && ticks.length < 1e3; k++) {
    ticks.push(Number((k * step2).toFixed(decimals)));
  }
  return ticks;
}

// src/model/time-format.ts
function browserLocale() {
  const nav = typeof navigator === "undefined" ? void 0 : navigator;
  const first = nav?.languages?.[0] ?? nav?.language ?? "";
  return /^ko\b/i.test(first) ? "ko" : "en";
}
var WEEKDAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
var CACHE_LIMIT = 1e4;
var pad2 = (n) => n < 10 ? `0${n}` : String(n);
function safeTimeZone(zone) {
  if (!zone) return "UTC";
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zone });
    return zone;
  } catch {
    return "UTC";
  }
}
function defaultTimeZone() {
  try {
    return safeTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return "UTC";
  }
}
var TimeFormatter = class {
  constructor(timeZone, locale) {
    this.locale = locale;
    this.timeZone = safeTimeZone(timeZone);
    this.dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: this.timeZone,
      hourCycle: "h23",
      weekday: "short",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    });
  }
  locale;
  dtf;
  cache = /* @__PURE__ */ new Map();
  /** The zone the times are in: the one asked for, or UTC when Intl doesn't know it (safeTimeZone). */
  timeZone;
  parts(time) {
    const cached = this.cache.get(time);
    if (cached) return cached;
    const p = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0, weekday: 0 };
    for (const { type, value } of this.dtf.formatToParts(time)) {
      switch (type) {
        case "year":
          p.year = Number(value);
          break;
        case "month":
          p.month = Number(value);
          break;
        case "day":
          p.day = Number(value);
          break;
        case "hour":
          p.hour = Number(value) % 24;
          break;
        case "minute":
          p.minute = Number(value);
          break;
        case "second":
          p.second = Number(value);
          break;
        case "weekday":
          p.weekday = WEEKDAY_INDEX[value] ?? 0;
          break;
      }
    }
    if (this.cache.size >= CACHE_LIMIT) this.cache.clear();
    this.cache.set(time, p);
    return p;
  }
  /** Full label for the crosshair, e.g. "2026.11.09 (월) 14:30". */
  crosshairLabel(time, intraday, seconds = false) {
    const p = this.parts(time);
    const date = `${chartStrings(this.locale).weekdays[p.weekday]} ${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
    return intraday ? `${date} ${pad2(p.hour)}:${pad2(p.minute)}${seconds ? `:${pad2(p.second)}` : ""}` : date;
  }
  tickLabel(p, weight) {
    const words = chartStrings(this.locale);
    if (weight >= TickWeight.Year) return words.axisYear(p.year);
    if (weight >= TickWeight.Month) return words.axisMonth(p.month);
    if (weight >= TickWeight.Day) return words.axisDay(p.day);
    return `${pad2(p.hour)}:${pad2(p.minute)}`;
  }
};
var TickWeight = {
  Year: 60,
  Month: 50,
  Day: 40,
  Hour: 30,
  Minute30: 25,
  Minute15: 22,
  Minute5: 20,
  Minute: 10,
  None: 0
};
function boundaryWeight(prev, cur) {
  if (!prev) return TickWeight.Minute;
  if (cur.year !== prev.year) return TickWeight.Year;
  if (cur.month !== prev.month) return TickWeight.Month;
  if (cur.day !== prev.day) return TickWeight.Day;
  if (cur.hour !== prev.hour) return TickWeight.Hour;
  if (cur.minute !== prev.minute) {
    if (cur.minute % 30 === 0) return TickWeight.Minute30;
    if (cur.minute % 15 === 0) return TickWeight.Minute15;
    if (cur.minute % 5 === 0) return TickWeight.Minute5;
    return TickWeight.Minute;
  }
  return TickWeight.None;
}
function computeTimeTicks(bars, timeScale, formatter, minGap, after) {
  const { from, to } = timeScale.visibleRange();
  if (to < from) return [];
  const last = bars.length - 1;
  const end = after && to === last ? Math.max(to, Math.floor(timeScale.xToIndexFloat(timeScale.width))) : to;
  const candidates = [];
  let prev = from > 0 ? formatter.parts(bars[from - 1].time) : null;
  for (let i = from; i <= end; i++) {
    const parts = formatter.parts(i <= last ? bars[i].time : after(i - last));
    const weight = boundaryWeight(prev, parts);
    if (weight > TickWeight.None) candidates.push({ index: i, weight, parts });
    prev = parts;
  }
  candidates.sort((a, b) => b.weight - a.weight || a.index - b.index);
  const edge = minGap / 3;
  const picked = [];
  for (const c of candidates) {
    const x = timeScale.indexToX(c.index);
    if (x < edge || x > timeScale.width - edge) continue;
    if (picked.some((t) => Math.abs(t.x - x) < minGap)) continue;
    picked.push({ index: c.index, x, label: formatter.tickLabel(c.parts, c.weight) });
  }
  return picked.sort((a, b) => a.index - b.index);
}

// src/model/time-scale.ts
var DEFAULT_TIME_SCALE_OPTIONS = {
  barSpacing: 8,
  minBarSpacing: 0.5,
  maxBarSpacing: 60,
  rightOffset: 5
};
var clamp = (v, min, max) => Math.min(max, Math.max(min, v));
var TimeScale = class {
  constructor(options = DEFAULT_TIME_SCALE_OPTIONS) {
    this.options = options;
    this.barSpacing = options.barSpacing;
    this.rightOffset = options.rightOffset;
  }
  options;
  width = 0;
  barCount = 0;
  barSpacing;
  rightOffset;
  /** Logical (fractional) bar index at the right edge. */
  get rightIndex() {
    return this.barCount - 1 + this.rightOffset;
  }
  /** Center x of bar `index`. */
  indexToX(index) {
    return this.width - (this.rightIndex - index + 0.5) * this.barSpacing;
  }
  xToIndexFloat(x) {
    return this.rightIndex - (this.width - x) / this.barSpacing + 0.5;
  }
  xToIndex(x) {
    return Math.round(this.xToIndexFloat(x));
  }
  /** Visible bar indices clamped to existing data. `to < from` when nothing is visible. */
  visibleRange() {
    if (this.barCount === 0 || this.width <= 0) return { from: 0, to: -1 };
    return {
      from: Math.max(0, Math.round(this.xToIndexFloat(0))),
      to: Math.min(this.barCount - 1, Math.round(this.xToIndexFloat(this.width)))
    };
  }
  pan(dx) {
    this.rightOffset -= dx / this.barSpacing;
    this.clamp();
  }
  /**
   * Zooms by `factor` keeping the bar under `anchorX` fixed. `keepLatest`: while the latest bar is on
   * screen, it stays where it is instead (the empty space right of it kept in bars) — a pinch out then
   * shows more of the past, not an empty right half (TradingView's way; asked for by members 2026-12-14).
   */
  zoom(anchorX, factor, keepLatest = false) {
    if (keepLatest && this.barCount > 0 && this.rightOffset >= -0.5) {
      this.barSpacing = clamp(this.barSpacing * factor, this.options.minBarSpacing, this.options.maxBarSpacing);
      this.clamp();
      return;
    }
    const anchorIndex = this.xToIndexFloat(anchorX);
    this.barSpacing = clamp(this.barSpacing * factor, this.options.minBarSpacing, this.options.maxBarSpacing);
    const rightIndex = anchorIndex + (this.width - anchorX) / this.barSpacing - 0.5;
    this.rightOffset = rightIndex - (this.barCount - 1);
    this.clamp();
  }
  reset() {
    this.barSpacing = this.options.barSpacing;
    this.rightOffset = this.options.rightOffset;
    this.clamp();
  }
  fitContent() {
    if (this.barCount === 0 || this.width <= 0) return;
    this.barSpacing = clamp(
      this.width / (this.barCount + this.options.rightOffset),
      this.options.minBarSpacing,
      this.options.maxBarSpacing
    );
    this.rightOffset = this.options.rightOffset;
    this.clamp();
  }
  /** Keeps at least a couple of bars on screen. */
  clamp() {
    this.barSpacing = clamp(this.barSpacing, this.options.minBarSpacing, this.options.maxBarSpacing);
    if (this.barCount === 0 || this.width <= 0) return;
    const minBars = Math.min(this.barCount, 2);
    const minOffset = minBars - this.barCount;
    const maxOffset = Math.max(minOffset, this.width / this.barSpacing - minBars);
    this.rightOffset = clamp(this.rightOffset, minOffset, maxOffset);
  }
};

// src/render/indicator-draw.ts
var NONE = 255;
var FONT_PX = { tiny: 9, small: 10, normal: 11, large: 13 };
var MARK_PX = { tiny: 3, small: 4.5, normal: 6, large: 9 };
var FILL_ALPHA = 0.07;
var CLOUD_ALPHA = 0.16;
var SHADE_ALPHA = 0.15;
var hasAlpha = (c) => /^#[0-9a-f]{8}$/i.test(c) || /^#[0-9a-f]{4}$/i.test(c) || /^(rgba|hsla)\(/i.test(c) || c.includes("/");
function withAlpha(color, opacity) {
  const a = Math.max(0, Math.min(1, opacity));
  let hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];
  if (hex) {
    if (hex.length === 3) hex = [...hex].map((ch) => ch + ch).join("");
    return `#${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;
  }
  const rgb = /^rgb\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*\)$/i.exec(color);
  return rgb ? `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${a})` : color;
}
function resolveIndicatorColor(value, up, down, resolve) {
  const m = /^(up|down)(?:\/([\d.]+))?$/.exec(value);
  if (!m) return resolve(value);
  const base = m[1] === "up" ? up : down;
  return m[2] === void 0 ? base : withAlpha(base, Number(m[2]));
}
var colorAt = (bc, i) => {
  if (!bc) return null;
  const k = bc.index[i];
  return k === void 0 || k === NONE ? null : bc.palette[k] ?? null;
};
function dashOf(style, width) {
  if (style === "dotted") return [Math.max(1, width), Math.max(2, width * 2)];
  if (style === "dashed") return [width * 4 + 2, width * 3 + 1];
  return [];
}
function context(ctx, p, m, pane, hits) {
  const { timeScale, frame } = m;
  const n = m.bars.length;
  return {
    ctx,
    p,
    m,
    pane,
    n,
    from: Math.max(0, frame.range.from - 1),
    to: Math.min(n - 1, frame.range.to + 1),
    x: (i) => timeScale.indexToX(i),
    y: (v) => pane.top + pane.scale.priceToY(v),
    color: (c, fallback) => c ? m.color(c) : fallback,
    zero: 0,
    hits
  };
}
function withFont(c, size, weight = "") {
  const base = c.m.frame.font;
  c.ctx.font = `${weight ? `${weight} ` : ""}${base.replace(/^(\d+ )?\d+(\.\d+)?px/, `${FONT_PX[size]}px`)}`;
}
function span(c, shift) {
  const { timeScale, frame } = c.m;
  const lastX = Math.ceil(timeScale.xToIndexFloat(frame.plotWidth)) + 1;
  return [Math.max(0, frame.range.from - 1 - shift), Math.min(c.n - 1, (shift > 0 ? lastX : frame.range.to + 1) - shift)];
}
function drawBars(c, s) {
  const { ctx, m } = c;
  const pal = m.frame.palette;
  const spacing = m.timeScale.barSpacing;
  const body = Math.max(1, Math.min(spacing - 1, spacing * 0.72));
  const zero = c.y(c.zero);
  const shift = s.shift ?? 0;
  const [s0, s1] = span(c, shift);
  const paths = /* @__PURE__ */ new Map();
  for (let i = s0; i <= s1; i++) {
    const v = s.values[i];
    if (Number.isNaN(v)) continue;
    const own = colorAt(s.colors, i);
    const yv = c.y(v);
    const rising = c.zero === 0 ? v >= 0 : yv <= zero;
    const color = own ? c.color(own, s.color) : s.kind === "histogram" ? rising ? pal.up : pal.down : c.color(s.color, pal.accent);
    let path = paths.get(color);
    if (!path) paths.set(color, path = new Path2D());
    path.rect(c.x(i + shift) - body / 2, Math.min(yv, zero), body, Math.max(1, Math.abs(zero - yv)));
    c.hits?.rect(c.x(i + shift) - body / 2, Math.min(yv, zero), body, Math.max(1, Math.abs(zero - yv)), color, true, s.key);
  }
  ctx.save();
  ctx.globalAlpha = s.kind === "histogram" && !s.colors ? 0.6 : 0.85;
  for (const [color, path] of paths) {
    ctx.fillStyle = color;
    ctx.fill(path);
  }
  ctx.restore();
}
function drawLine(c, s) {
  const { ctx } = c;
  const shift = s.shift ?? 0;
  const [s0, s1] = span(c, shift);
  const base = c.color(s.color, c.m.frame.palette.accent);
  const step2 = s.kind === "step";
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineWidth = s.width;
  ctx.setLineDash(dashOf(s.lineStyle, s.width));
  let path = null;
  let pathColor = "";
  const flush = () => {
    if (!path) return;
    ctx.strokeStyle = pathColor;
    ctx.stroke(path);
    path = null;
  };
  let prev = null;
  const hitPts = c.hits ? [] : null;
  for (let i = s0; i <= s1; i++) {
    const v = s.values[i];
    if (Number.isNaN(v)) {
      if (prev) hitPts?.push(NaN, NaN);
      prev = null;
      continue;
    }
    const pt = { x: c.x(i + shift), y: c.y(v) };
    if (hitPts) {
      if (step2 && prev) hitPts.push(pt.x, prev.y);
      hitPts.push(pt.x, pt.y);
    }
    if (prev) {
      const color = s.colors ? c.color(colorAt(s.colors, i) ?? void 0, base) : base;
      if (color !== pathColor || !path) {
        flush();
        path = new Path2D();
        pathColor = color;
        path.moveTo(prev.x, prev.y);
      }
      if (step2) path.lineTo(pt.x, prev.y);
      path.lineTo(pt.x, pt.y);
    }
    prev = pt;
  }
  flush();
  if (hitPts) c.hits.line(hitPts, base, s.width, s.key);
  if (s.kind === "area") {
    const bottom = c.pane.top + c.pane.height;
    const zeroY = Math.min(bottom, Math.max(c.pane.top, c.y(c.zero)));
    ctx.globalAlpha = SHADE_ALPHA;
    ctx.fillStyle = base;
    let run = [];
    const fillRun = () => {
      if (run.length < 2) return void (run = []);
      ctx.beginPath();
      ctx.moveTo(c.x(run[0] + shift), zeroY);
      for (const j of run) ctx.lineTo(c.x(j + shift), c.y(s.values[j]));
      ctx.lineTo(c.x(run[run.length - 1] + shift), zeroY);
      ctx.closePath();
      ctx.fill();
      run = [];
    };
    for (let i = s0; i <= s1; i++) {
      if (Number.isNaN(s.values[i])) fillRun();
      else run.push(i);
    }
    fillRun();
  }
  ctx.restore();
}
function drawPoints(c, s) {
  const { ctx } = c;
  const shift = s.shift ?? 0;
  const [s0, s1] = span(c, shift);
  const base = c.color(s.color, c.m.frame.palette.accent);
  const r = Math.max(1.5, s.width + 0.5);
  ctx.save();
  ctx.lineWidth = Math.max(1, s.width);
  for (let i = s0; i <= s1; i++) {
    const v = s.values[i];
    if (Number.isNaN(v)) continue;
    const color = s.colors ? c.color(colorAt(s.colors, i) ?? void 0, base) : base;
    const x = c.x(i + shift), y = c.y(v);
    c.hits?.rect(x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2, color, true, s.key);
    ctx.beginPath();
    if (s.kind === "cross") {
      ctx.moveTo(x - r - 1, y);
      ctx.lineTo(x + r + 1, y);
      ctx.moveTo(x, y - r - 1);
      ctx.lineTo(x, y + r + 1);
      ctx.strokeStyle = color;
      ctx.stroke();
    } else {
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
  ctx.restore();
}
function drawFill(c, output, fill) {
  const byKey = (key) => output.series.find((s) => s.key === key);
  const upperSeries = byKey(fill.upper);
  const lower = byKey(fill.lower)?.values;
  if (!upperSeries || !lower) return;
  const { ctx } = c;
  const upper = upperSeries.values;
  const shift = upperSeries.shift ?? 0;
  const [f0, f1] = span(c, shift);
  const colorOf = (j) => {
    if (fill.colors) return colorAt(fill.colors, j) ?? "";
    return fill.downColor && lower[j] > upper[j] ? fill.downColor : fill.color;
  };
  const valid = (j) => !Number.isNaN(upper[j]) && !Number.isNaN(lower[j]) && colorOf(j) !== "";
  ctx.save();
  let i = f0;
  while (i <= f1) {
    while (i <= f1 && !valid(i)) i++;
    if (i > f1) break;
    const start = i;
    const color = colorOf(i);
    while (i <= f1 && valid(i) && colorOf(i) === color) i++;
    const end = i <= f1 && valid(i) ? i + 1 : i;
    if (end - start < 2) continue;
    const resolved = c.color(color, color);
    ctx.globalAlpha = hasAlpha(resolved) ? 1 : fill.downColor ? CLOUD_ALPHA : FILL_ALPHA;
    ctx.fillStyle = resolved;
    ctx.beginPath();
    for (let j = start; j < end; j++) ctx.lineTo(c.x(j + shift), c.y(upper[j]));
    for (let j = end - 1; j >= start; j--) ctx.lineTo(c.x(j + shift), c.y(lower[j]));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
function drawLevels(c, output) {
  const pal = c.m.frame.palette;
  const w = c.m.frame.plotWidth;
  for (const level of output.levels ?? []) {
    if (typeof level === "number") {
      c.p.hLine(c.y(level), 0, w, pal.textSecondary, [3, 4]);
      c.hits?.line([0, c.y(level), w, c.y(level)], pal.textSecondary, 1, void 0, false);
      continue;
    }
    if (!Number.isFinite(level.value)) continue;
    const color = c.color(level.color, pal.textSecondary);
    const y = c.y(level.value);
    const width = level.width ?? 1;
    c.hits?.line([0, y, w, y], color, width, void 0, false);
    const { ctx } = c;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dashOf(level.style ?? "dashed", width));
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
    if (level.label) {
      withFont(c, "small");
      c.p.text(level.label, w - 6, y - 2, color, "right", "bottom");
    }
    ctx.restore();
  }
}
function drawIndicatorBackgrounds(ctx, p, m, pane, output) {
  const layers = output.graphics?.backgrounds;
  if (!layers?.length || m.frame.range.to < m.frame.range.from) return;
  const c = context(ctx, p, m, pane);
  const half = m.timeScale.barSpacing / 2;
  ctx.save();
  for (const layer of layers) {
    let start = -1;
    let color = "";
    const flush = (end) => {
      if (start < 0) return;
      const resolved = c.color(color, color);
      ctx.globalAlpha = hasAlpha(resolved) ? 1 : SHADE_ALPHA;
      ctx.fillStyle = resolved;
      const x0 = c.x(start) - half;
      ctx.fillRect(x0, pane.top, c.x(end) + half - x0, pane.height);
      start = -1;
    };
    for (let i = c.from; i <= c.to; i++) {
      const own = colorAt(layer.colors, i);
      if (own !== color || own === null) flush(i - 1);
      if (own !== null && start < 0) {
        start = i;
        color = own;
      }
    }
    flush(c.to);
  }
  ctx.restore();
}
function shapePath(ctx, shape, x, y, r) {
  ctx.beginPath();
  switch (shape) {
    case "triangleup":
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y + r * 0.8);
      ctx.lineTo(x - r, y + r * 0.8);
      break;
    case "triangledown":
      ctx.moveTo(x, y + r);
      ctx.lineTo(x + r, y - r * 0.8);
      ctx.lineTo(x - r, y - r * 0.8);
      break;
    case "arrowup":
    case "arrowdown": {
      const d = shape === "arrowup" ? 1 : -1;
      ctx.moveTo(x, y - r * d);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x + r * 0.4, y);
      ctx.lineTo(x + r * 0.4, y + r * d);
      ctx.lineTo(x - r * 0.4, y + r * d);
      ctx.lineTo(x - r * 0.4, y);
      ctx.lineTo(x - r, y);
      break;
    }
    case "square":
      ctx.rect(x - r * 0.8, y - r * 0.8, r * 1.6, r * 1.6);
      return;
    case "diamond":
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      break;
    case "flag":
      ctx.moveTo(x - r * 0.6, y + r);
      ctx.lineTo(x - r * 0.6, y - r);
      ctx.lineTo(x + r, y - r * 0.5);
      ctx.lineTo(x - r * 0.6, y);
      break;
    case "cross":
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      return;
    case "xcross":
      ctx.moveTo(x - r * 0.8, y - r * 0.8);
      ctx.lineTo(x + r * 0.8, y + r * 0.8);
      ctx.moveTo(x + r * 0.8, y - r * 0.8);
      ctx.lineTo(x - r * 0.8, y + r * 0.8);
      return;
    default:
      ctx.arc(x, y, r * 0.8, 0, Math.PI * 2);
  }
  ctx.closePath();
}
function stacker(c) {
  const used = /* @__PURE__ */ new Map();
  const onPrice = c.pane.kind === "main";
  return (i, location, size) => {
    const loc = !onPrice && (location === "above" || location === "below") ? location === "above" ? "top" : "bottom" : location;
    const key = `${i}${loc}`;
    const k = used.get(key) ?? 0;
    used.set(key, k + size * 2 + 4);
    const bar2 = c.m.bars[Math.min(c.n - 1, Math.max(0, i))];
    switch (loc) {
      case "above":
        return (bar2 ? c.y(bar2.high) : c.pane.top) - 6 - size - k;
      case "below":
        return (bar2 ? c.y(bar2.low) : c.pane.top + c.pane.height) + 6 + size + k;
      case "top":
        return c.pane.top + 6 + size + k;
      default:
        return c.pane.top + c.pane.height - 6 - size - k;
    }
  };
}
function drawShapes(c, shapes, place) {
  const { ctx } = c;
  const pal = c.m.frame.palette;
  ctx.save();
  withFont(c, "small", "600");
  for (const s of shapes) {
    const color = c.color(s.color, pal.accent);
    const textColor = c.color(s.textColor, color);
    const r = MARK_PX[s.size] ?? MARK_PX.normal;
    for (let i = c.from; i <= c.to; i++) {
      if (s.when[i] !== 1) continue;
      const x = c.x(i);
      const y = s.location === "price" ? s.price ? c.y(s.price[i]) : NaN : place(i, s.location, r);
      if (!Number.isFinite(y)) continue;
      c.hits?.rect(x - r, y - r, r * 2, r * 2, color);
      shapePath(ctx, s.shape, x, y, r);
      if (s.shape === "cross" || s.shape === "xcross") {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
      if (s.text) {
        const under = s.location === "below" || s.location === "bottom" || s.location === "price" && (s.shape === "triangleup" || s.shape === "arrowup");
        c.p.text(s.text, x, under ? y + r + 3 : y - r - 3, textColor, "center", under ? "top" : "bottom");
      }
    }
  }
  ctx.restore();
}
function drawLabels(c, labels, place) {
  const { ctx, p } = c;
  const pal = c.m.frame.palette;
  const w = c.m.frame.plotWidth;
  ctx.save();
  for (const l of labels) {
    const x = c.x(l.bar);
    if (x < -300 || x > w + 300) continue;
    withFont(c, l.size, l.style === "box" ? "600" : "");
    const px = FONT_PX[l.size];
    const tw = p.measure(l.text) + (l.style === "box" ? 12 : 0);
    const h = px + 8;
    const yMid = l.location === "price" ? l.price !== void 0 ? c.y(l.price) : NaN : place(l.bar, l.location, h / 2);
    if (!Number.isFinite(yMid)) continue;
    const left = l.align === "right" ? x + 4 : l.align === "left" ? x - 4 - tw : x - tw / 2;
    c.hits?.rect(left, yMid - h / 2, tw, h, c.color(l.color, pal.textSecondary));
    if (l.style === "box") {
      p.roundRect(left, yMid - h / 2, tw, h, 4, c.color(l.color, pal.textSecondary));
      p.text(l.text, left + tw / 2, yMid, c.color(l.textColor, "#FFFFFF"), "center", "middle");
    } else p.text(l.text, left + tw / 2, yMid, c.color(l.textColor ?? l.color, pal.text), "center", "middle");
  }
  ctx.restore();
}
function extendPoint(ax, ay, bx, by, width) {
  const dx = bx - ax, dy = by - ay;
  if (dx === 0 && dy === 0) return { x: bx, y: by };
  const k = 1e4 / Math.max(1e-9, Math.hypot(dx, dy)) + width;
  return { x: bx + dx * k, y: by + dy * k };
}
function drawSegments(c, lines) {
  const { ctx } = c;
  const pal = c.m.frame.palette;
  const w = c.m.frame.plotWidth;
  ctx.save();
  ctx.lineCap = "butt";
  for (const l of lines) {
    let a = { x: c.x(l.x1), y: c.y(l.y1) };
    let b = { x: c.x(l.x2), y: c.y(l.y2) };
    if (![a.x, a.y, b.x, b.y].every(Number.isFinite)) continue;
    const ext = l.extend;
    if (ext === "right" || ext === "both") b = extendPoint(a.x, a.y, b.x, b.y, w);
    if (ext === "left" || ext === "both") a = extendPoint(b.x, b.y, a.x, a.y, w);
    if (Math.max(a.x, b.x) < 0 || Math.min(a.x, b.x) > w) continue;
    c.hits?.line([a.x, a.y, b.x, b.y], c.color(l.color, pal.accent), l.width);
    ctx.strokeStyle = c.color(l.color, pal.accent);
    ctx.lineWidth = l.width;
    ctx.setLineDash(dashOf(l.style, l.width));
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
}
function drawBoxes(c, boxes) {
  const { ctx, p } = c;
  const pal = c.m.frame.palette;
  const w = c.m.frame.plotWidth;
  ctx.save();
  for (const b of boxes) {
    let x0 = c.x(b.left), x1 = c.x(b.right);
    if (b.extend === "left" || b.extend === "both") x0 = Math.min(x0, 0);
    if (b.extend === "right" || b.extend === "both") x1 = Math.max(x1, w);
    const y0 = c.y(b.top), y1 = c.y(b.bottom);
    if (![x0, x1, y0, y1].every(Number.isFinite) || Math.max(x0, x1) < 0 || Math.min(x0, x1) > w) continue;
    const rx = Math.min(x0, x1), ry = Math.min(y0, y1), rw = Math.abs(x1 - x0), rh = Math.max(1, Math.abs(y1 - y0));
    c.hits?.rect(rx, ry, rw, rh, c.color(b.color ?? b.bg, pal.accent), !!b.bg, void 0, true);
    if (b.bg) {
      const bg = c.color(b.bg, b.bg);
      ctx.globalAlpha = hasAlpha(bg) ? 1 : SHADE_ALPHA;
      ctx.fillStyle = bg;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.globalAlpha = 1;
    }
    if (b.color && b.width > 0) {
      ctx.strokeStyle = c.color(b.color, pal.accent);
      ctx.lineWidth = b.width;
      ctx.setLineDash(dashOf(b.style, b.width));
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.setLineDash([]);
    }
    if (b.text) {
      withFont(c, "small");
      p.text(b.text, Math.max(rx, 0) + Math.min(rw, w) / 2, ry + rh / 2, c.color(b.textColor, pal.text), "center", "middle");
    }
  }
  ctx.restore();
}
function drawCandles(c, list) {
  const { ctx } = c;
  const pal = c.m.frame.palette;
  const spacing = c.m.timeScale.barSpacing;
  const body = Math.max(1, Math.min(spacing - 1, spacing * 0.7));
  ctx.save();
  ctx.lineWidth = 1;
  for (const k of list) {
    for (let i = c.from; i <= c.to; i++) {
      const o = k.open[i], h = k.high[i], l = k.low[i], cl = k.close[i];
      if (![o, h, l, cl].every(Number.isFinite)) continue;
      const own = colorAt(k.colors, i);
      const fill = own ? c.color(own, pal.up) : k.color ? c.color(k.color, pal.up) : cl >= o ? pal.up : pal.down;
      const x = Math.round(c.x(i)) + 0.5;
      const yo = c.y(o), yh = c.y(h), yl = c.y(l), yc = c.y(cl);
      c.hits?.rect(x - body / 2, Math.min(yh, yl), body, Math.max(1, Math.abs(yl - yh)), fill);
      ctx.strokeStyle = k.wickColor ? c.color(k.wickColor, fill) : fill;
      ctx.beginPath();
      if (k.style === "bar") {
        const tick = Math.max(2, body / 2);
        ctx.strokeStyle = fill;
        ctx.moveTo(x, yh);
        ctx.lineTo(x, yl);
        ctx.moveTo(x - tick, yo);
        ctx.lineTo(x, yo);
        ctx.moveTo(x, yc);
        ctx.lineTo(x + tick, yc);
        ctx.stroke();
        continue;
      }
      ctx.moveTo(x, yh);
      ctx.lineTo(x, yl);
      ctx.stroke();
      const top = Math.min(yo, yc), height = Math.max(1, Math.abs(yc - yo));
      ctx.fillStyle = fill;
      ctx.fillRect(x - body / 2, top, body, height);
      if (k.borderColor) {
        ctx.strokeStyle = c.color(k.borderColor, fill);
        ctx.strokeRect(x - body / 2, top, body, height);
      }
    }
  }
  ctx.restore();
}
function drawPolylines(c, list) {
  const { ctx } = c;
  const pal = c.m.frame.palette;
  const w = c.m.frame.plotWidth;
  ctx.save();
  ctx.lineJoin = "round";
  for (const pl of list) {
    const pts = pl.points.map((q) => ({ x: c.x(q.x), y: c.y(q.y) })).filter((q) => Number.isFinite(q.x) && Number.isFinite(q.y));
    if (pts.length < 2) continue;
    let lo = Infinity, hi = -Infinity;
    for (const q of pts) lo = Math.min(lo, q.x), hi = Math.max(hi, q.x);
    if (hi < 0 || lo > w) continue;
    if (c.hits) {
      const flat = pts.flatMap((q) => [q.x, q.y]);
      if (pl.closed || pl.bg) flat.push(pts[0].x, pts[0].y);
      c.hits.line(flat, c.color(pl.color ?? pl.bg, pal.accent), pl.width);
    }
    const path = new Path2D();
    path.moveTo(pts[0].x, pts[0].y);
    for (let k = 1; k < pts.length; k++) path.lineTo(pts[k].x, pts[k].y);
    if (pl.closed || pl.bg) path.closePath();
    if (pl.bg) {
      const bg = c.color(pl.bg, pl.bg);
      ctx.globalAlpha = hasAlpha(bg) ? 1 : SHADE_ALPHA;
      ctx.fillStyle = bg;
      ctx.fill(path);
      ctx.globalAlpha = 1;
    }
    if (pl.color && pl.width > 0) {
      ctx.strokeStyle = c.color(pl.color, pal.accent);
      ctx.lineWidth = pl.width;
      ctx.setLineDash(dashOf(pl.style, pl.width));
      if (pl.closed || !pl.bg) ctx.stroke(path);
      else {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
  }
  ctx.restore();
}
function drawIndicatorTables(ctx, p, m, pane, output, hits) {
  const tables = output.graphics?.tables;
  if (!tables?.length) return;
  const c = context(ctx, p, m, pane, hits);
  const pal = m.frame.palette;
  const W = m.frame.plotWidth;
  ctx.save();
  const pad = 7, gap = 6, edge = 8;
  const laid = tables.filter((t) => t.rows.length).map((t) => {
    withFont(c, t.size);
    const rowH = FONT_PX[t.size] + 9;
    const cols = Math.max(...t.rows.map((r) => r.length));
    const widths = Array.from({ length: cols }, (_, k) => Math.max(0, ...t.rows.map((r) => r[k] ? p.measure(r[k].text) : 0)) + pad * 2);
    const [v, h] = t.position.split("-");
    return { t, rowH, widths, tw: widths.reduce((a, b) => a + b, 0), th: rowH * t.rows.length, v, h, y0: 0 };
  });
  for (const side of ["left", "center", "right"]) {
    const group = laid.filter((x) => x.h === side);
    const order = ["top", "middle", "bottom"];
    group.sort((a, b) => order.indexOf(a.v) - order.indexOf(b.v));
    const total = group.reduce((s, x) => s + x.th, 0) + gap * Math.max(0, group.length - 1);
    if (total > pane.height - edge * 2) {
      let y2 = pane.top + edge;
      for (const x of group) x.y0 = y2, y2 += x.th + gap;
      continue;
    }
    let top = pane.top + edge;
    for (const x of group.filter((g) => g.v === "top")) x.y0 = top, top += x.th + gap;
    let bottom = pane.top + pane.height - edge;
    for (const x of group.filter((g) => g.v === "bottom").reverse()) x.y0 = bottom - x.th, bottom -= x.th + gap;
    const middle = group.filter((g) => g.v === "middle");
    const mh = middle.reduce((s, x) => s + x.th, 0) + gap * Math.max(0, middle.length - 1);
    let y = Math.min(Math.max(top, pane.top + (pane.height - mh) / 2), bottom + gap - mh);
    for (const x of middle) x.y0 = y, y += x.th + gap;
  }
  for (const { t, rowH, widths, tw, th, h, y0 } of laid) {
    withFont(c, t.size);
    const x0 = h === "left" ? edge : h === "right" ? W - tw - edge : (W - tw) / 2;
    ctx.fillStyle = c.color(t.bg, withAlpha(pal.background, 0.9));
    ctx.fillRect(x0, y0, tw, th);
    c.hits?.rect(x0, y0, tw, th, c.color(t.border, pal.border));
    t.rows.forEach((row, r) => {
      let x = x0;
      row.forEach((cell, k) => {
        const cw = widths[k];
        if (cell.bg) {
          ctx.fillStyle = c.color(cell.bg, cell.bg);
          ctx.fillRect(x, y0 + r * rowH, cw, rowH);
        }
        const align = cell.align ?? (k === 0 ? "left" : "right");
        const tx = align === "left" ? x + pad : align === "right" ? x + cw - pad : x + cw / 2;
        p.text(cell.text, tx, y0 + r * rowH + rowH / 2, c.color(cell.color ?? t.textColor, pal.text), align, "middle");
        x += cw;
      });
    });
    ctx.strokeStyle = c.color(t.border, pal.border);
    ctx.lineWidth = 1;
    ctx.strokeRect(x0 + 0.5, y0 + 0.5, tw - 1, th - 1);
  }
  ctx.restore();
}
function drawIndicator(ctx, p, m, pane, output, hits) {
  if (m.frame.range.to < m.frame.range.from) return;
  const c = context(ctx, p, m, pane, hits);
  c.zero = output.zero ?? 0;
  drawLevels(c, output);
  for (const fill of [output.fill, ...output.fills ?? []]) if (fill) drawFill(c, output, fill);
  for (const s of output.series) if (s.visible !== false && (s.kind === "histogram" || s.kind === "columns")) drawBars(c, s);
  for (const s of output.series) {
    if (s.visible === false) continue;
    if (s.kind === "line" || s.kind === "step" || s.kind === "area") drawLine(c, s);
    else if (s.kind === "circles" || s.kind === "cross") drawPoints(c, s);
  }
  const g = output.graphics;
  if (!g) return;
  if (g.boxes?.length) drawBoxes(c, g.boxes);
  if (g.polylines?.length) drawPolylines(c, g.polylines);
  if (g.candles?.length) drawCandles(c, g.candles);
  if (g.lines?.length) drawSegments(c, g.lines);
  const place = stacker(c);
  if (g.shapes?.length) drawShapes(c, g.shapes, place);
  if (g.labels?.length) drawLabels(c, g.labels, place);
}
function barColorOf(overlays, i) {
  let out = null;
  for (const o of overlays) out = colorAt(o.barColors, i) ?? out;
  return out;
}
function graphicsRange(g, from, to) {
  if (!g) return null;
  let lo = Infinity, hi = -Infinity;
  const take = (v) => {
    if (v === void 0 || !Number.isFinite(v)) return;
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  };
  for (const s of g.shapes ?? []) if (s.price) {
    for (let i = from; i <= to; i++) if (s.when[i] === 1) take(s.price[i]);
  }
  for (const l of g.labels ?? []) if (l.bar >= from && l.bar <= to) take(l.price);
  for (const l of g.lines ?? []) if (Math.max(l.x1, l.x2) >= from && Math.min(l.x1, l.x2) <= to) take(l.y1), take(l.y2);
  for (const b of g.boxes ?? []) if (b.extend !== "none" || b.right >= from && b.left <= to) take(b.top), take(b.bottom);
  for (const k of g.candles ?? []) for (let i = from; i <= to; i++) take(k.high[i]), take(k.low[i]);
  for (const pl of g.polylines ?? []) for (const q of pl.points) if (q.x >= from && q.x <= to) take(q.y);
  return lo <= hi ? [lo, hi] : null;
}

// src/render/indicator-hit.ts
function segmentDistance(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
var IndicatorHits = class {
  parts = [];
  /** The indicator being drawn now, and the ones drawn inside it (지표 위에 지표: series keys `kid:key`). */
  id = "";
  kids = [];
  clear() {
    this.parts = [];
  }
  begin(id, kids = []) {
    this.id = id;
    this.kids = kids;
  }
  /** The indicator a series of the current one belongs to (a child's keys are `childId:key`). */
  owner(key) {
    if (key && this.kids.length) {
      const k = key.indexOf(":");
      if (k > 0 && this.kids.includes(key.slice(0, k))) return key.slice(0, k);
    }
    return this.id;
  }
  /** A path through `pts` (x0, y0, x1, y1 …); NaN points break it. */
  line(pts, color, width = 1, key, handles = true) {
    if (!this.id || pts.length < 2) return;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < pts.length; i += 2) {
      const x = pts[i], y = pts[i + 1];
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (x0 > x1) return;
    this.parts.push({ id: this.owner(key), color, pts, kind: "line", width, filled: false, handles, x0, y0, x1, y1 });
  }
  rect(x, y, w, h, color, filled = true, key, handles = false) {
    if (!this.id || ![x, y, w, h].every(Number.isFinite)) return;
    const rx = Math.min(x, x + w), ry = Math.min(y, y + h);
    const rw = Math.abs(w), rh = Math.abs(h);
    this.parts.push({ id: this.owner(key), color, pts: [rx, ry, rw, rh], kind: "rect", width: 1, filled, handles, x0: rx, y0: ry, x1: rx + rw, y1: ry + rh });
  }
  /** The indicator under (x, y) within `tolerance` px: the one drawn last (on top) wins. */
  hit(x, y, tolerance) {
    for (let k = this.parts.length - 1; k >= 0; k--) {
      const p = this.parts[k];
      const pad = tolerance + p.width / 2;
      if (x < p.x0 - pad || x > p.x1 + pad || y < p.y0 - pad || y > p.y1 + pad) continue;
      if (p.kind === "rect") {
        if (p.filled) return p.id;
        const [rx, ry, rw, rh] = p.pts;
        const inside = x > rx + pad && x < rx + rw - pad && y > ry + pad && y < ry + rh - pad;
        if (!inside) return p.id;
        continue;
      }
      const pts = p.pts;
      for (let i = 2; i + 1 < pts.length; i += 2) {
        const ax = pts[i - 2], ay = pts[i - 1], bx = pts[i], by = pts[i + 1];
        if (!Number.isFinite(ax) || !Number.isFinite(ay) || !Number.isFinite(bx) || !Number.isFinite(by)) continue;
        if (Math.max(ax, bx) < x - pad || Math.min(ax, bx) > x + pad) continue;
        if (segmentDistance(x, y, ax, ay, bx, by) <= pad) return p.id;
      }
    }
    return null;
  }
  /**
   * Handles to draw on the selected indicator: small squares along its lines (one every `gap` px
   * and at the ends of a short one) and at the corners of its boxes, in the color of each.
   */
  handles(id, gap = 56) {
    const out = [];
    for (const p of this.parts) {
      if (p.id !== id || !p.handles) continue;
      if (p.kind === "rect") {
        const [rx, ry, rw, rh] = p.pts;
        for (const [x, y] of [[rx, ry], [rx + rw, ry], [rx, ry + rh], [rx + rw, ry + rh]]) out.push({ x, y, color: p.color });
        continue;
      }
      const pts = p.pts;
      let next = -Infinity;
      let lastX = NaN, lastY = NaN;
      for (let i = 0; i + 1 < pts.length; i += 2) {
        const x = pts[i], y = pts[i + 1];
        if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
        if (x >= next) {
          out.push({ x, y, color: p.color });
          next = x + gap;
        }
        lastX = x;
        lastY = y;
      }
      const end = out[out.length - 1];
      if (Number.isFinite(lastX) && end && Math.hypot(end.x - lastX, end.y - lastY) > gap / 3) out.push({ x: lastX, y: lastY, color: p.color });
    }
    return out;
  }
  /** Whether `id` drew anything last frame. */
  has(id) {
    return this.parts.some((p) => p.id === id);
  }
};

// src/objects/types.ts
var counter = 0;
var newId = (prefix) => `${prefix}_${Date.now().toString(36)}${(counter++).toString(36)}`;

// src/intervals.ts
function intervalUnit(resolution) {
  const m = /^(\d*)([SDWM]?)$/i.exec(resolution.trim());
  if (!m) return null;
  const n = m[1] ? Number(m[1]) : 1;
  switch ((m[2] ?? "").toUpperCase()) {
    case "S":
      return { unit: "seconds", n };
    case "D":
      return { unit: "days", n };
    case "W":
      return { unit: "weeks", n };
    case "M":
      return { unit: "months", n };
    default:
      return n % 60 === 0 ? { unit: "hours", n: n / 60 } : { unit: "minutes", n };
  }
}
function shownOnInterval(intervals, resolution) {
  if (!intervals || !resolution) return true;
  const u = intervalUnit(resolution);
  if (!u) return true;
  const rule = intervals[u.unit];
  if (rule === void 0) return true;
  if (rule === false) return false;
  return u.n >= rule[0] && u.n <= rule[1];
}

// src/indicators/math.ts
function sma(src2, period) {
  const out = new Float64Array(src2.length).fill(Number.NaN);
  if (period < 1) return out;
  let sum = 0;
  let valid = 0;
  for (let i = 0; i < src2.length; i++) {
    const v = src2[i];
    if (Number.isNaN(v)) {
      sum = 0;
      valid = 0;
      continue;
    }
    sum += v;
    valid++;
    if (valid > period) sum -= src2[i - period];
    if (valid >= period) out[i] = sum / period;
  }
  return out;
}
function ema(src2, period) {
  const out = new Float64Array(src2.length).fill(Number.NaN);
  if (period < 1) return out;
  const k = 2 / (period + 1);
  let prev = Number.NaN;
  let seedSum = 0;
  let seedCount = 0;
  for (let i = 0; i < src2.length; i++) {
    const v = src2[i];
    if (Number.isNaN(v)) continue;
    if (Number.isNaN(prev)) {
      seedSum += v;
      seedCount++;
      if (seedCount === period) out[i] = prev = seedSum / period;
      continue;
    }
    out[i] = prev = v * k + prev * (1 - k);
  }
  return out;
}
function stdev(src2, period) {
  const out = new Float64Array(src2.length).fill(Number.NaN);
  const mean = sma(src2, period);
  for (let i = period - 1; i < src2.length; i++) {
    const m = mean[i];
    if (Number.isNaN(m)) continue;
    let acc = 0;
    for (let j = i - period + 1; j <= i; j++) acc += (src2[j] - m) ** 2;
    out[i] = Math.sqrt(acc / period);
  }
  return out;
}
function bollinger(src2, period, mult) {
  const middle = sma(src2, period);
  const sd = stdev(src2, period);
  const upper = new Float64Array(src2.length);
  const lower = new Float64Array(src2.length);
  for (let i = 0; i < src2.length; i++) {
    upper[i] = middle[i] + mult * sd[i];
    lower[i] = middle[i] - mult * sd[i];
  }
  return { middle, upper, lower };
}
function rsi(src2, period) {
  const out = new Float64Array(src2.length).fill(Number.NaN);
  if (period < 1 || src2.length <= period) return out;
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= period; i++) {
    const d = src2[i] - src2[i - 1];
    if (d > 0) gain += d;
    else loss -= d;
  }
  gain /= period;
  loss /= period;
  const value = () => loss === 0 ? gain === 0 ? 50 : 100 : 100 - 100 / (1 + gain / loss);
  out[period] = value();
  for (let i = period + 1; i < src2.length; i++) {
    const d = src2[i] - src2[i - 1];
    gain = (gain * (period - 1) + Math.max(d, 0)) / period;
    loss = (loss * (period - 1) + Math.max(-d, 0)) / period;
    out[i] = value();
  }
  return out;
}
function macd(src2, fast, slow, signal) {
  const fastEma = ema(src2, fast);
  const slowEma = ema(src2, slow);
  const line2 = new Float64Array(src2.length);
  for (let i = 0; i < src2.length; i++) line2[i] = fastEma[i] - slowEma[i];
  const signalLine = ema(line2, signal);
  const histogram = new Float64Array(src2.length);
  for (let i = 0; i < src2.length; i++) histogram[i] = line2[i] - signalLine[i];
  return { macd: line2, signal: signalLine, histogram };
}

// src/indicators/definitions.ts
var PRICE_SOURCES = [
  { value: "close", label: { ko: "\uC885\uAC00", en: "Close" } },
  { value: "open", label: { ko: "\uC2DC\uAC00", en: "Open" } },
  { value: "high", label: { ko: "\uACE0\uAC00", en: "High" } },
  { value: "low", label: { ko: "\uC800\uAC00", en: "Low" } },
  { value: "hl2", label: { ko: "(\uACE0+\uC800)/2", en: "(H+L)/2" } },
  { value: "hlc3", label: { ko: "(\uACE0+\uC800+\uC885)/3", en: "(H+L+C)/3" } },
  { value: "ohlc4", label: { ko: "(\uC2DC+\uACE0+\uC800+\uC885)/4", en: "(O+H+L+C)/4" } }
];
var emaLookback = (period) => Math.ceil(period + 3.5 * (period + 1));
var MAX_MA_PERIOD = 5e3;
var wilderLookback = (period) => Math.ceil(period + 7 * period);
var SERIES_COLORS = ["#12B886", "#FF9F0A", "#7048E8", "#8B95A1", "#F06595", "#15AABF", "#3182F6", "#795548"];
function priceSource(bars, source = "close") {
  const n = bars.length;
  const out = new Float64Array(n);
  switch (source) {
    case "open":
      for (let i = 0; i < n; i++) out[i] = bars[i].open;
      break;
    case "high":
      for (let i = 0; i < n; i++) out[i] = bars[i].high;
      break;
    case "low":
      for (let i = 0; i < n; i++) out[i] = bars[i].low;
      break;
    case "hl2":
      for (let i = 0; i < n; i++) {
        const b = bars[i];
        out[i] = (b.high + b.low) / 2;
      }
      break;
    case "hlc3":
      for (let i = 0; i < n; i++) {
        const b = bars[i];
        out[i] = (b.high + b.low + b.close) / 3;
      }
      break;
    case "ohlc4":
      for (let i = 0; i < n; i++) {
        const b = bars[i];
        out[i] = (b.open + b.high + b.low + b.close) / 4;
      }
      break;
    default:
      for (let i = 0; i < n; i++) out[i] = bars[i].close;
  }
  return out;
}
var num = (p, key) => Number(p[key]);
var src = (p) => typeof p.source === "string" ? p.source : "close";
var SOURCE_SHORT = { close: "", open: "O", high: "H", low: "L", hl2: "HL2", hlc3: "HLC3", ohlc4: "OHLC4" };
function maLines(p) {
  const raw = Array.isArray(p.lines) ? p.lines : Array.isArray(p.periods) ? p.periods.map((period) => ({ period, source: "close" })) : [];
  return raw.map((l) => ({ period: Math.round(Number(l.period)), source: l.source ?? "close" })).filter((l) => Number.isFinite(l.period) && l.period > 0);
}
var line = (key, label, values, color) => ({
  key,
  label,
  values,
  color,
  width: 1,
  visible: true,
  kind: "line"
});
function movingAverages(bars, p, prefix, fn, colors) {
  const cache2 = /* @__PURE__ */ new Map();
  return {
    series: maLines(p).map((l, i) => {
      let values = cache2.get(l.source);
      if (!values) cache2.set(l.source, values = priceSource(bars, l.source));
      const suffix = SOURCE_SHORT[l.source] ? `(${SOURCE_SHORT[l.source]})` : "";
      return line(`l${i}`, `${prefix}${l.period}${suffix}`, fn(values, l.period), colors[i % colors.length]);
    }),
    precision: null
  };
}
var PARAM = (ko, en) => ({ ko, en });
var SOURCE_PARAM = { key: "source", label: PARAM("\uAC00\uACA9 \uAE30\uC900", "Source"), kind: "source" };
var INDICATORS = {
  ma: {
    type: "ma",
    name: { ko: "\uC774\uB3D9\uD3C9\uADE0\uC120", en: "Moving Average" },
    description: { ko: "\uB2E8\uC21C \uC774\uB3D9\uD3C9\uADE0 (5\xB720\xB760\xB7120)", en: "Simple moving averages" },
    overlay: true,
    params: [{ key: "lines", label: PARAM("\uAE30\uAC04", "Period"), kind: "lines", min: 1, max: MAX_MA_PERIOD }],
    defaults: {
      lines: [5, 20, 60, 120].map((period) => ({ period, source: "close" }))
    },
    title: (p) => `MA ${maLines(p).map((l) => l.period).join("\xB7")}`,
    compute: (bars, p) => movingAverages(bars, p, "MA", sma, SERIES_COLORS),
    onIndicator: true,
    lookback: (p) => Math.max(0, ...maLines(p).map((l) => l.period))
  },
  ema: {
    type: "ema",
    name: { ko: "\uC9C0\uC218\uC774\uB3D9\uD3C9\uADE0", en: "Exponential MA" },
    description: { ko: "\uCD5C\uADFC \uAC00\uACA9\uC5D0 \uAC00\uC911\uCE58\uB97C \uB454 \uC774\uB3D9\uD3C9\uADE0", en: "Moving average weighted to recent prices" },
    overlay: true,
    params: [{ key: "lines", label: PARAM("\uAE30\uAC04", "Period"), kind: "lines", min: 1, max: MAX_MA_PERIOD }],
    defaults: { lines: [12, 26].map((period) => ({ period, source: "close" })) },
    title: (p) => `EMA ${maLines(p).map((l) => l.period).join("\xB7")}`,
    compute: (bars, p) => movingAverages(bars, p, "EMA", ema, ["#3182F6", "#F06595", "#15AABF", "#FF9F0A"]),
    onIndicator: true,
    lookback: (p) => Math.max(0, ...maLines(p).map((l) => emaLookback(l.period)))
  },
  bb: {
    type: "bb",
    name: { ko: "\uBCFC\uB9B0\uC800\uBC34\uB4DC", en: "Bollinger Bands" },
    description: { ko: "\uC774\uB3D9\uD3C9\uADE0 \xB1 \uD45C\uC900\uD3B8\uCC28 \uBC34\uB4DC", en: "Moving average \xB1 standard deviations" },
    overlay: true,
    params: [
      { key: "period", label: PARAM("\uAE30\uAC04", "Period"), kind: "number", min: 2, max: 500 },
      { key: "mult", label: PARAM("\uC2B9\uC218", "Multiplier"), kind: "number", min: 0.1, max: 10, step: 0.1 },
      SOURCE_PARAM
    ],
    defaults: { period: 20, mult: 2, source: "close" },
    title: (p) => `BB ${num(p, "period")} ${num(p, "mult")}`,
    lookback: (p) => num(p, "period"),
    onIndicator: true,
    compute: (bars, p) => {
      const { middle, upper, lower } = bollinger(priceSource(bars, src(p)), num(p, "period"), num(p, "mult"));
      const color = "#3182F6";
      return {
        series: [
          line("upper", "Upper", upper, color),
          line("middle", "Basis", middle, "#FF9F0A"),
          line("lower", "Lower", lower, color)
        ],
        fill: { upper: "upper", lower: "lower", color },
        precision: null
      };
    }
  },
  rsi: {
    type: "rsi",
    name: { ko: "RSI", en: "RSI" },
    description: { ko: "\uC0C1\uB300\uAC15\uB3C4\uC9C0\uC218 (\uACFC\uB9E4\uC218 70 / \uACFC\uB9E4\uB3C4 30)", en: "Relative Strength Index (70 / 30)" },
    overlay: false,
    params: [{ key: "period", label: PARAM("\uAE30\uAC04", "Period"), kind: "number", min: 2, max: 200 }, SOURCE_PARAM],
    defaults: { period: 14, source: "close" },
    title: (p) => `RSI ${num(p, "period")}`,
    lookback: (p) => wilderLookback(num(p, "period")),
    compute: (bars, p) => ({
      series: [line("rsi", "RSI", rsi(priceSource(bars, src(p)), num(p, "period")), "#7048E8")],
      levels: [30, 70],
      range: [0, 100],
      precision: 2
    })
  },
  macd: {
    type: "macd",
    name: { ko: "MACD", en: "MACD" },
    description: { ko: "\uB2E8\uAE30\xB7\uC7A5\uAE30 \uC9C0\uC218\uC774\uB3D9\uD3C9\uADE0\uC758 \uCC28\uC774\uC640 \uC2DC\uADF8\uB110", en: "Fast/slow EMA spread with a signal line" },
    overlay: false,
    params: [
      { key: "fast", label: PARAM("\uB2E8\uAE30", "Fast"), kind: "number", min: 1, max: 200 },
      { key: "slow", label: PARAM("\uC7A5\uAE30", "Slow"), kind: "number", min: 1, max: 400 },
      { key: "signal", label: PARAM("\uC2DC\uADF8\uB110", "Signal"), kind: "number", min: 1, max: 200 },
      SOURCE_PARAM
    ],
    defaults: { fast: 12, slow: 26, signal: 9, source: "close" },
    title: (p) => `MACD ${num(p, "fast")} ${num(p, "slow")} ${num(p, "signal")}`,
    lookback: (p) => emaLookback(Math.max(num(p, "fast"), num(p, "slow"))) + emaLookback(num(p, "signal")),
    compute: (bars, p) => {
      const m = macd(priceSource(bars, src(p)), num(p, "fast"), num(p, "slow"), num(p, "signal"));
      return {
        series: [
          line("macd", "MACD", m.macd, "#3182F6"),
          line("signal", "Signal", m.signal, "#FF9F0A"),
          // Histograms are always painted beneath lines regardless of order here.
          { ...line("hist", "Hist", m.histogram, ""), kind: "histogram" }
        ],
        precision: null
      };
    }
  }
};

// src/indicators/manager.ts
function hiddenOutput(out) {
  return { series: [], precision: out.precision, ...out.range ? { range: out.range } : {}, ...out.scale ? { scale: out.scale } : {}, ...out.zero !== void 0 ? { zero: out.zero } : {} };
}
var PLACEMENTS = ["main", "pane"];
var SCALES = ["price", "own", "left"];
var clone = (c) => JSON.parse(JSON.stringify(c));
function indicatorRegistry(extra = []) {
  const registry = new Map(Object.entries(INDICATORS));
  for (const def of extra) registry.set(def.type, def);
  return registry;
}
var IndicatorManager = class {
  constructor(registry = indicatorRegistry()) {
    this.registry = registry;
  }
  registry;
  list = [];
  cache = /* @__PURE__ */ new Map();
  /** The chart's 타임프레임 bars for a config (null: computed on the chart's own bars). */
  timeframeSource = () => null;
  def(type) {
    const def = this.registry.get(type);
    if (!def) throw new Error(`funnest-charts: unknown indicator "${type}"`);
    return def;
  }
  normalize(c) {
    const def = this.def(c.type);
    const params = { ...def.defaults, ...c.params };
    if ((c.type === "ma" || c.type === "ema") && !Array.isArray(c.params.lines) && Array.isArray(c.params.periods)) {
      params.lines = maLines({ periods: c.params.periods });
    }
    delete params.periods;
    return {
      id: c.id || newId(c.type),
      type: c.type,
      params,
      visible: c.visible ?? true,
      styles: c.styles ?? {},
      ...c.on ? { on: { id: String(c.on.id), key: String(c.on.key) } } : {},
      ...c.display && typeof c.display === "object" ? { display: c.display } : {},
      ...typeof c.timeframe === "string" && c.timeframe ? { timeframe: c.timeframe, ...c.waitClose === false ? { waitClose: false } : {} } : {},
      // Only where its type doesn't already put it (no 'main' for a moving average).
      ...!c.on && PLACEMENTS.includes(c.placement) && c.placement === "main" !== !!def.overlay ? { placement: c.placement } : {},
      ...!c.on && SCALES.includes(c.scale) ? { scale: c.scale } : {}
    };
  }
  add(type, params) {
    const config = this.normalize({ id: newId(type), type, params: params ?? {} });
    this.list.push(config);
    return config.id;
  }
  /**
   * Adds an indicator over another one's series (see IndicatorConfig.on). Returns its id, or null
   * when it can't go there (a type that doesn't read a single series, no such indicator or
   * series, or that one is itself on an indicator).
   */
  addOn(type, params, on) {
    const host = this.list.find((c) => c.id === on.id);
    if (!this.def(type).onIndicator || !host || host.on) return null;
    const key = on.key ?? this.firstSeriesKey(host);
    if (!key) return null;
    const config = this.normalize({ id: newId(type), type, params: params ?? {}, on: { id: host.id, key } });
    this.list.push(config);
    return config.id;
  }
  /** The series an indicator put on this one reads by default: its first line (MACD: the MACD line). */
  firstSeriesKey(host) {
    try {
      const out = this.def(host.type).compute([], host.params);
      return (out.series.find((x) => x.kind === "line") ?? out.series[0])?.key ?? null;
    } catch {
      return null;
    }
  }
  /** Removes it, and whatever sits on it. */
  remove(id) {
    const before = this.list.length;
    const gone = /* @__PURE__ */ new Set([id, ...this.list.filter((c) => c.on?.id === id).map((c) => c.id)]);
    this.list = this.list.filter((c) => !gone.has(c.id));
    for (const g of gone) this.cache.delete(g);
    return this.list.length !== before;
  }
  /** The indicator this one sits on, if any. */
  parentOf(cfg) {
    return cfg.on ? this.list.find((c) => c.id === cfg.on.id) : void 0;
  }
  /** Indicators sitting on this one (drawn with it). */
  childrenOf(id) {
    return this.list.filter((c) => c.on?.id === id);
  }
  /** Over the candles: an overlay type (or one moved there, `placement`), or anything on one. */
  isOverlay(cfg) {
    const own = this.parentOf(cfg) ?? cfg;
    return own.placement ? own.placement === "main" : !!this.def(own.type).overlay;
  }
  /**
   * Over the candles, which scale it's drawn on (see IndicatorConfig.scale); what sits on one,
   * that one's. In a pane: 'price' (the pane's own). `asked`: what the indicator's output asks
   * for (IndicatorOutput.scale), used when its settings don't say.
   */
  scaleOf(cfg, asked) {
    if (!this.isOverlay(cfg)) return "price";
    const own = this.parentOf(cfg) ?? cfg;
    return own.scale ?? asked ?? (this.def(own.type).overlay ? "price" : "own");
  }
  /** The neighbour of the same kind (overlay or pane) `by` places away, as an index into the list. */
  neighbour(id, by) {
    const i = this.list.findIndex((c) => c.id === id);
    if (i < 0) return null;
    const me = this.list[i];
    if (me.on && !this.isOverlay(me)) return null;
    const overlay = this.isOverlay(me);
    for (let j = i + by; j >= 0 && j < this.list.length; j += by) {
      const other = this.list[j];
      if (other.on && !this.isOverlay(other)) continue;
      if (this.isOverlay(other) === overlay) return [i, j];
    }
    return null;
  }
  canMove(id, by) {
    return this.neighbour(id, by) !== null;
  }
  /** Swaps the indicator with its neighbour of the same kind. */
  move(id, by) {
    const pair = this.neighbour(id, by);
    if (!pair) return false;
    const [i, j] = pair;
    const list = [...this.list];
    [list[i], list[j]] = [list[j], list[i]];
    this.list = list;
    return true;
  }
  update(id, patch) {
    const cfg = this.list.find((c) => c.id === id);
    if (!cfg) return false;
    if (patch.params) cfg.params = { ...cfg.params, ...patch.params };
    if (patch.styles) cfg.styles = { ...patch.styles };
    if (patch.visible !== void 0) cfg.visible = patch.visible;
    if ("display" in patch) {
      if (patch.display) cfg.display = { ...patch.display };
      else delete cfg.display;
    }
    if ("timeframe" in patch) {
      if (patch.timeframe) cfg.timeframe = patch.timeframe;
      else delete cfg.timeframe;
    }
    if ("waitClose" in patch) {
      if (patch.waitClose === false) cfg.waitClose = false;
      else delete cfg.waitClose;
    }
    if (!cfg.on && "placement" in patch) {
      if (patch.placement && PLACEMENTS.includes(patch.placement) && patch.placement === "main" !== !!this.def(cfg.type).overlay) cfg.placement = patch.placement;
      else delete cfg.placement;
    }
    if (!cfg.on && "scale" in patch) {
      if (patch.scale && SCALES.includes(patch.scale)) cfg.scale = patch.scale;
      else delete cfg.scale;
    }
    return true;
  }
  /** Unknown types (e.g. a plugin this chart wasn't given) are dropped, and what sat on them. */
  set(configs) {
    const known = configs.filter((c) => this.registry.has(c.type)).map((c) => this.normalize(clone(c)));
    const top = new Set(known.filter((c) => !c.on).map((c) => c.id));
    this.list = known.filter((c) => !c.on || top.has(c.on.id) && !!this.def(c.type).onIndicator);
    this.cache.clear();
  }
  snapshot() {
    return this.list.map(clone);
  }
  /** Drawn over the candles (overlay types, and what sits on them). */
  get overlays() {
    return this.list.filter((c) => this.isOverlay(c));
  }
  /** Each gets a pane (what sits on one is drawn in it: `childrenOf`). */
  get panes() {
    return this.list.filter((c) => !c.on && !this.isOverlay(c));
  }
  /** Computed series with user styles applied; recomputed only when data or settings change. */
  output(cfg, bars, dataVersion) {
    const parent = this.parentOf(cfg);
    const timeframe = this.timeframeSource(cfg);
    const parentKey = parent ? `${cfg.on.key}:${JSON.stringify(parent.params)}:${parent.timeframe ?? ""}:${this.timeframeSource(parent)?.key ?? ""}` : "";
    const key = `${dataVersion}|${JSON.stringify(cfg.params)}|${JSON.stringify(cfg.styles)}|${JSON.stringify(cfg.display ?? null)}|${parentKey}|${timeframe?.key ?? ""}`;
    const hit = this.cache.get(cfg.id);
    if (hit?.key === key) return hit.output;
    const raw = timeframe ? this.computeOnTimeframe(cfg, parent, bars.length, timeframe) : parent ? this.computeOn(cfg, parent, bars, dataVersion) : this.def(cfg.type).compute(bars, cfg.params);
    const d = cfg.display ?? {};
    const output = {
      ...raw,
      series: raw.series.map((s) => {
        const style = cfg.styles?.[s.key];
        return {
          ...s,
          color: style?.color ?? s.color,
          width: style?.width ?? s.width,
          visible: style?.visible ?? s.visible,
          ...style?.lineStyle ? { lineStyle: style.lineStyle } : {},
          ...style?.kind ? { kind: style.kind } : {}
        };
      }),
      ...d.precision !== void 0 && Number.isInteger(d.precision) ? { precision: Math.max(0, Math.min(10, d.precision)) } : {}
    };
    if (d.levels === false) delete output.levels;
    else if (output.levels && (d.levelColor || d.levelValues?.length)) {
      const color = d.levelColor;
      const values = d.levelValues ?? [];
      output.levels = output.levels.map((l, i) => {
        const own = typeof l === "number" ? { value: l } : l;
        const v = values[i];
        return { ...own, ...v !== void 0 && Number.isFinite(v) ? { value: v } : {}, ...color ? { color } : {} };
      });
    }
    if (d.fill === false) {
      delete output.fill;
      delete output.fills;
    } else if (d.fillColor || d.fillDownColor) {
      const recolor = (f) => ({
        ...f,
        ...d.fillColor ? { color: d.fillColor } : {},
        ...f.downColor && d.fillDownColor ? { downColor: d.fillDownColor } : {}
      });
      if (output.fill) output.fill = recolor(output.fill);
      if (output.fills) output.fills = output.fills.map(recolor);
    }
    this.cache.set(cfg.id, { key, output });
    return output;
  }
  /**
   * 타임프레임: computed on the longer interval's bars, then each chart bar takes the value of the
   * bar it reads (its lines and bands only: candle colors and marks belong to the chart's bars).
   */
  computeOnTimeframe(cfg, parent, length, timeframe) {
    const { bars, index } = timeframe.get();
    let out;
    if (parent) {
      const source = this.def(parent.type).compute(bars, parent.params).series.find((x) => x.key === cfg.on.key);
      out = this.computeOnValues(cfg, source?.values ?? new Float64Array(bars.length).fill(Number.NaN), bars);
    } else out = this.def(cfg.type).compute(bars, cfg.params);
    const spread = (s) => {
      const values = new Float64Array(length).fill(Number.NaN);
      for (let i = 0; i < length; i++) {
        const j = index[i] ?? -1;
        if (j >= 0) values[i] = s.values[j] ?? Number.NaN;
      }
      const { colors: _colors, shift: _shift, ...rest } = s;
      return { ...rest, values };
    };
    return {
      series: out.series.map(spread),
      ...out.fill && !out.fill.colors ? { fill: out.fill } : {},
      ...out.fills ? { fills: out.fills.filter((f) => !f.colors) } : {},
      ...out.levels ? { levels: out.levels } : {},
      ...out.range ? { range: out.range } : {},
      precision: out.precision
    };
  }
  /**
   * An indicator over another's series: that series stands in for every price of each bar, and
   * the bars before its first value are left out (an RSI has none for its first 14) — then the
   * answer is lined up with the chart's bars again.
   */
  computeOn(cfg, parent, bars, dataVersion) {
    const source = this.output(parent, bars, dataVersion).series.find((x) => x.key === cfg.on.key);
    return this.computeOnValues(cfg, source?.values ?? new Float64Array(bars.length).fill(Number.NaN), bars);
  }
  /** `cfg` computed with `values` (lined up with `bars`) as every price of each bar. */
  computeOnValues(cfg, values, bars) {
    const def = this.def(cfg.type);
    let first = 0;
    while (first < values.length && !Number.isFinite(values[first])) first++;
    const own = [];
    for (let i = first; i < bars.length; i++) {
      const v = values[i];
      const x = Number.isFinite(v) ? v : own[own.length - 1]?.close ?? Number.NaN;
      own.push({ time: bars[i].time, open: x, high: x, low: x, close: x, volume: 0 });
    }
    const out = def.compute(own, cfg.params);
    const pad = (a) => {
      const full = new Float64Array(bars.length).fill(Number.NaN);
      full.set(a.subarray(0, bars.length - first), first);
      return full;
    };
    return {
      series: out.series.map((x) => ({ ...x, values: pad(x.values) })),
      ...out.fill ? { fill: out.fill } : {},
      ...out.fills ? { fills: out.fills } : {},
      precision: out.precision
    };
  }
};

// src/indicators/timeframe.ts
function periodEnd(start, resolution) {
  const m = /^(\d*)M$/i.exec(resolution.trim());
  if (m) {
    const d = new Date(start);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + (m[1] ? Number(m[1]) : 1), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes());
  }
  return start + resolutionToMs(resolution);
}
function composeHigher(fetched, chartBars, resolution) {
  if (!fetched.length) return [];
  const out = fetched.slice(0, -1);
  let cur = { ...fetched[fetched.length - 1] };
  let end = periodEnd(cur.time, resolution);
  let fromFetch = true;
  let added = 0;
  for (const b of chartBars) {
    if (b.time < cur.time) continue;
    if (b.time >= end) {
      if (fromFetch) cur.volume = Math.max(cur.volume ?? 0, added);
      out.push(cur);
      let start = end;
      while (periodEnd(start, resolution) <= b.time) start = periodEnd(start, resolution);
      cur = { time: start, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume ?? 0 };
      end = periodEnd(start, resolution);
      fromFetch = false;
      continue;
    }
    cur.high = Math.max(cur.high, b.high);
    cur.low = Math.min(cur.low, b.low);
    cur.close = b.close;
    if (fromFetch) added += b.volume ?? 0;
    else cur.volume = (cur.volume ?? 0) + (b.volume ?? 0);
  }
  if (fromFetch) cur.volume = Math.max(cur.volume ?? 0, added);
  out.push(cur);
  return out;
}
function mapToHigher(chartBars, higher, resolution, waitClose) {
  const n = chartBars.length;
  const index = new Int32Array(n).fill(-1);
  let j = 0;
  for (let i = 0; i < n; i++) {
    const t = chartBars[i].time;
    while (j + 1 < higher.length && higher[j + 1].time <= t) j++;
    if (!higher.length || higher[j].time > t) continue;
    if (!waitClose) {
      index[i] = j;
      continue;
    }
    const end = Math.min(higher[j + 1]?.time ?? Infinity, periodEnd(higher[j].time, resolution));
    const next = chartBars[i + 1];
    index[i] = next && next.time >= end ? j : j - 1;
  }
  return index;
}

// src/indicators/rescale.ts
function rescaleOutput(o, f) {
  const values = (a) => {
    const out = new Float64Array(a.length);
    for (let i = 0; i < a.length; i++) out[i] = f(a[i]);
    return out;
  };
  const { range: _range, scale: _scale, graphics: g, ...rest } = o;
  return {
    ...rest,
    series: o.series.map((s) => ({ ...s, values: values(s.values) })),
    ...o.levels ? { levels: o.levels.map((l) => typeof l === "number" ? f(l) : { ...l, value: f(l.value) }) } : {},
    zero: f(o.zero ?? 0),
    ...g ? {
      graphics: {
        ...g,
        ...g.shapes ? { shapes: g.shapes.map((s) => s.price ? { ...s, price: values(s.price) } : s) } : {},
        ...g.labels ? { labels: g.labels.map((l) => l.price !== void 0 ? { ...l, price: f(l.price) } : l) } : {},
        ...g.lines ? { lines: g.lines.map((l) => ({ ...l, y1: f(l.y1), y2: f(l.y2) })) } : {},
        ...g.boxes ? { boxes: g.boxes.map((b) => ({ ...b, top: f(b.top), bottom: f(b.bottom) })) } : {},
        ...g.candles ? { candles: g.candles.map((k) => ({ ...k, open: values(k.open), high: values(k.high), low: values(k.low), close: values(k.close) })) } : {},
        ...g.polylines ? { polylines: g.polylines.map((p) => ({ ...p, points: p.points.map((q) => ({ x: q.x, y: f(q.y) })) })) } : {}
      }
    } : {}
  };
}

// src/indicators/defaults.ts
var KEY = "fnc-indicator-defaults";
function readAll() {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}
function savedIndicatorDefaults(type) {
  const d = readAll()[type];
  return d && typeof d === "object" ? d : null;
}
function saveIndicatorDefaults(type, defaults) {
  try {
    if (typeof localStorage === "undefined") return;
    const all = readAll();
    if (defaults) all[type] = JSON.parse(JSON.stringify(defaults));
    else delete all[type];
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
  }
}

// src/objects/drawings.ts
function drawingOption(def, drawing, key) {
  const spec = def.options?.find((o) => o.key === key);
  const own = drawing.style?.options?.[key];
  if (!spec) return own;
  if (own === void 0 || typeof own !== typeof spec.default) return spec.default;
  if (spec.kind === "number") {
    const v = Number(own);
    if (!Number.isFinite(v)) return spec.default;
    return Math.min(spec.max ?? Infinity, Math.max(spec.min ?? -Infinity, v));
  }
  if (spec.kind === "choice" && !spec.choices?.some((c) => c.value === own)) return spec.default;
  return own;
}
function drawingLevels(def, drawing, fallback = "#8B95A1") {
  const spec = def.levels;
  if (!spec) return [];
  const own = drawing.style?.levels;
  const base = (i) => spec.colors?.length ? spec.colors[i % spec.colors.length] : fallback;
  if (own) return own.map((l, i) => ({ value: l.value, on: l.on !== false, color: l.color ?? base(i), text: l.text ?? "" }));
  const offered = spec.off ?? [];
  return [
    ...spec.values.map((value, i) => ({ value, on: true, color: drawing.style?.colors?.[spec.key?.(i) ?? `l${i}`] ?? base(i), text: "" })),
    ...offered.map((value, j) => ({ value, on: false, color: base(spec.values.length + j), text: "" }))
  ];
}
var DASHES = { solid: [], dashed: [6, 4], dotted: [1.5, 3] };
var FIB_LEVELS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
var FIB_COLORS = ["#8B95A1", "#F04452", "#FF9F0A", "#12B886", "#3182F6", "#7048E8", "#8B95A1"];
var HANDLE_RADIUS = 5;
function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
var L = (ko, en) => ({ ko, en });
var TRENDLINE_OPTIONS = [
  { key: "extendLeft", label: L("\uC67C\uCABD\uC73C\uB85C \uC5F0\uC7A5", "Extend left"), kind: "toggle", default: false },
  { key: "extendRight", label: L("\uC624\uB978\uCABD\uC73C\uB85C \uC5F0\uC7A5", "Extend right"), kind: "toggle", default: false },
  { key: "arrowStart", label: L("\uC2DC\uC791\uC810 \uD654\uC0B4\uD45C", "Arrow at the start"), kind: "toggle", default: false },
  { key: "arrowEnd", label: L("\uB05D\uC810 \uD654\uC0B4\uD45C", "Arrow at the end"), kind: "toggle", default: false },
  { key: "middle", label: L("\uAC00\uC6B4\uB370 \uC810", "Middle point"), kind: "toggle", default: false },
  { key: "priceLabels", label: L("\uAC00\uACA9 \uB77C\uBCA8", "Price labels"), kind: "toggle", default: false },
  { key: "stats", label: L("\uD1B5\uACC4 \uD45C\uC2DC", "Show stats"), kind: "toggle", default: false },
  { key: "statsPrice", label: L("\uD1B5\uACC4: \uAC00\uACA9 \uBCC0\uD654", "Stats: price range"), kind: "toggle", default: true },
  { key: "statsPercent", label: L("\uD1B5\uACC4: \uBCC0\uD654\uC728", "Stats: percent change"), kind: "toggle", default: true },
  { key: "statsBars", label: L("\uD1B5\uACC4: \uBD09 \uC218", "Stats: bars range"), kind: "toggle", default: true },
  { key: "statsTime", label: L("\uD1B5\uACC4: \uAE30\uAC04", "Stats: date / time range"), kind: "toggle", default: false },
  { key: "statsAngle", label: L("\uD1B5\uACC4: \uAC01\uB3C4", "Stats: angle"), kind: "toggle", default: false },
  {
    key: "statsPosition",
    label: L("\uD1B5\uACC4 \uC704\uCE58", "Stats position"),
    kind: "choice",
    default: "end",
    choices: [
      { value: "end", label: L("\uB05D\uC810", "End") },
      { value: "middle", label: L("\uAC00\uC6B4\uB370", "Middle") },
      { value: "start", label: L("\uC2DC\uC791\uC810", "Start") }
    ]
  }
];
var HORIZONTAL_OPTIONS = [{ key: "priceLabel", label: L("\uAC00\uACA9 \uB77C\uBCA8", "Price label"), kind: "toggle", default: true }];
function spanText(ms, locale) {
  const unit = chartStrings(locale).span;
  const m = Math.round(Math.abs(ms) / 6e4);
  const parts = [
    [Math.floor(m / 1440), unit.days],
    [Math.floor(m % 1440 / 60), unit.hours],
    [m % 60, unit.minutes]
  ];
  const shown = parts.filter(([n]) => n > 0).slice(0, 2);
  return shown.length ? shown.map(([n, u]) => `${n}${u}`).join(" ") : `0${unit.minutes}`;
}
function arrowHead(p, tip, from, color, size) {
  const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  const { ctx } = p;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(tip[0], tip[1]);
  ctx.lineTo(tip[0] - size * Math.cos(a - 0.45), tip[1] - size * Math.sin(a - 0.45));
  ctx.lineTo(tip[0] - size * Math.cos(a + 0.45), tip[1] - size * Math.sin(a + 0.45));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
var TRENDLINE = { options: TRENDLINE_OPTIONS };
var H_CHOICES = [
  { value: "left", label: L("\uC67C\uCABD", "Left") },
  { value: "center", label: L("\uAC00\uC6B4\uB370", "Center") },
  { value: "right", label: L("\uC624\uB978\uCABD", "Right") }
];
var V_CHOICES = [
  { value: "top", label: L("\uC704", "Top") },
  { value: "middle", label: L("\uAC00\uC6B4\uB370", "Middle") },
  { value: "bottom", label: L("\uC544\uB798", "Bottom") }
];
var FIB_OPTIONS = [
  { key: "trendline", label: L("\uCD94\uC138\uC120 (\uB450 \uC810 \uC787\uAE30)", "Trend line"), kind: "toggle", default: true },
  { key: "extendLeft", label: L("\uC67C\uCABD\uC73C\uB85C \uC5F0\uC7A5", "Extend left"), kind: "toggle", default: false },
  { key: "extendRight", label: L("\uC624\uB978\uCABD\uC73C\uB85C \uC5F0\uC7A5", "Extend right"), kind: "toggle", default: false },
  { key: "background", label: L("\uBC30\uACBD", "Background"), kind: "toggle", default: true },
  { key: "opacity", label: L("\uBC30\uACBD \uD22C\uBA85\uB3C4", "Background opacity"), kind: "number", default: 7, min: 0, max: 100, step: 1, unit: "%" },
  { key: "reverse", label: L("\uB4A4\uC9D1\uAE30 (0\uACFC 1 \uBC14\uAFB8\uAE30)", "Reverse (swap 0 and 1)"), kind: "toggle", default: false },
  { key: "prices", label: L("\uAC00\uACA9 \uD45C\uC2DC", "Show prices"), kind: "toggle", default: true },
  {
    key: "levelFormat",
    label: L("\uB808\uBCA8 \uD45C\uC2DC", "Levels as"),
    kind: "choice",
    default: "value",
    choices: [
      { value: "value", label: L("\uAC12 (0.618)", "Values (0.618)") },
      { value: "percent", label: L("\uD37C\uC13C\uD2B8 (61.8%)", "Percent (61.8%)") },
      { value: "none", label: L("\uC228\uAE30\uAE30", "Hidden") }
    ]
  },
  { key: "labelH", label: L("\uB77C\uBCA8 \uAC00\uB85C \uC704\uCE58", "Label: across"), kind: "choice", default: "left", choices: H_CHOICES },
  { key: "labelV", label: L("\uB77C\uBCA8 \uC138\uB85C \uC704\uCE58", "Label: up / down"), kind: "choice", default: "top", choices: V_CHOICES },
  { key: "textH", label: L("\uB808\uBCA8 \uBB38\uC790 \uAC00\uB85C \uC704\uCE58", "Level text: across"), kind: "choice", default: "center", choices: H_CHOICES },
  { key: "textV", label: L("\uB808\uBCA8 \uBB38\uC790 \uC138\uB85C \uC704\uCE58", "Level text: up / down"), kind: "choice", default: "top", choices: V_CHOICES },
  { key: "fontSize", label: L("\uD3F0\uD2B8 \uD06C\uAE30", "Font size"), kind: "number", default: 12, min: 8, max: 32, step: 1, unit: "px" },
  { key: "log", label: L("\uB85C\uADF8 \uC2A4\uCF00\uC77C \uB808\uBCA8", "Levels on a log scale"), kind: "toggle", default: false },
  { key: "oneColor", label: L("\uD55C \uAC00\uC9C0 \uC0C9 (\uBAA8\uB4E0 \uB808\uBCA8\uC744 \uADF8\uB9BC \uC0C9\uC73C\uB85C)", "One color (every level in the drawing color)"), kind: "toggle", default: false }
];
var FIB_MORE_LEVELS = [1.272, 1.414, 1.618, 2, 2.272, 2.414, 2.618, 3, 3.272, 3.414, 3.618, 4, 4.236, 4.272, 4.414, 4.618, 4.764];
var FIB_MORE_COLORS = ["#795548", "#F06595", "#3182F6", "#15AABF", "#795548", "#12B886", "#F04452", "#15AABF", "#8B95A1", "#3182F6", "#7048E8", "#F06595", "#E64980", "#795548", "#7048E8", "#FF9F0A", "#12B886"];
function fibPrice(a, b, v, log) {
  if (log && a > 0 && b > 0) return Math.exp(Math.log(b) + (Math.log(a) - Math.log(b)) * v);
  return b + (a - b) * v;
}
function along(where, left, right) {
  if (where === "center") return [(left + right) / 2, "center"];
  if (where === "right") return [right - 4, "right"];
  return [left + 4, "left"];
}
function beside(where, y, size) {
  if (where === "middle") return y;
  return where === "bottom" ? y + size * 0.6 + 3 : y - size * 0.6 - 2;
}
var FIB = { options: FIB_OPTIONS, levels: { values: [] } };
function extendedSegment(a, b, left, right) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const far = 2e4 / len;
  return [left ? [a[0] - dx * far, a[1] - dy * far] : a, right ? [b[0] + dx * far, b[1] + dy * far] : b];
}
function clampY(rc, y) {
  return Math.min(rc.coords.height - 12, Math.max(12, y));
}
var p0 = (g) => g.points[0];
var p1 = (g) => g.points[1] ?? g.points[0];
var BUILTIN_DRAWINGS = [
  {
    type: "trendline",
    name: { ko: "\uCD94\uC138\uC120", en: "Trend line" },
    note: "line",
    group: "line",
    clicks: 2,
    options: TRENDLINE_OPTIONS,
    distance: (g, x, y, d) => {
      const [a, b] = d ? extendedSegment(p0(g), p1(g), drawingOption(TRENDLINE, d, "extendLeft"), drawingOption(TRENDLINE, d, "extendRight")) : [p0(g), p1(g)];
      return distToSegment(x, y, ...a, ...b);
    },
    render: (d, rc) => {
      const { painter, color } = rc;
      const [a, b] = extendedSegment(p0(rc), p1(rc), rc.option("extendLeft"), rc.option("extendRight"));
      const width = rc.width(2);
      painter.line(...a, ...b, color, width, rc.dash());
      const start = p0(rc);
      const end = p1(rc);
      const two = d.points.length >= 2;
      const head = 7 + width * 2;
      if (two && rc.option("arrowStart")) arrowHead(painter, start, end, color, head);
      if (two && rc.option("arrowEnd")) arrowHead(painter, end, start, color, head);
      if (two && rc.option("middle")) painter.circle((start[0] + end[0]) / 2, (start[1] + end[1]) / 2, 3.5, rc.palette.background, color);
      if (rc.option("priceLabels")) for (const q of d.points.slice(0, 2)) rc.badge(rc.coords.priceToY(q.price), rc.coords.formatPrice(q.price), color);
      if (rc.option("stats") && two) {
        const [q0, q1] = d.points;
        const diff = q1.price - q0.price;
        const pct = q0.price ? diff / q0.price * 100 : 0;
        const bars = Math.round(rc.coords.timeToIndex(q1.time) - rc.coords.timeToIndex(q0.time));
        const sign = (v) => v > 0 ? "+" : "";
        const angle = Math.atan2(start[1] - end[1], end[0] - start[0]) * 180 / Math.PI;
        const parts = [
          rc.option("statsPrice") ? `${sign(diff)}${rc.coords.formatPrice(diff)}` : "",
          rc.option("statsPercent") ? `${sign(pct)}${pct.toFixed(2)}%` : "",
          rc.option("statsBars") ? chartStrings(rc.coords.locale ?? "ko").bars(bars) : "",
          rc.option("statsTime") ? spanText(q1.time - q0.time, rc.coords.locale ?? "ko") : "",
          rc.option("statsAngle") ? `${angle.toFixed(1)}\xB0` : ""
        ].filter(Boolean);
        if (parts.length) {
          const text = parts.join(" \xB7 ");
          const where = rc.option("statsPosition");
          const [x, y] = where === "start" ? start : where === "middle" ? [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2] : end;
          const w = Math.ceil(painter.measure(text)) + 16;
          const above = end[1] <= start[1];
          painter.pill([{ text, bg: color, fg: "#FFFFFF" }], x - w / 2, clampY(rc, y + (above ? -16 : 16)), 20);
        }
      }
    }
  },
  {
    type: "horizontal",
    name: { ko: "\uC218\uD3C9\uC120", en: "Horizontal line" },
    note: "line",
    group: "level",
    clicks: 1,
    options: HORIZONTAL_OPTIONS,
    // The anchor's time doesn't matter; keep the handle inside the plot.
    handles: (g) => [[Math.min(g.coords.plotWidth - 24, Math.max(24, p0(g)[0])), p0(g)[1]]],
    distance: (g, _x, y) => Math.abs(y - p0(g)[1]),
    render: (d, { painter, color, coords, badge, ...g }) => {
      const y = p0(g)[1];
      const dash = g.dash();
      if (g.width(1) === 1 && !dash.length) painter.hLine(y, 0, coords.plotWidth, color);
      else painter.line(0, y, coords.plotWidth, y, color, g.width(1), dash);
      if (g.option("priceLabel")) badge(y, coords.formatPrice(d.points[0].price), color);
    }
  },
  {
    type: "fibonacci",
    name: { ko: "\uD53C\uBCF4\uB098\uCE58 \uB418\uB3CC\uB9BC", en: "Fib retracement" },
    group: "fib",
    section: { ko: "\uD53C\uBCF4\uB098\uCE58", en: "Fibonacci" },
    clicks: 2,
    levels: { values: FIB_LEVELS, colors: [...FIB_COLORS, ...FIB_MORE_COLORS], key: (i) => String(FIB_LEVELS[i]), off: FIB_MORE_LEVELS },
    options: FIB_OPTIONS,
    distance: (g, x, y, d) => {
      const [x1, y1] = p0(g);
      const [x2, y2] = p1(g);
      let best = distToSegment(x, y, x1, y1, x2, y2);
      const left = d && drawingOption(FIB, d, "extendLeft") ? -Infinity : Math.min(x1, x2);
      const right = d && drawingOption(FIB, d, "extendRight") ? Infinity : Math.max(x1, x2);
      if (x >= left && x <= right && d) {
        const [a, b] = drawingOption(FIB, d, "reverse") ? [d.points[1].price, d.points[0].price] : [d.points[0].price, d.points[1].price];
        const log = drawingOption(FIB, d, "log");
        const levels = drawingLevels(BUILTIN_DRAWINGS.find((t) => t.type === "fibonacci"), d).filter((l) => l.on);
        for (const { value } of levels) best = Math.min(best, Math.abs(y - g.coords.priceToY(fibPrice(a ?? 0, b ?? 0, value, log))));
      }
      return best;
    },
    render: (d, rc) => {
      const { painter: p, coords: c, palette } = rc;
      const [x1, y1] = p0(rc);
      const [x2, y2] = p1(rc);
      const left = rc.option("extendLeft") ? 0 : Math.min(x1, x2);
      const right = rc.option("extendRight") ? c.plotWidth : Math.max(x1, x2, left + 1);
      const [a, b] = rc.option("reverse") ? [d.points[1].price, d.points[0].price] : [d.points[0].price, d.points[1].price];
      const showPrices = rc.option("prices");
      const log = rc.option("log");
      const priceOf = (v) => fibPrice(a, b, v, log);
      const { ctx } = p;
      const levels = rc.option("oneColor") ? rc.levels().map((l) => ({ ...l, color: rc.color })) : rc.levels();
      const width = rc.width(1);
      const dash = rc.dash();
      const sorted = [...levels].sort((u, v) => u.value - v.value);
      const alpha = rc.option("opacity") / 100;
      if (rc.option("background") && alpha > 0)
        sorted.forEach((lv, i) => {
          if (i === 0) return;
          const y = c.priceToY(priceOf(lv.value));
          const prevY = c.priceToY(priceOf(sorted[i - 1].value));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = lv.color;
          ctx.fillRect(left, Math.min(y, prevY), right - left, Math.abs(y - prevY));
          ctx.restore();
        });
      const size = rc.option("fontSize");
      const format = rc.option("levelFormat");
      const [labelX, labelAlign] = along(rc.option("labelH"), left, right);
      const [textX, textAlign] = along(rc.option("textH"), left, right);
      ctx.save();
      ctx.font = ctx.font.replace(/\d+(\.\d+)?px/, `${size}px`);
      for (const lv of levels) {
        const price = priceOf(lv.value);
        const y = c.priceToY(price);
        if (width === 1 && !dash.length) p.hLine(y, left, right, lv.color);
        else p.line(left, y, right, y, lv.color, width, dash);
        const level = format === "percent" ? `${Number((lv.value * 100).toFixed(2))}%` : format === "none" ? "" : String(Number(lv.value.toFixed(4)));
        const label = [level, showPrices ? `(${c.formatPrice(price)})` : ""].filter(Boolean).join(" ");
        if (label) p.text(label, labelX, beside(rc.option("labelV"), y, size), lv.color, labelAlign, "middle");
        if (lv.text) p.text(lv.text, textX, beside(rc.option("textV"), y, size), lv.color, textAlign, "middle");
      }
      ctx.restore();
      if (rc.option("trendline")) p.line(x1, y1, x2, y2, palette.textSecondary, 1, [4, 4]);
    }
  }
];
function drawingRegistry(extra = []) {
  const registry = new Map(BUILTIN_DRAWINGS.map((d) => [d.type, d]));
  for (const def of extra) registry.set(def.type, def);
  return registry;
}
var REMEMBERED = ["width", "dash", "fontSize", "textColor", "bold", "italic", "textH", "textV", "colors", "levels", "options"];
function rememberedStyle(style) {
  const out = {};
  for (const key of REMEMBERED) {
    const v = style?.[key];
    if (v !== void 0) out[key] = typeof v === "object" ? JSON.parse(JSON.stringify(v)) : v;
  }
  return out;
}
var CLOSE_PX = 7;
var DrawingManager = class {
  constructor(onChange, registry = drawingRegistry()) {
    this.onChange = onChange;
    this.registry = registry;
  }
  onChange;
  registry;
  /** The chart's interval now (drawings with 보임 settings show only on theirs). */
  resolution = null;
  drawings = [];
  tool = null;
  selectedId = null;
  /** A text drawing that was just placed without text: the widget opens its text field (read once). */
  textEditId = null;
  /** Every drawing hidden at once (arming a tool shows them again). */
  hiddenAll = false;
  /** The tool stays armed after a drawing is placed (연속 그리기). */
  keepTool = false;
  defaults = {};
  /**
   * Which pane a drawing shows on now ('main', an indicator's id, 'volume'), or null: not on this
   * chart. The chart sets it (it knows its panes); alone, every drawing without `pane` is 'main'.
   */
  paneOf = (d) => d.pane ? null : "main";
  /** The drawing placed last (수평 맞추기 right after drawing, even with 연속 그리기 leaving none selected). */
  lastDrawnId = null;
  /** `level`: 수평 맞추기 asked while drawing — the next point stays at the first one's price. */
  draft = null;
  freehandLast = null;
  /** `off`: from the part gripped to where it was pressed. */
  drag = null;
  /** What the mouse is over. */
  hovered = null;
  get selected() {
    return this.drawings.find((d) => d.id === this.selectedId) ?? null;
  }
  /** The pane of the drawing being placed now, or null when none is. */
  get draftPane() {
    return this.draft ? this.paneOf(this.draft.drawing) : null;
  }
  setTool(tool) {
    if (tool && !this.registry.has(tool)) throw new Error(`funnest-charts: unknown drawing tool "${tool}"`);
    this.tool = tool;
    this.draft = null;
    if (tool) this.selectedId = null;
    if (tool && this.hiddenAll) this.setHiddenAll(false);
    this.onChange("tool");
  }
  setHiddenAll(hidden2) {
    if (hidden2 === this.hiddenAll) return;
    this.hiddenAll = hidden2;
    if (hidden2) this.selectedId = null;
    this.onChange("hidden");
  }
  select(id) {
    if (id === this.selectedId) return;
    this.selectedId = id;
    this.onChange("selection");
  }
  /** Drawings of unknown types are kept (and saved) but not shown. */
  set(drawings) {
    this.drawings = drawings.map((d) => ({ ...d, points: d.points.map((p) => ({ ...p })) }));
    if (!this.selected) this.selectedId = null;
    this.onChange("commit");
  }
  update(id, patch) {
    const d = this.drawings.find((x) => x.id === id);
    if (!d) return;
    const { color, ...rest } = patch;
    Object.assign(d, rest);
    if (color === null) delete d.color;
    else if (color !== void 0) d.color = color;
    if ("color" in patch || patch.style) {
      const style = rememberedStyle(d.style);
      this.defaults = { ...this.defaults, [d.type]: { ...d.color ? { color: d.color } : {}, ...Object.keys(style).length ? { style } : {} } };
      this.onChange("defaults");
    }
    this.onChange("commit");
  }
  /**
   * 순서: where a drawing sits among the others — later ones are drawn over earlier ones (and are
   * picked first). 'front' / 'back': to the top / bottom; 'forward' / 'backward': one place.
   * Returns false when it can't go further.
   */
  reorder(id, where) {
    const i = this.drawings.findIndex((d2) => d2.id === id);
    if (i < 0) return false;
    const last = this.drawings.length - 1;
    const to = where === "front" ? last : where === "back" ? 0 : where === "forward" ? Math.min(last, i + 1) : Math.max(0, i - 1);
    if (to === i) return false;
    const list = [...this.drawings];
    const [d] = list.splice(i, 1);
    list.splice(to, 0, d);
    this.drawings = list;
    this.onChange("commit");
    return true;
  }
  /** Whether `reorder(id, where)` would move it. */
  canReorder(id, where) {
    const i = this.drawings.findIndex((d) => d.id === id);
    if (i < 0) return false;
    return where === "front" || where === "forward" ? i < this.drawings.length - 1 : i > 0;
  }
  remove(id) {
    const before = this.drawings.length;
    this.drawings = this.drawings.filter((d) => d.id !== id);
    if (this.selectedId === id) this.selectedId = null;
    if (this.drawings.length !== before) this.onChange("commit");
  }
  /** Takes off the quick looks (definitions with `transient`, a ruler). Whether any were there. */
  clearTransient() {
    const keep = this.drawings.filter((d) => !this.registry.get(d.type)?.transient);
    if (keep.length === this.drawings.length) return false;
    const gone = this.drawings.find((d) => d.id === this.selectedId && !keep.includes(d));
    this.drawings = keep;
    if (gone) this.selectedId = null;
    this.onChange("commit");
    return true;
  }
  clear() {
    this.drawings = [];
    this.selectedId = null;
    this.draft = null;
    this.onChange("commit");
  }
  /** Esc: finish a path that has enough points, else abort an in-progress drawing, else drop the tool, else deselect. */
  cancel() {
    if (this.finishOpen()) return;
    if (this.draft || this.tool) this.setTool(null);
    else this.select(null);
  }
  /** Finishes an `open` tool's drawing in progress (Enter); false when there is none or too few points. */
  finishOpen() {
    const draft = this.draft;
    const def = draft && this.registry.get(draft.drawing.type);
    if (!draft || !def?.open || draft.placed.length < Math.max(2, def.clicks)) return false;
    draft.drawing.points = draft.placed.map((p) => ({ ...p }));
    this.finish();
    return true;
  }
  // ── Creation ──────────────────────────────────────────────────────
  expand(def, placed, c) {
    if (def.open) return placed.map((p) => ({ ...p }));
    const full = Array.from({ length: def.clicks }, (_, i) => ({ ...placed[i] ?? placed[placed.length - 1] }));
    return def.create ? def.create(full, c) : full;
  }
  /** The color and style a tool was last left with: a new drawing of it starts with them (brushes too). */
  lastLook(type) {
    const last = this.defaults[type];
    return { ...last?.color ? { color: last.color } : {}, ...last?.style ? { style: rememberedStyle(last.style) } : {} };
  }
  /**
   * A press with a tool armed. `place`: the pane it starts on, when it isn't the price pane.
   * `shift`: Shift is held — a line's second point goes at a multiple of 45° from the first.
   */
  createAt(c, x, y, place, shift = false) {
    const def = this.tool ? this.registry.get(this.tool) : void 0;
    if (!def) return;
    const point = c.pointAt(x, y);
    const at = place && place.pane !== "main" ? { pane: place.pane, paneType: place.paneType } : {};
    if (def.freehand) {
      if (this.draft) return this.finish();
      this.draft = { drawing: { id: newId("d"), type: def.type, points: [point], ...at, ...this.lastLook(def.type) }, placed: [point] };
      this.freehandLast = [x, y];
      this.onChange("preview");
      return;
    }
    if (!this.draft) {
      const placed = [point];
      this.draft = {
        drawing: { id: newId("d"), type: def.type, points: this.expand(def, placed, c), ...at, ...this.lastLook(def.type) },
        placed
      };
      if (def.clicks <= 1 && !def.open) this.finish();
      else this.onChange("preview");
      return;
    }
    if (def.open) {
      const near = (p) => Math.hypot(c.timeToX(p.time) - x, c.priceToY(p.price) - y) <= CLOSE_PX;
      const placed = this.draft.placed;
      if (placed.length >= Math.max(2, def.clicks) && (near(placed[placed.length - 1]) || near(placed[0]))) {
        this.finishOpen();
        return;
      }
      if (near(placed[placed.length - 1])) return;
      placed.push(point);
      this.draft.drawing.points = [...placed.map((p) => ({ ...p })), { ...point }];
      this.onChange("preview");
      return;
    }
    const prev = this.draft.placed[this.draft.placed.length - 1];
    if (Math.hypot(c.timeToX(prev.time) - x, c.priceToY(prev.price) - y) < CLOSE_PX) return;
    this.draft.placed.push(this.leveled(shift && this.angledNext(c, x, y) || point));
    this.draft.drawing.points = this.expand(def, this.draft.placed, c);
    if (this.draft.placed.length >= def.clicks) this.finish();
  }
  /** Moves the not-yet-placed points (live preview while hovering or dragging). `shift`: as in createAt. */
  previewAt(c, x, y, shift = false) {
    const draft = this.draft;
    const def = draft && this.registry.get(draft.drawing.type);
    if (!draft || !def) return;
    if (def.freehand) {
      const last = this.freehandLast;
      if (last && Math.hypot(x - last[0], y - last[1]) < 3) return;
      if (draft.drawing.points.length >= 4e3) return;
      this.freehandLast = [x, y];
      draft.drawing.points.push(c.pointAt(x, y));
      this.onChange("preview");
      return;
    }
    const next = shift && this.angledNext(c, x, y) || c.pointAt(x, y);
    draft.drawing.points = def.open ? [...draft.placed.map((p) => ({ ...p })), c.pointAt(x, y)] : this.expand(def, [...draft.placed, this.leveled(next)], c);
    this.onChange("preview");
  }
  /** While 수평 맞추기 holds for the drawing in progress: the point at the first one's price. */
  leveled(p) {
    const first = this.draft?.level ? this.draft.placed[0] : void 0;
    return first ? { ...p, price: first.price } : p;
  }
  /**
   * Shift on a line (TradingView's): the point under (x, y) turned to the nearest multiple of 45°
   * from `from`, on screen — level, upright or diagonal, as far along as the pointer is.
   */
  angled(c, from, x, y) {
    const ax = c.timeToX(from.time);
    const ay = c.priceToY(from.price);
    const step2 = Math.PI / 4;
    const turn = Math.round(Math.atan2(y - ay, x - ax) / step2) * step2;
    const ux = Math.round(Math.cos(turn) * 1e9) / 1e9;
    const uy = Math.round(Math.sin(turn) * 1e9) / 1e9;
    const along2 = (x - ax) * ux + (y - ay) * uy;
    if (uy === 0) return { time: c.pointAt(ax + ux * along2, ay).time, price: from.price };
    if (ux === 0) return { time: from.time, price: c.snapPrice(c.yToPrice(ay + uy * along2)) };
    const time = c.pointAt(ax + ux * along2, ay + uy * along2).time;
    return { time, price: c.snapPrice(c.yToPrice(ay + (c.timeToX(time) - ax) * (uy / ux))) };
  }
  /** The next point of the line being drawn with Shift held, or null when Shift does nothing to it. */
  angledNext(c, x, y) {
    const draft = this.draft;
    if (!draft || draft.placed.length !== 1 || !this.levelable(draft.drawing.type)) return null;
    return this.angled(c, draft.placed[0], x, y);
  }
  /** A line of two points (추세선 and the like): what 수평 맞추기 works on. */
  levelable(type) {
    const def = this.registry.get(type);
    return !!def && !def.open && !def.freehand && def.clicks === 2 && (def.group ?? def.type) === "line";
  }
  /**
   * 수평 맞추기 (TradingView's Shift on a trend line), run by whatever key the app sets: while one is
   * being drawn, its second point stays at the first one's price from now on; otherwise the selected
   * line's second point goes to its first one's price (one undo step). False: nothing to level.
   */
  level() {
    const draft = this.draft;
    if (draft) {
      if (!this.levelable(draft.drawing.type) || draft.placed.length !== 1) return false;
      draft.level = true;
      const [a2, b2] = draft.drawing.points;
      if (a2 && b2) draft.drawing.points = [a2, { ...b2, price: a2.price }];
      this.onChange("preview");
      return true;
    }
    const d = this.selected ?? (this.selectedId === null ? this.drawings.find((x) => x.id === this.lastDrawnId) : void 0);
    if (!d || d.style?.locked || !this.levelable(d.type) || d.points.length !== 2) return false;
    const [a, b] = d.points;
    if (a.price === b.price) return true;
    d.points = [a, { ...b, price: a.price }];
    this.onChange("commit");
    return true;
  }
  /** Pointer released: a drag since the first point places the next one (drag-to-draw). */
  releaseAt(c, x, y, moved, shift = false) {
    const def = this.draft && this.registry.get(this.draft.drawing.type);
    if (def?.freehand) {
      if (moved && this.draft.drawing.points.length > 1) this.finish();
      return;
    }
    if (this.draft && moved) this.createAt(c, x, y, void 0, shift);
  }
  finish() {
    const drawing = this.draft.drawing;
    this.draft = null;
    this.drawings.push(drawing);
    this.lastDrawnId = drawing.id;
    if (this.keepTool || this.registry.get(drawing.type)?.keepArmed) {
      this.onChange("commit");
    } else {
      this.selectedId = drawing.id;
      this.tool = null;
      this.onChange("tool");
      this.onChange("commit");
    }
    if (this.registry.get(drawing.type)?.text && !drawing.style?.text) {
      this.textEditId = drawing.id;
      this.onChange("text");
    }
  }
  /** Whether a drawing's text can be typed in place (a text tool, not locked). */
  textEditable(id) {
    const d = this.drawings.find((x) => x.id === id);
    return !!d && !d.style?.locked && !!this.registry.get(d.type)?.text;
  }
  // ── Editing ───────────────────────────────────────────────────────
  /** Where a text drawing asks its field to go (DrawingDefinition.textField), or null. */
  textField(c, id) {
    const d = this.drawings.find((x) => x.id === id);
    const def = d && this.registry.get(d.type);
    return (d && def?.textField?.(this.geometry(c, d), d)) ?? null;
  }
  geometry(c, d) {
    return { coords: c, points: d.points.map((p) => [c.timeToX(p.time), c.priceToY(p.price)]) };
  }
  handles(c, d) {
    const def = this.registry.get(d.type);
    const g = this.geometry(c, d);
    return def?.handles ? def.handles(g, d) : def?.freehand ? [] : g.points;
  }
  /** The drawing (or the selected one's handle) at (x, y) on `pane`, in that pane's pixels. */
  hitTest(c, x, y, tolerance, pane = "main") {
    const selected = this.selected;
    if (selected && this.registry.has(selected.type) && this.paneOf(selected) === pane) {
      const def = this.registry.get(selected.type);
      if (def.gripAt) {
        const grip = selected.style?.locked ? null : def.gripAt(this.geometry(c, selected), selected, x, y, tolerance);
        if (grip) return { kind: "drawing", id: selected.id, ...grip };
      }
      const handle = def.gripAt ? -1 : this.handles(c, selected).findIndex(([px, py]) => Math.hypot(px - x, py - y) <= HANDLE_RADIUS + tolerance);
      if (handle >= 0) return { kind: "drawing", id: selected.id, part: handle };
    }
    if (this.hiddenAll) return null;
    for (let i = this.drawings.length - 1; i >= 0; i--) {
      const d = this.drawings[i];
      if (d.style?.hidden || !shownOnInterval(d.style?.intervals, this.resolution) || this.paneOf(d) !== pane) continue;
      const def = this.registry.get(d.type);
      if (def && def.distance(this.geometry(c, d), x, y, d) <= tolerance) return { kind: "drawing", id: d.id, part: "body" };
    }
    return null;
  }
  /** The mouse is over this part of a drawing (null: none). True: it shows differently now. */
  hover(over) {
    const was = this.gripOf(this.selected);
    this.hovered = over && { id: over.id, part: over.part };
    return this.gripOf(this.selected) !== was;
  }
  /** What a press on the selected drawing would take hold of, or the drag has. */
  gripOf(d) {
    if (!d || d.id !== this.selectedId || d.style?.locked) return null;
    const on = this.drag ?? this.hovered;
    return on?.id === d.id ? on.part : null;
  }
  /** `at`: where the part gripped is, when it isn't right under the pointer (ObjectHit.at). */
  beginDrag(c, id, part, x, y, at = [x, y]) {
    const d = this.drawings.find((x2) => x2.id === id);
    if (!d) return;
    this.select(id);
    if (d.style?.locked) return;
    this.drag = { id, part, x, y, off: [x - at[0], y - at[1]], origin: this.geometry(c, d).points, start: d.points.map((p) => ({ ...p })) };
  }
  /**
   * `shift` (TradingView's): a line's end stays at a multiple of 45° from its other end; a drawing
   * moved whole goes only sideways or only up and down from where it started, whichever is further.
   */
  dragTo(c, x, y, shift = false) {
    const drag = this.drag;
    const d = drag && this.drawings.find((x2) => x2.id === drag.id);
    if (!drag || !d) return;
    if (typeof drag.part === "number") {
      x -= drag.off[0];
      y -= drag.off[1];
      const def = this.registry.get(d.type);
      const options = def?.dragHandle?.(this.geometry(c, d), d, drag.part, x, y);
      if (options) {
        d.style = { ...d.style, options: { ...d.style?.options, ...options } };
        this.onChange("preview");
        return;
      }
      const other = d.points[1 - drag.part];
      d.points[drag.part] = shift && other && d.points.length === 2 && this.levelable(d.type) ? this.angled(c, other, x, y) : c.pointAt(x, y);
      if (def?.constrain) d.points = def.constrain(d.points, drag.part);
    } else {
      let dx = x - drag.x;
      const dy = y - drag.y;
      const sideways = shift && Math.abs(dx) >= Math.abs(dy);
      if (sideways) {
        d.points = drag.origin.map(([ox, oy], i) => ({ time: c.pointAt(ox + dx, oy).time, price: drag.start[i]?.price ?? c.yToPrice(oy) }));
        this.onChange("preview");
        return;
      }
      if (shift) dx = 0;
      let ref = 0;
      let nearest = Infinity;
      drag.origin.forEach(([ox, oy], i) => {
        const dist2 = (ox - drag.x) ** 2 + (oy - drag.y) ** 2;
        if (dist2 < nearest) nearest = dist2, ref = i;
      });
      const [rx, ry] = drag.origin[ref] ?? [drag.x, drag.y];
      const snapped = c.pointAt(rx + dx, ry + dy);
      const lift = c.priceToY(snapped.price) - (ry + dy);
      d.points = drag.origin.map(([ox, oy], i) => i === ref ? snapped : { time: c.pointAt(ox + dx, oy + dy).time, price: c.snapPrice(c.yToPrice(oy + dy + lift)) });
      if (shift) d.points = d.points.map((p, i) => ({ ...p, time: drag.start[i]?.time ?? p.time }));
    }
    this.onChange("preview");
  }
  endDrag(moved) {
    if (this.drag && moved) this.onChange("commit");
    this.drag = null;
  }
  // ── Rendering ─────────────────────────────────────────────────────
  /** On this chart, but on another pane than `pane`. */
  awayOn(d, pane) {
    const home = d === this.draft?.drawing ? this.draftPane : this.paneOf(d);
    return home !== null && home !== pane;
  }
  /** Some drawing shown goes across every pane (a vertical line): each pane draws its part. */
  get acrossAny() {
    if (this.hiddenAll) return false;
    const list = this.draft ? [...this.drawings, this.draft.drawing] : this.drawings;
    return list.some((d) => !d.style?.hidden && !!this.registry.get(d.type)?.acrossPanes?.(d));
  }
  /** Bar index ranges (both ends included) that drawings shown on the price pane draw their own way. */
  replacedBars(barIndexAt) {
    if (this.hiddenAll) return [];
    const out = [];
    const all = this.draft && this.draftPane === "main" ? [...this.drawings, this.draft.drawing] : this.drawings;
    for (const d of all) {
      const span2 = this.registry.get(d.type)?.replacesBars?.(d);
      if (!span2 || d.style?.hidden || !shownOnInterval(d.style?.intervals, this.resolution) || d !== this.draft?.drawing && this.paneOf(d) !== "main") continue;
      const to = barIndexAt(Math.max(span2.from, span2.to));
      if (to >= 0) out.push([Math.max(0, barIndexAt(Math.min(span2.from, span2.to))), to]);
    }
    return out;
  }
  /** Draws the drawings on `pane` (rc.coords is that pane's, pixels from its top). */
  render(rc, badges, bars = [], barIndexAt = () => -1, timeBadges = [], pane = "main") {
    const shown = this.hiddenAll ? [] : this.drawings.filter((d) => !d.style?.hidden && shownOnInterval(d.style?.intervals, this.resolution) && this.paneOf(d) === pane);
    const own = this.draft && this.draftPane === pane ? [...shown, this.draft.drawing] : shown;
    const visiting = new Set(
      this.hiddenAll ? [] : [...this.drawings, ...this.draft && this.draftPane !== pane ? [this.draft.drawing] : []].filter(
        (d) => !d.style?.hidden && shownOnInterval(d.style?.intervals, this.resolution) && this.awayOn(d, pane) && !!this.registry.get(d.type)?.acrossPanes?.(d)
      )
    );
    const all = [...visiting, ...own];
    const c = rc.coords;
    for (const d of all) {
      const def = this.registry.get(d.type);
      if (!def) continue;
      const guest = visiting.has(d);
      const color = d.color ?? rc.palette.accent;
      const style = d.style ?? {};
      rc.painter.ctx.save();
      try {
        def.render(d, {
          ...this.geometry(c, d),
          painter: rc.painter,
          palette: rc.palette,
          color,
          style,
          colorOf: (key) => style.colors?.[key] ?? d.color ?? def.colors?.find((c2) => c2.key === key)?.color ?? color,
          width: (fallback) => Math.min(8, Math.max(0.5, style.width ?? fallback)),
          dash: (fallback = []) => style.dash ? DASHES[style.dash] : [...fallback],
          levels: () => drawingLevels(def, d, color).filter((l) => l.on).map(({ value, color: c2, text }) => ({ value, color: c2, text })),
          option: (key) => drawingOption(def, d, key),
          bars,
          barIndexAt,
          selected: !guest && d.id === this.selectedId && !style.locked,
          grip: guest ? null : this.gripOf(d),
          badge: (y, text, bg, fg = "#FFFFFF") => void (guest || badges.push({ y, text, bg, fg })),
          timeBadge: (x, time, bg, fg = "#FFFFFF") => void (guest || timeBadges.push({ x, time, bg, fg }))
        });
      } finally {
        rc.painter.ctx.restore();
      }
      if (guest) continue;
      if (!def.text && style.text) {
        rc.painter.ctx.save();
        try {
          const at = this.geometry(c, d).points;
          const pts = def.note === "line" && at.length === 1 ? [[0, at[0][1]], [c.plotWidth, at[0][1]]] : at;
          drawNote(rc.painter, pts, style, style.textColor ?? color, def.note ?? "box");
        } finally {
          rc.painter.ctx.restore();
        }
      }
      if (d.id === this.selectedId && !style.locked || d === this.draft?.drawing) {
        for (const [px, py] of this.handles(c, d)) rc.painter.circle(px, py, HANDLE_RADIUS, rc.palette.background, color);
      }
    }
  }
};
function drawNote(p, points, style, color, mode) {
  const text = style.text?.trim();
  if (!text || !points.length) return;
  const ctx = p.ctx;
  const size = Math.min(72, Math.max(6, style.fontSize ?? 14));
  if (typeof ctx?.fillText !== "function") return;
  const family = String(ctx.font ?? "").replace(/^.*?\d+(\.\d+)?px\s*/, "") || "sans-serif";
  ctx.font = `${style.italic ? "italic " : ""}${style.bold ? "bold " : ""}${size}px ${family}`;
  ctx.fillStyle = color;
  const lines = text.split("\n");
  const lineHeight = size * 1.25;
  const h = style.textH ?? "center";
  const v = style.textV ?? (mode === "line" ? "top" : "middle");
  const align = h;
  const gap = 4;
  const drawLines = (x2, y2) => {
    const total2 = lines.length * lineHeight;
    const start = v === "top" ? y2 - total2 : v === "middle" ? y2 - total2 / 2 : y2;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    lines.forEach((line2, i) => ctx.fillText(line2, x2, start + lineHeight * (i + 0.5)));
  };
  if (mode === "line") {
    let [a, b] = points.length >= 2 ? [points[0], points[1]] : [points[0], [points[0][0] + 1, points[0][1]]];
    if (b[0] < a[0]) [a, b] = [b, a];
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const along2 = points.length < 2 ? 0 : h === "left" ? 0 : h === "right" ? len : len / 2;
    ctx.translate(a[0], a[1]);
    ctx.rotate(angle);
    drawLines(along2 + (h === "left" ? gap : h === "right" ? -gap : 0), v === "top" ? -gap : v === "bottom" ? gap : 0);
    return;
  }
  const xs = points.map((q) => q[0]);
  const ys = points.map((q) => q[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const x = h === "left" ? x0 + gap : h === "right" ? x1 - gap : (x0 + x1) / 2;
  const total = lines.length * lineHeight;
  const y = v === "top" ? y0 + gap + total : v === "bottom" ? y1 - gap - total : (y0 + y1) / 2;
  drawLines(x, v === "top" ? y : v === "bottom" ? y : y);
}

// src/render/painter.ts
var Painter = class _Painter {
  constructor(ctx, dpr) {
    this.ctx = ctx;
    this.dpr = dpr;
  }
  ctx;
  dpr;
  /** Thickness of a "1px" hairline: one whole device pixel (or more on high-DPR screens). */
  get hairline() {
    return Math.max(1, Math.floor(this.dpr)) / this.dpr;
  }
  snap(v) {
    return Math.floor(v * this.dpr) / this.dpr;
  }
  hLine(y, x1, x2, color, dash) {
    const { ctx } = this;
    const y0 = this.snap(y);
    const t = this.hairline;
    ctx.fillStyle = color;
    if (!dash) {
      ctx.fillRect(x1, y0, x2 - x1, t);
      return;
    }
    const [on, off] = dash;
    for (let x = x1; x < x2; x += on + off) ctx.fillRect(this.snap(x), y0, Math.min(on, x2 - x), t);
  }
  /** `width`: in hairlines (2 → twice as thick, centred on x). */
  vLine(x, y1, y2, color, dash, width = 1) {
    const { ctx } = this;
    const t = this.hairline * Math.max(1, Math.round(width));
    const x0 = this.snap(x - (t - this.hairline) / 2);
    ctx.fillStyle = color;
    if (!dash) {
      ctx.fillRect(x0, y1, t, y2 - y1);
      return;
    }
    const [on, off] = dash;
    for (let y = y1; y < y2; y += on + off) ctx.fillRect(x0, this.snap(y), t, Math.min(on, y2 - y));
  }
  text(str, x, y, color, align = "left", baseline = "middle") {
    const { ctx } = this;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    if (baseline === "middle") {
      ctx.textBaseline = "alphabetic";
      ctx.fillText(str, x, y + this.digitMiddle());
      return;
    }
    ctx.textBaseline = baseline;
    ctx.fillText(str, x, y);
  }
  static digitMiddles = /* @__PURE__ */ new Map();
  /** A web font finished loading: metrics measured with the fallback font are wrong now. */
  static forgetFontMetrics() {
    _Painter.digitMiddles.clear();
  }
  /** From the middle of the digits' height down to the alphabetic baseline, for the current font. */
  digitMiddle() {
    const { ctx } = this;
    const cached = _Painter.digitMiddles.get(ctx.font);
    if (cached !== void 0) return cached;
    const m = ctx.measureText("0123456789");
    const up = m.actualBoundingBoxAscent;
    const down = m.actualBoundingBoxDescent;
    const value = Number.isFinite(up) && up > 0 ? (up - (Number.isFinite(down) ? down : 0)) / 2 : parseFloat(/(\d+(?:\.\d+)?)px/.exec(ctx.font)?.[1] ?? "12") * 0.35;
    _Painter.digitMiddles.set(ctx.font, value);
    return value;
  }
  roundRect(x, y, w, h, r, color) {
    const { ctx } = this;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(this.snap(x), this.snap(y), this.snap(w), this.snap(h), r);
    ctx.fill();
  }
  measure(str) {
    return this.ctx.measureText(str).width;
  }
  /** Anti-aliased line for arbitrary angles (trendlines). */
  line(x1, y1, x2, y2, color, width = 1, dash) {
    const { ctx } = this;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  circle(x, y, r, fill, stroke, strokeWidth = 1.5) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = strokeWidth;
      ctx.stroke();
    }
  }
  /**
   * A row of joined label segments ("pill") centered vertically on `y`.
   * Returns each segment's rect for hit testing (e.g. an order's cancel button).
   */
  /** Width `pill` will take for these segments. */
  pillWidth(segments) {
    return segments.reduce((w, seg) => w + segWidth(seg, this.measure(seg.text)), 0);
  }
  pill(segments, x, y, height = 20, radius = 4) {
    const { ctx } = this;
    const rects = [];
    let cx = x;
    const top = y - height / 2;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    segments.forEach((seg, i) => {
      const w = segWidth(seg, this.measure(seg.text));
      const r = [i === 0 ? radius : 0, i === segments.length - 1 ? radius : 0];
      ctx.fillStyle = seg.bg;
      ctx.beginPath();
      ctx.roundRect(cx, top, w, height, [r[0], r[1], r[1], r[0]]);
      ctx.fill();
      if (seg.border) {
        ctx.strokeStyle = seg.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, top + 0.5, w - 1, height - 1, [r[0], r[1], r[1], r[0]]);
        ctx.stroke();
      }
      ctx.fillStyle = seg.fg;
      let tx = cx + (seg.padding ?? 8);
      if (seg.icon) {
        drawIcon(ctx, seg.icon, tx, y, seg.fg);
        tx += ICON_W + (seg.text ? ICON_GAP : 0);
      }
      if (seg.text) ctx.fillText(seg.text, tx, y);
      if (seg.chevron) {
        const mx = cx + w - (seg.padding ?? 8) - CHEVRON_W / 2;
        ctx.strokeStyle = seg.fg;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(mx - 3.5, y - 1.5);
        ctx.lineTo(mx, y + 2);
        ctx.lineTo(mx + 3.5, y - 1.5);
        ctx.stroke();
      }
      rects.push({ x: cx, y: top, w, h: height });
      cx += w;
    });
    return rects;
  }
};
var ICON_W = 12;
var ICON_GAP = 4;
function drawIcon(ctx, icon, x, y, color) {
  if (icon !== "swap") return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x + 0.5, y - 2.5);
  ctx.lineTo(x + ICON_W - 0.5, y - 2.5);
  ctx.moveTo(x + ICON_W - 3.5, y - 5.5);
  ctx.lineTo(x + ICON_W - 0.5, y - 2.5);
  ctx.lineTo(x + ICON_W - 3.5, y + 0.5);
  ctx.moveTo(x + ICON_W - 0.5, y + 2.5);
  ctx.lineTo(x + 0.5, y + 2.5);
  ctx.moveTo(x + 3.5, y - 0.5);
  ctx.lineTo(x + 0.5, y + 2.5);
  ctx.lineTo(x + 3.5, y + 5.5);
  ctx.stroke();
  ctx.restore();
}
var CHEVRON_W = 13;
var segWidth = (seg, textWidth) => Math.ceil(textWidth) + (seg.padding ?? 8) * 2 + (seg.chevron ? CHEVRON_W : 0) + (seg.icon ? ICON_W + (seg.text ? ICON_GAP : 0) : 0);
var inRect = (r, x, y, pad = 0) => x >= r.x - pad && x <= r.x + r.w + pad && y >= r.y - pad && y <= r.y + r.h + pad;

// src/objects/trading.ts
function positionPnlText(pos, last, formatPriceOf, format = "both") {
  const dir = pos.side === "long" ? 1 : -1;
  const pnl = (last - pos.price) * pos.quantity * dir;
  const pct = pos.price ? (last - pos.price) / pos.price * 100 * dir : 0;
  const amount = pos.pnlPrecision === void 0 ? formatPriceOf(pnl) : formatPrice(pnl, pos.pnlPrecision);
  const sign = pnl > 0 && Number(amount.replace(/,/g, "")) !== 0 ? "+" : "";
  const pctSign = pct > 0 && Number(pct.toFixed(2)) !== 0 ? "+" : "";
  const percent = `${pctSign}${pct.toFixed(2)}%`;
  const text = format === "amount" ? `${sign}${amount}` : format === "percent" ? percent : `${sign}${amount} (${percent})`;
  return { text, pnl };
}
var LABEL_PARTS = ["actions", "pulls", "label"];
function labelOrder(order) {
  const known = (order ?? []).filter((p, i, all) => LABEL_PARTS.includes(p) && all.indexOf(p) === i);
  for (const part of LABEL_PARTS) if (!known.includes(part)) known.splice(Math.min(LABEL_PARTS.indexOf(part), known.length), 0, part);
  return known;
}
var DEFAULT_TRADING_LABEL_OPTIONS = {
  side: true,
  price: false,
  kind: true,
  quantity: true,
  size: "quantity",
  pnl: true,
  pnlFormat: "both",
  buttons: true,
  align: "left",
  fullWidth: true,
  compact: false,
  marker: "letter",
  markerSize: "normal",
  order: LABEL_PARTS
};
var MARK_R = { small: 6.5, normal: 8, large: 10 };
var markGap = (r) => r + 10;
var LABEL_X = 12;
var LABEL_RIGHT = 32;
var LABEL_HEIGHT = 20;
var LABEL_STACK_GAP = 2;
var STEM_INSET = 10;
var TAB_GAP = 3;
function mixColor(a, b, t) {
  const rgb = (c) => {
    const m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(c);
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
    let h = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c)?.[1];
    if (!h) return null;
    if (h.length === 3) h = [...h].map((ch) => ch + ch).join("");
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  };
  const x = rgb(a);
  const y = rgb(b);
  if (!x || !y) return a;
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
var ACTION_GAP = 4;
var ORDER_DASH = [6, 4];
var ALERT_DASH = [2, 3];
function stackLabels(items, step2, min, max) {
  const order = items.map((_, i) => i).sort((a, b) => items[a].y - items[b].y || Number(!!items[a].fixed) - Number(!!items[b].fixed) || a - b);
  const clusters = [];
  const settle = (cl) => {
    const fixed = cl.idx.map((i, k) => ({ i, k })).filter(({ i }) => items[i].fixed);
    const by = fixed.length ? fixed : cl.idx.map((i, k) => ({ i, k }));
    const top = by.reduce((sum, { i, k }) => sum + items[i].y - k * step2, 0) / by.length;
    const span2 = (cl.idx.length - 1) * step2;
    cl.top = max - min >= span2 ? Math.min(Math.max(top, min), max - span2) : top;
  };
  for (const i of order) {
    clusters.push({ idx: [i], top: items[i].y });
    settle(clusters[clusters.length - 1]);
    while (clusters.length > 1) {
      const a = clusters[clusters.length - 2];
      const b = clusters[clusters.length - 1];
      if (a.top + a.idx.length * step2 <= b.top + 1e-9) break;
      clusters.pop();
      a.idx.push(...b.idx);
      settle(a);
    }
  }
  const out = new Array(items.length);
  for (const cl of clusters) cl.idx.forEach((i, k) => out[i] = cl.top + k * step2);
  return out;
}
var TradingLayer = class {
  constructor(onChange) {
    this.onChange = onChange;
  }
  onChange;
  positions = /* @__PURE__ */ new Map();
  /** Order lines and alert lines (same dragging and × behavior). */
  orders = /* @__PURE__ */ new Map();
  executions = [];
  labelRects = /* @__PURE__ */ new Map();
  /**
   * The labels of the last render, drawn by renderLabels — after everything else in the pane (the
   * last-price line, other lines, drawings), so nothing runs across a label or its ×.
   */
  pendingLabels = [];
  drag = null;
  /** The label buttons of the last render, by line. */
  actionRects = /* @__PURE__ */ new Map();
  buttonRects = /* @__PURE__ */ new Map();
  plotWidth = 0;
  /** The pull tabs of the last render, by line. */
  pullRects = /* @__PURE__ */ new Map();
  /** A tab being pulled: from which line, and where to now. */
  pull = null;
  groups = [];
  labelOptions = { ...DEFAULT_TRADING_LABEL_OPTIONS };
  get labelSettings() {
    return { ...this.labelOptions };
  }
  setLabelOptions(patch) {
    this.labelOptions = { ...this.labelOptions, ...patch };
    this.onChange();
  }
  addPosition(options) {
    const id = newId("pos");
    this.positions.set(id, { ...options });
    this.onChange();
    return this.handle(id, this.positions);
  }
  addOrder(options) {
    const id = newId("ord");
    this.orders.set(id, { ...options });
    this.onChange();
    return this.handle(id, this.orders);
  }
  addAlert(options) {
    const id = newId("alert");
    this.orders.set(id, { ...options, quantity: 0, side: "buy", alert: true });
    this.onChange();
    return this.handle(id, this.orders);
  }
  setExecutions(markers) {
    this.executions = markers.slice();
    this.onChange();
  }
  handle(id, map) {
    return {
      id,
      update: (patch) => {
        const current = map.get(id);
        if (!current) return;
        map.set(id, { ...current, ...patch });
        this.onChange();
      },
      remove: () => {
        if (map.delete(id)) this.onChange();
      }
    };
  }
  get executionList() {
    return this.executions;
  }
  executionGroup(key) {
    return this.groups.find((g) => g.key === key);
  }
  /** The labels of the last render, over everything else drawn in the pane (call last, clipped to it). */
  renderLabels() {
    for (const draw of this.pendingLabels) draw();
    this.pendingLabels = [];
  }
  // ── Interaction ───────────────────────────────────────────────────
  /**
   * What's under the pointer, the most exact first: an × anywhere, then a label, then an execution
   * marker, then the nearest line (an order's before an alert's at the same distance) — so a line
   * running near a label never takes the click meant for that label's ×.
   */
  hitTest(priceToY, x, y, tolerance) {
    const pad = tolerance / 2;
    for (const [id, rects] of this.labelRects) {
      if (rects.cancel && inRect(rects.cancel, x, y, pad)) return { kind: "order", id, part: "cancel" };
    }
    for (const [id, rects] of this.actionRects) {
      const index = rects.findIndex((r) => inRect(r, x, y, pad / 2));
      if (index >= 0) return { kind: "action", id, index };
    }
    for (const [id, rects] of this.pullRects) {
      const index = rects.findIndex((r) => inRect(r, x, y, pad / 2));
      if (index >= 0) return { kind: "pull", id, index };
    }
    for (const exact of [true, false]) {
      for (const [id, order] of this.orders) {
        const rects = this.labelRects.get(id);
        if (order.onMove && rects && inRect(rects.label, x, y, exact ? 0 : pad)) return { kind: "order", id, part: "line" };
      }
    }
    const reach = MARK_R[this.labelOptions.markerSize] + 1 + pad;
    for (const g of this.groups) {
      if (Math.abs(g.x - x) <= reach && Math.abs(g.y - y) <= reach) return { kind: "execution", key: g.key };
    }
    let best = null;
    for (const [id, order] of this.orders) {
      if (!order.onMove) continue;
      const d = Math.abs(y - priceToY(this.drag?.id === id ? this.drag.price : order.price)) + (order.alert ? 0.5 : 0);
      if (d <= tolerance + 0.5 && (!best || d < best.d)) best = { id, d };
    }
    return best ? { kind: "order", id: best.id, part: "line" } : null;
  }
  beginDrag(id) {
    const order = this.orders.get(id);
    if (order?.onMove) this.drag = { id, price: order.price };
  }
  /** `x`: the pointer across the plot — a label that follows it (`onLabelMove`) goes there too. */
  dragTo(price, x) {
    if (!this.drag) return;
    const order = this.orders.get(this.drag.id);
    this.drag.price = order?.clamp ? order.clamp(price) : price;
    if (x !== void 0 && order?.onLabelMove) this.drag.x = x;
    this.onChange();
  }
  /** Drops a drag without moving anything (a press that turned out to be a click). */
  cancelDrag() {
    if (!this.drag) return;
    this.drag = null;
    this.onChange();
  }
  endDrag() {
    const drag = this.drag;
    this.drag = null;
    const order = drag && this.orders.get(drag.id);
    if (drag && order?.onLabelMove && drag.x !== void 0 && this.plotWidth > 0) {
      const at = Math.max(0, Math.min(1, drag.x / this.plotWidth));
      order.labelAt = at;
      order.onLabelMove(at);
    }
    if (!drag || !order || drag.price === order.price) {
      this.onChange();
      return;
    }
    const previous = order.price;
    order.price = drag.price;
    this.onChange();
    const revert = () => {
      const current = this.orders.get(drag.id);
      if (current && current.price === drag.price) {
        current.price = previous;
        this.onChange();
      }
    };
    try {
      Promise.resolve(order.onMove?.(drag.price)).then((ok) => ok === false && revert(), revert);
    } catch {
      revert();
    }
  }
  tabsOf(id) {
    return (this.positions.get(id) ?? this.orders.get(id))?.pulls;
  }
  beginPull(id, index) {
    const line2 = this.positions.get(id) ?? this.orders.get(id);
    if (line2?.pulls?.[index]) this.pull = { id, index, price: line2.price };
  }
  pullTo(price, x) {
    if (!this.pull) return;
    const clamp2 = this.tabsOf(this.pull.id)?.[this.pull.index]?.clamp;
    this.pull.price = clamp2 ? clamp2(price) : price;
    if (x !== void 0) this.pull.x = x;
    this.onChange();
  }
  /** Let go: the tab's `onPull` gets the price, if it moved off its line. */
  endPull(moved) {
    const pull = this.pull;
    this.pull = null;
    this.onChange();
    if (!pull || !moved) return;
    const line2 = this.positions.get(pull.id) ?? this.orders.get(pull.id);
    const at = pull.x !== void 0 && this.plotWidth > 0 ? Math.max(0, Math.min(1, pull.x / this.plotWidth)) : 1;
    if (line2 && line2.price !== pull.price) this.tabsOf(pull.id)?.[pull.index]?.onPull(pull.price, at);
  }
  /** A label button clicked: `toClient` turns its rect into page coordinates. */
  action(id, index, toClient) {
    const rect = this.buttonRects.get(id)?.[index];
    const button = (this.orders.get(id) ?? this.positions.get(id))?.actions?.[index];
    if (rect && button) button.onClick(toClient(rect));
  }
  /** The × on a label: cancels an order or alert, closes a position. */
  cancel(id) {
    const order = this.orders.get(id);
    if (order) order.onCancel?.();
    else this.positions.get(id)?.onClose?.();
  }
  // ── Rendering ─────────────────────────────────────────────────────
  render({ painter: p, coords: c, palette }, bars, barIndexAt, indexToX, labels, badges) {
    this.labelRects.clear();
    this.pullRects.clear();
    this.actionRects.clear();
    this.buttonRects.clear();
    this.plotWidth = c.plotWidth;
    this.pendingLabels = [];
    const last = bars[bars.length - 1];
    const visible = (y) => y >= 0 && y <= c.height;
    const markR = MARK_R[this.labelOptions.markerSize];
    const triangle = this.labelOptions.marker === "triangle";
    const gap = triangle ? 10 * (markR / MARK_R.normal) : markGap(markR);
    const byKey = /* @__PURE__ */ new Map();
    for (const e of this.executions) {
      const index = barIndexAt(e.time);
      const bar2 = bars[index];
      if (!bar2) continue;
      const liquidation = e.kind === "liquidation";
      const key = `${bar2.time}:${liquidation ? "liq" : e.side}`;
      let g = byKey.get(key);
      if (!g) {
        const buy = e.side === "buy";
        g = {
          key,
          side: e.side,
          kind: liquidation ? "liquidation" : "fill",
          count: 0,
          quantity: 0,
          averagePrice: 0,
          time: e.time,
          x: indexToX(index),
          y: liquidation ? c.priceToY(e.price) : buy ? c.priceToY(bar2.low) + gap : c.priceToY(bar2.high) - gap,
          edge: liquidation ? 0 : buy ? c.priceToY(bar2.low) + 2 : c.priceToY(bar2.high) - 2,
          weighted: 0,
          weight: 0
        };
        byKey.set(key, g);
      }
      const q = e.quantity ?? 1;
      g.count++;
      g.quantity += e.quantity ?? 0;
      g.weighted += e.price * q;
      g.weight += q;
      g.time = Math.min(g.time, e.time);
    }
    this.groups = [...byKey.values()].map(({ weighted, weight, ...g }) => ({ ...g, averagePrice: weighted / weight }));
    const { ctx } = p;
    for (const g of this.groups) {
      if (g.x < -10 || g.x > c.plotWidth + 10) continue;
      if (g.kind === "liquidation") {
        ctx.beginPath();
        ctx.arc(g.x, g.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = palette.down;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(g.x + 1.5, g.y - 5.5);
        ctx.lineTo(g.x - 3.5, g.y + 1);
        ctx.lineTo(g.x - 0.2, g.y + 1);
        ctx.lineTo(g.x - 1.5, g.y + 5.5);
        ctx.lineTo(g.x + 3.5, g.y - 1);
        ctx.lineTo(g.x + 0.2, g.y - 1);
        ctx.closePath();
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        continue;
      }
      const buy = g.side === "buy";
      const color = buy ? palette.up : palette.down;
      if (triangle) {
        const k = markR / MARK_R.normal;
        ctx.beginPath();
        ctx.moveTo(g.x, buy ? g.y - 5 * k : g.y + 5 * k);
        ctx.lineTo(g.x - 5 * k, buy ? g.y + 4 * k : g.y - 4 * k);
        ctx.lineTo(g.x + 5 * k, buy ? g.y + 4 * k : g.y - 4 * k);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (g.count > 1) p.text(String(g.count), g.x + 7 * k, g.y, color, "left", "middle");
        continue;
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(g.x, g.edge);
      ctx.lineTo(g.x, buy ? g.y - markR : g.y + markR);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(g.x, g.y, markR, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = palette.background;
      ctx.stroke();
      if (this.labelOptions.marker === "arrow") {
        const a = markR * 0.44;
        ctx.beginPath();
        ctx.moveTo(g.x, buy ? g.y - a : g.y + a);
        ctx.lineTo(g.x - a, buy ? g.y + a * 0.7 : g.y - a * 0.7);
        ctx.lineTo(g.x + a, buy ? g.y + a * 0.7 : g.y - a * 0.7);
        ctx.closePath();
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
      } else {
        const font2 = ctx.font;
        ctx.font = `700 ${Math.round(markR * 1.25)}px ${font2.replace(/^.*?\d+(\.\d+)?px\s*/, "") || "sans-serif"}`;
        const letter = buy ? "B" : "S";
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        const m = ctx.measureText(letter);
        ctx.fillStyle = "#FFFFFF";
        if (Number.isFinite(m.actualBoundingBoxAscent) && m.actualBoundingBoxAscent > 0) {
          const left = m.actualBoundingBoxLeft;
          const right = m.actualBoundingBoxRight;
          ctx.fillText(letter, g.x - (right - left) / 2, g.y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
        } else {
          p.text(letter, g.x, g.y, "#FFFFFF", "center", "middle");
        }
        ctx.font = font2;
      }
      if (g.count > 1) p.text(String(g.count), g.x + markR + 4, g.y, color, "left", "middle");
    }
    const opts = this.labelOptions;
    const partOrder = labelOrder(opts.order);
    const sizeText = (quantity, price, precision) => opts.size === "value" ? formatPrice(quantity * price, precision ?? 2) : String(quantity);
    const lines = [];
    for (const [posId, pos] of this.positions) {
      const y = c.priceToY(pos.price);
      badges.push({ y, text: c.formatPrice(pos.price), bg: palette.text, fg: palette.background });
      if (!visible(y)) continue;
      const main = [
        opts.side ? pos.label ?? labels.position : "",
        opts.price && !opts.compact ? c.formatPrice(pos.price) : "",
        opts.quantity ? sizeText(pos.quantity, last?.close ?? pos.price, pos.pnlPrecision) : ""
      ].filter(Boolean).join(opts.compact ? " " : " \xB7 ");
      const segments = [];
      const actions = [];
      const joins = [];
      let tabAt = 0;
      for (const part of partOrder) {
        if (part === "pulls") tabAt = segments.length;
        else if (part === "actions") {
          if (!opts.buttons) continue;
          for (const a of pos.actions ?? []) {
            if (a.attach && actions.length) joins.push(segments.length);
            actions.push(segments.length);
            const tone = a.tone ? a.tone === "up" ? palette.up : palette.down : palette.text;
            const fg = a.tone ? "#FFFFFF" : palette.background;
            segments.push({ text: a.text, bg: tone, fg, padding: a.text ? 10 : a.icon ? 7 : 5, ...a.chevron ? { chevron: true } : {}, ...a.icon ? { icon: a.icon } : {} });
          }
        } else {
          if (main) segments.push({ text: main, bg: palette.text, fg: palette.background });
          if (last && opts.pnl) {
            const { text, pnl } = positionPnlText(pos, last.close, c.formatPrice, opts.pnlFormat);
            segments.push({ text, bg: pnl >= 0 ? palette.up : palette.down, fg: "#FFFFFF" });
          }
        }
      }
      const closable = !!pos.onClose && opts.buttons;
      if (closable) segments.push({ text: "\xD7", bg: palette.text, fg: palette.background, padding: 7 });
      lines.push({
        y,
        color: palette.text,
        segments,
        fixed: true,
        id: posId,
        cancellable: closable,
        ...pos.pulls?.length ? { pulls: pos.pulls, tabAt } : {},
        ...actions.length ? { actions } : {},
        ...joins.length ? { joins } : {}
      });
    }
    for (const [id, order] of this.orders) {
      const price = this.drag?.id === id ? this.drag.price : order.price;
      const y = c.priceToY(price);
      const color = order.tone ? order.tone === "up" ? palette.up : palette.down : order.alert ? palette.textSecondary : order.side === "buy" ? palette.up : palette.down;
      if (order.zoneTo !== void 0 && !order.alert) {
        const zy = c.priceToY(order.zoneTo);
        const g = p.ctx.createLinearGradient(0, y, 0, zy);
        g.addColorStop(0, withAlpha(color, 0.16));
        g.addColorStop(1, withAlpha(color, 0.02));
        p.ctx.save();
        p.ctx.fillStyle = g;
        p.ctx.fillRect(0, Math.min(y, zy), c.plotWidth, Math.abs(zy - y));
        p.ctx.restore();
      }
      badges.push({ y, text: c.formatPrice(price), bg: color, fg: "#FFFFFF" });
      if (!visible(y)) continue;
      const direction = order.side === "buy" ? labels.buy : labels.sell;
      const kind = opts.kind ? (opts.compact ? order.shortLabel : void 0) ?? order.label : void 0;
      const main = (order.alert ? [order.label ?? labels.alert, opts.price && !opts.compact ? c.formatPrice(price) : ""] : opts.compact ? [kind || (opts.side ? direction : ""), opts.quantity && order.quantity ? sizeText(order.quantity, price, order.closes?.pnlPrecision) : ""] : [opts.side ? direction : "", kind, opts.price ? c.formatPrice(price) : "", opts.quantity && order.quantity ? sizeText(order.quantity, price, order.closes?.pnlPrecision) : ""]).filter(Boolean).join(" ");
      const cancellable = !!order.onCancel && opts.buttons;
      const bare = !main && order.label === "" && !!order.actions?.length;
      const segments = bare ? [] : [{ text: main || c.formatPrice(price), bg: color, fg: "#FFFFFF" }];
      if (order.closes && opts.pnl && !order.alert && order.quantity) {
        const { text, pnl } = positionPnlText(
          {
            price: order.closes.entryPrice,
            quantity: order.quantity,
            side: order.closes.side,
            ...order.closes.pnlPrecision === void 0 ? {} : { pnlPrecision: order.closes.pnlPrecision }
          },
          price,
          c.formatPrice,
          opts.pnlFormat
        );
        segments.push({ text, bg: pnl >= 0 ? palette.up : palette.down, fg: "#FFFFFF" });
      }
      const tabAt = partOrder.indexOf("pulls") < partOrder.indexOf("label") ? 0 : segments.length;
      const actions = [];
      const joins = [];
      for (const a of order.actions ?? []) {
        if (a.attach && actions.length) joins.push(segments.length);
        actions.push(segments.length);
        const tone = a.tone ? a.tone === "up" ? palette.up : palette.down : color;
        segments.push(
          a.look === "field" ? { text: a.text, bg: mixColor(palette.background, palette.text, 0.14), fg: palette.text, border: mixColor(palette.background, palette.text, 0.3), padding: 9, chevron: true } : { text: a.text, bg: tone, fg: "#FFFFFF", padding: a.text ? 12 : a.icon ? 7 : 5, ...a.chevron ? { chevron: true } : {}, ...a.icon ? { icon: a.icon } : {} }
        );
      }
      if (cancellable) segments.push({ text: "\xD7", bg: color, fg: "#FFFFFF", padding: 7 });
      const dragX = this.drag?.id === id ? this.drag.x : void 0;
      const centerX = dragX ?? (order.labelAt !== void 0 ? order.labelAt * c.plotWidth : void 0);
      lines.push({
        y,
        color,
        segments,
        dash: order.alert ? ALERT_DASH : ORDER_DASH,
        fixed: this.drag?.id === id,
        id,
        cancellable,
        ...order.pulls?.length ? { pulls: order.pulls, tabAt } : {},
        ...actions.length ? { actions } : {},
        ...joins.length ? { joins } : {},
        ...centerX !== void 0 ? { centerX } : {}
      });
    }
    const labelled = lines.filter((l) => l.segments.length > 0);
    const centers = stackLabels(
      labelled.map((l) => ({ y: l.y, fixed: l.fixed })),
      LABEL_HEIGHT + LABEL_STACK_GAP,
      LABEL_HEIGHT / 2,
      c.height - LABEL_HEIGHT / 2
    );
    const centerOf = new Map(labelled.map((l, i) => [l, centers[i]]));
    for (const line2 of lines) {
      const { y, color, segments, dash } = line2;
      const ly = centerOf.get(line2);
      if (ly === void 0) {
        p.hLine(y, 0, c.plotWidth, color, dash);
        continue;
      }
      const acts = new Set(line2.actions ?? []);
      const joined = new Set(line2.joins ?? []);
      const tabSegs = line2.pulls && line2.id ? line2.pulls.map((tab) => ({ text: tab.text, bg: tab.tone === "up" ? palette.up : palette.down, fg: "#FFFFFF", padding: 6 })) : [];
      const tabAt = tabSegs.length ? Math.min(line2.tabAt ?? 0, segments.length) : -1;
      const gapBefore = (i) => i > 0 && (i === tabAt || !joined.has(i) && (acts.has(i) || acts.has(i - 1)));
      const rects = [];
      const runs = [];
      const tabs = [];
      let cx = 0;
      const placeTabs = () => {
        tabSegs.forEach((seg, j) => {
          if (j > 0) cx += TAB_GAP;
          const w = p.pillWidth([seg]);
          tabs.push({ seg, rect: { x: cx, y: ly - LABEL_HEIGHT / 2, w, h: LABEL_HEIGHT } });
          cx += w;
        });
      };
      segments.forEach((seg, i) => {
        if (i === tabAt) {
          if (i > 0) cx += TAB_GAP;
          placeTabs();
          cx += TAB_GAP;
        } else if (gapBefore(i)) cx += ACTION_GAP;
        if (i === 0 || gapBefore(i)) runs.push({ start: i, x: cx });
        const w = p.pillWidth([seg]);
        rects.push({ x: cx, y: ly - LABEL_HEIGHT / 2, w, h: LABEL_HEIGHT });
        cx += w;
      });
      if (tabAt === segments.length) {
        cx += TAB_GAP;
        placeTabs();
      }
      const width = cx;
      const placeAt = (w, center) => Math.max(LABEL_X, Math.min(c.plotWidth - w - LABEL_RIGHT, center - w / 2));
      const x = line2.centerX !== void 0 ? placeAt(width, line2.centerX) : opts.align === "left" ? LABEL_X : opts.align === "right" ? c.plotWidth - width - LABEL_RIGHT : (c.plotWidth - width) / 2;
      const moved = Math.abs(ly - y) > 0.5;
      const stemX = line2.centerX !== void 0 ? x + width / 2 : opts.align === "left" ? x + STEM_INSET : opts.align === "right" ? x + width - STEM_INSET : x + width / 2;
      const from = opts.fullWidth ? 0 : Math.min(moved ? stemX : x + width, c.plotWidth);
      p.hLine(y, from, c.plotWidth, color, dash);
      for (const r of rects) r.x += x;
      for (const run of runs) run.x += x;
      for (const tab of tabs) tab.rect.x += x;
      if (tabs.length && line2.id) this.pullRects.set(line2.id, tabs.map((tab) => tab.rect));
      const pulling = this.pull && line2.id === this.pull.id ? this.pull : null;
      const pullTab = pulling ? line2.pulls?.[pulling.index] : void 0;
      if (pulling && pullTab) {
        const tone = pullTab.tone === "up" ? palette.up : palette.down;
        const py = c.priceToY(pulling.price);
        p.hLine(py, 0, c.plotWidth, tone, ORDER_DASH);
        badges.push({ y: py, text: c.formatPrice(pulling.price), bg: tone, fg: "#FFFFFF" });
        const ghost = [{ text: pullTab.preview?.(pulling.price) ?? pullTab.text, bg: tone, fg: "#FFFFFF" }];
        const gw = p.pillWidth(ghost);
        const gx = pulling.x !== void 0 ? placeAt(gw, pulling.x) : opts.align === "left" ? LABEL_X : opts.align === "right" ? c.plotWidth - gw - LABEL_RIGHT : (c.plotWidth - gw) / 2;
        const gFont = p.ctx.font;
        this.pendingLabels.push(() => {
          p.ctx.font = gFont;
          p.pill(ghost, gx, py, LABEL_HEIGHT);
        });
      }
      const font2 = p.ctx.font;
      const cancellable = !!line2.cancellable;
      this.pendingLabels.push(() => {
        p.ctx.font = font2;
        if (moved) p.vLine(stemX, ly < y ? ly + LABEL_HEIGHT / 2 : ly - LABEL_HEIGHT / 2, y, color);
        for (const tab of tabs) p.pill([tab.seg], tab.rect.x, ly, LABEL_HEIGHT);
        runs.forEach((run, r) => p.pill(segments.slice(run.start, runs[r + 1]?.start ?? segments.length), run.x, ly, LABEL_HEIGHT));
        const last2 = rects.length - 1;
        if (cancellable && last2 > 0 && !gapBefore(last2)) p.vLine(rects[last2].x, ly - 6, ly + 6, "rgba(255,255,255,0.4)");
        for (const i of joined) p.vLine(rects[i].x, ly - 6, ly + 6, "rgba(255,255,255,0.45)");
      });
      if (line2.id && line2.actions) {
        this.actionRects.set(line2.id, line2.actions.map((i) => rects[i]));
        this.buttonRects.set(
          line2.id,
          line2.actions.map((i) => {
            let a = i;
            let b = i;
            while (joined.has(a)) a--;
            while (joined.has(b + 1)) b++;
            const first = rects[a];
            const end = rects[b];
            return { x: first.x, y: first.y, w: end.x + end.w - first.x, h: first.h };
          })
        );
      }
      if (line2.id && (this.orders.has(line2.id) || line2.cancellable)) {
        this.labelRects.set(line2.id, {
          label: { x, y: ly - LABEL_HEIGHT / 2, w: width, h: LABEL_HEIGHT },
          cancel: cancellable ? rects[rects.length - 1] : null
        });
      }
    }
  }
};

// src/objects/magnet.ts
var WEAK_MAGNET_PX = 14;
function snapToOhlc(bar2, y, priceToY) {
  let best = bar2.close;
  let bestDistance = Infinity;
  for (const price of [bar2.open, bar2.high, bar2.low, bar2.close]) {
    const d = Math.abs(priceToY(price) - y);
    if (d < bestDistance) {
      bestDistance = d;
      best = price;
    }
  }
  return best;
}
function magnetPrice(bar2, y, priceToY, mode) {
  if (mode === "off") return null;
  const price = snapToOhlc(bar2, y, priceToY);
  if (mode === "weak" && Math.abs(priceToY(price) - y) > WEAK_MAGNET_PX) return null;
  return price;
}

// src/settings.ts
var VOLUME_MA_COLORS = ["#f59f00", "#7048e8", "#12b886", "#e64980", "#1c7ed6"];
var VOLUME_MA_MAX = 5;
var VOLUME_MA_PERIOD_MAX = 500;
var VOLUME_OPACITY_MIN = 10;
var VOLUME_OPACITY_MAX = 100;
var VOLUME_OPACITY_DEFAULT = 35;
var TIME_LINKS = ["off", "mark", "jump", "follow"];
var OHLC_VALUES = ["auto", "always", "crosshair", "off"];
var DETAIL_COLOR_KEYS = [
  "backgroundBottom",
  "paneBorderColor",
  "crosshairColor",
  "axisTextColor",
  "axisBackground",
  "upCandleColor",
  "downCandleColor",
  "upBorderColor",
  "downBorderColor",
  "upWickColor",
  "downWickColor",
  "volumeUpColor",
  "volumeDownColor"
];
var FOLLOW = { upColor: null, downColor: null, background: null, gridColor: null, textColor: null };
var CHART_THEMES = [
  { id: "default", name: { ko: "\uAE30\uBCF8", en: "Default" }, colors: FOLLOW },
  { id: "global", name: { ko: "\uCD08\uB85D\xB7\uBE68\uAC15", en: "Green \xB7 Red" }, colors: { ...FOLLOW, upColor: "#26A69A", downColor: "#EF5350" } },
  {
    id: "midnight",
    name: { ko: "\uBBF8\uB4DC\uB098\uC787", en: "Midnight" },
    colors: { upColor: "#2EBD85", downColor: "#F6465D", background: "#0E1117", gridColor: "#1A1F29", textColor: "#C9D1D9" }
  },
  {
    id: "navy",
    name: { ko: "\uB525 \uB124\uC774\uBE44", en: "Deep navy" },
    colors: { upColor: "#FF5A5F", downColor: "#4C8DFF", background: "#0F1A2E", gridColor: "#1B2A44", textColor: "#C8D3E6" }
  },
  {
    // True black (OLED): the darkest, with a barely-there grid.
    id: "deep-dark",
    name: { ko: "\uB525 \uB2E4\uD06C", en: "Deep dark" },
    colors: { upColor: "#F04452", downColor: "#3182F6", background: "#000000", gridColor: "#121212", textColor: "#B8BCC4" }
  },
  {
    // The same true black with the global colors: green up, red down.
    id: "deep-dark-global",
    name: { ko: "\uB525 \uB2E4\uD06C \uADF8\uB9B0", en: "Deep dark green" },
    colors: { upColor: "#26A69A", downColor: "#EF5350", background: "#000000", gridColor: "#121212", textColor: "#B8BCC4" }
  },
  {
    id: "mono",
    name: { ko: "\uBAA8\uB178", en: "Mono" },
    colors: { upColor: "#E4E4E7", downColor: "#6B6B75", background: "#121214", gridColor: "#1F1F23", textColor: "#D4D4D8" }
  },
  {
    id: "paper",
    name: { ko: "\uD398\uC774\uD37C", en: "Paper" },
    colors: { upColor: "#F04452", downColor: "#3182F6", background: "#FFFFFF", gridColor: "#F0F2F5", textColor: "#333D4B" }
  },
  {
    id: "sepia",
    name: { ko: "\uC138\uD53C\uC544", en: "Sepia" },
    colors: { upColor: "#C2410C", downColor: "#2F6690", background: "#F6F0E4", gridColor: "#E9DFCB", textColor: "#4A3F33" }
  }
];
function matchChartTheme(settings) {
  const keys = Object.keys(FOLLOW);
  const same = (a, b) => (a ?? "").toLowerCase() === (b ?? "").toLowerCase();
  if (settings.backgroundStyle !== "solid" || DETAIL_COLOR_KEYS.some((k) => settings[k] !== null)) return void 0;
  return CHART_THEMES.find((t) => keys.every((k) => same(t.colors[k], settings[k])));
}
function themeSettings(theme) {
  return { ...theme.colors, backgroundStyle: "solid", ...Object.fromEntries(DETAIL_COLOR_KEYS.map((k) => [k, null])) };
}
var DEFAULT_CHART_SETTINGS = {
  highLowMarkers: true,
  lastPriceLine: true,
  gridHorizontal: true,
  gridVertical: true,
  sessionBreaks: false,
  sessionShade: true,
  sessionOpenColor: null,
  sessionCloseColor: null,
  sessionOpenWidth: 1,
  sessionCloseWidth: 1,
  sessionOpenStyle: "dashed",
  sessionCloseStyle: "dashed",
  sessionCloseDate: true,
  volume: true,
  volumeMa: [],
  navigationButtons: true,
  priceScale: "normal",
  countdown: true,
  extendedPriceLine: true,
  smoothScroll: false,
  zoomAnimation: true,
  scrollInertia: true,
  touchCrosshairSnap: false,
  priceAxisAnimation: true,
  priceAnimation: true,
  drawOnLoad: false,
  symbolWatermark: false,
  replayWatermark: true,
  timeLink: "off",
  ohlcValues: "auto",
  lockView: false,
  lockRatio: false,
  invertScale: false,
  upColor: null,
  downColor: null,
  background: null,
  gridColor: null,
  textColor: null,
  backgroundStyle: "solid",
  backgroundBottom: null,
  paneBorderColor: null,
  crosshairColor: null,
  axisTextColor: null,
  axisBackground: null,
  upCandleColor: null,
  downCandleColor: null,
  upBorderColor: null,
  downBorderColor: null,
  upWickColor: null,
  downWickColor: null,
  volumeUpColor: null,
  volumeDownColor: null,
  volumeOpacity: VOLUME_OPACITY_DEFAULT
};
var CHART_DEFAULTS_REV = 1;
var CHART_TYPES = ["candles", "hollow", "heikin", "bars", "line", "step", "baseline", "area", "volumeCandles", "footprint", "renko", "kagi", "lineBreak", "pnf"];
function volumeMaOf(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  for (const x of input) {
    const period = Math.round(Number(x?.period));
    if (!Number.isFinite(period) || period < 1) continue;
    const color = x.color;
    out.push({ period: Math.min(VOLUME_MA_PERIOD_MAX, period), color: typeof color === "string" && color ? color : null });
    if (out.length >= VOLUME_MA_MAX) break;
  }
  return out;
}
function volumeOpacityOf(input) {
  const n = Math.round(Number(input));
  return Number.isFinite(n) && input !== null && input !== "" ? Math.min(VOLUME_OPACITY_MAX, Math.max(VOLUME_OPACITY_MIN, n)) : VOLUME_OPACITY_DEFAULT;
}
function followDefaults(settings, rev) {
  if (!TIME_LINKS.includes(settings.timeLink)) settings.timeLink = "off";
  if (!OHLC_VALUES.includes(settings.ohlcValues)) settings.ohlcValues = "auto";
  settings.volumeMa = volumeMaOf(settings.volumeMa);
  settings.volumeOpacity = volumeOpacityOf(settings.volumeOpacity);
  if (rev < 1) settings.symbolWatermark = DEFAULT_CHART_SETTINGS.symbolWatermark;
  return settings;
}
function parseChartState(input) {
  const s = input;
  if (!s || typeof s !== "object" || s.version !== 1) throw new Error("funnest-charts: unsupported chart state (expected version 1)");
  return {
    version: 1,
    symbol: typeof s.symbol === "string" ? s.symbol : null,
    resolution: typeof s.resolution === "string" ? s.resolution : null,
    chartType: CHART_TYPES.includes(s.chartType) ? s.chartType : "candles",
    settings: followDefaults({ ...DEFAULT_CHART_SETTINGS, ...s.settings ?? {} }, Number(s.defaultsRev) || 0),
    defaultsRev: CHART_DEFAULTS_REV,
    indicators: Array.isArray(s.indicators) ? s.indicators : [],
    drawings: s.drawings && typeof s.drawings === "object" ? s.drawings : {},
    paneWeights: s.paneWeights && typeof s.paneWeights === "object" ? Object.fromEntries(Object.entries(s.paneWeights).filter(([, w]) => typeof w === "number" && w > 0)) : {},
    compares: Array.isArray(s.compares) ? s.compares.filter((x) => typeof x === "string") : [],
    volumeSlot: Number.isInteger(s.volumeSlot) && s.volumeSlot >= 0 ? s.volumeSlot : 0,
    view: {
      barSpacing: Number(s.view?.barSpacing) || 8,
      rightOffset: Number.isFinite(Number(s.view?.rightOffset)) ? Number(s.view?.rightOffset) : 5
    }
  };
}

// src/objects/trading-sync.ts
var executionKey = (e) => e.id ?? `${e.time}|${e.side}|${e.price}|${e.quantity ?? ""}`;
var TradingSync = class {
  constructor(layer, onError) {
    this.layer = layer;
    this.onError = onError;
  }
  layer;
  onError;
  adapter = null;
  token = 0;
  symbol = null;
  unsubscribe = null;
  positions = [];
  orders = /* @__PURE__ */ new Map();
  executions = /* @__PURE__ */ new Map();
  loadedFrom = Infinity;
  /** (Re)loads everything for a symbol whose bars start at `from`. */
  async load(symbol, from) {
    const token = ++this.token;
    this.reset();
    this.symbol = symbol;
    const a = this.adapter;
    if (!a) return;
    try {
      const [positions, orders, executions] = await Promise.all([
        a.getPositions ? a.getPositions(symbol) : Promise.resolve([]),
        a.getOrders ? a.getOrders(symbol) : Promise.resolve([]),
        a.getExecutions ? a.getExecutions(symbol, { from, to: Date.now() }) : Promise.resolve([])
      ]);
      if (token !== this.token) return;
      this.loadedFrom = from;
      this.setPositions(positions);
      this.setOrders(orders);
      this.addExecutions(executions);
      this.unsubscribe = a.subscribe?.(symbol, {
        onExecution: (e) => token === this.token && this.addExecutions([e]),
        onPositions: (p) => token === this.token && this.setPositions(p),
        onOrders: (o) => token === this.token && this.setOrders(o)
      }) ?? null;
    } catch (error) {
      if (token === this.token) this.onError(error);
    }
  }
  /** Fetches fills for newly loaded older history (bars now start at `from`). */
  async loadOlder(from) {
    const a = this.adapter;
    const symbol = this.symbol;
    if (!a?.getExecutions || !symbol || from >= this.loadedFrom) return;
    const token = this.token;
    const to = this.loadedFrom - 1;
    this.loadedFrom = from;
    try {
      const older = await a.getExecutions(symbol, { from, to });
      if (token === this.token) this.addExecutions(older);
    } catch (error) {
      this.onError(error);
    }
  }
  reset() {
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.positions.forEach((h) => h.remove());
    this.positions = [];
    this.orders.forEach(({ handle }) => handle.remove());
    this.orders.clear();
    this.executions.clear();
    this.loadedFrom = Infinity;
    this.layer.setExecutions([]);
  }
  /** Drops the adapter's lines and stops updates (e.g. adapter removed, chart destroyed). */
  detach() {
    this.token++;
    this.reset();
  }
  setPositions(list) {
    this.positions.forEach((h) => h.remove());
    this.positions = list.map((p) => this.layer.addPosition({ ...p }));
  }
  setOrders(list) {
    const seen = /* @__PURE__ */ new Set();
    for (const info of list) {
      seen.add(info.id);
      const existing = this.orders.get(info.id);
      if (existing) {
        existing.info = info;
        existing.handle.update({ price: info.price, quantity: info.quantity, side: info.side, ...info.label ? { label: info.label } : {} });
      } else {
        const entry = { info, handle: this.layer.addOrder(this.orderOptions(info)) };
        this.orders.set(info.id, entry);
      }
    }
    for (const [id, { handle }] of this.orders) {
      if (seen.has(id)) continue;
      handle.remove();
      this.orders.delete(id);
    }
  }
  orderOptions(info) {
    const a = this.adapter;
    const opts = { price: info.price, quantity: info.quantity, side: info.side };
    if (info.label) opts.label = info.label;
    const current = () => this.orders.get(info.id)?.info ?? info;
    if (a.modifyOrder) {
      opts.onMove = async (price) => {
        const ok = await a.modifyOrder(current(), price);
        const entry = this.orders.get(info.id);
        if (ok !== false && entry) entry.info = { ...entry.info, price };
        return ok;
      };
    }
    if (a.cancelOrder) {
      opts.onCancel = () => {
        Promise.resolve(a.cancelOrder(current())).then(() => {
          if (a.subscribe) return;
          this.orders.get(info.id)?.handle.remove();
          this.orders.delete(info.id);
        }).catch(this.onError);
      };
    }
    return opts;
  }
  addExecutions(list) {
    if (list.length === 0) return;
    for (const e of list) this.executions.set(executionKey(e), e);
    this.layer.setExecutions([...this.executions.values()]);
  }
};

// src/render/canvas-layer.ts
var CanvasLayer = class {
  canvas;
  ctx;
  width = 0;
  height = 0;
  dpr = 1;
  constructor(parent) {
    this.canvas = parent.ownerDocument.createElement("canvas");
    Object.assign(this.canvas.style, { position: "absolute", left: "0", top: "0", display: "block" });
    parent.appendChild(this.canvas);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("funnest-charts: Canvas 2D is not supported");
    this.ctx = ctx;
  }
  resize(width, height, dpr) {
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
  }
  /** Resets the transform to CSS pixels and clears. */
  begin() {
    const { ctx } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    return ctx;
  }
  destroy() {
    this.canvas.remove();
  }
};

// src/render/heikin-ashi.ts
var cache = null;
var step = (bar2, prev) => {
  const close = (bar2.open + bar2.high + bar2.low + bar2.close) / 4;
  const open = prev ? (prev.open + prev.close) / 2 : (bar2.open + bar2.close) / 2;
  return {
    time: bar2.time,
    open,
    high: Math.max(bar2.high, open, close),
    low: Math.min(bar2.low, open, close),
    close,
    ...bar2.volume !== void 0 ? { volume: bar2.volume } : {}
  };
};
function heikinAshi(bars) {
  const n = bars.length;
  const c = cache;
  if (c && c.src === bars && n > 0 && c.first === bars[0].time && c.out.length >= n - 1 && c.out.length <= n && (c.out.length < 2 || c.out[c.out.length - 2].time === bars[c.out.length - 2].time)) {
    const from = Math.max(0, c.out.length - 1);
    c.out.length = from;
    for (let i = from; i < n; i++) c.out.push(step(bars[i], c.out[i - 1]));
    return c.out;
  }
  const out = [];
  for (let i = 0; i < n; i++) out.push(step(bars[i], out[i - 1]));
  cache = { src: bars, first: n ? bars[0].time : 0, out };
  return out;
}

// src/render/color-resolver.ts
var ColorResolver = class {
  constructor(probe) {
    this.probe = probe;
  }
  probe;
  cache = /* @__PURE__ */ new Map();
  color(value) {
    if (!value.includes("var(")) return value;
    return this.lookup(`c:${value}`, () => {
      this.probe.style.color = "";
      this.probe.style.color = value;
      return this.view().getComputedStyle(this.probe).color;
    });
  }
  fontFamily(value) {
    if (!value.includes("var(")) return value;
    return this.lookup(`f:${value}`, () => {
      this.probe.style.fontFamily = "";
      this.probe.style.fontFamily = value;
      return this.view().getComputedStyle(this.probe).fontFamily;
    });
  }
  /** The probe's own window: a chart in a picture-in-picture window resolves against that window's styles. */
  view() {
    return this.probe.ownerDocument.defaultView ?? window;
  }
  clear() {
    this.cache.clear();
  }
  lookup(key, compute) {
    let v = this.cache.get(key);
    if (v === void 0) {
      v = compute();
      this.cache.set(key, v);
    }
    return v;
  }
};

// src/render/axis-labels.ts
function placeAxisLabels(labels, fixed, height) {
  const half = height / 2;
  const out = labels.map((l) => ({ ...l })).sort((a, b) => a.top - b.top || a.y - b.y);
  const panes = /* @__PURE__ */ new Map();
  for (const l of out) {
    const k = `${l.top}|${l.bottom}`;
    const list = panes.get(k);
    if (list) list.push(l);
    else panes.set(k, [l]);
  }
  for (const list of panes.values()) {
    const { top, bottom } = list[0];
    const walls = fixed.filter((f) => f.y + f.height / 2 > top && f.y - f.height / 2 < bottom).sort((a, b) => a.y - b.y);
    const stretches = [];
    let lo = top;
    for (const w of walls) {
      stretches.push({ lo, hi: w.y - w.height / 2, items: [] });
      lo = w.y + w.height / 2;
    }
    stretches.push({ lo, hi: bottom, items: [] });
    for (const l of list) {
      let i = 0;
      while (i < walls.length && l.y >= walls[i].y) i++;
      stretches[i].items.push(l);
    }
    const room = (s) => Math.max(0, Math.floor((s.hi - s.lo) / height));
    for (let i = stretches.length - 1; i > 0; i--) while (stretches[i].items.length > room(stretches[i])) stretches[i - 1].items.push(stretches[i].items.shift());
    for (let i = 0; i < stretches.length - 1; i++) while (stretches[i].items.length > room(stretches[i])) stretches[i + 1].items.unshift(stretches[i].items.pop());
    for (const s of stretches) {
      const items = s.items;
      for (let i = 0; i < items.length; i++) {
        const prev = items[i - 1];
        items[i].y = Math.max(items[i].y, s.lo + half, prev ? prev.y + height : -Infinity);
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const next = items[i + 1];
        items[i].y = Math.min(items[i].y, s.hi - half, next ? next.y - height : Infinity);
      }
    }
  }
  return out;
}

// src/render/footprint-draw.ts
var NUMBERS_PX = 64;
var CELLS_PX = 5;
var ROW_NUMBERS_PX = 15;
var ROW_CELLS_PX = 3;
var SIDE_MIN = 0.16;
var SIDE_SPAN = 0.46;
var IMBALANCE = 3;
function rowStep(step2, minPrice) {
  if (!(step2 > 0)) return 1;
  if (!(minPrice > step2)) return step2;
  const want = minPrice / step2;
  let mag = 1;
  for (; ; ) {
    for (const m of [1, 2, 2.5, 5]) {
      const k = m * mag;
      if (k >= want && Number.isInteger(k)) return step2 * k;
    }
    mag *= 10;
  }
}
function groupRows(fp, row) {
  const rows = /* @__PURE__ */ new Map();
  for (const l of fp.levels) {
    const k = Math.floor(l.price / row + 1e-9);
    const r = rows.get(k);
    if (r) {
      r.buy += l.buy;
      r.sell += l.sell;
    } else rows.set(k, { price: k * row, buy: l.buy, sell: l.sell });
  }
  return [...rows.values()].sort((a, b) => a.price - b.price);
}
function imbalances(rows, row, ratio = IMBALANCE) {
  const at = new Map(rows.map((r) => [Math.round(r.price / row), r]));
  const buy = [];
  const sell = [];
  for (const r of rows) {
    const k = Math.round(r.price / row);
    const below = at.get(k - 1)?.sell ?? 0;
    const above = at.get(k + 1)?.buy ?? 0;
    buy.push(below > 0 && r.buy >= ratio * below);
    sell.push(above > 0 && r.sell >= ratio * above);
  }
  return { buy, sell };
}
function pocIndex(rows) {
  let best = -1;
  let most = -1;
  rows.forEach((r, i) => {
    if (r.buy + r.sell > most) {
      most = r.buy + r.sell;
      best = i;
    }
  });
  return best;
}
function amountText(v, compact) {
  if (v === 0) return "0";
  if (Math.abs(v) >= 1) return compact(v);
  return String(Number(v.toPrecision(2)));
}
function withAlpha2(color, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split("").map((x) => x + x).join("") : hex[1];
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return `rgba(${r},${g},${b},${a})`;
  }
  const m = /rgba?\(([^)]+)\)/.exec(color);
  if (m) {
    const [r, g, b] = m[1].split(",").map((x) => x.trim());
    return `rgba(${r},${g},${b},${a})`;
  }
  return color;
}
function drawFootprints(ctx, dpr, m, pane) {
  const { timeScale, frame, bars } = m;
  const { from, to } = frame.range;
  const pal = frame.palette;
  const s = pane.scale;
  const yOf = (price) => (pane.top + s.priceToY(price)) * dpr;
  const col = timeScale.barSpacing;
  const mode = col >= NUMBERS_PX ? "numbers" : col >= CELLS_PX ? "cells" : "candles";
  const footprints = m.footprints;
  let row = 0;
  if (mode !== "candles" && footprints?.size) {
    const any = footprints.values().next().value;
    const mid = (s.yToPrice(pane.height * 0.4) + s.yToPrice(pane.height * 0.6)) / 2;
    const pxPerPrice = Math.abs(s.priceToY(mid) - s.priceToY(mid + any.step)) / any.step;
    row = rowStep(any.step, (mode === "numbers" ? ROW_NUMBERS_PX : ROW_CELLS_PX) / Math.max(pxPerPrice, 1e-12));
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const candle = (bar2, cx, width) => {
    const up = bar2.close >= bar2.open;
    ctx.fillStyle = up ? pal.upWick : pal.downWick;
    const wick = Math.max(1, Math.floor(dpr));
    const yh = Math.round(yOf(bar2.high));
    const yl = Math.round(yOf(bar2.low));
    ctx.fillRect(Math.round(cx - wick / 2), Math.min(yh, yl), wick, Math.max(1, Math.abs(yl - yh)));
    const yo = Math.round(yOf(bar2.open));
    const yc = Math.round(yOf(bar2.close));
    ctx.fillStyle = up ? pal.upCandle : pal.downCandle;
    const w = Math.max(wick, Math.round(width));
    ctx.fillRect(Math.round(cx - w / 2), Math.min(yo, yc), w, Math.max(1, Math.abs(yo - yc)));
  };
  const textPx = Math.round(11 * dpr);
  const family = frame.font.replace(/^.*?\d+(\.\d+)?px\s*/, "") || "sans-serif";
  for (let i = from; i <= to; i++) {
    const bar2 = bars[i];
    if (!bar2) continue;
    const cx = timeScale.indexToX(i) * dpr;
    const fp = mode === "candles" || !row ? void 0 : footprints?.get(bar2.time);
    if (!fp || !fp.levels.length) {
      candle(bar2, cx, Math.max(1, col * dpr * 0.72));
      continue;
    }
    const rows = groupRows(fp, row);
    const left = cx - col * dpr / 2 + dpr;
    const width = col * dpr - 2 * dpr;
    const poc = pocIndex(rows);
    if (mode === "cells") {
      let most = 0;
      for (const r of rows) most = Math.max(most, r.buy + r.sell);
      rows.forEach((r, k) => {
        const y0 = yOf(r.price + row);
        const y1 = yOf(r.price);
        const h = Math.max(1, y1 - y0 - Math.min(dpr, (y1 - y0) / 4));
        ctx.fillStyle = withAlpha2(r.buy >= r.sell ? pal.up : pal.down, 0.32 + 0.63 * ((r.buy + r.sell) / (most || 1)));
        ctx.fillRect(left, y0, width, h);
        if (k === poc) {
          ctx.strokeStyle = pal.text;
          ctx.lineWidth = Math.max(1, dpr);
          ctx.strokeRect(left + 0.5 * dpr, y0 + 0.5 * dpr, width - dpr, h - dpr);
        }
      });
      continue;
    }
    const strip = Math.max(2, Math.round(3 * dpr));
    candle(bar2, left + strip / 2, strip);
    const cellsLeft = left + strip + 2 * dpr;
    const cellsWidth = width - strip - 2 * dpr;
    const mid = cellsLeft + cellsWidth / 2;
    let mostSide = 0;
    let delta = 0;
    for (const r of rows) {
      mostSide = Math.max(mostSide, r.buy, r.sell);
      delta += r.buy - r.sell;
    }
    const imb = imbalances(rows, row);
    ctx.textBaseline = "middle";
    rows.forEach((r, k) => {
      const y0 = yOf(r.price + row);
      const y1 = yOf(r.price);
      const h = Math.max(1, y1 - y0 - dpr);
      ctx.fillStyle = withAlpha2(pal.down, SIDE_MIN + SIDE_SPAN * (r.sell / (mostSide || 1)));
      ctx.fillRect(cellsLeft, y0, mid - cellsLeft - dpr / 2, h);
      ctx.fillStyle = withAlpha2(pal.up, SIDE_MIN + SIDE_SPAN * (r.buy / (mostSide || 1)));
      ctx.fillRect(mid + dpr / 2, y0, cellsLeft + cellsWidth - mid - dpr / 2, h);
      if (k === poc) {
        ctx.strokeStyle = pal.text;
        ctx.lineWidth = Math.max(1, dpr);
        ctx.strokeRect(cellsLeft + 0.5 * dpr, y0 + 0.5 * dpr, cellsWidth - dpr, h - dpr);
      }
      const ty = y0 + h / 2;
      const pad = 3 * dpr;
      ctx.font = `${imb.sell[k] ? 700 : 500} ${textPx}px ${family}`;
      ctx.fillStyle = imb.sell[k] ? pal.down : pal.text;
      ctx.textAlign = "right";
      ctx.fillText(amountText(r.sell, m.formatVolume), mid - pad, ty, mid - cellsLeft - 2 * pad);
      ctx.font = `${imb.buy[k] ? 700 : 500} ${textPx}px ${family}`;
      ctx.fillStyle = imb.buy[k] ? pal.up : pal.text;
      ctx.textAlign = "left";
      ctx.fillText(amountText(r.buy, m.formatVolume), mid + pad, ty, cellsLeft + cellsWidth - mid - 2 * pad);
    });
    const bottom = rows.length ? yOf(rows[0].price) : yOf(bar2.low);
    ctx.font = `600 ${textPx}px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = delta >= 0 ? pal.up : pal.down;
    ctx.fillText(`${delta >= 0 ? "+" : "\u2212"}${amountText(Math.abs(delta), m.formatVolume)}`, cellsLeft + cellsWidth / 2, bottom + 3 * dpr, cellsWidth);
  }
  ctx.restore();
}

// src/render/renderer.ts
var BADGE_HEIGHT = 20;
var DASH = [4, 4];
var DOT = [2, 3];
function isDarkColor(color) {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  let rgb = null;
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split("").map((x) => x + x).join("") : hex[1];
    rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  } else {
    const m = /rgba?\(([^)]+)\)/.exec(color);
    if (m) rgb = m[1].split(",").slice(0, 3).map((x) => Number(x));
  }
  return !!rgb && 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2] < 128;
}
var EXT_PRE = "#F08C00";
var EXT_POST = "#8B5CF6";
function barGeometry(barSpacing, dpr) {
  const spacing = barSpacing * dpr;
  const wick = Math.max(1, Math.floor(dpr));
  let body = Math.floor(spacing * 0.72);
  if (spacing >= 3) body = Math.min(body, Math.floor(spacing) - 1);
  body = Math.max(wick, body);
  if ((body - wick) % 2 !== 0) body -= 1;
  return { wick, body };
}
function drawCandles2(ctx, dpr, m, pane, bars = m.bars, byVolume = false, boxes = false) {
  const { timeScale, frame } = m;
  const { from, to } = frame.range;
  const geometry = barGeometry(timeScale.barSpacing, dpr);
  const { wick } = geometry;
  const full = Math.max(wick, Math.floor(timeScale.barSpacing * dpr) - Math.max(1, Math.round(dpr)));
  const body = boxes ? full - (full - wick) % 2 : geometry.body;
  const half = wick >> 1;
  const inset = (body - wick) / 2;
  let most = 0;
  if (byVolume) for (let i = from; i <= to; i++) most = Math.max(most, bars[i]?.volume ?? 0);
  const widthOf = (i) => {
    if (!byVolume || !(most > 0)) return body;
    const w = Math.round(body * (0.25 + 0.75 * Math.min(1, (bars[i].volume ?? 0) / most)));
    return Math.max(wick, w - (w - wick) % 2);
  };
  const s = pane.scale;
  const y = (price) => Math.round((pane.top + s.priceToY(price)) * dpr);
  const own = frame.overlays.some((o) => o.barColors) ? (i) => barColorOf(frame.overlays, i) : null;
  const custom = /* @__PURE__ */ new Map();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (own)
    for (let i = from; i <= to; i++) {
      const color = own(i);
      if (color) (custom.get(color) ?? custom.set(color, []).get(color)).push(i);
    }
  const paint = (indices, part = "all") => {
    const edge = Math.max(1, Math.round(dpr));
    for (const i of indices) {
      const bar2 = bars[i];
      const left = Math.round(timeScale.indexToX(i) * dpr) - half;
      if (part === "all" || part === "wick") {
        const yHigh = Math.min(y(bar2.high), y(bar2.low));
        const yLow = Math.max(y(bar2.high), y(bar2.low));
        ctx.rect(left, yHigh, wick, Math.max(1, yLow - yHigh));
      }
      if (part === "wick") continue;
      const w = widthOf(i);
      if (w > wick) {
        const yOpen = y(bar2.open);
        const yClose = y(bar2.close);
        const top = Math.min(yOpen, yClose);
        const h = Math.max(1, Math.max(yOpen, yClose) - top);
        const x = left - (w - wick) / 2;
        if (part !== "inner") ctx.rect(x, top, w, h);
        else if (w > 2 * edge && h > 2 * edge) ctx.rect(x + edge, top + edge, w - 2 * edge, h - 2 * edge);
      }
    }
  };
  const recolored = new Set([...custom.values()].flat());
  const pal = frame.palette;
  const fillPart = (indices, part, color) => {
    ctx.beginPath();
    paint(indices, part);
    ctx.fillStyle = color;
    ctx.fill();
  };
  for (const up of [true, false]) {
    const indices = [];
    for (let i = from; i <= to; i++) if (bars[i].close >= bars[i].open === up && !recolored.has(i)) indices.push(i);
    const body2 = up ? pal.upCandle : pal.downCandle;
    const wickColor = up ? pal.upWick : pal.downWick;
    const border = up ? pal.upBorder : pal.downBorder;
    if (wickColor === body2 && border === body2) {
      fillPart(indices, "all", body2);
      continue;
    }
    fillPart(indices, "wick", wickColor);
    fillPart(indices, "body", border);
    if (border !== body2) fillPart(indices, "inner", body2);
  }
  for (const [color, indices] of custom) {
    ctx.beginPath();
    paint(indices);
    ctx.fillStyle = m.color(color);
    ctx.fill();
  }
  ctx.restore();
}
function drawKagi(ctx, dpr, m, pane) {
  const { bars, timeScale, frame } = m;
  const { from, to } = frame.range;
  const yang = m.priceBars?.yang;
  const cross = m.priceBars?.cross;
  const y = (price) => (pane.top + pane.scale.priceToY(price)) * dpr;
  const x = (i) => timeScale.indexToX(i) * dpr;
  const thickW = Math.max(2, Math.round(2.5 * dpr));
  const thinW = Math.max(1, Math.round(dpr));
  const seg = (x1, y1, x2, y2, thick) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = thick ? thickW : thinW;
    ctx.strokeStyle = thick ? frame.palette.upCandle : frame.palette.downCandle;
    ctx.stroke();
  };
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.lineCap = "square";
  for (let i = Math.max(0, from - 1); i <= to; i++) {
    const b = bars[i];
    if (!b) continue;
    const end = yang ? yang[i] === 1 : b.close >= b.open;
    const turn = cross?.[i];
    const before = Number.isFinite(turn) ? !end : end;
    if (i > 0) seg(x(i - 1), y(b.open), x(i), y(b.open), yang ? yang[i - 1] === 1 : bars[i - 1].close >= bars[i - 1].open);
    if (Number.isFinite(turn)) {
      seg(x(i), y(b.open), x(i), y(turn), before);
      seg(x(i), y(turn), x(i), y(b.close), end);
    } else seg(x(i), y(b.open), x(i), y(b.close), end);
  }
  ctx.restore();
}
function drawPointFigure(ctx, dpr, m, pane) {
  const { bars, timeScale, frame } = m;
  const { from, to } = frame.range;
  const box = m.priceBars?.box ?? 0;
  if (!(box > 0)) return;
  const y = (price) => (pane.top + pane.scale.priceToY(price)) * dpr;
  const boxPx = Math.abs(y(0) - y(box));
  const size = Math.max(2, Math.min(timeScale.barSpacing * dpr * 0.8, boxPx * 0.85));
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.lineWidth = Math.max(1, Math.round(dpr * (size > 10 * dpr ? 1.5 : 1)));
  for (const up of [true, false]) {
    ctx.beginPath();
    for (let i = from; i <= to; i++) {
      const b = bars[i];
      if (!b || b.close > b.open !== up) continue;
      const cx = timeScale.indexToX(i) * dpr;
      const n = Math.round((b.high - b.low) / box);
      if (boxPx < 3) {
        ctx.moveTo(cx, y(b.low));
        ctx.lineTo(cx, y(b.high));
        continue;
      }
      for (let k = 0; k < n; k++) {
        const cy = y(b.low + (k + 0.5) * box);
        const r = size / 2;
        if (up) {
          ctx.moveTo(cx - r, cy - r);
          ctx.lineTo(cx + r, cy + r);
          ctx.moveTo(cx + r, cy - r);
          ctx.lineTo(cx - r, cy + r);
        } else {
          ctx.moveTo(cx + r, cy);
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
        }
      }
    }
    ctx.strokeStyle = up ? frame.palette.upCandle : frame.palette.downCandle;
    ctx.stroke();
  }
  ctx.restore();
}
function drawHollowCandles(ctx, dpr, m, pane) {
  const { bars, timeScale, frame } = m;
  const { from, to } = frame.range;
  const { wick, body } = barGeometry(timeScale.barSpacing, dpr);
  const half = wick >> 1;
  const inset = (body - wick) / 2;
  const s = pane.scale;
  const y = (price) => Math.round((pane.top + s.priceToY(price)) * dpr);
  const line2 = Math.max(1, wick);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const up of [true, false]) {
    const color = up ? frame.palette.upCandle : frame.palette.downCandle;
    const filled = [];
    const hollow = [];
    for (let i = from; i <= to; i++) {
      const bar2 = bars[i];
      const prev = bars[i - 1];
      if ((prev ? bar2.close >= prev.close : bar2.close >= bar2.open) !== up) continue;
      (bar2.close > bar2.open && body > wick + 2 * line2 ? hollow : filled).push(i);
    }
    const solid = new Set(filled);
    ctx.beginPath();
    for (const i of [...filled, ...hollow]) {
      const bar2 = bars[i];
      const left = Math.round(timeScale.indexToX(i) * dpr) - half;
      const yOpen = y(bar2.open);
      const yClose = y(bar2.close);
      const top = Math.min(yOpen, yClose);
      const bottom = Math.max(yOpen, yClose);
      const yHigh = Math.min(y(bar2.high), y(bar2.low));
      const yLow = Math.max(y(bar2.high), y(bar2.low));
      if (body > wick) {
        ctx.rect(left, yHigh, wick, Math.max(0, top - yHigh));
        ctx.rect(left, bottom, wick, Math.max(0, yLow - bottom));
      } else ctx.rect(left, yHigh, wick, Math.max(1, yLow - yHigh));
      if (body <= wick) continue;
      const h = Math.max(1, bottom - top);
      if (solid.has(i) || h <= 2 * line2) ctx.rect(left - inset, top, body, h);
      else {
        ctx.rect(left - inset, top, body, line2);
        ctx.rect(left - inset, top + h - line2, body, line2);
        ctx.rect(left - inset, top + line2, line2, h - 2 * line2);
        ctx.rect(left - inset + body - line2, top + line2, line2, h - 2 * line2);
      }
    }
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}
function drawOhlcBars(ctx, dpr, m, pane) {
  const { bars, timeScale, frame } = m;
  const { from, to } = frame.range;
  const { wick, body } = barGeometry(timeScale.barSpacing, dpr);
  const half = wick >> 1;
  const tick = Math.max(wick, Math.floor(body / 2));
  const y = (price) => Math.round((pane.top + pane.scale.priceToY(price)) * dpr);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const up of [true, false]) {
    ctx.beginPath();
    for (let i = from; i <= to; i++) {
      const bar2 = bars[i];
      if (bar2.close >= bar2.open !== up) continue;
      const left = Math.round(timeScale.indexToX(i) * dpr) - half;
      const yHigh = Math.min(y(bar2.high), y(bar2.low));
      ctx.rect(left, yHigh, wick, Math.max(1, Math.max(y(bar2.high), y(bar2.low)) - yHigh));
      if (body <= wick) continue;
      ctx.rect(left - tick, y(bar2.open) - half, tick, wick);
      ctx.rect(left + wick, y(bar2.close) - half, tick, wick);
    }
    ctx.fillStyle = up ? frame.palette.upCandle : frame.palette.downCandle;
    ctx.fill();
  }
  ctx.restore();
}
function drawBaseline(ctx, m, pane) {
  const { bars, timeScale, frame } = m;
  const from = Math.max(0, frame.range.from - 1);
  const to = Math.min(bars.length - 1, frame.range.to + 1);
  if (to < from) return;
  const base = bars[Math.max(0, frame.range.from)].close;
  const yBase = pane.top + pane.scale.priceToY(base);
  const points = [];
  for (let i = from; i <= to; i++) points.push([timeScale.indexToX(i), pane.top + pane.scale.priceToY(bars[i].close)]);
  const path = () => {
    ctx.beginPath();
    points.forEach(([x, py], k) => k === 0 ? ctx.moveTo(x, py) : ctx.lineTo(x, py));
  };
  ctx.save();
  for (const up of [true, false]) {
    const color = up ? frame.palette.upCandle : frame.palette.downCandle;
    ctx.save();
    ctx.beginPath();
    if (up) ctx.rect(0, pane.top, timeScale.indexToX(to) + 2, yBase - pane.top);
    else ctx.rect(0, yBase, timeScale.indexToX(to) + 2, pane.top + pane.height - yBase);
    ctx.clip();
    path();
    ctx.lineTo(points.at(-1)[0], yBase);
    ctx.lineTo(points[0][0], yBase);
    ctx.closePath();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
    path();
    ctx.lineJoin = "round";
    ctx.lineWidth = 2;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.setLineDash([3, 3]);
  ctx.moveTo(0, Math.round(yBase) + 0.5);
  ctx.lineTo(timeScale.indexToX(to), Math.round(yBase) + 0.5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = frame.palette.grid;
  ctx.stroke();
  ctx.restore();
}
function drawLineSeries(ctx, m, pane, area, step2 = false) {
  const { bars, timeScale, frame } = m;
  const from = Math.max(0, frame.range.from - 1);
  const to = Math.min(bars.length - 1, frame.range.to + 1);
  if (to < from) return;
  const color = frame.palette.accent;
  ctx.save();
  ctx.beginPath();
  for (let i = from; i <= to; i++) {
    const x = timeScale.indexToX(i);
    const y = pane.top + pane.scale.priceToY(bars[i].close);
    if (i === from) ctx.moveTo(x, y);
    else {
      if (step2) ctx.lineTo(x, pane.top + pane.scale.priceToY(bars[i - 1].close));
      ctx.lineTo(x, y);
    }
  }
  ctx.lineJoin = "round";
  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.stroke();
  if (area) {
    const bottom = pane.top + pane.height;
    ctx.lineTo(timeScale.indexToX(to), bottom);
    ctx.lineTo(timeScale.indexToX(from), bottom);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, pane.top, 0, bottom);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = gradient;
    ctx.fill();
  }
  ctx.restore();
}
function drawVolume(ctx, dpr, m, pane) {
  const { bars, timeScale, frame } = m;
  const { from, to } = frame.range;
  const { wick, body } = barGeometry(timeScale.barSpacing, dpr);
  const half = wick >> 1;
  const inset = (body - wick) / 2;
  const bottom = Math.round((pane.top + pane.height) * dpr);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = (frame.settings.volumeOpacity ?? 35) / 100;
  for (const up of [true, false]) {
    ctx.beginPath();
    for (let i = from; i <= to; i++) {
      const bar2 = bars[i];
      if (!bar2.volume || bar2.close >= bar2.open !== up) continue;
      const left = Math.round(timeScale.indexToX(i) * dpr) - half - inset;
      const top = Math.round((pane.top + pane.scale.priceToY(bar2.volume)) * dpr);
      ctx.rect(left, top, body, Math.max(1, bottom - top));
    }
    ctx.fillStyle = up ? frame.palette.volumeUp : frame.palette.volumeDown;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.lineWidth = Math.max(1, Math.round(1.5 * dpr));
  ctx.lineJoin = "round";
  for (const line2 of frame.volumeMa ?? []) {
    ctx.beginPath();
    let open = false;
    for (let i = from; i <= to; i++) {
      const v = line2.values[i - from];
      if (!Number.isFinite(v)) {
        open = false;
        continue;
      }
      const x = timeScale.indexToX(i) * dpr;
      const y = (pane.top + pane.scale.priceToY(v)) * dpr;
      if (open) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      open = true;
    }
    ctx.strokeStyle = line2.color;
    ctx.stroke();
  }
  ctx.restore();
}
function drawHighLow(p, m, pane) {
  const { frame, bars, timeScale } = m;
  if (!frame.highLow) return;
  const marks = [
    { index: frame.highLow.highIndex, price: bars[frame.highLow.highIndex].high, label: m.labels.high },
    { index: frame.highLow.lowIndex, price: bars[frame.highLow.lowIndex].low, label: m.labels.low }
  ];
  for (const mark of marks) {
    const x = timeScale.indexToX(mark.index);
    const y = pane.top + Math.min(pane.height - 8, Math.max(8, pane.scale.priceToY(mark.price)));
    const toLeft = x > frame.plotWidth / 2;
    const dir = toLeft ? -1 : 1;
    const text = `${mark.label} ${m.formatPrice(mark.price)}`;
    p.hLine(y, Math.min(x, x + dir * 12), Math.max(x, x + dir * 12), frame.palette.textSecondary);
    p.text(text, x + dir * 16, y, frame.palette.textSecondary, toLeft ? "right" : "left");
  }
}
function drawWatermark(ctx, f, main, w) {
  const family = f.font.replace(/^.*?\d+(\.\d+)?px\s*/, "") || "sans-serif";
  const dark = isDarkColor(f.palette.background);
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)";
  const cx = f.plotWidth / 2;
  const cy = main.top + main.height / 2;
  const fit = (text, size) => {
    ctx.font = `700 ${size}px ${family}`;
    const width = ctx.measureText(text).width;
    return width > f.plotWidth * 0.8 ? Math.max(12, Math.floor(size * f.plotWidth * 0.8 / width)) : size;
  };
  const big = Math.round(Math.max(16, Math.min(64, main.height * 0.14, f.plotWidth * 0.08)));
  const titleSize = w.title ? fit(w.title, big) : 0;
  const replaySize = w.replay ? fit(w.replay, w.title ? Math.round(big * 0.55) : big) : 0;
  const gap = w.title && w.replay ? titleSize * 0.35 : 0;
  const total = titleSize + gap + replaySize;
  let y = cy - total / 2;
  if (w.title) {
    ctx.font = `700 ${titleSize}px ${family}`;
    ctx.fillText(w.title, cx, y + titleSize / 2);
    y += titleSize + gap;
  }
  if (w.replay) {
    ctx.font = `700 ${replaySize}px ${family}`;
    ctx.fillText(w.replay, cx, y + replaySize / 2);
  }
  ctx.restore();
}
function drawMain(layer, m) {
  const ctx = layer.begin();
  const p = new Painter(ctx, layer.dpr);
  const f = m.frame;
  const pal = f.palette;
  const main = f.panes[0];
  const volume = f.panes.find((x) => x.kind === "volume");
  const ind = m.indicators;
  ind?.hits.clear();
  const hitsFor = (id) => {
    if (!ind || !id) return void 0;
    ind.hits.begin(id, ind.kidsOf(id));
    return ind.hits;
  };
  if (pal.backgroundBottom) {
    const g = ctx.createLinearGradient(0, 0, 0, f.height);
    g.addColorStop(0, pal.background);
    g.addColorStop(1, pal.backgroundBottom);
    ctx.fillStyle = g;
  } else ctx.fillStyle = pal.background;
  ctx.fillRect(0, 0, f.width, f.height);
  ctx.font = f.font;
  if (f.sessionShade.length) {
    ctx.save();
    ctx.fillStyle = isDarkColor(pal.background) ? "rgba(255, 255, 255, 0.045)" : "rgba(0, 0, 0, 0.05)";
    for (const [x0, x1] of f.sessionShade) ctx.fillRect(x0, 0, x1 - x0, f.panesHeight);
    ctx.restore();
  }
  const gridH = f.settings.gridHorizontal;
  for (const price of gridH ? f.priceTicks : []) {
    const y = main.scale.priceToY(price);
    if (y > 0 && y < main.height) p.hLine(y, 0, f.plotWidth, pal.grid);
  }
  const [t0, t1] = f.priceTicks;
  if (gridH && volume && volume.kind === "volume" && t0 !== void 0 && t1 !== void 0) {
    const step2 = Math.abs(main.scale.priceToY(t1) - main.scale.priceToY(t0));
    if (step2 >= 8) {
      const phase = main.scale.priceToY(t0);
      let y = phase + Math.ceil((volume.top - phase) / step2) * step2;
      if (y <= volume.top) y += step2;
      const bottom = volume.top + volume.height;
      for (; y < bottom; y += step2) if (y - volume.top > 10 && bottom - y > 10) p.hLine(y, 0, f.plotWidth, pal.grid);
    }
  }
  if (f.settings.gridVertical) for (const tick of f.timeTicks) p.vLine(tick.x, 0, f.panesHeight, pal.grid);
  for (const b of f.sessionBreaks) {
    const w = b.width;
    p.vLine(b.x, 0, f.panesHeight, b.color, b.style === "solid" ? void 0 : b.style === "dotted" ? [w, w * 2 + 1] : [4 + w, 4 + w], w);
  }
  if (f.sessionBreaks.some((b) => b.date)) {
    ctx.save();
    ctx.font = f.font.replace(/\d+(\.\d+)?px/, "11px");
    ctx.textBaseline = "bottom";
    ctx.textAlign = "right";
    let left = Infinity;
    for (const b of [...f.sessionBreaks].reverse()) {
      if (!b.date) continue;
      const w = ctx.measureText(b.date).width + 8;
      const x1 = b.x - 3 - Math.ceil(b.width / 2);
      if (x1 > left - 4 || x1 - w < 0) continue;
      ctx.fillStyle = pal.background;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(x1 - w, f.panesHeight - 18, w, 16);
      ctx.globalAlpha = 1;
      ctx.fillStyle = b.color;
      ctx.fillText(b.date, x1 - 4, f.panesHeight - 4);
      left = x1 - w;
    }
    ctx.restore();
  }
  if (m.watermark && main.height > 0) drawWatermark(ctx, f, main, m.watermark);
  const seriesWidth = f.plotWidth * (m.reveal ?? 1);
  const o = m.objects;
  const rc = { painter: p, coords: o.coords, palette: pal };
  const runOverlay = (overlay) => {
    ctx.save();
    try {
      overlay.render(rc);
    } catch (error) {
      console.error("[fnc] overlay", error);
    }
    ctx.restore();
  };
  if (o.overlays.some((x) => x.layer === "below")) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, main.top, f.plotWidth, main.height);
    ctx.clip();
    for (const overlay of o.overlays) if (overlay.layer === "below") runOverlay(overlay);
    ctx.restore();
  }
  const hasBars = f.range.to >= f.range.from;
  if (hasBars) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, main.top, seriesWidth, main.height);
    ctx.clip();
    for (const overlay of f.overlays) drawIndicatorBackgrounds(ctx, p, m, main, overlay);
    const replaced = o.drawings.replacedBars(o.barIndexAt);
    if (replaced.length) {
      ctx.save();
      const half = m.timeScale.barSpacing / 2;
      for (const [from, to] of replaced) {
        const x0 = m.timeScale.indexToX(from) - half;
        const x1 = m.timeScale.indexToX(to) + half;
        if (x1 <= 0 || x0 >= f.plotWidth) continue;
        ctx.beginPath();
        ctx.rect(0, main.top, f.plotWidth, main.height);
        ctx.rect(x0, main.top, x1 - x0, main.height);
        ctx.clip("evenodd");
      }
    }
    if (m.chartType === "candles") drawCandles2(ctx, layer.dpr, m, main);
    else if (m.chartType === "renko" || m.chartType === "lineBreak") drawCandles2(ctx, layer.dpr, m, main, m.bars, false, true);
    else if (m.chartType === "volumeCandles") drawCandles2(ctx, layer.dpr, m, main, m.bars, true);
    else if (m.chartType === "footprint") drawFootprints(ctx, layer.dpr, m, main);
    else if (m.chartType === "kagi") drawKagi(ctx, layer.dpr, m, main);
    else if (m.chartType === "pnf") drawPointFigure(ctx, layer.dpr, m, main);
    else if (m.chartType === "heikin") drawCandles2(ctx, layer.dpr, m, main, heikinAshi(m.bars));
    else if (m.chartType === "hollow") drawHollowCandles(ctx, layer.dpr, m, main);
    else if (m.chartType === "bars") drawOhlcBars(ctx, layer.dpr, m, main);
    else if (m.chartType === "baseline") drawBaseline(ctx, m, main);
    else drawLineSeries(ctx, m, main, m.chartType === "area", m.chartType === "step");
    if (replaced.length) ctx.restore();
    f.overlays.forEach((overlay, i) => drawIndicator(ctx, p, m, main, overlay, hitsFor(f.overlayIds?.[i])));
    if (f.settings.highLowMarkers) drawHighLow(p, m, main);
    f.overlays.forEach((overlay, i) => drawIndicatorTables(ctx, p, m, main, overlay, hitsFor(f.overlayIds?.[i])));
    if (f.ownScales?.length) {
      ctx.font = f.font;
      let x = 4;
      for (const own2 of f.ownScales) {
        let w = 0;
        for (const t of own2.ticks) {
          if (t.y < main.top + 6 || t.y > main.top + main.height - 6) continue;
          p.text(t.text, x, t.y, own2.color, "left", "middle");
          w = Math.max(w, ctx.measureText(t.text).width);
        }
        x += w + 8;
      }
    }
    ctx.restore();
    if (volume && volume.kind === "volume" && volume.height > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, volume.top, seriesWidth, volume.height);
      ctx.clip();
      drawVolume(ctx, layer.dpr, m, volume);
      ctx.restore();
    }
  }
  for (const pane of f.panes) {
    if (pane.kind !== "indicator" || !pane.indicator) continue;
    for (const v of gridH ? pane.ticks : []) {
      const y = pane.top + pane.scale.priceToY(v);
      if (y > pane.top && y < pane.top + pane.height) p.hLine(y, 0, f.plotWidth, pal.grid);
    }
    if (!hasBars) continue;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, pane.top, seriesWidth, pane.height);
    ctx.clip();
    drawIndicatorBackgrounds(ctx, p, m, pane, pane.indicator);
    drawIndicator(ctx, p, m, pane, pane.indicator, hitsFor(pane.id));
    drawIndicatorTables(ctx, p, m, pane, pane.indicator, hitsFor(pane.id));
    ctx.restore();
  }
  const badges = [];
  const timeBadges = [];
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, main.top, f.plotWidth, main.height);
  ctx.clip();
  for (const overlay of o.overlays) if (overlay.layer !== "below") runOverlay(overlay);
  o.trading.render(rc, m.bars, o.barIndexAt, (i) => m.timeScale.indexToX(i), o.tradingLabels, badges);
  o.drawings.render(rc, badges, m.bars, o.barIndexAt, timeBadges);
  ctx.restore();
  const lowerBadges = [];
  for (const { pane, coords } of o.lowerPanes ?? []) {
    const own2 = [];
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, pane.top, f.plotWidth, pane.height);
    ctx.clip();
    ctx.translate(0, pane.top);
    o.drawings.render({ painter: p, coords, palette: pal }, own2, m.bars, o.barIndexAt, timeBadges, pane.id);
    ctx.restore();
    if (own2.length) lowerBadges.push({ pane, badges: own2 });
  }
  const last = f.settings.lastPriceLine ? m.lastBar ?? m.bars[m.bars.length - 1] : void 0;
  const lastColor = last && last.close >= last.open ? pal.up : pal.down;
  const lastY = last && main.height > 0 ? main.scale.priceToY(last.close) : NaN;
  if (last && lastY >= 0 && lastY <= main.height) p.hLine(lastY, 0, f.plotWidth, lastColor, DOT);
  const ext = f.extendedPrice;
  const extColor = ext?.session === "pre" ? EXT_PRE : EXT_POST;
  const extY = ext && main.height > 0 ? main.scale.priceToY(ext.price) : NaN;
  const extShown = !!ext && extY >= 0 && extY <= main.height;
  if (extShown) {
    p.hLine(extY, 0, f.plotWidth, extColor, DOT);
    p.text(ext.label, f.plotWidth - 6, extY - 9, extColor, "right");
  }
  const lastShown = !!last && lastY >= 0 && lastY <= main.height;
  const lastH = f.countdown ? BADGE_HEIGHT * 2 - 4 : BADGE_HEIGHT;
  const lastTop = lastShown ? Math.min(main.height - lastH + BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, lastY)) - BADGE_HEIGHT / 2 : NaN;
  let extBadgeY = Math.min(main.height - BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, extY));
  if (extShown && lastShown && extBadgeY + BADGE_HEIGHT / 2 > lastTop && extBadgeY - BADGE_HEIGHT / 2 < lastTop + lastH) {
    const above = lastTop - 1 - BADGE_HEIGHT / 2;
    const below = lastTop + lastH + 1 + BADGE_HEIGHT / 2;
    const fitsAbove = above >= BADGE_HEIGHT / 2;
    const fitsBelow = below <= main.height - BADGE_HEIGHT / 2;
    extBadgeY = (extY < lastY ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove) ? above : below;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, main.top, f.plotWidth, main.height);
  ctx.clip();
  o.trading.renderLabels();
  ctx.restore();
  if (pal.axisBackground !== pal.background) {
    ctx.fillStyle = pal.axisBackground;
    ctx.fillRect(f.plotWidth, 0, f.width - f.plotWidth, f.panesHeight);
    ctx.fillRect(0, f.panesHeight, f.width, f.height - f.panesHeight);
  }
  for (const pane of f.panes) if (pane.kind !== "main") p.hLine(pane.top, 0, f.plotWidth, pal.border);
  p.vLine(f.plotWidth, 0, f.panesHeight, pal.border);
  p.hLine(f.panesHeight, 0, f.width, pal.border);
  const labelX = f.plotWidth + 8;
  for (const price of f.priceTicks) {
    const y = main.scale.priceToY(price);
    if (y < 8 || y > main.height - 8) continue;
    if (last && y > lastY - BADGE_HEIGHT && y < lastY + (f.countdown ? BADGE_HEIGHT * 2 - 4 : BADGE_HEIGHT)) continue;
    if (extShown && Math.abs(y - extBadgeY) < BADGE_HEIGHT) continue;
    p.text((main.tickFormat ?? m.formatPrice)(price), labelX, y, pal.axisText);
  }
  for (const pane of f.panes) {
    if (pane.kind !== "indicator") continue;
    for (const v of pane.ticks) {
      const y = pane.top + pane.scale.priceToY(v);
      if (y < pane.top + 8 || y > pane.top + pane.height - 8) continue;
      p.text((pane.tickFormat ?? pane.format)(v), labelX, y, pal.axisText);
    }
  }
  const fixed = [];
  if (last && lastY >= 0 && lastY <= main.height) {
    const h = f.countdown ? BADGE_HEIGHT * 2 - 4 : BADGE_HEIGHT;
    const y = Math.min(main.height - h + BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, lastY));
    fixed.push({ y: main.top + y - BADGE_HEIGHT / 2 + h / 2, height: h });
  }
  if (extShown) fixed.push({ y: main.top + extBadgeY, height: BADGE_HEIGHT });
  const objectBadges = placeAxisLabels(
    (main.height > 0 ? badges : []).map((b) => ({ ...b, y: main.top + Math.min(main.height - BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, b.y)), top: main.top, bottom: main.top + main.height })),
    fixed,
    BADGE_HEIGHT
  );
  for (const badge of objectBadges) fixed.push({ y: badge.y, height: BADGE_HEIGHT });
  const placed = placeAxisLabels(f.seriesLabels ?? [], fixed, BADGE_HEIGHT);
  for (const label of placed) {
    const bg = m.color(label.color);
    const y = label.y;
    p.roundRect(f.plotWidth + 2, y - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, BADGE_HEIGHT, 4, bg);
    p.text(label.text, labelX, y, isDarkColor(bg) ? "#FFFFFF" : "#191F28");
  }
  for (const badge of objectBadges) {
    const y = badge.y - main.top;
    p.roundRect(f.plotWidth + 2, y - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, BADGE_HEIGHT, 4, badge.bg);
    p.text(badge.text, labelX, y, badge.fg);
  }
  for (const { pane, badges: own2 } of lowerBadges) {
    for (const badge of own2) {
      const y = pane.top + Math.min(pane.height - BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, badge.y));
      p.roundRect(f.plotWidth + 2, y - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, BADGE_HEIGHT, 4, badge.bg);
      p.text(badge.text, labelX, y, badge.fg);
    }
  }
  if (last && lastY >= 0 && lastY <= main.height) {
    const h = f.countdown ? BADGE_HEIGHT * 2 - 4 : BADGE_HEIGHT;
    const y = Math.min(main.height - h + BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, lastY));
    p.roundRect(f.plotWidth + 2, y - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, h, 4, lastColor);
    p.text(main.format(last.close), labelX, y, "#FFFFFF");
    if (f.countdown) {
      p.ctx.save();
      p.ctx.globalAlpha = 0.85;
      p.text(f.countdown, labelX, y + BADGE_HEIGHT - 4, "#FFFFFF");
      p.ctx.restore();
    }
  }
  if (extShown) {
    const y = extBadgeY;
    p.roundRect(f.plotWidth + 2, y - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, BADGE_HEIGHT, 4, extColor);
    p.text(main.format(ext.price), labelX, y, "#FFFFFF");
  }
  const timeY = f.panesHeight + f.timeAxisHeight / 2;
  const marks = f.selectionTimes.filter((s) => s.x >= -1 && s.x <= f.plotWidth + 1);
  const own = timeBadges.filter((b) => b.x >= -1 && b.x <= f.plotWidth + 1 && !marks.some((s) => Math.abs(s.x - b.x) < 1)).map((b) => ({ ...b, label: m.formatCrosshairTime(b.time) }));
  const boxes = [...marks.map((s) => timeBadgeBox(p, f, s.label, s.x)), ...own.map((b) => timeBadgeBox(p, f, b.label, b.x))];
  for (const tick of f.timeTicks) {
    const w = p.measure(tick.label);
    if (tick.x - w / 2 < 0 || tick.x + w / 2 > f.plotWidth) continue;
    if (boxes.some((b) => tick.x + w / 2 > b.left - 4 && tick.x - w / 2 < b.right + 4)) continue;
    p.text(tick.label, tick.x, timeY, pal.axisText, "center");
  }
  if (f.selectionTimes.length > 1) {
    const xs = f.selectionTimes.map((s) => s.x);
    const left = Math.max(0, Math.min(...xs)), right = Math.min(f.plotWidth, Math.max(...xs));
    if (right > left) {
      p.ctx.save();
      p.ctx.globalAlpha = 0.14;
      p.ctx.fillStyle = pal.accent;
      p.ctx.fillRect(left, f.panesHeight, right - left, f.timeAxisHeight);
      p.ctx.restore();
    }
  }
  own.forEach((b) => drawTimeBadge(p, f, b.label, b.x, b.bg, b.fg));
  marks.forEach((s) => drawTimeBadge(p, f, s.label, s.x));
}
function timeBadgeBox(p, f, label, x) {
  p.ctx.save();
  p.ctx.font = `600 ${f.font}`;
  const w = p.measure(label) + 16;
  p.ctx.restore();
  const cx = Math.min(f.plotWidth - w / 2, Math.max(w / 2, x));
  return { left: cx - w / 2, right: cx + w / 2, cx, w };
}
function drawTimeBadge(p, f, label, x, bg = f.palette.text, fg = f.palette.background) {
  const b = timeBadgeBox(p, f, label, x);
  p.roundRect(b.left, f.panesHeight + 2, b.w, f.timeAxisHeight - 4, 3, bg);
  p.ctx.save();
  p.ctx.font = `600 ${f.font}`;
  p.text(label, b.cx, f.panesHeight + f.timeAxisHeight / 2, fg, "center");
  p.ctx.restore();
}
function drawTooltip(p, f, tip) {
  const { ctx } = p;
  const pal = f.palette;
  const lineHeight = 18;
  const pad = 10;
  const w = Math.ceil(Math.max(...tip.lines.map((l) => p.measure(l)))) + pad * 2;
  const h = tip.lines.length * lineHeight + pad * 2 - 4;
  let y = tip.side === "buy" ? tip.y + 12 : tip.y - 12 - h;
  if (y < 4) y = tip.y + 12;
  if (y + h > f.panesHeight - 4) y = tip.y - 12 - h;
  const x = Math.min(f.plotWidth - w - 4, Math.max(4, tip.x - w / 2));
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.16)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 4;
  p.roundRect(x, y, w, h, 8, pal.background);
  ctx.restore();
  tip.lines.forEach((line2, i) => {
    const color = i === 0 ? tip.side === "buy" ? pal.up : pal.down : i === tip.lines.length - 1 ? pal.textSecondary : pal.text;
    p.text(line2, x + pad, y + pad + i * lineHeight + 7, color);
  });
}
function drawOverlay(layer, m, ch, tooltip = null) {
  const ctx = layer.begin();
  const p = new Painter(ctx, layer.dpr);
  const f = m.frame;
  const pal = f.palette;
  ctx.font = f.font;
  if (m.indicators?.selected) drawIndicatorHandles(ctx, f, m.indicators.hits.handles(m.indicators.selected));
  if (tooltip) drawTooltip(p, f, tooltip);
  if (!ch) return;
  if (m.replaySelecting) {
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = pal.text;
    ctx.fillRect(ch.x, 0, f.plotWidth - ch.x, f.panesHeight);
    ctx.restore();
  }
  const mode = ch.source === "mouse" ? m.cursorMode ?? "cross" : "cross";
  if (mode === "demo") {
    const at = m.pointer ?? { x: ch.x, y: ch.y };
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#FFC400";
    ctx.beginPath();
    ctx.arc(at.x, at.y, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(at.x, at.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  if (mode === "cross") p.vLine(ch.x, 0, f.panesHeight, pal.crosshair, DASH);
  if (mode === "dot") {
    const at = m.pointer ?? { x: ch.x, y: ch.y };
    ctx.beginPath();
    ctx.arc(at.x, at.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = pal.background;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(at.x, at.y, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = pal.text;
    ctx.fill();
  }
  if (ch.source !== "sync") drawCrosshairValue(p, m, ch, mode === "cross");
  drawTimeBadge(p, f, m.formatCrosshairTime(ch.time), ch.x);
}
function drawIndicatorHandles(ctx, f, handles) {
  if (!handles.length) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, f.plotWidth, f.panesHeight);
  ctx.clip();
  ctx.lineWidth = 1.5;
  const half = 3;
  for (const h of handles) {
    if (h.x < -half || h.x > f.plotWidth + half || h.y < -half || h.y > f.panesHeight + half) continue;
    ctx.fillStyle = f.palette.background;
    ctx.strokeStyle = h.color;
    ctx.fillRect(h.x - half, h.y - half, half * 2, half * 2);
    ctx.strokeRect(h.x - half, h.y - half, half * 2, half * 2);
  }
  ctx.restore();
}
function drawCrosshairValue(p, m, ch, lines = true) {
  const f = m.frame;
  const pal = f.palette;
  const ctx = p.ctx;
  if (lines) p.hLine(ch.y, 0, f.plotWidth, pal.crosshair, DASH);
  if (ch.source === "touch" && ch.snapped !== false) {
    ctx.beginPath();
    ctx.arc(ch.x, ch.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = pal.background;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ch.x, ch.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = ch.bar.close >= ch.bar.open ? pal.upCandle : pal.downCandle;
    ctx.fill();
  }
  const pane = f.panes.find((x) => x.id === ch.pane);
  const valueLabel = pane ? pane.format(ch.value) : m.formatPrice(ch.value);
  const by = Math.min(f.panesHeight - BADGE_HEIGHT / 2, Math.max(BADGE_HEIGHT / 2, ch.y));
  p.roundRect(f.plotWidth + 2, by - BADGE_HEIGHT / 2, f.width - f.plotWidth - 4, BADGE_HEIGHT, 4, pal.text);
  p.text(valueLabel, f.plotWidth + 8, by, pal.background);
}

// src/render/screenshot-legend.ts
var ROW_GAP = 2;
var DOT2 = 8;
var DOT_GAP = 6;
var LEGEND_LEFT = 12;
var LEGEND_TOP = 8;
var LEGEND_RIGHT_CLEARANCE = 80;
function layoutLegend(rows, left, top, maxWidth, measure) {
  const runs = [];
  let y = top;
  let right = left;
  rows.forEach((row, i) => {
    if (i > 0) y += ROW_GAP;
    let x = left;
    let lineStart = true;
    const widths = row.groups.map((g) => g.reduce((w, r) => w + runWidth(r, row.size, measure), 0));
    row.groups.forEach((group, gi) => {
      const w = widths[gi];
      if (!lineStart && x + row.gap + w > left + maxWidth) {
        y += row.lineHeight;
        x = left;
        lineStart = true;
      }
      if (!lineStart) x += row.gap;
      for (const run of group) {
        runs.push({ run, x, y: y + row.lineHeight / 2, size: row.size });
        x += runWidth(run, row.size, measure);
      }
      right = Math.max(right, x);
      lineStart = false;
    });
    y += row.lineHeight;
  });
  return { runs, bottom: y, right };
}
function runWidth(run, size, measure) {
  return (run.dot ? DOT2 + DOT_GAP : 0) + (run.text ? measure(run.text, size, run.weight ?? 400) : 0);
}
var font = (size, weight, family) => `${weight} ${size}px ${family}`;
function canvasMeasure(ctx, family) {
  return (text, size, weight) => {
    ctx.font = font(size, weight, family);
    return ctx.measureText(text).width;
  };
}
function paintLegend(ctx, layout, family, backdrop) {
  ctx.save();
  if (backdrop && layout.runs.length) {
    const pad = 4;
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = backdrop.color;
    ctx.beginPath();
    ctx.roundRect(backdrop.left - pad, backdrop.top - pad, layout.right - backdrop.left + pad * 2, layout.bottom - backdrop.top + pad * 2, 6);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  for (const { run, x, y, size } of layout.runs) {
    let tx = x;
    if (run.dot) {
      ctx.fillStyle = run.color;
      ctx.beginPath();
      ctx.arc(x + DOT2 / 2, y, DOT2 / 2, 0, Math.PI * 2);
      ctx.fill();
      tx += DOT2 + DOT_GAP;
      if (!run.text) continue;
    }
    ctx.font = font(size, run.weight ?? 400, family);
    ctx.fillStyle = run.color;
    ctx.fillText(run.text, tx, y);
  }
  ctx.restore();
}

// src/compare-align.ts
function alignCloses(mainTimes, other, byDate) {
  const key = byDate ? (t) => Math.floor((t + DAY_MS / 2) / DAY_MS) : (t) => t;
  const values = new Float64Array(mainTimes.length).fill(Number.NaN);
  let j = -1;
  for (let i = 0; i < mainTimes.length; i++) {
    const k = key(mainTimes[i]);
    while (j + 1 < other.length && key(other[j + 1].time) <= k) j++;
    if (j >= 0) values[i] = other[j].close;
  }
  return values;
}

// src/session.ts
var DAY = 864e5;
var MINUTE2 = 6e4;
function sessionStatus(session, timeZone, now = Date.now()) {
  if (session.trim().toLowerCase() === "24x7") return { open: true, nextChange: null };
  const match = /^(\d{2})(\d{2})-(\d{2})(\d{2})(?::([1-7]+))?$/.exec(session.trim());
  if (!match) return { open: true, nextChange: null };
  const openMin = Number(match[1]) * 60 + Number(match[2]);
  const closeMin = Number(match[3]) * 60 + Number(match[4]);
  const days = new Set((match[5] ?? "12345").split("").map(Number));
  const offset = timeZoneOffset(now, timeZone);
  const localMidnight = Math.floor((now + offset) / DAY) * DAY;
  for (let d = -1; d <= 8; d++) {
    const dayStart = localMidnight + d * DAY;
    const isoWeekday2 = (new Date(dayStart).getUTCDay() + 6) % 7 + 1;
    if (!days.has(isoWeekday2)) continue;
    const open = dayStart + openMin * MINUTE2 - offset;
    const close = dayStart + closeMin * MINUTE2 - offset;
    if (now < open) return { open: false, nextChange: open };
    if (now < close) return { open: true, nextChange: close };
  }
  return { open: false, nextChange: null };
}
function sessionEvents(session, timeZone, from, to) {
  const s = session.trim().toLowerCase();
  const match = /^(\d{2})(\d{2})-(\d{2})(\d{2})(?::([1-7]+))?$/.exec(s);
  if (s !== "24x7" && !match || !(to >= from) || to - from > 3660 * DAY) return [];
  const openMin = match ? Number(match[1]) * 60 + Number(match[2]) : 0;
  const closeMin = match ? Number(match[3]) * 60 + Number(match[4]) : 0;
  const days = new Set((match?.[5] ?? "12345").split("").map(Number));
  const out = [];
  const push = (time, kind) => {
    if (time >= from && time <= to) out.push({ time, kind });
  };
  let offset = timeZoneOffset(from, timeZone);
  for (let day = Math.floor((from + offset) / DAY) * DAY - DAY; day - offset <= to + DAY; day += DAY) {
    offset = timeZoneOffset(day - offset, timeZone);
    if (!match) {
      push(day - offset, "open");
      continue;
    }
    const isoWeekday2 = (new Date(day).getUTCDay() + 6) % 7 + 1;
    if (!days.has(isoWeekday2)) continue;
    push(day + openMin * MINUTE2 - offset, "open");
    push(day + (closeMin <= openMin ? DAY : 0) + closeMin * MINUTE2 - offset, "close");
  }
  return out.sort((a, b) => a.time - b.time);
}

// src/trading-time.ts
var DAY2 = 864e5;
var MINUTE3 = 6e4;
function parseSession(session) {
  const m = /^(\d{2})(\d{2})-(\d{2})(\d{2})(?::([1-7]+))?$/.exec(session.trim());
  if (!m) return null;
  const open = Number(m[1]) * 60 + Number(m[2]);
  const close = Number(m[3]) * 60 + Number(m[4]);
  const length = ((close - open) % 1440 + 1440) % 1440 || 1440;
  return { open, length, days: new Set((m[5] ?? "12345").split("").map(Number)) };
}
var isoWeekday = (d) => ((d + 3) % 7 + 7) % 7 + 1;
function tradingClock(session, timeZone, step2, times2) {
  const s = parseSession(session);
  if (!s || !(step2 > 0) || step2 >= 7 * DAY2 || times2.length === 0) return null;
  const tradingDays = [];
  for (let m = 0; m < 7; m++) if (s.days.has(isoWeekday(m))) tradingDays.push(m);
  if (tradingDays.length === 0) return null;
  const perWeek = tradingDays.length;
  const before = [0];
  for (let m = 0; m < 7; m++) before.push(before[m] + (s.days.has(isoWeekday(m)) ? 1 : 0));
  const local = (t) => t + timeZoneOffset(t, timeZone);
  const utc = (l) => l - timeZoneOffset(l - timeZoneOffset(l, timeZone), timeZone);
  const ofDay = (l) => (l % DAY2 + DAY2) % DAY2;
  const seen = /* @__PURE__ */ new Map();
  const days = /* @__PURE__ */ new Set();
  for (const t of times2) {
    const l = local(t);
    const day = Math.floor(l / DAY2);
    days.add(day);
    const tod = ofDay(l);
    let on = seen.get(tod);
    if (!on) seen.set(tod, on = /* @__PURE__ */ new Set());
    on.add(day);
  }
  const lastOfDay = ofDay(local(times2[times2.length - 1]));
  const daily = step2 >= DAY2;
  const perBar = daily ? step2 / DAY2 : 1;
  let open;
  let starts;
  let ends;
  if (daily) {
    let best = lastOfDay;
    let most = 0;
    for (const [tod, on] of seen) if (on.size > most) [best, most] = [tod, on.size];
    open = best;
    starts = [0];
    ends = [DAY2];
  } else {
    open = s.open * MINUTE3;
    const length = s.length * MINUTE3;
    const need = Math.max(2, Math.ceil(days.size / 5));
    const rel = (tod) => ofDay(tod - open);
    starts = days.size >= 2 ? [...seen].filter(([, on]) => on.size >= need).map(([tod]) => rel(tod)).sort((a, b) => a - b) : [];
    if (starts.length === 0) {
      const phase = ofDay(lastOfDay - open) % step2;
      for (let r = 0; r < length; r = r === 0 && phase > 0 ? phase : r + step2) starts.push(r);
    }
    ends = starts.map((r, j) => Math.min(j + 1 < starts.length ? starts[j + 1] : DAY2, r + step2, r < length ? length : DAY2));
  }
  const slots = starts.length;
  const tradingBefore = (d) => {
    const q = Math.floor(d / 7);
    return q * perWeek + before[d - q * 7];
  };
  const within = (r) => {
    let lo = 0;
    let hi = slots - 1;
    let j = -1;
    while (lo <= hi) {
      const mid = lo + hi >> 1;
      if (starts[mid] <= r) [j, lo] = [mid, mid + 1];
      else hi = mid - 1;
    }
    if (j < 0) return 0;
    return r >= ends[j] ? j + 1 : j + (r - starts[j]) / (ends[j] - starts[j]);
  };
  return {
    barsAt(time) {
      const x = local(time) - open;
      const d = Math.floor(x / DAY2);
      const inDay = s.days.has(isoWeekday(d)) ? within(x - d * DAY2) : 0;
      return (tradingBefore(d) * slots + inDay) / perBar;
    },
    timeAt(bars) {
      const v = bars * perBar;
      const k = Math.floor(v / slots);
      const rest = v - k * slots;
      const q = Math.floor(k / perWeek);
      const d = q * 7 + tradingDays[k - q * perWeek];
      const j = Math.min(slots - 1, Math.floor(rest));
      return utc(d * DAY2 + open + starts[j] + (rest - j) * (ends[j] - starts[j]));
    }
  };
}
function barsKeepSession(times2, session, timeZone, step2) {
  const s = parseSession(session);
  if (!s || times2.length === 0) return false;
  const daily = step2 >= DAY2;
  let inside = 0;
  for (const t of times2) {
    const l = t + timeZoneOffset(t, timeZone);
    const day = Math.floor(l / DAY2);
    if (daily) {
      if (s.days.has(isoWeekday(day)) || s.days.has(isoWeekday(day + 1))) inside++;
      continue;
    }
    const x = l - s.open * MINUTE3;
    const d = Math.floor(x / DAY2);
    const r = x - d * DAY2;
    if (r < s.length * MINUTE3 && s.days.has(isoWeekday(d)) || r + step2 > DAY2 && s.days.has(isoWeekday(d + 1))) inside++;
  }
  return inside >= times2.length * 0.9;
}

// src/theme.ts
var FONT_STACK = "Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Segoe UI', Roboto, sans-serif";
var DIRECTION_COLORS = {
  kr: { up: "#F04452", down: "#3182F6" },
  global: { up: "#12B886", down: "#F04452" }
};
var lightTheme = {
  background: "#FFFFFF",
  surface: "#F2F4F6",
  text: "#191F28",
  textSecondary: "#8B95A1",
  grid: "#F2F4F6",
  border: "#E5E8EB",
  crosshair: "#8B95A1",
  ...DIRECTION_COLORS.kr,
  accent: "#3182F6",
  fontFamily: FONT_STACK,
  fontSize: 12,
  radius: 8
};
var darkTheme = {
  ...lightTheme,
  background: "#17171C",
  surface: "#202027",
  text: "#E4E4E5",
  textSecondary: "#7E7E87",
  grid: "#202027",
  border: "#2C2C35",
  crosshair: "#7E7E87"
};
var directionColors = (preset) => ({ ...DIRECTION_COLORS[preset] });
function createTheme(base, overrides = {}, direction) {
  return { ...base, ...direction ? DIRECTION_COLORS[direction] : {}, ...overrides };
}

// src/chart.ts
var ERASER_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cpath d='M3 15.5 12.5 6l5 5L10 18.5H6z' fill='%23fff' stroke='%23222' stroke-width='1.4' stroke-linejoin='round'/%3E%3Cpath d='M7.5 11 12.5 16' stroke='%23222' stroke-width='1.4'/%3E%3C/svg%3E") 4 18, auto`;
var CURSOR_CSS = { cross: "crosshair", dot: "none", arrow: "default", demo: "none", eraser: ERASER_CURSOR };
var FOOTPRINT_MAX_SPACING = 240;
var ACTION_DRAG_SLOP = 4;
var NO_REPLAY = ["renko", "kagi", "lineBreak", "pnf", "footprint"];
var RANDOM_POOL = 1500;
var RANDOM_BEFORE = 60;
var RANDOM_AFTER = 30;
var FOOTPRINT_OPEN_SPACING = 80;
var TIME_AXIS_HEIGHT = 28;
var MIN_PRICE_AXIS_WIDTH = 56;
var OWN_SCALE_MARGIN = 0.06;
var PANE_WEIGHT = { main: 4, volume: 1, indicator: 1.3 };
var MIN_PANE_HEIGHT = 32;
var SHORT_CHART = 560;
var MIN_MAIN_SHARE = 0.55;
var INDICATOR_LEGEND_ROOM = 18;
var MIN_SHORT_PANE = 20;
var PANE_BORDER_GRAB = 4;
var HISTORY_TRIGGER_BARS = 20;
var MAX_HISTORY_REQUEST = 2e4;
var HISTORY_RETRY_MS = [3e3, 6e4];
var MAX_INDICATOR_LOOKBACK = 5e3;
var TIME_LABEL_MIN_GAP = 72;
var PRICE_TICK_SPACING = 48;
function shade(color) {
  const hex = /^#([0-9a-f]{6})$/i.exec(color);
  const rgb = hex ? [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) : /rgba?\(([^)]+)\)/.exec(color)?.[1]?.split(",").slice(0, 3).map(Number) ?? null;
  if (!rgb || rgb.some((v2) => !Number.isFinite(v2))) return color;
  const dark = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2] < 128;
  const k = dark ? 1.6 : 0.92;
  const v = rgb.map((x) => Math.max(0, Math.min(255, Math.round(dark ? x * k + 8 : x * k))));
  return `rgb(${v.join(", ")})`;
}
var PRICE_TWEEN_MS = 260;
var AXIS_TWEEN_TAU = 70;
var REVEAL_MS = 750;
var HIT_TOLERANCE = { mouse: 5, touch: 14 };
var FREE_PANE_DRAG_PX = 12;
var COMPARE_COLORS = ["#F06595", "#15AABF", "#FF9F0A", "#7048E8", "#12B886"];
var MAX_COMPARES = COMPARE_COLORS.length;
var HISTORY_LIMIT = 100;
var sortedJson = (json) => {
  const sort = (v) => Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v;
  return JSON.stringify(sort(JSON.parse(json)));
};
function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1e3));
  const d = Math.floor(total / 86400);
  const h = Math.floor(total % 86400 / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  const two = (n) => String(n).padStart(2, "0");
  if (d > 0) return `${d}d ${two(h)}:${two(m)}`;
  return h > 0 ? `${h}:${two(m)}:${two(s)}` : `${two(m)}:${two(s)}`;
}
function formatPercent(v, decimals) {
  const rounded = Number(v.toFixed(decimals));
  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(decimals)}%`;
}
function firstFinite(values, from) {
  for (let i = Math.max(0, from); i < values.length; i++) if (!Number.isNaN(values[i])) return values[i];
  return Number.NaN;
}
function fallbackResolution(requested, supported) {
  if (!supported?.length || supported.includes(requested)) return requested;
  if (derivedBase(requested, supported)) return requested;
  const target = resolutionToMs(requested);
  const sorted = [...supported].sort((a, b) => resolutionToMs(a) - resolutionToMs(b));
  return [...sorted].reverse().find((r) => resolutionToMs(r) <= target) ?? sorted[0];
}
var CLIPBOARD_KEY = "fnc-drawing-clipboard";
var clipboard = null;
function readClipboard() {
  if (clipboard) return clipboard;
  try {
    const raw = JSON.parse(globalThis.localStorage?.getItem(CLIPBOARD_KEY) ?? "null");
    if (raw && typeof raw.type === "string" && Array.isArray(raw.points)) clipboard = raw;
  } catch {
  }
  return clipboard;
}
var COPY_SHIFT_PX = 24;
var COPY_SHIFT_BARS = 3;
var activeChart = null;
function createChart(container, options = {}) {
  return new Chart(container, options);
}
var Chart = class {
  timeScale;
  root;
  /** The document / window the chart lives in — not always the page's own (a picture-in-picture window, an iframe). */
  doc;
  win;
  mainLayer;
  overlayLayer;
  /** The bars shown: the feed's own, or (renko · kagi · line break · P&F) made from them (PriceBarStore). */
  store = new BarStore();
  /** sessionClock()'s clock for these bars (null: they don't keep to the session). */
  clocks = { key: "", clock: null };
  mainScale = new PriceScale({ top: 0.08, bottom: 0.08 });
  // 거래량 never goes under 0: dragged or stretched, its bars stop at the pane's bottom.
  volumeScale = Object.assign(new PriceScale({ top: 0.2, bottom: 0 }), { floor: 0 });
  /** The visible bars' volume averages, worked out with the frame's scales (autoScale). */
  volumeMaFrame = [];
  indicators;
  indicatorScales = /* @__PURE__ */ new Map();
  emitter = new Emitter();
  colors;
  interaction;
  cleanups = [];
  drawings;
  overlays = [];
  /** Where each indicator was drawn last frame (for clicks), and the one selected by a click. */
  indicatorHits = new IndicatorHits();
  selectedIndicatorId = null;
  legendExtras = [];
  legendSeq = 0;
  trading;
  tradingSync;
  tooltipKey = null;
  chartType = "candles";
  magnet = "off";
  objectDrag = null;
  /** A label button pressed: where, and whether it has turned into dragging its line. */
  actionPress = null;
  /** The press on a drawing that was already selected: releasing it without a drag edits its text. */
  reclick = null;
  theme;
  locale;
  formatter;
  pricePrecision;
  tickSize;
  settingsValue;
  /** Drawings of symbols other than the current one (the current set lives in DrawingManager). */
  drawingsBySymbol = /* @__PURE__ */ new Map();
  stateQueued = false;
  datafeed;
  historyBatchSize;
  size = { width: 0, height: 0, dpr: 1 };
  priceAxisWidth = MIN_PRICE_AXIS_WIDTH;
  frame = null;
  crosshair = null;
  cursor = "cross";
  appCursors;
  /** ChartOptions.keyboardShortcuts. */
  keyboardShortcuts;
  /** ChartOptions.priceAutoScale: whether fitting the price axis turns 자동 맞춤 on, or fits just once. */
  autoScaleOnFit;
  /** Fit the price axis in the next frame with candles, without turning 자동 맞춤 on. */
  fitOnce = false;
  /** Time (UTC ms) of a crosshair mirrored from a linked chart; see setSyncedCrosshair(). */
  syncedTime = null;
  lastCrosshairKey = "";
  lastRangeKey = "";
  lastLayoutKey = "";
  lastAutoScaleKey = "";
  dataVersion = 0;
  emittedDataVersion = -1;
  rafId = 0;
  mainDirty = true;
  destroyed = false;
  symbol = null;
  resolution = null;
  /** The datafeed link: which load is current, realtime bars and quotes, pausing (feed-session.ts). */
  session;
  /** 'footprint': the footprints by bar time, and the feed's stream of them (for a symbol · interval, from a time on). */
  footprints = /* @__PURE__ */ new Map();
  footprintSub = null;
  /** The bar width before 볼륨 풋프린트 widened it, and the usual widest. */
  spacingBeforeFootprint = null;
  maxBarSpacing;
  hiddenTimer;
  pauseWhenHidden;
  displayTimezone;
  loadingHistory = false;
  /**
   * Bumped by every data replacement (setData) and history request: a page answers only if it
   * is still the latest request for the bars on screen. (The load token alone isn't enough — a
   * page requested while setSymbol() awaits carries the new token but the old symbol's bars.)
   */
  historyRequest = 0;
  /** setSymbol() is between its request and setData(). */
  symbolLoading = false;
  noMoreHistory = false;
  historyRequestedFor = Number.NaN;
  /** Older pages failing in a row, and the next try. */
  historyFails = 0;
  historyRetry;
  /** Counts `load()` calls: one overtaken by a newer one stops. */
  loadRun = 0;
  countdownLabel = null;
  /** Undo/redo of drawings + indicators, as JSON snapshots. */
  history = { undo: [], redo: [], current: "", applying: false };
  compares = /* @__PURE__ */ new Map();
  /** 가격 축 비율 고정: axis units per pixel × bar spacing, as it was when turned on (null: take it now). */
  priceBarRatio = null;
  /** 타임프레임: bars of longer intervals indicators are computed on (fetched once per symbol and interval). */
  higher = /* @__PURE__ */ new Map();
  higherCache = /* @__PURE__ */ new Map();
  compareVersion = 0;
  /** Base bar index of the % axis and compare lines (the first visible bar). */
  percentBaseIndex = 0;
  replayState = null;
  /**
   * Intrabar replay (setReplayUpdate): each hidden bar plays as the smaller bars it's made of —
   * the next bar shows partway (its O/H/L/C/V so far) until its last piece, then whole. Pieces come
   * from the datafeed per bar and a couple ahead; while one is still loading, a step waits.
   */
  replayUpdate = null;
  replayPieces = /* @__PURE__ */ new Map();
  /** Pieces of the next hidden bar already shown. */
  replayShown = 0;
  replaySelecting = false;
  /** 가격 변동 애니메이션: the last bar's close sliding from `from` to `to` (performance.now() at `start`). */
  priceTween = null;
  /** 가격 축 애니메이션: the price-pane range on screen, easing toward the fitted one each frame. */
  axisShown = null;
  /** The next frame shows the fitted range at once (new data, another axis mode). */
  axisSnap = true;
  /** 로드 시 그리기 효과: when the series began drawing in (performance.now()), or null. */
  revealStart = null;
  /** Something above is still moving: paint again next frame. */
  animating = false;
  /** When the last live tick came (performance.now): ticks faster than PRICE_TWEEN_MS don't slide. */
  lastTickAt = -Infinity;
  /** Pane height weights the user set by dragging borders (unset panes use PANE_WEIGHT). */
  paneWeights = /* @__PURE__ */ new Map();
  paneWeightTotal = 1;
  /** A lower pane shown big for now (double-click / menu); not saved with the chart state. */
  maximized = null;
  /** How many indicator panes sit above the volume pane (the user moves it with ↑ / ↓). */
  volumeSlot = 0;
  constructor(container, options = {}) {
    this.theme = { ...lightTheme, ...options.theme };
    this.locale = options.locale ?? browserLocale();
    this.formatter = new TimeFormatter(options.timezone ?? defaultTimeZone(), this.locale);
    this.pricePrecision = options.pricePrecision ?? 2;
    this.tickSize = options.tickSize ?? 0;
    this.settingsValue = { ...DEFAULT_CHART_SETTINGS, ...options.settings };
    this.keyboardShortcuts = options.keyboardShortcuts ?? true;
    this.autoScaleOnFit = options.priceAutoScale ?? true;
    if (!this.autoScaleOnFit) {
      this.mainScale.autoScale = false;
      this.fitOnce = true;
    }
    if (options.volume !== void 0) this.settingsValue.volume = options.volume;
    this.datafeed = options.datafeed && withDerivedResolutions(options.datafeed);
    this.session = new FeedSession(this.datafeed, {
      bar: (bar2) => this.update(bar2),
      reconnect: () => void this.reload(),
      connection: (state) => this.emitter.emit("connectionChange", state),
      quote: (quote, extendedMoved) => {
        this.emitter.emit("quoteChange", quote);
        if (extendedMoved) this.invalidate();
      }
    });
    this.historyBatchSize = options.historyBatchSize ?? 300;
    this.pauseWhenHidden = options.pauseWhenHidden ?? 6e4;
    this.displayTimezone = options.displayTimezone;
    if (options.displayTimezone) this.formatter = new TimeFormatter(options.displayTimezone, this.locale);
    this.timeScale = new TimeScale({ ...DEFAULT_TIME_SCALE_OPTIONS, ...options.timeScale });
    this.maxBarSpacing = this.timeScale.options.maxBarSpacing;
    this.doc = container.ownerDocument;
    this.win = this.doc.defaultView ?? window;
    this.root = this.doc.createElement("div");
    this.root.className = "fnc-chart";
    this.root.translate = false;
    Object.assign(this.root.style, {
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      userSelect: "none"
    });
    this.root.style.setProperty("-webkit-user-select", "none");
    this.root.style.setProperty("-webkit-touch-callout", "none");
    this.root.style.setProperty("-webkit-tap-highlight-color", "transparent");
    const probe = this.doc.createElement("span");
    probe.style.display = "none";
    this.root.appendChild(probe);
    container.appendChild(this.root);
    this.colors = new ColorResolver(probe);
    this.indicators = new IndicatorManager(indicatorRegistry(options.indicatorDefinitions));
    this.indicators.timeframeSource = (cfg) => this.timeframeInput(cfg);
    this.drawings = new DrawingManager((change) => {
      this.invalidate();
      if (change === "commit") {
        this.emitter.emit("drawingsChange", this.getDrawings());
        this.stateChanged();
        this.recordHistory();
      }
      if (change === "tool") this.emitter.emit("drawingToolChange", this.drawings.tool);
      if (change === "hidden") this.emitter.emit("drawingsHiddenChange", this.drawings.hiddenAll);
      if (change === "defaults") this.emitter.emit("drawingDefaultsChange", { ...this.drawings.defaults });
      if (change === "defaults") return;
      if (change === "text") {
        const id = this.drawings.textEditId;
        this.drawings.textEditId = null;
        if (id) this.requestTextEdit(id);
        return;
      }
      if (change !== "preview") {
        const d = this.drawings.selected;
        if (d && this.selectedIndicatorId) this.selectIndicator(null);
        this.emitter.emit("selectionChange", d ? { ...d, points: d.points.map((p) => ({ ...p })) } : null);
      }
    }, drawingRegistry(options.drawingDefinitions));
    this.drawings.paneOf = (d) => this.drawingPane(d);
    this.appCursors = options.cursorDefinitions ?? [];
    this.history.current = this.historySnapshot();
    this.trading = new TradingLayer(() => this.invalidate());
    this.tradingSync = new TradingSync(this.trading, (error) => this.emitter.emit("error", error));
    this.tradingSync.adapter = options.trading ?? null;
    this.mainLayer = new CanvasLayer(this.root);
    this.overlayLayer = new CanvasLayer(this.root);
    this.interaction = new Interaction(this.createInteractionHost(), this.overlayLayer.canvas);
    this.observeSize();
    this.observeThemeVariables();
    this.observeKeyboard();
    this.observeCountdown();
    this.observeVisibility();
    this.observeFonts();
  }
  // ── Public API ──────────────────────────────────────────────────────
  /** Replaces all bars and scrolls to the latest. */
  setData(bars) {
    this.endReplay(false);
    this.store.set(bars);
    this.timeScale.barCount = this.store.length;
    this.timeScale.rightOffset = this.timeScale.options.rightOffset;
    this.fitPrice();
    this.volumeScale.autoScale = true;
    this.priceTween = null;
    this.axisSnap = true;
    this.revealStart = this.settingsValue.drawOnLoad && bars.length > 0 ? this.win.performance.now() : null;
    this.noMoreHistory = false;
    this.historyRequestedFor = Number.NaN;
    this.historyFails = 0;
    clearTimeout(this.historyRetry);
    this.historyRequest++;
    this.loadingHistory = false;
    this.dataVersion++;
    this.invalidate();
  }
  /** Realtime tick: same time as the last bar updates it, a newer time appends a bar. */
  update(bar2) {
    const replay = this.replayState;
    if (replay && (replay.future.length > 0 || bar2.time > (this.store.last()?.time ?? -Infinity))) {
      const tail = replay.future[replay.future.length - 1];
      if (tail && tail.time === bar2.time) replay.future[replay.future.length - 1] = bar2;
      else if (!tail || bar2.time > tail.time) replay.future.push(bar2);
      return;
    }
    const before = this.store.last();
    const result = this.store.upsert(bar2);
    if (result === "ignored") return;
    if (before && bar2.time >= before.time) this.tweenPrice(before, bar2, result === "append");
    if (result === "append") {
      this.timeScale.barCount = this.store.length;
      if (this.timeScale.rightOffset < 0) this.timeScale.rightOffset -= 1;
    }
    this.dataVersion++;
    this.invalidate();
  }
  /** 가격 변동 애니메이션: the last close slides from where it is on screen to `bar.close`. */
  tweenPrice(before, bar2, appended) {
    if (!this.settingsValue.priceAnimation || this.store instanceof PriceBarStore) {
      this.priceTween = null;
      return;
    }
    const now = this.win.performance.now();
    const fast = now - this.lastTickAt < PRICE_TWEEN_MS;
    this.lastTickAt = now;
    if (fast) {
      this.priceTween = null;
      return;
    }
    const from = appended ? bar2.open : this.shownClose(now) ?? before.close;
    this.priceTween = from === bar2.close ? null : { time: bar2.time, from, to: bar2.close, start: now };
  }
  /** The last bar's close as drawn at `now` while it slides (null: no slide on). */
  shownClose(now) {
    const tw = this.priceTween;
    if (!tw || this.store.last()?.time !== tw.time) return null;
    const t = Math.min(1, (now - tw.start) / PRICE_TWEEN_MS);
    if (t >= 1) return null;
    const e = 1 - (1 - t) ** 3;
    return tw.from + (tw.to - tw.from) * e;
  }
  /** Adds older bars (history paging). The view stays where it is. */
  prependData(bars, options = {}) {
    this.store.prepend(bars);
    this.timeScale.barCount = this.store.length;
    if (options.noMoreData) this.noMoreHistory = true;
    this.dataVersion++;
    this.invalidate();
  }
  get bars() {
    return this.store.bars;
  }
  /** The time zone times are shown in (the chart's display time zone, else the symbol's). */
  get timeZone() {
    return this.displayTimezone ?? this.symbol?.timezone ?? "UTC";
  }
  get symbolInfo() {
    return this.symbol;
  }
  /** Loads a symbol through the datafeed, then follows realtime updates. */
  async setSymbol(symbol, resolution) {
    const feed = this.datafeed;
    if (!feed) throw new Error("funnest-charts: setSymbol() requires the `datafeed` option");
    const { token, keepQuotes } = this.session.begin(symbol, resolution);
    this.endReplay(false);
    this.emitter.emit("loadingChange", true);
    this.symbolLoading = true;
    let info;
    let result;
    try {
      info = await feed.resolveSymbol(symbol);
      if (!this.session.current(token)) return;
      resolution = fallbackResolution(resolution, info.supportedResolutions);
      result = await this.session.latest(info, resolution, this.historyBatchSize, resolutionToMs(resolution));
      if (!this.session.current(token)) return;
    } finally {
      if (this.session.current(token)) {
        this.symbolLoading = false;
        this.session.settle(token);
        this.emitter.emit("loadingChange", false);
      }
    }
    const previous = this.symbol?.symbol ?? "";
    if (previous !== info.symbol) {
      const current = this.getDrawings();
      if (current.length) this.drawingsBySymbol.set(previous, current);
      this.restoreDrawingsFor(info.symbol);
    }
    this.symbol = info;
    this.resolution = resolution;
    this.priceBarRatio = null;
    if (this.settingsValue.lockRatio) this.fitPrice();
    this.drawings.resolution = resolution;
    this.higher.clear();
    this.higherCache.clear();
    this.formatter = new TimeFormatter(this.displayTimezone ?? info.timezone, this.locale);
    this.pricePrecision = info.pricePrecision;
    this.tickSize = info.tickSize;
    this.setData(result.bars);
    this.noMoreHistory = result.noMoreData;
    void this.tradingSync.load(info, result.bars[0]?.time ?? Date.now());
    this.session.follow(info, resolution, token, keepQuotes);
    if (this.compares.has(info.symbol)) this.removeCompare(info.symbol);
    for (const entry of this.compares.values()) void this.reloadCompare(entry);
    this.emitter.emit("symbolChange", info);
    this.stateChanged();
  }
  /**
   * After a reconnect (or the tab coming back from a pause): the bars are thrown away and loaded
   * again as on first load — not patched — then realtime is followed again. What the view showed
   * stays: the latest bar at the right edge if it was there, else the same time span (older
   * history loaded first if needed). Zoom, indicators, drawings and trading marks are kept.
   */
  async reload() {
    const feed = this.datafeed;
    const info = this.symbol;
    const resolution = this.resolution;
    if (!feed || !info || !resolution || this.replayState || this.destroyed) return;
    const { token, keepQuotes } = this.session.restart(info.symbol);
    const ts = this.timeScale;
    const atRealtime = this.isAtRealtime();
    const visible = this.getVisibleTimeRange();
    const spacing = ts.barSpacing;
    const rightOffset = ts.rightOffset;
    let result = null;
    try {
      result = await this.session.latest(info, resolution, this.historyBatchSize, resolutionToMs(resolution));
    } catch (error) {
      this.emitter.emit("error", error);
    }
    if (!this.session.current(token)) return;
    if (result) {
      this.store.set(result.bars);
      ts.barCount = this.store.length;
      this.noMoreHistory = result.noMoreData;
      this.historyRequestedFor = Number.NaN;
      this.historyFails = 0;
      clearTimeout(this.historyRetry);
      this.historyRequest++;
      this.loadingHistory = false;
      this.higher.clear();
      this.higherCache.clear();
      this.dataVersion++;
      ts.barSpacing = spacing;
      ts.rightOffset = atRealtime ? Math.max(0, rightOffset) : rightOffset;
      ts.clamp();
      this.invalidate();
    }
    this.session.follow(info, resolution, token, keepQuotes);
    for (const entry of this.compares.values()) void this.reloadCompare(entry);
    if (result && !atRealtime && visible) {
      await this.loadHistoryUntil(visible.from);
      if (this.session.current(token)) this.setVisibleTimeRange(visible);
    }
  }
  /** The tab hidden for `pauseWhenHidden`: lets go of the feed until it shows again. */
  pauseLive() {
    this.hiddenTimer = void 0;
    if (!this.symbol || this.replayState || this.destroyed || this.session.paused) return;
    this.session.pause();
    this.stopFootprints();
    for (const entry of this.compares.values()) {
      entry.unsubscribe?.();
      entry.unsubscribe = null;
    }
  }
  /**
   * A web font arriving (or a piece of one: a unicode-range subset fetched when its letters are
   * first drawn): canvas text drawn before it used a fallback font, so draw again with it.
   */
  observeFonts() {
    const fonts = this.root.ownerDocument?.fonts;
    if (!fonts?.addEventListener) return;
    const onLoaded = () => {
      Painter.forgetFontMetrics();
      this.invalidate();
    };
    fonts.addEventListener("loadingdone", onLoaded);
    this.cleanups.push(() => fonts.removeEventListener("loadingdone", onLoaded));
  }
  observeVisibility() {
    const doc = this.root.ownerDocument;
    if (this.pauseWhenHidden === false || !doc) return;
    const delay = this.pauseWhenHidden;
    const onChange = () => {
      if (doc.visibilityState === "hidden") {
        if (!this.hiddenTimer && !this.session.paused) this.hiddenTimer = setTimeout(() => this.pauseLive(), delay);
        return;
      }
      clearTimeout(this.hiddenTimer);
      this.hiddenTimer = void 0;
      if (this.session.paused) {
        this.session.paused = false;
        const wanted = this.session.requested;
        if (wanted) this.setSymbol(wanted.symbol, wanted.resolution).catch((error) => this.emitter.emit("error", error));
        else void this.reload();
      }
    };
    doc.addEventListener("visibilitychange", onChange);
    this.cleanups.push(() => {
      doc.removeEventListener("visibilitychange", onChange);
      clearTimeout(this.hiddenTimer);
    });
  }
  /** Latest market statistics (merged across partial updates), if the datafeed provides them. */
  get quote() {
    return this.session.quote;
  }
  /** Realtime connection state, if the datafeed reports it. */
  get connection() {
    return this.session.connection;
  }
  get currentResolution() {
    return this.resolution;
  }
  /** Reloads the current symbol at another resolution. */
  setResolution(resolution) {
    if (!this.symbol) throw new Error("funnest-charts: setResolution() needs a symbol loaded via setSymbol()");
    return this.setSymbol(this.symbol.symbol, resolution);
  }
  /** Plot geometry, for positioning overlays. */
  get layout() {
    const f = this.frame;
    return {
      width: this.size.width,
      height: this.size.height,
      plotWidth: f?.plotWidth ?? 0,
      panesHeight: f?.panesHeight ?? 0,
      timeAxisHeight: TIME_AXIS_HEIGHT,
      panes: (f?.panes ?? []).map((p) => ({ id: p.id, kind: p.kind, top: p.top, height: p.height }))
    };
  }
  /**
   * Reserves `px` at the top of the price pane so overlays (like a legend) never cover
   * the candles. Auto-scaled data is laid out below the inset.
   */
  setTopInset(px) {
    const value = Math.max(0, Math.round(px));
    if (value === this.mainScale.insetTop) return;
    this.mainScale.insetTop = value;
    this.invalidate();
  }
  /** factor > 1 zooms in. Anchored to the latest bar when it's on screen, otherwise to the center. */
  zoom(factor) {
    if (this.settingsValue.lockView) return;
    const anchor = this.isAtRealtime() ? this.timeScale.width : this.timeScale.width / 2;
    this.timeScale.zoom(anchor, factor);
    this.invalidate();
  }
  /** Scrolls by a number of bars; positive moves toward newer bars. */
  scrollBars(bars) {
    if (this.settingsValue.lockView) return;
    this.timeScale.pan(-bars * this.timeScale.barSpacing);
    this.invalidate();
  }
  /** True when the newest bar is visible. */
  isAtRealtime() {
    return this.store.length === 0 || this.timeScale.visibleRange().to >= this.store.length - 1;
  }
  /**
   * Mirrors another chart's crosshair: a vertical line at `time` (UTC ms) on the bar that
   * contains it, with the time badge but no price line. `crosshairMove` fires with
   * `source: 'sync'`, so legends follow along. A pointer on this chart takes precedence.
   * Pass null to clear.
   */
  setSyncedCrosshair(time) {
    if (time === this.syncedTime) return;
    this.syncedTime = time;
    this.invalidate(false);
  }
  /**
   * The time span (UTC ms) between the plot's left and right edges. Edges past the data
   * (the empty space right of the last bar) are extrapolated by the bar interval.
   */
  getVisibleTimeRange() {
    const ts = this.timeScale;
    if (this.store.length === 0 || ts.width <= 0) return null;
    return { from: this.indexToTime(ts.xToIndexFloat(0)), to: this.indexToTime(ts.xToIndexFloat(ts.width)) };
  }
  /** Scrolls and zooms so the plot spans `from`…`to` (UTC ms), e.g. to match a linked chart. */
  setVisibleTimeRange(range) {
    const ts = this.timeScale;
    if (this.store.length === 0 || ts.width <= 0 || !(range.to > range.from)) return;
    const from = this.timeToIndex(range.from);
    const to = this.timeToIndex(range.to);
    if (!(to > from)) return;
    ts.barSpacing = ts.width / (to - from);
    ts.rightOffset = to - 0.5 - (this.store.length - 1);
    ts.clamp();
    this.invalidate();
  }
  /**
   * Loads older history until the first bar is at or before `time` (or there is none older). Each
   * request asks for the whole gap at once (up to MAX_HISTORY_REQUEST bars; a feed may send fewer),
   * at most `maxPages` requests. Resolves when done.
   */
  async loadHistoryUntil(time, maxPages = 40) {
    for (let page = 0; page < maxPages; page++) {
      const first = this.store.first();
      if (!first || first.time <= time || this.noMoreHistory) return;
      if (this.loadingHistory) {
        await new Promise((r) => setTimeout(r, 50));
        continue;
      }
      this.historyRequestedFor = Number.NaN;
      const step2 = this.resolution ? resolutionToMs(this.resolution) : 0;
      const gap = Number.isFinite(time) && step2 > 0 ? Math.ceil((first.time - time) / step2) : MAX_HISTORY_REQUEST;
      const loading = this.requestHistory(Math.min(MAX_HISTORY_REQUEST, Math.max(this.historyBatchSize, gap + this.historyBatchSize)));
      if (!loading) return;
      await loading;
      if (this.store.first() === first && !this.noMoreHistory && !this.loadingHistory) return;
    }
  }
  /** Shows `from`…`to` (UTC ms; `to` defaults to the latest bar), loading older history first if needed. */
  async showRange(from, to) {
    await this.loadHistoryUntil(from);
    const last = this.store.last();
    if (!last) return;
    const end = to ?? last.time + this.barInterval();
    const start = Math.max(from, this.store.first().time);
    if (end > start) this.setVisibleTimeRange({ from: start, to: end });
  }
  /** The whole history (as far back as the feed goes, at most `maxPages` pages more), all on screen. */
  async showAll(maxPages = 40) {
    await this.loadHistoryUntil(-Infinity, maxPages);
    this.fitContent();
  }
  /**
   * Centers the view on `time` (UTC ms) at the current zoom, loading older history first when it's
   * before the oldest bar loaded (날짜로 이동).
   */
  async goToTime(time) {
    const view = this.getVisibleTimeRange();
    const span2 = view ? view.to - view.from : this.barInterval() * 100;
    await this.loadHistoryUntil(time - span2 / 2);
    const last = this.store.last();
    if (!last) return;
    const to = Math.min(time + span2 / 2, last.time + this.barInterval() * 5);
    this.setVisibleTimeRange({ from: to - span2, to });
  }
  /** Fractional bar index → time, interpolating inside a bar (see barSpan) and extrapolating past either end. */
  indexToTime(index) {
    const bars = this.store.bars;
    const last = bars.length - 1;
    if (index <= 0) return this.timeBefore(bars[0].time, -index);
    if (index >= last) return this.timeAfter(bars[last].time, index - last);
    const i = Math.floor(index);
    const a = bars[i].time;
    return a + Math.min(bars[i + 1].time - a, this.barSpan()) * (index - i);
  }
  /**
   * The time `k` bars after `time` (the last bar), where there are no bars yet: monthly bars land
   * on the next months' first days (months differ in length), a session market's in its sessions
   * on its trading days (sessionClock), the rest step by the bar's length.
   */
  timeAfter(time, k) {
    const months = this.monthsPerBar();
    if (!months) {
      const clock = this.sessionClock();
      return clock ? clock.timeAt(clock.barsAt(time) + k) : time + k * this.barInterval();
    }
    const whole = Math.floor(k);
    const at = this.addMonths(time, months * whole);
    return k === whole ? at : at + (k - whole) * (this.addMonths(time, months * (whole + 1)) - at);
  }
  /** Inverse of timeAfter(): how many bars after `from` (the last bar) `time` is. */
  barsAfter(from, time) {
    const months = this.monthsPerBar();
    if (!months) {
      const clock = this.sessionClock();
      return clock ? clock.barsAt(time) - clock.barsAt(from) : (time - from) / this.barInterval();
    }
    let k = Math.max(0, Math.floor((time - from) / (31 * DAY_MS * months)));
    while (this.addMonths(from, months * (k + 1)) <= time) k++;
    const a = this.addMonths(from, months * k);
    return k + (time - a) / (this.addMonths(from, months * (k + 1)) - a);
  }
  /** The time `k` bars before `time` (the first bar loaded), counted like timeAfter() (a month as the bar's length). */
  timeBefore(time, k) {
    const clock = this.monthsPerBar() ? null : this.sessionClock();
    return clock ? clock.timeAt(clock.barsAt(time) - k) : time - k * this.barInterval();
  }
  /** Inverse of timeBefore(): how many bars before `to` (the first bar loaded) `time` is. */
  barsBefore(to, time) {
    const clock = this.monthsPerBar() ? null : this.sessionClock();
    return clock ? clock.barsAt(to) - clock.barsAt(time) : (to - time) / this.barInterval();
  }
  /**
   * Bars counted the way the market makes them where the chart has none (see trading-time.ts),
   * learned from the loaded bars: a session market's bars keeping to their session. null: count
   * on the calendar (a market open round the clock, weeks, tick or price bars).
   */
  sessionClock() {
    const info = this.symbol;
    const res = this.resolution;
    const bars = this.store.bars;
    if (!info || !res || bars.length === 0 || this.store instanceof PriceBarStore || tickCount(res) !== null) return null;
    const step2 = resolutionToMs(res);
    const session = isIntradayResolution(res) ? info.extendedSession ?? info.session : info.session;
    if (!parseSession(session ?? "")) return null;
    const key = `${info.symbol}|${session}|${info.timezone}|${res}|${bars.length}|${bars[0].time}|${bars[bars.length - 1].time}`;
    if (this.clocks.key !== key) {
      const sample = (bars.length > 800 ? [...bars.slice(0, 200), ...bars.slice(-600)] : bars).map((b) => b.time);
      const keeps = barsKeepSession(sample, session, info.timezone, step2);
      this.clocks = { key, clock: keeps ? tradingClock(session, info.timezone, step2, sample) : null };
    }
    return this.clocks.clock;
  }
  /** Months per bar on a monthly chart (1M, 3M…), else 0. */
  monthsPerBar() {
    const res = this.resolution?.trim().toUpperCase() ?? "";
    return /^\d*M$/.test(res) ? Number(res.slice(0, -1)) || 1 : 0;
  }
  /**
   * `time` moved by whole calendar months in the chart's time zone, the time of day kept; a day
   * past the month's end goes to its last day (a bar on the 31st of one zone is the 1st of another).
   */
  addMonths(time, months) {
    const zone = this.formatter.timeZone;
    const local = new Date(time + timeZoneOffset(time, zone));
    const total = local.getUTCFullYear() * 12 + local.getUTCMonth() + months;
    const year = Math.floor(total / 12), month = total - year * 12;
    const day = Math.min(local.getUTCDate(), new Date(Date.UTC(year, month + 1, 0)).getUTCDate());
    const guess = Date.UTC(year, month, day) + local.getTime() % DAY_MS;
    return guess - timeZoneOffset(guess, zone);
  }
  /**
   * Time → fractional bar index: inside a bar, how far into it; in a gap between two bars (a night,
   * a weekend) the next one's start — a day chart's point (the day's midnight) sits on the day's
   * first hour bar, not halfway back to the day before. Before the first bar and past the last one,
   * timeBefore() · timeAfter().
   */
  indexOfTimeFloat(time) {
    const last = this.store.last();
    if (last && time > last.time) return this.store.length - 1 + this.barsAfter(last.time, time);
    const first = this.store.at(0);
    if (!first) return Number.NaN;
    if (time < first.time) return -this.barsBefore(first.time, time);
    const i = this.store.indexAtOrBefore(time);
    const a = this.store.at(i).time;
    const next = this.store.at(i + 1);
    if (!next || time === a) return i;
    return i + Math.min(1, (time - a) / Math.min(next.time - a, this.barSpan()));
  }
  /**
   * How long one bar lasts, for telling a bar from the gap after it (seconds to a day); Infinity
   * where bars simply follow each other: 2 days and up (a session market's are trading days — a
   * Friday + Monday bar spans the weekend), weeks and months of uneven length, tick and price bars.
   */
  barSpan() {
    const res = this.resolution;
    if (!res || this.store instanceof PriceBarStore || tickCount(res) !== null) return Infinity;
    const ms = resolutionToMs(res);
    return ms > 0 && ms <= DAY_MS ? ms : Infinity;
  }
  /** The selected drawing's points, as the time axis marks them (a horizontal line's time means nothing: none). */
  selectionTimes() {
    const d = this.drawings.selected;
    if (!d || d.style?.hidden || d.type === "horizontal" || this.store.length === 0) return [];
    const intraday = this.isIntraday();
    const times2 = [...new Set(d.points.map((q) => q.time))];
    return times2.map((time) => ({ x: this.timeScale.indexToX(this.indexOfTimeFloat(time)), label: this.formatter.crosshairLabel(time, intraday, this.subMinute()) }));
  }
  /** Inverse of indexToTime(). */
  timeToIndex(time) {
    return this.indexOfTimeFloat(time);
  }
  /** Snapshot of the chart (without the crosshair) at device resolution. */
  takeScreenshot(options = {}) {
    if (this.rafId || this.mainDirty) this.render();
    const src2 = this.mainLayer.canvas;
    const out = this.doc.createElement("canvas");
    out.width = src2.width;
    out.height = src2.height;
    const ctx = out.getContext("2d");
    if (ctx) {
      ctx.drawImage(src2, 0, 0);
      if (options.legend) this.paintScreenshotLegend(ctx);
    }
    return out;
  }
  /** The legend rows, painted where the DOM legend sits (see ScreenshotOptions.legend). */
  paintScreenshotLegend(ctx) {
    const symbol = this.symbol;
    const frame = this.frame;
    if (!symbol || !frame) return;
    const pal = this.resolvePalette();
    const family = this.colors.fontFamily(this.theme.fontFamily);
    const measure = canvasMeasure(ctx, family);
    const words = chartStrings(this.locale).legend;
    const bars = this.store.bars;
    const last = bars.length - 1;
    const bar2 = bars[last];
    const prev = bars[last - 1];
    const fmt = (p) => formatPrice(p, this.pricePrecision);
    const dir = (v) => v > 0 ? pal.up : v < 0 ? pal.down : pal.text;
    const label = (text) => ({ text, color: pal.textSecondary });
    const value = (text, color) => ({ text, color, weight: 600 });
    const dot = { text: "\xB7", color: pal.textSecondary };
    const title = [[{ text: symbol.name, color: pal.text, weight: 700 }], [dot]];
    if (this.resolution) title.push([label(resolutionLabel(this.resolution, this.locale))], [dot]);
    title.push([label(symbol.exchange)]);
    if (symbol.delayMinutes) title.push([dot], [label(delayLabel(symbol.delayMinutes, this.locale))]);
    title.push([label(this.formatter.crosshairLabel(Date.now(), true))]);
    const rows = [{ groups: title, gap: 6, size: 13, lineHeight: 20 }];
    if (bar2) {
      const c = dir(bar2.close - bar2.open);
      const change = prev ? bar2.close - prev.close : 0;
      const pct = prev && prev.close ? change / Math.abs(prev.close) * 100 : 0;
      const sign = change > 0 ? "+" : "";
      const groups = [
        [label(`${words.open} `), value(fmt(bar2.open), c)],
        [label(`${words.high} `), value(fmt(bar2.high), c)],
        [label(`${words.low} `), value(fmt(bar2.low), c)],
        [label(`${words.close} `), value(fmt(bar2.close), c)],
        [value(`${sign}${fmt(change)} (${sign}${pct.toFixed(2)}%)`, dir(change))]
      ];
      if (bar2.volume !== void 0) groups.push([label(`${words.volume} `), value(formatCompact(bar2.volume, this.locale), pal.text)]);
      rows.push({ groups, gap: 10, size: 12, lineHeight: 18 });
    }
    for (const cmp of this.compareLegend()) {
      rows.push({ groups: [[{ text: "", color: cmp.color, dot: true }, { text: cmp.name, color: pal.text }], [value(cmp.value, pal.text)]], gap: 6, size: 12, lineHeight: 22 });
    }
    const indicators = this.indicatorLegend().filter((item) => item.visible);
    const indicatorRow = (item) => ({
      groups: [[label(item.title)], ...item.values.map((v) => [value(v.value, v.color)])],
      gap: 8,
      size: 12,
      lineHeight: 20
    });
    for (const item of indicators) if (item.overlay) rows.push(indicatorRow(item));
    for (const item of this.legendExtras) if (item.visible) rows.push({ groups: [[label(item.name)]], gap: 8, size: 12, lineHeight: 20 });
    const dpr = this.mainLayer.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const maxWidth = Math.max(80, this.size.width - LEGEND_LEFT - LEGEND_RIGHT_CLEARANCE);
    const main = layoutLegend(rows, LEGEND_LEFT, LEGEND_TOP, maxWidth, measure);
    const covers = main.bottom + 4 > this.mainScale.insetTop;
    paintLegend(ctx, main, family, covers ? { color: pal.background, top: LEGEND_TOP, left: LEGEND_LEFT } : null);
    for (const pane of frame.panes) {
      let row = null;
      if (pane.kind === "volume") {
        const v = bar2?.volume;
        row = { groups: [[label(words.volumePane)], ...v !== void 0 ? [[value(formatCompact(v, this.locale), pal.text)]] : []], gap: 8, size: 12, lineHeight: 20 };
      } else if (pane.kind === "indicator") {
        const item = indicators.find((i) => i.id === pane.id);
        if (item) row = indicatorRow(item);
      }
      if (row) paintLegend(ctx, layoutLegend([row], LEGEND_LEFT, pane.top + 4, maxWidth, measure), family, null);
    }
  }
  /**
   * Re-fetches the latest window and merges it in, keeping the view. Datafeeds trigger this
   * via the `onResetCache` callback of subscribeBars after a WebSocket reconnect, so bars
   * missed while disconnected are filled in.
   */
  // ── Chart type ─────────────────────────────────────────────────────
  get type() {
    return this.chartType;
  }
  setChartType(type) {
    if (type === this.chartType) return;
    const wasFootprint = this.chartType === "footprint";
    if (NO_REPLAY.includes(type) && (this.replayState || this.replaySelecting)) this.endReplay(true);
    this.chartType = type;
    const ts = this.timeScale;
    if (type === "footprint") {
      this.spacingBeforeFootprint = ts.barSpacing;
      ts.options.maxBarSpacing = Math.max(this.maxBarSpacing, FOOTPRINT_MAX_SPACING);
      if (ts.barSpacing < FOOTPRINT_OPEN_SPACING) {
        const atRealtime = this.isAtRealtime();
        ts.zoom(atRealtime ? ts.width : ts.width / 2, FOOTPRINT_OPEN_SPACING / ts.barSpacing);
        if (atRealtime) {
          ts.rightOffset = Math.min(ts.rightOffset, 1);
          ts.clamp();
        }
      }
    } else if (wasFootprint) {
      ts.options.maxBarSpacing = this.maxBarSpacing;
      const back = this.spacingBeforeFootprint;
      this.spacingBeforeFootprint = null;
      if (back !== null && ts.barSpacing > back) ts.zoom(this.isAtRealtime() ? ts.width : ts.width / 2, back / ts.barSpacing);
      else ts.clamp();
    }
    const raw = this.store instanceof PriceBarStore ? this.store.raw : this.store;
    const kind = PRICE_BAR_KINDS.includes(type) ? type : null;
    const next = kind ? new PriceBarStore(raw, kind) : raw;
    if (next !== this.store) {
      this.store = next;
      this.timeScale.barCount = this.store.length;
      this.dataVersion++;
      this.resetView();
    }
    this.invalidate();
    this.emitter.emit("chartTypeChange", type);
    this.emitReplay();
    this.stateChanged();
  }
  // ── Settings & state ───────────────────────────────────────────────
  get settings() {
    return { ...this.settingsValue, volumeMa: this.settingsValue.volumeMa.map((m) => ({ ...m })) };
  }
  /**
   * 거래량 이동평균: each of `settings.volumeMa` at bar `index` (the last bar when omitted) — the
   * average volume of the `period` bars ending there, null before there are that many — with the
   * color it's drawn in.
   */
  volumeAverages(index) {
    const bars = this.store.bars;
    const at = index ?? bars.length - 1;
    return this.settingsValue.volumeMa.map((m, k) => {
      let value = null;
      if (at >= m.period - 1 && at < bars.length) {
        let sum = 0;
        for (let i = at - m.period + 1; i <= at; i++) sum += bars[i].volume ?? 0;
        value = sum / m.period;
      }
      return { period: m.period, color: this.volumeMaColor(m.color, k), value };
    });
  }
  volumeMaColor(color, k) {
    return this.colors.color(color ?? VOLUME_MA_COLORS[k % VOLUME_MA_COLORS.length]);
  }
  /** The volume averages over the visible bars (rolling sums), for drawing and fitting the volume pane. */
  volumeMaLines(range) {
    const s = this.settingsValue;
    if (!s.volume || !s.volumeMa.length || range.to < range.from) return [];
    const bars = this.store.bars;
    return s.volumeMa.map((m, k) => {
      const values = new Float64Array(range.to - range.from + 1).fill(NaN);
      const start = Math.max(0, range.from - m.period + 1);
      let sum = 0;
      for (let i = start; i <= range.to; i++) {
        sum += bars[i].volume ?? 0;
        if (i - m.period >= start) sum -= bars[i - m.period].volume ?? 0;
        if (i >= range.from && i >= m.period - 1) values[i - range.from] = sum / m.period;
      }
      return { color: this.volumeMaColor(m.color, k), values };
    });
  }
  setSettings(patch) {
    if (patch.lockRatio !== void 0 && patch.lockRatio !== this.settingsValue.lockRatio) this.priceBarRatio = null;
    if (patch.smoothScroll !== void 0) patch = { zoomAnimation: patch.smoothScroll, scrollInertia: patch.smoothScroll, ...patch };
    if (patch.volumeMa !== void 0) patch = { ...patch, volumeMa: volumeMaOf(patch.volumeMa) };
    if (patch.volumeOpacity !== void 0) patch = { ...patch, volumeOpacity: volumeOpacityOf(patch.volumeOpacity) };
    this.settingsValue = { ...this.settingsValue, ...patch };
    this.invalidate();
    this.emitter.emit("settingsChange", this.settings);
    this.stateChanged();
  }
  /** Serializable snapshot of the layout. Pair with `load()`; see `stateChange` for autosave. */
  save() {
    const drawings = Object.fromEntries(this.drawingsBySymbol);
    drawings[this.symbol?.symbol ?? ""] = this.getDrawings();
    return {
      version: 1,
      // A symbol still loading is the one this chart is on (see `requested`).
      symbol: this.session.requested?.symbol ?? this.symbol?.symbol ?? null,
      resolution: this.session.requested?.resolution ?? this.resolution,
      chartType: this.chartType,
      settings: this.settings,
      indicators: this.getIndicators(),
      drawings: JSON.parse(JSON.stringify(drawings)),
      view: { barSpacing: this.timeScale.barSpacing, rightOffset: this.timeScale.rightOffset },
      compares: [...this.compares.keys()],
      paneWeights: Object.fromEntries(this.paneWeights),
      volumeSlot: this.volumeSlot,
      defaultsRev: CHART_DEFAULTS_REV
    };
  }
  /**
   * Restores a layout from `save()` (or JSON from storage — it's validated). Loads the saved
   * symbol/interval through the datafeed first unless `{ symbol: false }`. Called again meanwhile,
   * the earlier call stops: its layout doesn't land on the newer one.
   */
  async load(input, options = {}) {
    const state = parseChartState(input);
    const run = ++this.loadRun;
    const before = { symbol: this.symbol?.symbol ?? "", snapshot: this.historySnapshot(), undo: [...this.history.undo], redo: [...this.history.redo] };
    this.drawingsBySymbol.clear();
    for (const [symbol, list] of Object.entries(state.drawings)) this.drawingsBySymbol.set(symbol, list);
    this.restoreDrawingsFor(this.symbol?.symbol ?? "");
    const wantSymbol = options.symbol !== false && this.datafeed && state.symbol;
    const target = this.session.requested ?? { symbol: this.symbol?.symbol, resolution: this.resolution };
    if (wantSymbol && (state.symbol !== target.symbol || state.resolution !== target.resolution)) {
      await this.setSymbol(state.symbol, state.resolution ?? this.resolution ?? "1D");
      if (run !== this.loadRun) return;
    }
    this.settingsValue = state.settings;
    this.emitter.emit("settingsChange", this.settings);
    this.setChartType(state.chartType);
    this.setIndicators(state.indicators);
    this.timeScale.barSpacing = state.view.barSpacing;
    this.timeScale.rightOffset = state.view.rightOffset;
    this.timeScale.clamp();
    this.paneWeights.clear();
    this.maximized = null;
    for (const [id, w] of Object.entries(state.paneWeights ?? {})) if (w > 0) this.paneWeights.set(id, w);
    this.volumeSlot = state.volumeSlot ?? 0;
    const compares = state.compares ?? [];
    for (const symbol of [...this.compares.keys()]) if (!compares.includes(symbol)) this.removeCompare(symbol);
    if (this.datafeed) for (const symbol of compares) void this.addCompare(symbol);
    const after = this.historySnapshot();
    if ((this.symbol?.symbol ?? "") === before.symbol && (after === before.snapshot || sortedJson(after) === sortedJson(before.snapshot))) {
      this.history.undo = before.undo;
      this.history.redo = before.redo;
      this.history.current = after;
      this.emitHistory();
    } else this.resetHistory();
    this.invalidate();
    this.stateChanged();
  }
  /** Swaps the active drawing set to `symbol`'s. */
  restoreDrawingsFor(symbol) {
    const list = this.drawingsBySymbol.get(symbol) ?? [];
    this.drawingsBySymbol.delete(symbol);
    this.drawings.set(list);
    this.resetHistory();
  }
  stateChanged() {
    if (this.stateQueued) return;
    this.stateQueued = true;
    queueMicrotask(() => {
      this.stateQueued = false;
      if (!this.destroyed) this.emitter.emit("stateChange", void 0);
    });
  }
  // ── Drawings ───────────────────────────────────────────────────────
  /** Arms a drawing tool (null = cursor). It disarms itself after one drawing is placed. */
  setDrawingTool(tool) {
    this.drawings.setTool(tool);
  }
  get drawingTool() {
    return this.drawings.tool;
  }
  /** How the pointer looks over the chart: 'cross' (default), 'dot', 'arrow', 'demo' or 'eraser'. */
  setCursorMode(mode) {
    if (mode === this.cursor) return;
    this.cursor = mode;
    this.invalidate(false);
    this.emitter.emit("cursorModeChange", mode);
  }
  get cursorMode() {
    return this.cursor;
  }
  /** Hides every drawing (not drawn, not clickable) or shows them again. Arming a tool shows them. */
  setDrawingsHidden(hidden2) {
    this.drawings.setHiddenAll(hidden2);
  }
  get drawingsHidden() {
    return this.drawings.hiddenAll;
  }
  /** 연속 그리기: the armed tool stays armed after each drawing (Esc or the cursor drops it). */
  setKeepDrawingTool(on) {
    if (on === this.drawings.keepTool) return;
    this.drawings.keepTool = on;
    this.emitter.emit("keepDrawingToolChange", on);
  }
  get keepDrawingTool() {
    return this.drawings.keepTool;
  }
  /** Each tool's last color / line / text style; new drawings of a tool start with it. */
  getDrawingDefaults() {
    return JSON.parse(JSON.stringify(this.drawings.defaults));
  }
  /** Restores them (e.g. from storage). Doesn't fire drawingDefaultsChange. */
  setDrawingDefaults(defaults) {
    this.drawings.defaults = JSON.parse(JSON.stringify(defaults ?? {}));
  }
  /** Magnet on (strong: every point to the nearest open/high/low/close) or off. See `setMagnetMode` for the weak one. */
  setMagnet(on) {
    this.setMagnetMode(on ? "strong" : "off");
  }
  /** 자석: off, weak (snaps only when an open/high/low/close is within a few px) or strong. */
  setMagnetMode(mode) {
    if (mode !== "off" && mode !== "weak" && mode !== "strong") return;
    if (mode === this.magnet) return;
    const wasOn = this.magnet !== "off";
    this.magnet = mode;
    this.emitter.emit("magnetModeChange", mode);
    if (wasOn !== (mode !== "off")) this.emitter.emit("magnetChange", mode !== "off");
  }
  get magnetEnabled() {
    return this.magnet !== "off";
  }
  get magnetMode() {
    return this.magnet;
  }
  getDrawings() {
    return this.drawings.drawings.map((d) => ({ ...d, points: d.points.map((p) => ({ ...p })) }));
  }
  /** Restores drawings (e.g. from storage). */
  setDrawings(drawings) {
    this.drawings.set(drawings);
  }
  /** Changes a drawing (one undo step). `color: null` drops its own color (the tool's default again). */
  updateDrawing(id, patch) {
    this.drawings.update(id, patch);
  }
  /** Adds a drawing (e.g. a horizontal line at a price) and selects it. Returns its id. */
  addDrawing(drawing) {
    const id = `d_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    this.drawings.set([...this.drawings.drawings, { ...drawing, id, points: drawing.points.map((p) => ({ ...p })) }]);
    this.drawings.select(id);
    return id;
  }
  removeDrawing(id) {
    this.drawings.remove(id);
  }
  /**
   * 수평 맞추기 (TradingView's Shift on a trend line): the line being drawn keeps its second point at
   * the first one's price; with none, the selected line's second point goes there. For an app's own
   * key (no key does it by itself). False: no two-point line to level.
   */
  levelDrawing() {
    return this.drawings.level();
  }
  /** 복사: keeps the drawing to paste (here, in another chart, on another symbol). False if there's no such drawing. */
  copyDrawing(id) {
    const d = this.drawings.drawings.find((x) => x.id === id);
    if (!d) return false;
    const { locked: _unlocked, ...style } = d.style ?? {};
    clipboard = {
      type: d.type,
      points: d.points.map((p) => ({ ...p })),
      ...d.color ? { color: d.color } : {},
      ...Object.keys(style).length ? { style: JSON.parse(JSON.stringify(style)) } : {},
      // On a pane below the candles: pasted on that pane (or one of its type).
      ...d.pane ? { pane: d.pane, ...d.paneType ? { paneType: d.paneType } : {} } : {}
    };
    try {
      globalThis.localStorage?.setItem(CLIPBOARD_KEY, JSON.stringify(clipboard));
    } catch {
    }
    return true;
  }
  /** A copied drawing this chart can draw (for enabling 붙여넣기). */
  canPasteDrawing() {
    const c = readClipboard();
    return !!c && this.drawings.registry.has(c.type);
  }
  /**
   * 붙여넣기: the copied drawing again, where it was (same times and prices) — or, over one just like
   * it (pasted on the chart it was copied from), a little down and right — selected. Its id, or null with none.
   */
  pasteDrawing() {
    const c = readClipboard();
    if (!c || !this.canPasteDrawing()) return null;
    return this.addDrawing(this.besideTwins({ ...c, points: c.points.map((p) => ({ ...p })), ...c.style ? { style: JSON.parse(JSON.stringify(c.style)) } : {} }));
  }
  /** 복제: a copy of the drawing (unlocked) a little down and right of it, selected. Its id, or null with no such drawing. */
  duplicateDrawing(id) {
    const d = this.drawings.drawings.find((x) => x.id === id);
    if (!d) return null;
    const { id: _id, ...rest } = d;
    const style = d.style ? { ...JSON.parse(JSON.stringify(d.style)), locked: false } : void 0;
    return this.addDrawing(this.besideTwins({ ...rest, points: d.points.map((p) => ({ ...p })), ...style ? { style } : {} }));
  }
  /** `d` moved down and right (COPY_SHIFT_*) while a drawing just like it (type, every point) is there. */
  besideTwins(d) {
    const twin = (x) => x.type === d.type && x.points.length === d.points.length && x.points.every((p, i) => p.time === d.points[i].time && p.price === d.points[i].price);
    if (!this.drawings.drawings.some(twin) || !this.store.length) return d;
    const c = (d.pane ? this.coordsOf(d.pane) : null) ?? this.paneCoords();
    const later = (time) => {
      const at = Math.round(c.timeToIndex(time));
      return time + this.indexToTime(at + COPY_SHIFT_BARS) - this.indexToTime(at);
    };
    for (let i = 0; i < 50 && this.drawings.drawings.some(twin); i++) {
      d = { ...d, points: d.points.map((p) => ({ ...p, time: later(p.time), price: c.snapPrice(c.yToPrice(c.priceToY(p.price) + COPY_SHIFT_PX)) })) };
    }
    return d;
  }
  /** 순서: brings a drawing to the front, one place forward / backward, or to the back. False when it can't go further. */
  moveDrawing(id, where) {
    return this.drawings.reorder(id, where);
  }
  /** Whether `moveDrawing(id, where)` would move it (for enabling the menu's items). */
  canMoveDrawing(id, where) {
    return this.drawings.canReorder(id, where);
  }
  clearDrawings() {
    this.drawings.clear();
  }
  /**
   * Opens a text drawing's field (as if it were clicked again): `drawingTextEdit` is emitted at its
   * last point. Nothing happens for drawings without text or locked ones.
   */
  editDrawingText(id) {
    if (!this.drawings.textEditable(id)) return;
    this.drawings.select(id);
    this.requestTextEdit(id);
  }
  requestTextEdit(id) {
    const d = this.drawings.drawings.find((x2) => x2.id === id);
    const last = d?.points[d.points.length - 1];
    if (!d || !last) return;
    const pane = this.drawingPaneFrame(d);
    const c = pane && this.coordsOf(pane.id);
    if (!pane || !c) return;
    const x = Math.max(8, Math.min(c.plotWidth - 8, c.timeToX(last.time)));
    const y = pane.top + Math.max(8, Math.min(pane.height - 8, c.priceToY(last.price)));
    this.emitTextEdit(id, x, y);
  }
  /** `drawingTextEdit`, with the drawing's own place for the field when it has one. */
  emitTextEdit(id, x, y) {
    const d = this.drawings.drawings.find((x2) => x2.id === id);
    const pane = d && this.drawingPaneFrame(d);
    const c = pane && this.coordsOf(pane.id);
    const field = c ? this.drawings.textField(c, id) : null;
    this.emitter.emit("drawingTextEdit", field && pane ? { id, x, y, field: { ...field, y: field.y + pane.top } } : { id, x, y });
  }
  get selectedDrawing() {
    return this.drawings.selected;
  }
  selectDrawing(id) {
    this.drawings.select(id);
  }
  /** The app's own cursors (ChartOptions.cursorDefinitions). */
  cursorDefinitions() {
    return this.appCursors;
  }
  get appCursor() {
    return this.appCursors.find((c) => c.mode === this.cursor);
  }
  /** An app cursor that takes the plot's presses is on (and no tool or replay picking goes first). */
  get cursorExclusive() {
    return !this.drawings.tool && !this.replaySelecting && !!this.appCursor?.exclusive;
  }
  /** The eraser cursor is on (a click on a drawing deletes it; indicators aren't selected). */
  erasing() {
    return this.cursor === "eraser" && !this.drawings.tool;
  }
  /** The indicator selected by a click on the chart (its legend row is highlighted), or null. */
  get selectedIndicator() {
    return this.selectedIndicatorId;
  }
  /**
   * Selects an indicator as a click on its line does (handles on its lines, `indicatorSelect`), or
   * none. An id not on the chart selects none. Selecting one deselects the selected drawing.
   */
  selectIndicator(id) {
    if (id !== null && !this.indicators.list.some((c) => c.id === id)) id = null;
    if (id === this.selectedIndicatorId) return;
    this.selectedIndicatorId = id;
    if (id && this.drawings.selectedId) this.drawings.select(null);
    this.emitter.emit("indicatorSelect", id);
    this.invalidate(false);
  }
  // ── Indicators ─────────────────────────────────────────────────────
  /** Adds an indicator (overlays draw on the candles, others get their own pane). Returns its id. */
  addIndicator(type, params) {
    const saved = savedIndicatorDefaults(type);
    const id = this.indicators.add(type, params ?? saved?.params);
    if (saved) {
      const patch = {};
      if (saved.styles) patch.styles = saved.styles;
      if (saved.display) patch.display = saved.display;
      if (saved.timeframe) patch.timeframe = saved.timeframe;
      if (saved.waitClose === false) patch.waitClose = false;
      this.indicators.update(id, patch);
    }
    this.indicatorsChanged();
    return id;
  }
  /** What a new indicator of this type starts with (기본값으로 저장), or null: its own defaults. */
  indicatorDefaults(type) {
    return savedIndicatorDefaults(type);
  }
  /** 기본값으로 저장 (an indicator's current settings) — or null: back to the type's own defaults. */
  saveIndicatorDefaults(type, defaults) {
    saveIndicatorDefaults(type, defaults);
  }
  /**
   * 지표 위에 지표: adds `type` (one whose definition says `onIndicator`: MA, EMA, BB…) over
   * indicator `parent`'s series `key` (default: its first line). Drawn where the parent is.
   * Returns its id, or null when it can't go there.
   */
  addIndicatorOn(parent, type, params, key) {
    const id = this.indicators.addOn(type, params, { id: parent, ...key ? { key } : {} });
    if (id) this.indicatorsChanged();
    return id;
  }
  /** Types that can go on another indicator (for an "add on this" menu). */
  indicatorsOnIndicator() {
    return [...this.indicators.registry.values()].filter((d) => d.onIndicator && !d.hidden);
  }
  removeIndicator(id) {
    if (!this.indicators.remove(id)) return;
    this.indicatorScales.delete(id);
    this.paneWeights.delete(id);
    this.indicatorsChanged();
  }
  /**
   * Changes params, per-series styles (color/width/visible) and/or overall visibility. `history:
   * false`: not an undo step — for changes that aren't the user's (a param bumped because data the
   * indicator draws has come in), which would otherwise push the user's own steps out.
   */
  updateIndicator(id, patch, options = {}) {
    if (this.indicators.update(id, patch)) this.indicatorsChanged(options.history !== false);
  }
  /**
   * Moves an indicator one place up (-1) or down (+1). Overlays change their order in the legend
   * (and which draws on top). Panes — pane indicators and the volume pane, `id` 'volume' — swap
   * places with the pane next to them, so 거래량 can go below RSI and back. Returns false when it
   * can't go further that way.
   */
  moveIndicator(id, by) {
    if (id !== "volume" && this.indicators.overlays.some((c) => c.id === id)) {
      if (!this.indicators.move(id, by)) return false;
      this.indicatorsChanged();
      return true;
    }
    const order = this.paneOrder();
    const i = order.indexOf(id);
    const other = order[i + by];
    if (i < 0 || other === void 0) return false;
    if (id === "volume") this.volumeSlot = Math.max(0, Math.min(this.indicators.panes.length, this.volumeSlotOf(order) + by));
    else if (other === "volume") this.volumeSlot = Math.max(0, this.volumeSlotOf(order) - by);
    else this.indicators.move(id, by);
    this.indicatorsChanged();
    return true;
  }
  /** Whether `moveIndicator(id, by)` would move it (for enabling ↑ / ↓ buttons). */
  canMoveIndicator(id, by) {
    if (id !== "volume" && this.indicators.overlays.some((c) => c.id === id)) return this.indicators.canMove(id, by);
    const i = this.paneOrder().indexOf(id);
    return i >= 0 && this.paneOrder()[i + by] !== void 0;
  }
  /** The panes under the price pane, top to bottom: pane indicator ids, and 'volume' where it sits. */
  paneOrder() {
    const ids = this.indicators.panes.map((c) => c.id);
    if (!this.settingsValue.volume) return ids;
    const slot = Math.min(this.volumeSlot, ids.length);
    return [...ids.slice(0, slot), "volume", ...ids.slice(slot)];
  }
  volumeSlotOf(order) {
    return Math.max(0, order.indexOf("volume"));
  }
  setIndicatorVisible(id, visible) {
    this.updateIndicator(id, { visible });
  }
  /** 차트 위 컨트롤: one of an indicator's legend controls set (IndicatorDefinition.controls). */
  setIndicatorControl(id, key, value) {
    const cfg = this.indicators.list.find((c) => c.id === id);
    const def = cfg && this.indicators.registry.get(cfg.type);
    if (!cfg || !def?.setControl) return;
    this.updateIndicator(id, { params: def.setControl(cfg.params, key, value) });
  }
  /**
   * 위치 옮기기: an indicator onto the candles ('main') or into a pane of its own ('pane') —
   * RSI over the price, a moving average below it — with what sits on it. Over the candles,
   * `scale` says which scale (default: the price scale for types drawn there, its own for one
   * moved from a pane). Only an indicator that isn't on another.
   */
  setIndicatorPlacement(id, placement, scale) {
    const cfg = this.indicators.list.find((c) => c.id === id);
    if (!cfg || cfg.on) return;
    this.updateIndicator(id, { placement, ...scale ? { scale } : {} });
  }
  getIndicators() {
    return this.indicators.snapshot();
  }
  /** Restores indicators (e.g. from storage). */
  setIndicators(configs) {
    this.indicators.set(configs);
    this.indicatorScales.clear();
    this.indicatorsChanged();
  }
  /** Formatted indicator values at a bar index (default: the last bar), for legends. */
  indicatorLegend(index = this.store.length - 1) {
    return this.indicators.list.map((cfg) => {
      const def = this.indicators.def(cfg.type);
      const output = this.indicators.output(cfg, this.store.bars, this.dataVersion);
      const parent = this.indicators.parentOf(cfg);
      const precision = output.precision ?? (parent ? this.indicators.output(parent, this.store.bars, this.dataVersion).precision : null) ?? this.pricePrecision;
      const parentTitle = parent ? this.indicators.def(parent.type).title(parent.params) : "";
      const d = cfg.display ?? {};
      const own = d.statusInputs === false ? def.title(cfg.params).split(" ")[0] : def.title(cfg.params);
      const tf = this.timeframeActive(cfg) ? ` \xB7 ${resolutionLabel(cfg.timeframe, this.locale)}` : "";
      const offInterval = !shownOnInterval(d.intervals, this.resolution);
      return {
        id: cfg.id,
        type: cfg.type,
        title: (parent ? `${own} (${parentTitle.split(" ")[0]})` : own) + tf,
        overlay: this.indicators.isOverlay(cfg),
        ...parent ? { parent: parent.id } : {},
        hostable: !cfg.on,
        placement: this.indicators.isOverlay(cfg) ? "main" : "pane",
        scale: this.scaleOf(cfg),
        ...(() => {
          const controls = def.controls?.(cfg.params) ?? [];
          return controls.length ? { controls } : {};
        })(),
        visible: cfg.visible !== false,
        ...offInterval ? { offInterval } : {},
        values: (d.statusValues === false || offInterval ? [] : output.series.filter((series) => series.visible)).map((series) => {
          const v = series.values[index - (series.shift ?? 0)];
          return {
            key: series.key,
            label: series.label,
            value: v === void 0 || Number.isNaN(v) ? "\u2014" : formatPrice(v, precision),
            color: this.legendColor(series, index - (series.shift ?? 0), v)
          };
        })
      };
    });
  }
  /** A series' color at a bar, for the legend: its own color there, histograms by sign, 'up' / 'down' resolved. */
  legendColor(series, i, v) {
    const own = series.colors ? series.colors.palette[series.colors.index[i] ?? 255] : void 0;
    const color = own ?? (series.kind === "histogram" ? v !== void 0 && v < 0 ? "down" : "up" : series.color);
    return resolveIndicatorColor(color, this.theme.up, this.theme.down, (c) => c);
  }
  indicatorsChanged(record = true) {
    const selected = this.selectedIndicatorId && this.indicators.list.find((c) => c.id === this.selectedIndicatorId);
    if (this.selectedIndicatorId && (!selected || selected.visible === false)) this.selectIndicator(null);
    this.invalidate();
    this.emitter.emit("indicatorsChange", this.getIndicators());
    this.stateChanged();
    if (record) this.recordHistory();
    else if (!this.history.applying) this.history.current = this.historySnapshot();
  }
  /** The most bars any indicator on the chart needs behind a value (IndicatorDefinition.lookback). */
  indicatorLookback() {
    let most = 0;
    for (const cfg of this.indicators.list) {
      if (cfg.visible === false) continue;
      if (this.timeframeActive(cfg)) continue;
      const own = this.indicators.registry.get(cfg.type)?.lookback?.(cfg.params) ?? 0;
      const parent = this.indicators.parentOf(cfg);
      const n = own + (parent ? this.indicators.registry.get(parent.type)?.lookback?.(parent.params) ?? 0 : 0);
      if (Number.isFinite(n) && n > most) most = n;
    }
    return Math.min(MAX_INDICATOR_LOOKBACK, most);
  }
  /** Built-in and custom indicators this chart can add. */
  indicatorDefinitions() {
    return [...this.indicators.registry.values()];
  }
  indicatorDefinition(type) {
    return this.indicators.registry.get(type);
  }
  /** Built-in and custom drawing tools, in drawing-bar order. */
  drawingDefinitions() {
    return [...this.drawings.registry.values()];
  }
  // ── Pane sizes ─────────────────────────────────────────────────────
  /**
   * Moves the border above pane `index` (1 = between the price pane and the next one) by `dy` px.
   * The two neighbouring panes trade height; the rest keep theirs. Users do this by dragging.
   */
  resizePane(index, dy) {
    const panes = this.frame?.panes;
    const above = panes?.[index - 1];
    const below = panes?.[index];
    if (!panes || !above || !below || !this.frame) return;
    const pair = above.height + below.height;
    const top = Math.min(pair - MIN_PANE_HEIGHT, Math.max(MIN_PANE_HEIGHT, above.height + dy));
    const unit = this.paneWeightTotal / Math.max(1, this.frame.panesHeight);
    this.maximized = null;
    for (const p of panes) this.paneWeights.set(p.id, p.height * unit);
    this.paneWeights.set(above.id, top * unit);
    this.paneWeights.set(below.id, (pair - top) * unit);
    this.invalidate();
    this.stateChanged();
  }
  /** Back to the default pane heights. */
  resetPaneSizes() {
    if (this.paneWeights.size === 0 && this.maximized === null) return;
    this.paneWeights.clear();
    this.maximized = null;
    this.invalidate();
    this.stateChanged();
  }
  /**
   * Shows a lower pane (an indicator's, or volume) full screen: it takes all the panes' height,
   * the price pane and the others are hidden (the time axis stays). `null` puts them back. For a
   * look only: not saved, not undone.
   */
  maximizePane(pane) {
    const next = pane === "main" ? null : pane;
    if (next === this.maximized) return;
    this.maximized = next;
    this.invalidate();
  }
  /** The lower pane shown full screen now (maximizePane), or null. */
  get maximizedPane() {
    return this.maximized;
  }
  // ── Undo / redo ────────────────────────────────────────────────────
  get canUndo() {
    return this.history.undo.length > 0;
  }
  get canRedo() {
    return this.history.redo.length > 0;
  }
  /** Reverts the last drawing or indicator change. */
  undo() {
    const previous = this.history.undo.pop();
    if (previous === void 0) return;
    this.history.redo.push(this.history.current);
    this.applyHistory(previous);
  }
  redo() {
    const next = this.history.redo.pop();
    if (next === void 0) return;
    this.history.undo.push(this.history.current);
    this.applyHistory(next);
  }
  historySnapshot() {
    return JSON.stringify([this.drawings.drawings, this.indicators.list, this.volumeSlot]);
  }
  recordHistory() {
    const h = this.history;
    if (h.applying) return;
    const next = this.historySnapshot();
    if (next === h.current) return;
    h.undo.push(h.current);
    if (h.undo.length > HISTORY_LIMIT) h.undo.shift();
    h.redo = [];
    h.current = next;
    this.emitHistory();
  }
  resetHistory() {
    this.history.undo = [];
    this.history.redo = [];
    this.history.current = this.historySnapshot();
    this.emitHistory();
  }
  applyHistory(snapshot) {
    const [drawings, indicators, volumeSlot] = JSON.parse(snapshot);
    this.history.applying = true;
    try {
      this.volumeSlot = volumeSlot ?? 0;
      this.drawings.set(drawings);
      this.setIndicators(indicators);
    } finally {
      this.history.applying = false;
    }
    this.history.current = snapshot;
    this.emitHistory();
  }
  emitHistory() {
    this.emitter.emit("historyChange", { canUndo: this.canUndo, canRedo: this.canRedo });
  }
  // ── Compare ────────────────────────────────────────────────────────
  /**
   * Overlays another symbol's closes as a line, rebased to the first visible bar. The price
   * axis switches to % while any symbol is compared. Needs the `datafeed` option.
   */
  async addCompare(symbol) {
    if (!this.datafeed) throw new Error("funnest-charts: addCompare() requires the `datafeed` option");
    if (this.compares.has(symbol) || this.compares.size >= MAX_COMPARES || symbol === this.symbol?.symbol) return;
    const used = new Set([...this.compares.values()].map((e) => e.color));
    const entry = {
      symbol,
      info: null,
      store: new BarStore(),
      color: COMPARE_COLORS.find((c) => !used.has(c)) ?? COMPARE_COLORS[0],
      unsubscribe: null,
      resolution: null,
      loadingOlder: false,
      noMoreOlder: false,
      aligned: null
    };
    this.compares.set(symbol, entry);
    this.comparesChanged();
    await this.reloadCompare(entry);
  }
  removeCompare(symbol) {
    const entry = this.compares.get(symbol);
    if (!entry) return;
    entry.unsubscribe?.();
    this.compares.delete(symbol);
    this.comparesChanged();
  }
  getCompares() {
    return [...this.compares.values()].map((e) => ({
      symbol: e.symbol,
      name: e.info?.name ?? e.symbol,
      color: e.color,
      ready: e.store.length > 0
    }));
  }
  /** Each compared symbol's % change from the first visible bar, at `index` (default: the last bar). */
  compareLegend(index = this.store.length - 1) {
    return this.getCompares().map((info) => {
      const values = this.alignedCompare(this.compares.get(info.symbol));
      const base = firstFinite(values, this.percentBaseIndex);
      const v = values[index];
      return { ...info, value: v === void 0 || Number.isNaN(v) || !base ? "\u2014" : formatPercent((v / base - 1) * 100, 2) };
    });
  }
  comparesChanged() {
    this.compareVersion++;
    this.invalidate();
    this.emitter.emit("comparesChange", this.getCompares());
    this.stateChanged();
  }
  /** (Re)loads a compared symbol's bars at the current resolution, back to the main series' first bar. */
  async reloadCompare(entry) {
    const feed = this.datafeed;
    const resolution = this.resolution;
    if (!feed || !resolution) return;
    const token = this.session.generation;
    const current = () => this.compares.get(entry.symbol) === entry && this.session.current(token);
    entry.unsubscribe?.();
    entry.unsubscribe = null;
    entry.loadingOlder = false;
    entry.noMoreOlder = false;
    try {
      const info = entry.info ?? await feed.resolveSymbol(entry.symbol);
      if (!current()) return;
      entry.info = info;
      const own = fallbackResolution(resolution, info.supportedResolutions);
      entry.resolution = own;
      const to = Date.now();
      const from = this.store.first()?.time ?? to - resolutionToMs(resolution) * this.historyBatchSize;
      const result = await feed.getBars(info, own, {
        from,
        to,
        countBack: Math.max(this.historyBatchSize, this.store.length + 1)
      });
      if (!current()) return;
      entry.store.set(result.bars);
      entry.noMoreOlder = result.noMoreData;
      entry.unsubscribe = feed.subscribeBars(
        info,
        own,
        (bar2) => {
          if (!current()) return;
          entry.store.upsert(bar2);
          this.compareVersion++;
          this.invalidate();
        },
        // The feed lost bars (a reconnect after a gap): load them again rather than leave a hole.
        () => {
          if (current()) void this.reloadCompare(entry);
        }
      );
      this.comparesChanged();
      void this.loadOlderCompare(entry);
    } catch (error) {
      if (!current()) return;
      this.removeCompare(entry.symbol);
      this.emitter.emit("error", error);
    }
  }
  /** Pages a compared symbol's history back until it covers the main series' first bar. */
  async loadOlderCompare(entry) {
    const feed = this.datafeed;
    const first = entry.store.first();
    const mainFirst = this.store.first();
    const resolution = entry.resolution ?? this.resolution;
    if (!feed || !entry.info || !resolution || !first || !mainFirst) return;
    if (entry.loadingOlder || entry.noMoreOlder || first.time <= mainFirst.time) return;
    const token = this.session.generation;
    entry.loadingOlder = true;
    try {
      const to = first.time - 1;
      const result = await feed.getBars(entry.info, resolution, { from: mainFirst.time, to, countBack: this.historyBatchSize });
      if (this.compares.get(entry.symbol) !== entry || !this.session.current(token)) return;
      const before = entry.store.first()?.time;
      entry.store.prepend(result.bars);
      entry.noMoreOlder = result.noMoreData || result.bars.length === 0 || entry.store.first()?.time === before;
      this.compareVersion++;
      this.invalidate();
    } catch (error) {
      entry.noMoreOlder = true;
      this.emitter.emit("error", error);
    } finally {
      entry.loadingOlder = false;
    }
    if (this.compares.get(entry.symbol) === entry && this.session.current(token)) void this.loadOlderCompare(entry);
  }
  /** Compare closes at each main bar (the compare bar at or before its time). */
  alignedCompare(entry) {
    const key = `${this.dataVersion}:${this.compareVersion}`;
    if (entry.aligned?.key === key) return entry.aligned.values;
    const byDate = !!this.resolution && !isIntradayResolution(this.resolution);
    const values = alignCloses(
      this.store.bars.map((b) => b.time),
      entry.store.bars,
      byDate
    );
    entry.aligned = { key, values };
    return values;
  }
  /** Compare lines in main-price space, each rebased so its first visible value sits on the main close there. */
  compareOverlays(baseIndex) {
    const mainBase = this.store.bars[baseIndex]?.close;
    if (mainBase === void 0) return [];
    const out = [];
    for (const entry of this.compares.values()) {
      if (entry.store.length === 0) continue;
      const aligned = this.alignedCompare(entry);
      const base = firstFinite(aligned, baseIndex);
      if (!base) continue;
      out.push({
        series: [
          {
            key: entry.symbol,
            label: entry.info?.name ?? entry.symbol,
            values: aligned.map((v) => mainBase * v / base),
            color: entry.color,
            width: 2,
            visible: true,
            kind: "line"
          }
        ],
        precision: null
      });
    }
    return out;
  }
  // ── Replay ─────────────────────────────────────────────────────────
  get replay() {
    const r = this.replayState;
    return {
      selecting: this.replaySelecting,
      active: r !== null,
      playing: r?.timer != null,
      remaining: r?.future.length ?? 0,
      interval: r?.interval ?? 1e3,
      update: this.replayUpdate,
      supported: !NO_REPLAY.includes(this.chartType),
      until: r?.until ?? null,
      atEnd: !!r && r.until !== null && this.replayShown === 0 && (r.future[0]?.time ?? Infinity) > r.until
    };
  }
  /** Arms start picking: the next click on the chart starts a replay from that bar. Esc cancels. */
  setReplaySelecting(on) {
    if (on === this.replaySelecting) return;
    if (on && NO_REPLAY.includes(this.chartType)) return;
    if (on && this.drawings.tool) this.drawings.setTool(null);
    this.replaySelecting = on;
    this.invalidate(false);
    this.emitReplay();
  }
  /**
   * Hides every bar after `time` (UTC ms); reveal them with replayStep/replayPlay. `until`: a
   * range's end — playing stops by itself at the bar there (stepping on still works).
   */
  startReplay(time, until = null) {
    if (NO_REPLAY.includes(this.chartType)) return;
    const shown = [...this.store.bars];
    if (this.replayState && this.replayShown > 0 && shown.at(-1)?.time === this.replayState.future[0]?.time) shown.pop();
    const all = this.replayState ? [...shown, ...this.replayState.future] : shown;
    this.replayShown = 0;
    let cut = -1;
    while (cut + 1 < all.length && all[cut + 1].time <= time) cut++;
    cut = Math.max(0, cut);
    if (cut >= all.length - 1) return;
    const interval = this.replayState?.interval ?? 1e3;
    this.stopReplayTimer();
    this.replaySelecting = false;
    this.replayState = { future: all.slice(cut + 1), timer: null, interval, until: until !== null && until > time ? until : null };
    this.store.set(all.slice(0, cut + 1));
    this.timeScale.barCount = this.store.length;
    this.timeScale.rightOffset = Math.max(this.timeScale.options.rightOffset, 10);
    this.timeScale.clamp();
    this.fitPrice();
    this.dataVersion++;
    this.invalidate();
    const next = this.replayState.future[0];
    if (this.replayUpdate && next) this.replayPiecesOf(next);
    this.emitReplay();
  }
  /** 날짜 선택: a replay from `time` (UTC ms), older history loaded first when it's before the first bar. */
  async startReplayAt(time, until = null) {
    if (NO_REPLAY.includes(this.chartType)) return;
    await this.loadHistoryUntil(time);
    this.startReplay(time, until);
  }
  /**
   * 무작위 봉 (TradingView's random bar): a replay from a bar picked at random — over up to
   * RANDOM_POOL bars of history (read first when fewer are loaded), keeping RANDOM_BEFORE bars before
   * it to see and RANDOM_AFTER after it to play. Again while replaying: another one. Resolves with the
   * bar's time, or null when there are too few bars.
   */
  async startReplayRandom(random = Math.random) {
    if (NO_REPLAY.includes(this.chartType)) return null;
    const step2 = this.resolution ? resolutionToMs(this.resolution) : 0;
    const first = this.store.first();
    const have = this.store.length + (this.replayState?.future.length ?? 0);
    if (first && step2 > 0 && have < RANDOM_POOL) await this.loadHistoryUntil(first.time - (RANDOM_POOL - have) * step2, 10);
    const times2 = [.../* @__PURE__ */ new Set([...this.store.bars.map((b) => b.time), ...this.replayState?.future.map((b) => b.time) ?? []])].sort((a, b) => a - b);
    const n = times2.length;
    if (n < 3) return null;
    let lo = Math.min(RANDOM_BEFORE, Math.floor(n * 0.1));
    let hi = n - 1 - Math.max(1, Math.min(RANDOM_AFTER, Math.floor(n * 0.1)));
    if (hi < lo) [lo, hi] = [0, n - 2];
    const time = times2[lo + Math.floor(random() * (hi - lo + 1))];
    this.startReplay(time);
    return this.replayState ? time : null;
  }
  /** Reveals the next `count` hidden bars. */
  replayStep(count = 1) {
    const r = this.replayState;
    if (!r) return;
    for (let k = 0; k < count && r.future.length > 0; k++) {
      const next = r.future[0];
      const pieces = this.replayPiecesOf(next);
      if (pieces === "loading") break;
      if (pieces && this.replayShown + 1 < pieces.length) {
        this.replayShown++;
        const part = pieces.slice(0, this.replayShown);
        const result = this.store.upsert({
          time: next.time,
          open: part[0].open,
          high: Math.max(...part.map((b) => b.high)),
          low: Math.min(...part.map((b) => b.low)),
          close: part[part.length - 1].close,
          volume: part.reduce((sum, b) => sum + (b.volume ?? 0), 0)
        });
        if (result === "append" && this.timeScale.rightOffset < 0) this.timeScale.rightOffset -= 1;
        continue;
      }
      const appended = this.replayShown === 0;
      this.replayShown = 0;
      this.replayPieces.delete(next.time);
      this.store.upsert(r.future.shift());
      if (appended && this.timeScale.rightOffset < 0) this.timeScale.rightOffset -= 1;
    }
    this.timeScale.barCount = this.store.length;
    this.dataVersion++;
    if (r.future.length === 0 || r.until !== null && this.replayShown === 0 && (r.future[0]?.time ?? Infinity) > r.until) this.stopReplayTimer();
    this.invalidate();
    this.emitReplay();
  }
  /** Plays one bar every `interval` ms (default: the last speed used, initially 1000). */
  replayPlay(interval) {
    const r = this.replayState;
    if (!r || r.future.length === 0) return;
    if (interval !== void 0) r.interval = Math.max(16, interval);
    if (r.timer) clearInterval(r.timer);
    r.timer = setInterval(() => this.replayStep(), r.interval);
    this.emitReplay();
  }
  /** Changes the playback speed (ms per bar), also while playing. */
  setReplayInterval(interval) {
    const r = this.replayState;
    if (!r) return;
    r.interval = Math.max(16, interval);
    if (r.timer) {
      clearInterval(r.timer);
      r.timer = setInterval(() => this.replayStep(), r.interval);
    }
    this.emitReplay();
  }
  replayPause() {
    this.stopReplayTimer();
    this.emitReplay();
  }
  /**
   * Plays each bar in steps of a smaller interval ('60' on a daily chart: hour by hour), the bar
   * forming as it did — or a whole bar per step again (null). Needs the `datafeed` option; an
   * interval not below the chart's, or a bar the datafeed has no pieces for, plays whole.
   */
  setReplayUpdate(resolution) {
    const own = this.resolution;
    const usable = resolution && own && this.datafeed && resolutionToMs(resolution) < resolutionToMs(own) ? resolution : null;
    if (usable === this.replayUpdate) return;
    this.replayUpdate = usable;
    this.replayPieces.clear();
    const next = this.replayState?.future[0];
    if (next) this.replayPiecesOf(next);
    this.emitReplay();
  }
  /** The pieces of a hidden bar: loaded, 'loading' (asked now if not yet), or null (play it whole). */
  replayPiecesOf(bar2) {
    const update = this.replayUpdate;
    const info = this.symbol;
    const feed = this.datafeed;
    const own = this.resolution;
    if (!update || !info || !feed || !own) return null;
    const ahead = this.replayState?.future.slice(0, 3) ?? [];
    for (const b of ahead) {
      if (this.replayPieces.has(b.time)) continue;
      this.replayPieces.set(b.time, "loading");
      const end = b.time + resolutionToMs(own);
      const count = Math.ceil(resolutionToMs(own) / resolutionToMs(update)) + 2;
      void feed.getBars(info, update, { from: b.time, to: end - 1, countBack: count }).then((res) => {
        const pieces = res.bars.filter((p) => p.time >= b.time && p.time < end).sort((x, y) => x.time - y.time);
        this.replayPieces.set(b.time, pieces.length > 1 ? pieces : "none");
      }).catch(() => this.replayPieces.set(b.time, "none"));
    }
    if (this.replayPieces.size > 12) {
      for (const t of this.replayPieces.keys()) if (t < bar2.time) this.replayPieces.delete(t);
    }
    const got = this.replayPieces.get(bar2.time);
    return got === "none" || got === void 0 ? null : got;
  }
  /** Leaves replay and shows every bar again (including live ones that arrived meanwhile). */
  stopReplay() {
    this.endReplay(true);
  }
  endReplay(restore) {
    const r = this.replayState;
    const wasSelecting = this.replaySelecting;
    this.replaySelecting = false;
    if (!r) {
      if (wasSelecting) {
        this.invalidate(false);
        this.emitReplay();
      }
      return;
    }
    this.stopReplayTimer();
    this.replayState = null;
    this.replayShown = 0;
    this.replayPieces.clear();
    if (restore) {
      for (const bar2 of r.future) this.store.upsert(bar2);
      this.timeScale.barCount = this.store.length;
      this.timeScale.rightOffset = this.timeScale.options.rightOffset;
      this.timeScale.clamp();
      this.dataVersion++;
      this.invalidate();
    }
    this.emitReplay();
  }
  stopReplayTimer() {
    const r = this.replayState;
    if (r?.timer) clearInterval(r.timer);
    if (r) r.timer = null;
  }
  emitReplay() {
    this.emitter.emit("replayChange", this.replay);
  }
  indicatorScale(id) {
    let scale = this.indicatorScales.get(id);
    if (!scale) {
      scale = new PriceScale({ top: 0.08, bottom: 0.08 });
      scale.insetTop = INDICATOR_LEGEND_ROOM;
      this.indicatorScales.set(id, scale);
    }
    return scale;
  }
  // ── Trading ────────────────────────────────────────────────────────
  /**
   * Connects the user's account (fills, positions, orders). The chart loads them for the
   * current symbol, pages older fills with history and applies live updates. Pass null to detach.
   */
  setTradingAdapter(adapter) {
    this.tradingSync.adapter = adapter;
    if (adapter && this.symbol) void this.tradingSync.load(this.symbol, this.store.first()?.time ?? Date.now());
    else this.tradingSync.detach();
  }
  /** Average-price line with live P&L against the last price. */
  addPositionLine(options) {
    return this.trading.addPosition(options);
  }
  /** Pending order line. Pass `onMove` to make it draggable and `onCancel` for an × button. */
  addOrderLine(options) {
    return this.trading.addOrder(options);
  }
  /** Price alert line (dotted, gray, "알림" label). Pass `onMove` to make it draggable and `onCancel` for an ×. */
  addAlertLine(options) {
    return this.trading.addAlert(options);
  }
  /**
   * Adds a row to the legend for something the app draws (see LegendItemOptions). `update()`
   * changes its name or state; `remove()` takes the row away (the app removes its drawing).
   */
  addLegendItem(options) {
    const item = { ...options, id: `legend-${++this.legendSeq}`, visible: options.visible ?? true };
    this.legendExtras = [...this.legendExtras, item];
    this.emitter.emit("legendItemsChange", this.legendExtras);
    return {
      update: (patch) => {
        this.legendExtras = this.legendExtras.map((x) => x.id === item.id ? { ...x, ...patch, visible: patch.visible ?? x.visible } : x);
        this.emitter.emit("legendItemsChange", this.legendExtras);
      },
      remove: () => {
        if (!this.legendExtras.some((x) => x.id === item.id)) return;
        this.legendExtras = this.legendExtras.filter((x) => x.id !== item.id);
        this.emitter.emit("legendItemsChange", this.legendExtras);
      }
    };
  }
  /** The app's legend rows, in the order they were added. */
  get legendItems() {
    return this.legendExtras;
  }
  /** The legend's 👁 on an app row: tells the app (onToggle) and remembers the state. */
  setLegendItemVisible(id, visible) {
    const item = this.legendExtras.find((x) => x.id === id);
    if (!item || item.visible === visible) return;
    this.legendExtras = this.legendExtras.map((x) => x.id === id ? { ...x, visible } : x);
    item.onToggle?.(visible);
    this.emitter.emit("legendItemsChange", this.legendExtras);
  }
  /**
   * Paints `overlay` on the price pane every frame (see ChartOverlay). `redraw()` asks for a
   * new frame after its data changed; `remove()` takes it off.
   */
  addOverlay(overlay) {
    this.overlays.push(overlay);
    this.invalidate();
    return {
      redraw: () => this.invalidate(),
      remove: () => {
        const i = this.overlays.indexOf(overlay);
        if (i >= 0) this.overlays.splice(i, 1);
        this.invalidate();
      }
    };
  }
  /** Fill markers (buys under the bar, sells above, as setTradingLabels' marker / markerSize say; ⚡ at the price for liquidations). Replaces the previous set. */
  setExecutions(markers) {
    this.trading.setExecutions(markers);
  }
  /** What position/order/alert line labels show and where (direction, price, size, P&L, ×, alignment, line width), and how fill markers look (B / S, ▲ / ▼ or a bare triangle; small, normal, large). */
  setTradingLabels(patch) {
    this.trading.setLabelOptions(patch);
  }
  get tradingLabels() {
    return this.trading.labelSettings;
  }
  /** The colors the chart draws with now (settings over the theme, CSS variables resolved). */
  get paletteInUse() {
    return this.resolvePalette();
  }
  /** 장 시작 · 마감 선의 색 as drawn: the settings', else a gray that shows on the background. */
  /** 장 마감 날짜's formatter for a market timezone (made once per zone and locale). */
  closeDateFormat = null;
  closeDate(time, timeZone) {
    const key = `${timeZone}|${this.locale}`;
    if (this.closeDateFormat?.key !== key) {
      this.closeDateFormat = { key, format: new Intl.DateTimeFormat(intlLocale(this.locale), { timeZone, month: chartStrings(this.locale).closeDateMonth, day: "numeric", weekday: "short" }) };
    }
    const parts = this.closeDateFormat.format.formatToParts(time);
    const part = (type) => parts.find((p) => p.type === type)?.value ?? "";
    return chartStrings(this.locale).closeDate({ month: part("month"), day: part("day"), weekday: part("weekday") });
  }
  get sessionLineColors() {
    const gray = isDarkColor(this.resolvePalette().background) ? "#6B7684" : "#B0B8C1";
    return { open: this.settingsValue.sessionOpenColor ?? gray, close: this.settingsValue.sessionCloseColor ?? gray };
  }
  /** The theme tokens in use (as given: CSS variables stay variables). */
  get themeTokens() {
    return { ...this.theme };
  }
  setTheme(theme) {
    this.theme = { ...this.theme, ...theme };
    this.colors.clear();
    this.invalidate();
  }
  /** Re-reads CSS variables used by the theme (call after changing them outside of class/style attributes). */
  refreshTheme() {
    this.colors.clear();
    this.invalidate();
  }
  setLocale(locale) {
    this.locale = locale;
    this.formatter = new TimeFormatter(this.formatter.timeZone, locale);
    this.invalidate();
  }
  setTimezone(timeZone) {
    this.formatter = new TimeFormatter(this.displayTimezone ?? timeZone, this.locale);
    this.invalidate();
  }
  /**
   * Shows every time (axis, crosshair, legend, drawings' dates) in `timeZone` from now on, whatever
   * the symbol's exchange — like `displayTimezone` at creation. `null` goes back to the symbol's
   * own time zone. Labels only: the bars and their sessions stay as the datafeed gives them.
   */
  setDisplayTimezone(timeZone) {
    if (timeZone !== null) {
      new Intl.DateTimeFormat("en-US", { timeZone });
    }
    this.displayTimezone = timeZone ?? void 0;
    this.formatter = new TimeFormatter(this.displayTimezone ?? this.symbol?.timezone ?? this.formatter.timeZone, this.locale);
    this.invalidate();
  }
  setPriceFormat(format) {
    if (format.precision !== void 0) this.pricePrecision = format.precision;
    if (format.tickSize !== void 0) this.tickSize = format.tickSize;
    this.invalidate();
  }
  setVolumeVisible(visible) {
    this.setSettings({ volume: visible });
  }
  /**
   * 가격 축 자동 맞춤 (the price pane): on, the axis fits the candles and overlays on screen. Dragging
   * the axis turns it off (the range stays where it was left); double-clicking the axis, or
   * resetView, turns it back on — unless ChartOptions.priceAutoScale is false, when they fit the
   * axis once and leave it off.
   */
  get priceAutoScale() {
    return this.mainScale.autoScale;
  }
  /**
   * Fits the price axis to the candles on screen: turning 자동 맞춤 on, or — with
   * ChartOptions.priceAutoScale false — just this once (the axis stays put afterwards).
   */
  fitPrice() {
    if (this.autoScaleOnFit || this.mainScale.autoScale) this.mainScale.autoScale = true;
    else this.fitOnce = true;
  }
  /** Turns 가격 축 자동 맞춤 on or off (off keeps the range shown now). */
  setPriceAutoScale(on) {
    if (this.settingsValue.lockView || this.mainScale.autoScale === on) return;
    this.mainScale.autoScale = on;
    this.invalidate();
  }
  /**
   * 자동 맞춤 of one pane ('main', 'volume' or an indicator's pane). A pane below the candles fits
   * what it shows on screen until its price axis is dragged; then it stays where it was left and
   * can be dragged up and down like the price pane (as in TradingView), until this — or
   * double-clicking its axis — turns it back on.
   */
  paneAutoScale(pane) {
    return this.lowerScale(pane)?.autoScale ?? this.mainScale.autoScale;
  }
  /** Turns 자동 맞춤 of one pane on or off (see paneAutoScale). 'main' is setPriceAutoScale. */
  setPaneAutoScale(pane, on) {
    if (pane === "main") return this.setPriceAutoScale(on);
    const scale = this.lowerScale(pane);
    if (!scale || this.settingsValue.lockView || scale.autoScale === on) return;
    scale.autoScale = on;
    this.invalidate();
  }
  /** Whether every pane below the candles (거래량, MACD, RSI …) is on 자동 맞춤. */
  get lowerPanesAutoScale() {
    return this.volumeScale.autoScale && [...this.indicatorScales.values()].every((s) => s.autoScale);
  }
  /** Turns 자동 맞춤 of every pane below the candles on or off. */
  setLowerPanesAutoScale(on) {
    if (this.settingsValue.lockView) return;
    for (const scale of [this.volumeScale, ...this.indicatorScales.values()]) scale.autoScale = on;
    this.invalidate();
  }
  /** A pane below the candles' scale, or null for the price pane (or a pane that isn't there). */
  lowerScale(pane) {
    if (pane === "volume") return this.volumeScale;
    return this.indicatorScales.get(pane) ?? null;
  }
  fitContent() {
    this.timeScale.fitContent();
    this.fitPrice();
    this.invalidate();
  }
  scrollToRealtime() {
    this.timeScale.rightOffset = this.timeScale.options.rightOffset;
    this.timeScale.clamp();
    this.invalidate();
  }
  resetView() {
    if (this.settingsValue.lockView) return;
    this.timeScale.reset();
    this.fitPrice();
    this.volumeScale.autoScale = true;
    for (const scale of this.indicatorScales.values()) scale.autoScale = true;
    this.invalidate();
  }
  on(event, listener) {
    return this.emitter.on(event, listener);
  }
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.session.stop();
    this.stopFootprints();
    for (const entry of this.compares.values()) entry.unsubscribe?.();
    this.stopReplayTimer();
    clearTimeout(this.historyRetry);
    this.tradingSync.detach();
    if (this.rafId) this.win.cancelAnimationFrame(this.rafId);
    this.interaction.destroy();
    for (const cleanup of this.cleanups) cleanup();
    this.emitter.clear();
    this.root.remove();
  }
  // ── Scheduling & rendering ─────────────────────────────────────────
  /** Coalesces any number of changes into one paint per animation frame. */
  invalidate(main = true) {
    if (this.destroyed) return;
    if (main) this.mainDirty = true;
    if (!this.rafId) this.rafId = this.win.requestAnimationFrame(() => this.render());
  }
  render() {
    this.rafId = 0;
    if (this.destroyed || this.size.width <= 0 || this.size.height <= 0) return;
    if (this.mainDirty || !this.frame) {
      this.mainDirty = false;
      this.animating = false;
      this.frame = this.computeFrame();
      this.syncFootprints(this.frame.range.from);
      drawMain(this.mainLayer, this.renderModel(this.frame));
      this.afterFrame();
      if (this.animating) this.invalidate();
    }
    const crosshair = this.resolveCrosshair(this.frame);
    drawOverlay(this.overlayLayer, this.renderModel(this.frame), crosshair, this.executionTooltip());
    this.emitCrosshair(crosshair);
  }
  /** The feed's own time bars (under a price-move chart's bars): the price now, the bar now forming. */
  get timeBars() {
    return this.store instanceof PriceBarStore ? this.store.raw : this.store;
  }
  renderModel(frame) {
    const now = this.win.performance.now();
    return {
      frame,
      bars: this.shownBars(now),
      reveal: this.revealAt(now),
      watermark: this.watermark(),
      priceBars: this.store instanceof PriceBarStore ? this.store.meta : null,
      lastBar: this.store instanceof PriceBarStore ? this.store.raw.last() ?? null : null,
      timeScale: this.timeScale,
      formatPrice: (p) => formatPrice(p, this.pricePrecision),
      formatVolume: (v) => formatCompact(v, this.locale),
      color: (v) => resolveIndicatorColor(v, frame.palette.up, frame.palette.down, (c) => this.colors.color(c)),
      formatCrosshairTime: (t) => this.formatter.crosshairLabel(t, this.isIntraday(), this.subMinute()),
      labels: (({ high, low, replay }) => ({ high, low, replay }))(chartStrings(this.locale)),
      chartType: this.chartType,
      footprints: this.chartType === "footprint" ? this.footprints : void 0,
      replaySelecting: this.replaySelecting,
      indicators: {
        hits: this.indicatorHits,
        kidsOf: (id) => this.indicators.childrenOf(id).map((c) => c.id),
        selected: this.selectedIndicatorId
      },
      // A drawing tool (or replay picking) needs the cross to aim.
      cursorMode: this.drawings.tool || this.replaySelecting ? "cross" : this.cursor,
      pointer: this.crosshair?.source === "mouse" ? { x: this.crosshair.x, y: this.crosshair.y } : null,
      objects: {
        coords: this.paneCoords(),
        lowerPanes: this.lowerDrawingPanes(),
        overlays: this.overlays,
        drawings: this.drawings,
        trading: this.trading,
        tradingLabels: chartStrings(this.locale).trading,
        barIndexAt: (time) => this.store.indexAtOrBefore(time)
      }
    };
  }
  /**
   * 'footprint': follows the feed's footprints for the symbol and interval on screen, from a little
   * before the first bar in view (asked again, further back, once the view scrolls past that).
   * Anything else — another chart type, no feed support, paused, replay — lets them go.
   */
  syncFootprints(firstIndex) {
    const feed = this.datafeed;
    const info = this.symbol;
    const resolution = this.resolution;
    if (this.chartType !== "footprint" || !feed?.subscribeFootprints || !info || !resolution || this.session.paused || this.replayState || this.destroyed) {
      if (this.footprintSub) this.stopFootprints();
      return;
    }
    const key = `${info.symbol}|${resolution}`;
    const bars = this.store.bars;
    const first = bars[Math.max(0, Math.min(bars.length - 1, firstIndex))]?.time ?? Date.now();
    if (this.footprintSub && this.footprintSub.key === key && first >= this.footprintSub.from) return;
    if (this.footprintSub?.key !== key) this.footprints.clear();
    this.footprintSub?.stop();
    const from = first - resolutionToMs(resolution) * 30;
    const sub = { key, from, stop: () => {
    } };
    this.footprintSub = sub;
    sub.stop = feed.subscribeFootprints(info, resolution, from, (list) => {
      if (this.footprintSub !== sub) return;
      for (const fp of list) this.footprints.set(fp.time, fp);
      this.invalidate();
    });
  }
  stopFootprints() {
    this.footprintSub?.stop();
    this.footprintSub = null;
    this.footprints.clear();
  }
  /** The bars as drawn: the last one's close where its slide has got to (가격 변동 애니메이션). */
  shownBars(now) {
    const bars = this.store.bars;
    const close = this.shownClose(now);
    if (close === null) {
      this.priceTween = null;
      return bars;
    }
    this.animating = true;
    const last = bars[bars.length - 1];
    const shown = bars.slice();
    shown[shown.length - 1] = { ...last, close, high: Math.max(last.high, close), low: Math.min(last.low, close) };
    return shown;
  }
  /** 로드 시 그리기 효과: how far the series has drawn in (0-1), or undefined when it's all there. */
  revealAt(now) {
    if (this.revealStart === null) return void 0;
    const t = (now - this.revealStart) / REVEAL_MS;
    if (t >= 1) {
      this.revealStart = null;
      return void 0;
    }
    this.animating = true;
    return 1 - (1 - Math.max(0, t)) ** 3;
  }
  /** 종목 · 리플레이 워터마크: the words drawn faint behind the price pane, or null. */
  watermark() {
    const s = this.settingsValue;
    const info = this.symbol;
    const title = s.symbolWatermark && info ? [info.name || info.symbol, this.resolution ? resolutionLabel(this.resolution, this.locale) : ""].filter(Boolean).join(" \xB7 ") : "";
    const replay = s.replayWatermark && this.replayState ? chartStrings(this.locale).replay : "";
    return title || replay ? { title, replay } : null;
  }
  /** Seconds or tick bars: times read to the second. */
  subMinute() {
    return !!this.resolution && (tickCount(this.resolution) !== null || /^\d+S$/i.test(this.resolution));
  }
  /** Approximate ms per bar: the resolution when known (a tick bar's: the recent average), else the smallest recent gap. */
  barInterval() {
    if (this.resolution && tickCount(this.resolution) !== null) {
      const bars2 = this.store.bars;
      const from = Math.max(0, bars2.length - 50);
      const span2 = bars2.length > 1 ? bars2[bars2.length - 1].time - bars2[from].time : 0;
      return span2 > 0 ? span2 / (bars2.length - 1 - from) : 1e3;
    }
    if (this.resolution) return resolutionToMs(this.resolution);
    const bars = this.store.bars;
    let gap = Infinity;
    for (let i = Math.max(1, bars.length - 20); i < bars.length; i++) gap = Math.min(gap, bars[i].time - bars[i - 1].time);
    return Number.isFinite(gap) && gap > 0 ? gap : 6e4;
  }
  /**
   * Where a drawing shows now (see Drawing.pane): 'main', the pane it was drawn on, else the first
   * pane of the same type (its indicator added again, another layout), else null (kept, not shown).
   */
  drawingPane(d) {
    if (!d.pane) return "main";
    const panes = this.frame?.panes;
    if (!panes) return null;
    if (panes.some((p) => p.id === d.pane)) return d.pane;
    if (!d.paneType) return null;
    return panes.find((p) => p.kind !== "main" && this.paneTypeOf(p.id) === d.paneType)?.id ?? null;
  }
  drawingPaneFrame(d) {
    const id = this.drawings.paneOf(d);
    return id && this.frame?.panes.find((p) => p.id === id) || null;
  }
  /** 'volume', or the indicator type of the pane (what a drawing on it remembers). */
  paneTypeOf(id) {
    if (id === "volume") return "volume";
    return this.indicators.panes.find((c) => c.id === id)?.type ?? id;
  }
  /**
   * A pane's coordinates for drawings, in pixels from the pane's top: the price pane's, or a pane
   * below's (its own values; no tick size or magnet there). Null when the pane isn't on screen.
   */
  coordsOf(paneId) {
    if (paneId === "main") return this.paneCoords();
    const pane = this.frame?.panes.find((p) => p.id === paneId);
    if (!pane) return null;
    const base = this.paneCoords();
    const s = pane.scale;
    return {
      ...base,
      height: pane.height,
      pointAt: (x, y) => ({ time: base.pointAt(x, y).time, price: s.yToPrice(y) }),
      priceToY: (v) => s.priceToY(v),
      yToPrice: (y) => s.yToPrice(y),
      snapPrice: (v) => v,
      formatPrice: pane.format
    };
  }
  /** The panes below the candles that have drawings on them (or one being placed). */
  lowerDrawingPanes() {
    const f = this.frame;
    if (!f || f.panes.length < 2) return [];
    const ids = /* @__PURE__ */ new Set();
    for (const d of this.drawings.drawings) {
      const id = this.drawings.paneOf(d);
      if (id && id !== "main") ids.add(id);
    }
    const draft = this.drawings.draftPane;
    if (draft && draft !== "main") ids.add(draft);
    const every = this.drawings.acrossAny;
    const out = [];
    for (const pane of f.panes) {
      if (pane.kind === "main" || !every && !ids.has(pane.id)) continue;
      const coords = this.coordsOf(pane.id);
      if (coords) out.push({ pane, coords });
    }
    return out;
  }
  paneCoords() {
    const interval = this.barInterval();
    const ts = this.timeScale;
    const scale = this.mainScale;
    return {
      plotWidth: ts.width,
      height: scale.height,
      timeToX: (time) => ts.indexToX(this.indexOfTimeFloat(time)),
      timeToIndex: (time) => this.indexOfTimeFloat(time),
      pointAt: (x, y) => {
        const index = Math.round(ts.xToIndexFloat(x));
        const bar2 = this.magnet !== "off" ? this.store.at(index) : void 0;
        const snapped = bar2 ? magnetPrice(bar2, y, (p) => scale.priceToY(p), this.magnet) : null;
        const lastIndex = this.store.length - 1;
        return {
          // Past either end: the same calendar the time axis uses (a month's first day on a monthly
          // chart, a session market's next bar in its session).
          time: lastIndex >= 0 ? this.indexToTime(index) : this.store.timeOfIndexFloat(index, interval),
          // Magnet: stick to the nearest OHLC of the bar under the pointer (weak: only when close; no bar → free).
          price: snapped ?? roundToTick(scale.yToPrice(y), this.tickSize)
        };
      },
      priceToY: (p) => scale.priceToY(p),
      yToPrice: (y) => scale.yToPrice(y),
      snapPrice: (p) => roundToTick(p, this.tickSize),
      // Drawing and order badges follow the axis (a % axis labels them in %).
      formatPrice: this.mainScale.mode === "percent" || this.mainScale.mode === "indexed" ? this.mainValueFormat() : (p) => formatPrice(p, this.pricePrecision),
      locale: this.locale
    };
  }
  computeFrame() {
    const { width, height } = this.size;
    const bars = this.store.bars;
    const panesHeight = Math.max(0, height - TIME_AXIS_HEIGHT);
    this.timeScale.barCount = this.store.length;
    const indicatorPanes = this.indicators.panes;
    const weightOf = (id, kind) => this.paneWeights.get(id) ?? PANE_WEIGHT[kind];
    const weights = [["main", weightOf("main", "main")]];
    if (this.settingsValue.volume) weights.push(["volume", weightOf("volume", "volume")]);
    for (const c of indicatorPanes) weights.push([c.id, weightOf(c.id, "indicator")]);
    const totalWeight = weights.reduce((sum, [, w]) => sum + w, 0);
    this.paneWeightTotal = totalWeight;
    const heightOf = new Map(weights.map(([id, w]) => [id, Math.max(MIN_PANE_HEIGHT, Math.round(panesHeight * w / totalWeight))]));
    if (this.maximized !== null && !weights.some(([id]) => id === this.maximized)) this.maximized = null;
    if (this.maximized !== null) {
      for (const [id] of weights) heightOf.set(id, id === this.maximized ? panesHeight : 0);
    } else if (panesHeight < SHORT_CHART) {
      const below = [...heightOf].reduce((sum, [id, h]) => id === "main" ? sum : sum + h, 0);
      const room = panesHeight - Math.round(panesHeight * MIN_MAIN_SHARE);
      if (below > room && below > 0) {
        const k = Math.max(0, room) / below;
        for (const [id, h] of heightOf) if (id !== "main") heightOf.set(id, Math.max(MIN_SHORT_PANE, Math.round(h * k)));
      }
    }
    const volumeHeight = heightOf.get("volume") ?? 0;
    const indicatorHeights = indicatorPanes.map((c) => heightOf.get(c.id));
    const mainHeight = this.maximized !== null ? 0 : Math.max(MIN_PANE_HEIGHT, panesHeight - volumeHeight - indicatorHeights.reduce((a, b) => a + b, 0));
    this.mainScale.height = mainHeight;
    this.volumeScale.height = volumeHeight;
    const drawable = (config) => {
      const { fill, ...out } = this.indicators.output(config, bars, this.dataVersion);
      if (config.visible === false || !shownOnInterval(config.display?.intervals, this.resolution)) return hiddenOutput(out);
      const series = out.series.filter((x) => x.visible);
      const shown = (key) => series.some((x) => x.key === key);
      return fill && shown(fill.upper) && shown(fill.lower) ? { ...out, series, fill } : { ...out, series };
    };
    const overlays = this.indicators.overlays.filter((c) => this.scaleOf(c) === "price").map((config) => ({ config, output: drawable(config) }));
    const mode = this.compares.size > 0 ? "percent" : this.settingsValue.priceScale;
    this.mainScale.inverted = this.settingsValue.invertScale === true;
    if (this.mainScale.mode !== mode) {
      this.mainScale.mode = mode;
      this.fitPrice();
      this.axisSnap = true;
    }
    let compareOverlays = [];
    this.countdownLabel = this.countdownText();
    const withChildren = (config) => {
      const out = drawable(config);
      const kids = this.indicators.childrenOf(config.id);
      if (kids.length === 0) return out;
      const series = [...out.series];
      const fills = [...out.fills ?? []];
      for (const kid of kids) {
        const o = drawable(kid);
        const key = (k) => `${kid.id}:${k}`;
        series.push(...o.series.map((x) => ({ ...x, key: key(x.key) })));
        for (const f of [o.fill, ...o.fills ?? []]) if (f) fills.push({ ...f, upper: key(f.upper), lower: key(f.lower) });
      }
      return { ...out, series, ...fills.length ? { fills } : {} };
    };
    const ownScaled = this.indicators.overlays.filter((c) => !c.on && this.scaleOf(c) !== "price").map((config) => ({ config, output: withChildren(config) }));
    const subPanes = indicatorPanes.map((config) => {
      const scale = this.indicatorScale(config.id);
      scale.height = heightOf.get(config.id);
      return { config, scale, output: withChildren(config) };
    });
    const indicatorFormat = (output) => {
      const precision = output.precision ?? this.pricePrecision;
      return (v) => formatPrice(v, precision);
    };
    const tickFormat = (ticks, output) => {
      const step2 = ticks.length > 1 ? Math.abs(ticks[1] - ticks[0]) : 1;
      const decimals = Math.min(output.precision ?? this.pricePrecision, decimalsOf(step2));
      return (v) => formatPrice(v, decimals);
    };
    const fontFamily = this.colors.fontFamily(this.theme.fontFamily);
    const font2 = `${this.theme.fontSize}px ${fontFamily}`;
    const ctx = this.mainLayer.ctx;
    ctx.font = font2;
    let range = { from: 0, to: -1 };
    let highLow = null;
    let priceTicks = [];
    let subTicks = [];
    for (let pass = 0; pass < 3; pass++) {
      this.timeScale.width = Math.max(0, width - this.priceAxisWidth);
      this.timeScale.clamp();
      range = this.timeScale.visibleRange();
      this.percentBaseIndex = Math.max(0, range.from);
      compareOverlays = this.compareOverlays(this.percentBaseIndex);
      highLow = this.autoScale(range, [...overlays.map((o) => o.output), ...compareOverlays]);
      if (this.settingsValue.lockRatio) this.keepPriceBarRatio();
      for (const pane of subPanes) this.autoScaleIndicator(pane.scale, pane.output, range);
      priceTicks = this.mainTicks(mainHeight);
      subTicks = subPanes.map((p) => {
        const [lo, hi] = p.output.range ?? [p.scale.yToPrice(p.scale.height), p.scale.yToPrice(0)];
        return niceTicks(lo, hi, Math.max(1, Math.floor(p.scale.height / 36)));
      });
      let labelWidth = 0;
      const measure = (text) => labelWidth = Math.max(labelWidth, ctx.measureText(text).width);
      const last = this.timeBars.last();
      const tickLabel = this.mainTickFormat(priceTicks);
      for (const v of priceTicks) measure(tickLabel(v));
      if (last) measure(this.mainValueFormat()(last.close));
      if (this.countdownLabel) measure(this.countdownLabel);
      subPanes.forEach((p, i) => subTicks[i].forEach((v) => measure(tickFormat(subTicks[i], p.output)(v))));
      const needed = Math.max(MIN_PRICE_AXIS_WIDTH, Math.ceil((labelWidth + 20) / 8) * 8);
      if (needed === this.priceAxisWidth) break;
      this.priceAxisWidth = needed;
    }
    if (highLow) this.fitOnce = false;
    if (this.easeAxis()) priceTicks = this.mainTicks(mainHeight);
    const owned = ownScaled.map((o) => ({ ...o, fit: this.fitOwnScale(o.output, range, mainHeight) }));
    const ownScales = [];
    for (const o of owned) {
      if (this.scaleOf(o.config) !== "left" || !o.fit.output.series.length) continue;
      const ticks = niceTicks(o.fit.lo, o.fit.hi, Math.max(2, Math.floor(mainHeight / 60)));
      const format = tickFormat(ticks, o.output);
      const first = o.output.series.find((x) => x.kind === "line") ?? o.output.series[0];
      const color = resolveIndicatorColor(first.color, this.theme.up, this.theme.down, (c) => this.colors.color(c));
      ownScales.push({ color, ticks: ticks.map((v) => ({ y: this.mainScale.priceToY(o.fit.toPrice(v)), text: format(v) })) });
    }
    const plotWidth = this.timeScale.width;
    const panes = [
      {
        id: "main",
        kind: "main",
        top: 0,
        height: mainHeight,
        scale: this.mainScale,
        ticks: priceTicks,
        format: this.mainValueFormat(),
        tickFormat: this.mainTickFormat(priceTicks)
      }
    ];
    let top = mainHeight;
    const subIndex = new Map(subPanes.map((p, i) => [p.config.id, i]));
    for (const id of this.paneOrder()) {
      if (id === "volume") {
        if (volumeHeight <= 0) continue;
        panes.push({
          id: "volume",
          kind: "volume",
          top,
          height: volumeHeight,
          scale: this.volumeScale,
          ticks: [],
          format: (v) => formatCompact(Math.max(0, v), this.locale)
        });
        top += volumeHeight;
        continue;
      }
      const i = subIndex.get(id);
      const p = subPanes[i];
      if (p.scale.height <= 0) continue;
      panes.push({
        id: p.config.id,
        kind: "indicator",
        top,
        height: p.scale.height,
        scale: p.scale,
        ticks: subTicks[i],
        format: indicatorFormat(p.output),
        tickFormat: tickFormat(subTicks[i], p.output),
        indicator: p.output
      });
      top += p.scale.height;
    }
    return {
      width,
      height,
      plotWidth,
      panesHeight,
      timeAxisHeight: TIME_AXIS_HEIGHT,
      panes,
      range,
      priceTicks,
      timeTicks: computeTimeTicks(this.store.bars, this.timeScale, this.formatter, TIME_LABEL_MIN_GAP, (k) => this.timeAfter(this.store.last().time, k)),
      selectionTimes: this.selectionTimes(),
      highLow,
      settings: this.settingsValue,
      overlays: [...overlays.map((o) => o.output), ...owned.map((o) => o.fit.output), ...compareOverlays],
      overlayIds: [...overlays.map((o) => o.config.id), ...owned.map((o) => o.config.id), ...compareOverlays.map(() => null)],
      ...ownScales.length ? { ownScales } : {},
      palette: this.resolvePalette(),
      volumeMa: this.volumeMaFrame,
      font: font2,
      radius: this.theme.radius,
      countdown: this.countdownLabel,
      extendedPrice: this.extendedPriceFrame(),
      sessionShade: this.sessionShade(range, plotWidth),
      sessionBreaks: this.sessionBreakLines(range, plotWidth),
      seriesLabels: this.seriesLabels(panes, overlays, subPanes.map((p) => p.config), owned.map((o) => ({ config: o.config, toPrice: o.fit.toPrice })))
    };
  }
  /**
   * 프라이스 스케일 라벨: each shown line's latest value on its pane's price scale, in its color
   * (indicators whose display doesn't turn them off).
   */
  seriesLabels(panes, overlays, paneConfigs, owned = []) {
    const out = [];
    const last = this.store.length - 1;
    if (last < 0) return out;
    const add = (pane, config, output, precision, toPrice = (v) => v) => {
      if (pane.height <= 0 || config.visible === false || config.display?.axisLabels === false || !shownOnInterval(config.display?.intervals, this.resolution)) return;
      const digits = output.precision ?? precision ?? this.pricePrecision;
      for (const s of output.series) {
        if (!s.visible || s.kind === "histogram" || s.kind === "columns") continue;
        const v = s.values[last];
        if (v === void 0 || !Number.isFinite(v)) continue;
        const y = pane.top + pane.scale.priceToY(toPrice(v));
        if (y < pane.top || y > pane.top + pane.height) continue;
        out.push({ y, top: pane.top, bottom: pane.top + pane.height, text: formatPrice(v, digits), color: s.color });
      }
    };
    const main = panes.find((p) => p.kind === "main");
    if (main) for (const o of overlays) add(main, o.config, this.indicators.output(o.config, this.store.bars, this.dataVersion), null);
    if (main) {
      for (const o of owned) {
        const own = this.indicators.output(o.config, this.store.bars, this.dataVersion);
        add(main, o.config, own, null, o.toPrice);
        for (const kid of this.indicators.childrenOf(o.config.id)) add(main, kid, this.indicators.output(kid, this.store.bars, this.dataVersion), own.precision, o.toPrice);
      }
    }
    for (const config of paneConfigs) {
      const pane = panes.find((p) => p.id === config.id);
      if (!pane) continue;
      const own = this.indicators.output(config, this.store.bars, this.dataVersion);
      add(pane, config, own, null);
      for (const kid of this.indicators.childrenOf(config.id)) add(pane, kid, this.indicators.output(kid, this.store.bars, this.dataVersion), own.precision);
    }
    return out;
  }
  /**
   * 가격 축 비율 고정: the price pane shows as much price per pixel as keeps price-per-bar what
   * it was (taken from the view the first time, after the candles were fitted).
   */
  keepPriceBarRatio() {
    const scale = this.mainScale;
    const spacing = this.timeScale.barSpacing;
    if (!(spacing > 0)) return;
    if (this.priceBarRatio === null) {
      const now = scale.axisPerPixel * spacing;
      if (!(now > 0) || !Number.isFinite(now)) return;
      this.priceBarRatio = now;
    }
    scale.setAxisPerPixel(this.priceBarRatio / spacing);
  }
  // ── 타임프레임 ─────────────────────────────────────────────────────
  /** Whether it's computed on its own (longer) interval right now. */
  timeframeActive(cfg) {
    if (!cfg.timeframe || !this.resolution) return false;
    try {
      return resolutionToMs(cfg.timeframe) > resolutionToMs(this.resolution);
    } catch {
      return false;
    }
  }
  /** The longer interval's bars lined up with the chart's, for the indicator manager (loading them the first time). */
  timeframeInput(cfg) {
    if (!this.timeframeActive(cfg) || !this.symbol || !this.datafeed) return null;
    const tf = cfg.timeframe;
    let entry = this.higher.get(tf);
    if (!entry) {
      entry = { bars: [], loading: false, failed: false, noMore: false, version: 0 };
      this.higher.set(tf, entry);
      void this.loadHigher(tf);
    } else if (!entry.loading && !entry.failed && !entry.noMore && entry.bars.length && (this.store.first()?.time ?? Infinity) < entry.bars[0].time) {
      void this.loadHigher(tf);
    }
    const wait = cfg.waitClose !== false;
    const key = `${tf}:${entry.version}:${wait ? 1 : 0}`;
    const fetched = entry;
    return {
      key,
      get: () => {
        const cacheKey = `${key}:${this.dataVersion}`;
        const hit = this.higherCache.get(`${tf}:${wait}`);
        if (hit?.key === cacheKey) return hit.value;
        const bars = composeHigher(fetched.bars, this.store.bars, tf);
        const value = { bars, index: mapToHigher(this.store.bars, bars, tf, wait) };
        this.higherCache.set(`${tf}:${wait}`, { key: cacheKey, value });
        return value;
      }
    };
  }
  async loadHigher(tf) {
    const feed = this.datafeed;
    const info = this.symbol;
    const entry = this.higher.get(tf);
    if (!feed || !info || !entry || entry.loading) return;
    const token = this.session.generation;
    entry.loading = true;
    try {
      const step2 = resolutionToMs(tf);
      const now = Date.now();
      const first = this.store.first()?.time ?? now;
      let lookback = 0;
      for (const cfg of this.indicators.list) {
        if (cfg.timeframe !== tf) continue;
        const parent = this.indicators.parentOf(cfg);
        const n = (this.indicators.registry.get(cfg.type)?.lookback?.(cfg.params) ?? 0) + (parent ? this.indicators.registry.get(parent.type)?.lookback?.(parent.params) ?? 0 : 0);
        if (Number.isFinite(n)) lookback = Math.max(lookback, n);
      }
      lookback = Math.min(MAX_INDICATOR_LOOKBACK, lookback);
      const countBack = Math.min(5e3, Math.ceil((now - first) / step2) + lookback + 20);
      const result = await feed.getBars(info, tf, { from: first - (lookback + 2) * step2, to: now, countBack });
      if (!this.session.current(token) || this.higher.get(tf) !== entry) return;
      entry.bars = [...result.bars].sort((a, b) => a.time - b.time);
      entry.noMore = result.noMoreData;
      entry.version++;
      this.invalidate();
      this.emitter.emit("indicatorsChange", this.getIndicators());
    } catch {
      entry.failed = true;
    } finally {
      entry.loading = false;
    }
  }
  /** The quote's pre-market / after-hours price, when the setting shows it. */
  extendedPriceFrame() {
    const ext = this.session.quote?.extended;
    if (!ext || !this.settingsValue.extendedPriceLine || !(ext.price > 0)) return null;
    const words = chartStrings(this.locale);
    return { price: ext.price, session: ext.session, label: ext.session === "pre" ? words.preMarket : words.afterHours };
  }
  /** Intraday bars outside the regular session, when the symbol's bars include extended hours: x ranges to shade. */
  sessionShade(range, plotWidth) {
    const info = this.symbol;
    if (!this.settingsValue.sessionShade || !info?.extendedSession || !this.resolution || !isIntradayResolution(this.resolution)) return [];
    const m = /^(\d{2})(\d{2})-(\d{2})(\d{2})/.exec(info.session.trim());
    if (!m) return [];
    const open = Number(m[1]) * 60 + Number(m[2]);
    const close = Number(m[3]) * 60 + Number(m[4]);
    const half = this.timeScale.barSpacing / 2;
    const out = [];
    for (let i = Math.max(0, range.from); i <= Math.min(this.store.length - 1, range.to); i++) {
      const t = this.store.at(i).time;
      const local = ((t + timeZoneOffset(t, info.timezone)) % DAY_MS + DAY_MS) % DAY_MS / 6e4;
      if (local >= open && local < close) continue;
      const x = this.timeScale.indexToX(i);
      const x0 = Math.max(0, x - half);
      const x1 = Math.min(plotWidth, x + half);
      const prev = out[out.length - 1];
      if (prev && x0 - prev[1] < 1) prev[1] = x1;
      else out.push([x0, x1]);
    }
    return out;
  }
  /**
   * 장 시작 · 마감 선: where the session (SymbolInfo.marketSession, else the symbol's own) opens and
   * closes among the visible intraday bars. Inside a bar (15:30 in a 15:00 hour bar) the line sits
   * that far into it; in a gap (the night between two KRX days) at the next bar's left edge, where
   * one line marks both the close and the open.
   */
  sessionBreakLines(range, plotWidth) {
    const info = this.symbol;
    const res = this.resolution;
    const n = this.store.length;
    if (!this.settingsValue.sessionBreaks || !info || !res || !isIntradayResolution(res) || n < 2) return [];
    const market = info.marketSession ?? { session: info.session, timezone: info.timezone };
    const lo = Math.max(0, Math.min(n - 1, range.from));
    const hi = Math.max(0, Math.min(n - 1, range.to));
    const barMs = tickCount(res) === null ? resolutionToMs(res) : 0;
    const spacing = this.timeScale.barSpacing;
    const left = (i) => this.timeScale.indexToX(i) - spacing / 2;
    const colors = this.sessionLineColors;
    const s = this.settingsValue;
    const STYLES = ["solid", "dashed", "dotted"];
    const look = {
      open: { width: Math.min(4, Math.max(1, Math.round(s.sessionOpenWidth) || 1)), style: STYLES.includes(s.sessionOpenStyle) ? s.sessionOpenStyle : "dashed" },
      close: { width: Math.min(4, Math.max(1, Math.round(s.sessionCloseWidth) || 1)), style: STYLES.includes(s.sessionCloseStyle) ? s.sessionCloseStyle : "dashed" }
    };
    const out = [];
    for (const ev of sessionEvents(market.session, market.timezone, this.store.at(lo).time + 1, this.store.at(hi).time + barMs)) {
      const j = this.store.indexAtOrBefore(ev.time - 1);
      if (j < 0) continue;
      const t0 = this.store.at(j).time;
      let x;
      const next = this.store.at(j + 1);
      if (barMs > 0 && ev.time < t0 + barMs && (!next || next.time <= t0 + barMs)) x = left(j) + (ev.time - t0) / barMs * spacing;
      else if (j + 1 < n) x = left(j + 1);
      else if (barMs > 0 && ev.time === t0 + barMs) x = left(j) + spacing;
      else continue;
      if (x < 0 || x > plotWidth) continue;
      const color = colors[ev.kind];
      const line2 = { x, kind: ev.kind, color, ...look[ev.kind], ...ev.kind === "close" && s.sessionCloseDate ? { date: this.closeDate(ev.time - 1, market.timezone) } : {} };
      const prev = out[out.length - 1];
      if (prev && Math.abs(prev.x - x) < 2) {
        if (prev.color.toLowerCase() === color.toLowerCase() && prev.width === line2.width && prev.style === line2.style) {
          if (ev.kind === "open") prev.kind = "open";
          continue;
        }
        const gap = (prev.width + line2.width) / 2 + 1;
        prev.x = x - gap / 2;
        out.push({ ...line2, x: x + gap / 2 });
        continue;
      }
      out.push(line2);
    }
    return out;
  }
  /** Price-pane tick values for the current axis mode. */
  mainTicks(height) {
    const s = this.mainScale;
    const lo = Math.min(s.yToPrice(height), s.yToPrice(0));
    const hi = Math.max(s.yToPrice(height), s.yToPrice(0));
    const count = Math.max(2, Math.floor(height / PRICE_TICK_SPACING));
    const minStep = resolveTickSize(this.tickSize, (lo + hi) / 2);
    if (s.mode === "log") return logTicks(s, PRICE_TICK_SPACING, minStep);
    if (s.mode === "percent") {
      const base = this.percentBase();
      const pct = (p) => (p / base - 1) * 100;
      return niceTicks(pct(lo), pct(hi), count).map((t) => base * (1 + t / 100));
    }
    if (s.mode === "indexed") {
      const base = this.percentBase();
      return niceTicks(lo / base * 100, hi / base * 100, count).map((t) => base * t / 100);
    }
    return niceTicks(lo, hi, count, minStep);
  }
  percentBase() {
    return this.store.at(this.percentBaseIndex)?.close || 1;
  }
  /** Price-axis tick labels: prices, or "+2.5%" on a % axis (decimals follow the step). */
  mainTickFormat(ticks) {
    const mode = this.mainScale.mode;
    if (mode !== "percent" && mode !== "indexed") return (v) => formatPrice(v, this.pricePrecision);
    const base = this.percentBase();
    const step2 = ticks.length > 1 ? Math.abs(ticks[1] - ticks[0]) / base * 100 : 1;
    const decimals = Math.min(2, decimalsOf(Number(step2.toPrecision(6))));
    if (mode === "indexed") return (v) => formatPrice(v / base * 100, decimals);
    return (v) => formatPercent((v / base - 1) * 100, decimals);
  }
  /** Crosshair and last-price label of the price pane. */
  mainValueFormat() {
    const mode = this.mainScale.mode;
    if (mode !== "percent" && mode !== "indexed") return (v) => formatPrice(roundToTick(v, this.tickSize), this.pricePrecision);
    const base = this.percentBase();
    if (mode === "indexed") return (v) => formatPrice(v / base * 100, 2);
    return (v) => formatPercent((v / base - 1) * 100, 2);
  }
  /** Time left in the last bar, when it's still forming (null otherwise). */
  countdownText(now = Date.now()) {
    const s = this.settingsValue;
    const last = this.timeBars.last();
    const info = this.symbol;
    if (!s.countdown || !s.lastPriceLine || this.replayState || !this.resolution || !info || !last) return null;
    let end = null;
    if (tickCount(this.resolution) !== null) return null;
    if (isIntradayResolution(this.resolution)) {
      end = last.time + resolutionToMs(this.resolution);
    } else if (resolutionToMs(this.resolution) === DAY_MS) {
      if (info.session.trim().toLowerCase() === "24x7") end = last.time + DAY_MS;
      else {
        const status = sessionStatus(info.session, info.timezone, now);
        end = status.open && now - last.time < DAY_MS ? status.nextChange : null;
      }
    }
    return end !== null && end > now ? formatCountdown(end - now) : null;
  }
  /**
   * 가격 축 애니메이션: moves the price pane's range part of the way from where it was drawn to the
   * fitted one. True when it changed the range (ticks follow). Snaps on new data, a mode change, a
   * locked ratio, or with the setting off; a range the user set by hand is never eased.
   */
  easeAxis() {
    const scale = this.mainScale;
    const now = this.win.performance.now();
    const target = { lo: scale.min, hi: scale.max };
    const shown = this.axisShown;
    const snap = this.axisSnap || !shown || !scale.autoScale || !this.settingsValue.priceAxisAnimation || this.settingsValue.lockRatio;
    this.axisSnap = false;
    if (snap) {
      this.axisShown = { ...target, at: now };
      return false;
    }
    const k = 1 - Math.exp(-Math.min(100, Math.max(0, now - shown.at)) / AXIS_TWEEN_TAU);
    const span2 = Math.max(1e-12, target.hi - target.lo);
    let lo = shown.lo + (target.lo - shown.lo) * k;
    let hi = shown.hi + (target.hi - shown.hi) * k;
    if (Math.abs(target.lo - lo) < span2 * 1e-3 && Math.abs(target.hi - hi) < span2 * 1e-3) [lo, hi] = [target.lo, target.hi];
    this.axisShown = { lo, hi, at: now };
    if (lo === target.lo && hi === target.hi) return false;
    scale.setRange(lo, hi);
    this.animating = true;
    return true;
  }
  /** Auto-scales the price pane to visible candles and overlay indicators; returns the candle extremes. */
  autoScale(range, overlays) {
    const bars = this.chartType === "heikin" ? heikinAshi(this.store.bars) : this.store.bars;
    let high = -Infinity;
    let low = Infinity;
    let highIndex = -1;
    let lowIndex = -1;
    let maxVolume = 0;
    for (let i = range.from; i <= range.to; i++) {
      const bar2 = bars[i];
      if (bar2.high > high) {
        high = bar2.high;
        highIndex = i;
      }
      if (bar2.low < low) {
        low = bar2.low;
        lowIndex = i;
      }
      if (bar2.volume && bar2.volume > maxVolume) maxVolume = bar2.volume;
    }
    this.volumeMaFrame = this.volumeMaLines(range);
    for (const line2 of this.volumeMaFrame) for (const v of line2.values) if (v > maxVolume) maxVolume = v;
    if ((this.mainScale.autoScale || this.fitOnce) && highIndex >= 0) {
      let min = low;
      let max = high;
      for (const output of overlays) {
        for (const series of output.series) {
          const shift = series.shift ?? 0;
          for (let i = range.from; i <= range.to; i++) {
            const v = series.values[i - shift];
            if (v < min) min = v;
            if (v > max) max = v;
          }
        }
      }
      this.mainScale.setRange(min, max);
    }
    if (this.volumeScale.autoScale) this.volumeScale.setRange(0, maxVolume || 1);
    return highIndex >= 0 ? { highIndex, lowIndex } : null;
  }
  autoScaleIndicator(scale, output, range) {
    if (!scale.autoScale) return;
    if (output.range) {
      scale.setRange(output.range[0], output.range[1]);
      return;
    }
    const extent = this.valueExtent(output, range);
    if (extent) scale.setRange(extent[0], extent[1]);
    else scale.setRange(0, 1);
  }
  /**
   * An indicator over the candles on its own scale (RSI moved onto the price, Pine's scale.none):
   * its values — fixed range, or what's on screen — spread over the price pane's height, turned
   * into prices there so it's drawn like any overlay. `toPrice` says where a value of its own
   * lands; `lo` / `hi` its range (for its labels).
   */
  fitOwnScale(output, range, height) {
    let [lo, hi] = output.range ?? this.valueExtent(output, range) ?? [0, 1];
    if (!(hi - lo > 1e-12)) [lo, hi] = [lo - 1, hi + 1];
    const top = this.mainScale.insetTop + height * OWN_SCALE_MARGIN;
    const bottom = height * (1 - OWN_SCALE_MARGIN);
    const scale = this.mainScale;
    const toPrice = (v) => Number.isFinite(v) ? scale.yToPrice(top + (hi - v) / (hi - lo) * Math.max(1, bottom - top)) : Number.NaN;
    return { output: rescaleOutput(output, toPrice), toPrice, lo, hi };
  }
  /** Which scale an indicator is drawn on: its settings, else what its output asks for (a script's), else its type's. */
  scaleOf(cfg) {
    const top = this.indicators.parentOf(cfg) ?? cfg;
    return this.indicators.scaleOf(cfg, this.indicators.output(top, this.store.bars, this.dataVersion).scale);
  }
  /** The lowest and highest an indicator reaches on screen (zero for bars and areas, its levels and graphics). */
  valueExtent(output, range) {
    let min = Infinity;
    let max = -Infinity;
    for (const series of output.series) {
      if (series.kind === "histogram" || series.kind === "columns" || series.kind === "area") {
        min = Math.min(min, 0);
        max = Math.max(max, 0);
      }
      const shift = series.shift ?? 0;
      for (let i = range.from; i <= range.to; i++) {
        const v = series.values[i - shift];
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
    const g = graphicsRange(output.graphics, range.from, range.to);
    if (g) [min, max] = [Math.min(min, g[0]), Math.max(max, g[1])];
    for (const level of output.levels ?? []) {
      const v = typeof level === "number" ? null : level.value;
      if (v !== null && Number.isFinite(v) && Number.isFinite(min)) [min, max] = [Math.min(min, v), Math.max(max, v)];
    }
    return Number.isFinite(min) && Number.isFinite(max) ? [min, max] : null;
  }
  resolvePalette() {
    const t = this.theme;
    const s = this.settingsValue;
    const c = (v) => this.colors.color(v);
    const muted = s.textColor && /^#[0-9a-f]{6}$/i.test(s.textColor) ? `${s.textColor}99` : null;
    const background = c(s.background ?? t.background);
    const textSecondary = c(muted ?? t.textSecondary);
    const up = c(s.upColor ?? t.up);
    const down = c(s.downColor ?? t.down);
    const upCandle = s.upCandleColor ? c(s.upCandleColor) : up;
    const downCandle = s.downCandleColor ? c(s.downCandleColor) : down;
    return {
      background,
      text: c(s.textColor ?? t.text),
      textSecondary,
      grid: c(s.gridColor ?? t.grid),
      border: c(s.paneBorderColor ?? s.gridColor ?? t.border),
      crosshair: c(s.crosshairColor ?? muted ?? t.crosshair),
      up,
      down,
      accent: c(t.accent),
      backgroundBottom: s.backgroundStyle === "gradient" ? c(s.backgroundBottom ?? shade(background)) : null,
      axisText: s.axisTextColor ? c(s.axisTextColor) : textSecondary,
      axisBackground: s.axisBackground ? c(s.axisBackground) : background,
      upCandle,
      downCandle,
      upBorder: s.upBorderColor ? c(s.upBorderColor) : upCandle,
      downBorder: s.downBorderColor ? c(s.downBorderColor) : downCandle,
      upWick: s.upWickColor ? c(s.upWickColor) : upCandle,
      downWick: s.downWickColor ? c(s.downWickColor) : downCandle,
      volumeUp: s.volumeUpColor ? c(s.volumeUpColor) : upCandle,
      volumeDown: s.volumeDownColor ? c(s.volumeDownColor) : downCandle
    };
  }
  isIntraday() {
    if (this.resolution) return isIntradayResolution(this.resolution);
    const bars = this.store.bars;
    let minGap = Infinity;
    for (let i = 1; i < Math.min(bars.length, 20); i++) minGap = Math.min(minGap, bars[i].time - bars[i - 1].time);
    return minGap < DAY_MS;
  }
  afterFrame() {
    const layout = this.layout;
    const layoutKey = `${layout.width}:${layout.height}:${layout.plotWidth}:${layout.panesHeight}:${layout.panes.map((p) => `${p.id}@${p.top}`).join(",")}`;
    if (layoutKey !== this.lastLayoutKey) {
      this.lastLayoutKey = layoutKey;
      this.emitter.emit("layoutChange", layout);
    }
    const price = this.mainScale.autoScale;
    const lowerPanes = this.lowerPanesAutoScale;
    const autoKey = `${price}:${lowerPanes}`;
    if (autoKey !== this.lastAutoScaleKey) {
      this.lastAutoScaleKey = autoKey;
      this.emitter.emit("autoScaleChange", { price, lowerPanes });
    }
    if (this.dataVersion !== this.emittedDataVersion) {
      this.emittedDataVersion = this.dataVersion;
      this.emitter.emit("dataChange", { last: this.store.last() });
    }
    const range = this.timeScale.visibleRange();
    const key = `${range.from}:${range.to}`;
    if (key !== this.lastRangeKey) {
      this.lastRangeKey = key;
      this.emitter.emit("visibleRangeChange", range);
    }
    if (this.store.length > 0) {
      const missing = HISTORY_TRIGGER_BARS + this.indicatorLookback() - this.timeScale.xToIndexFloat(0);
      if (missing > 0) this.requestHistory(Math.min(MAX_HISTORY_REQUEST, Math.max(this.historyBatchSize, Math.ceil(missing))));
    }
  }
  requestHistory(countBack = this.historyBatchSize) {
    const oldest = this.store.first();
    if (!oldest || this.loadingHistory || this.noMoreHistory || oldest.time === this.historyRequestedFor) return null;
    if (this.symbolLoading) return null;
    this.historyRequestedFor = oldest.time;
    const feed = this.datafeed;
    if (!feed || !this.symbol || !this.resolution) {
      this.emitter.emit("needHistory", { oldestTime: oldest.time });
      return null;
    }
    const token = this.session.generation;
    const request = ++this.historyRequest;
    const current = () => this.session.current(token) && request === this.historyRequest;
    this.loadingHistory = true;
    const to = oldest.time - 1;
    return feed.getBars(this.symbol, this.resolution, {
      from: to - resolutionToMs(this.resolution) * countBack,
      to,
      countBack
    }).then((result) => {
      if (!current()) return;
      this.historyFails = 0;
      this.prependData(result.bars, { noMoreData: result.noMoreData || result.bars.length === 0 });
      const first = this.store.first();
      if (first) void this.tradingSync.loadOlder(first.time);
      for (const entry of this.compares.values()) void this.loadOlderCompare(entry);
    }).catch((error) => {
      if (current()) this.retryHistory(oldest.time);
      this.emitter.emit("error", error);
    }).finally(() => {
      if (current()) this.loadingHistory = false;
    });
  }
  /**
   * The page before `oldest` couldn't be had (offline, the feed refusing): asked for again after a
   * wait, if it's still what's missing — it stayed marked as asked, so the chart's left edge kept
   * its gap until the symbol was opened again.
   */
  retryHistory(oldest) {
    const [first, most] = HISTORY_RETRY_MS;
    clearTimeout(this.historyRetry);
    this.historyRetry = setTimeout(
      () => {
        if (this.destroyed || this.historyRequestedFor !== oldest) return;
        this.historyRequestedFor = Number.NaN;
        this.invalidate();
      },
      Math.min(most, first * 2 ** this.historyFails++)
    );
  }
  // ── Crosshair ──────────────────────────────────────────────────────
  resolveCrosshair(frame) {
    const ch = this.crosshair;
    const bars = this.store.bars;
    if (bars.length === 0) return null;
    const outside = ch?.source === "mouse" && (ch.x < 0 || ch.x > frame.plotWidth || ch.y < 0 || ch.y > frame.panesHeight);
    if (!ch || outside) return this.syncedTime === null ? null : this.resolveSyncedCrosshair(this.syncedTime);
    const touch = ch.source === "touch";
    const px = touch ? Math.min(frame.plotWidth - 1, Math.max(0, ch.x)) : ch.x;
    const py = touch ? Math.min(frame.panesHeight - 1, Math.max(0, ch.y)) : ch.y;
    const slot = this.timeScale.xToIndex(px);
    const index = Math.min(bars.length - 1, Math.max(0, slot));
    const bar2 = bars[index];
    const drag = this.objectDrag?.kind === "drawing" ? this.objectDrag : null;
    const drawing = this.drawings.tool !== null || drag !== null;
    const snapped = touch && this.settingsValue.touchCrosshairSnap && !drawing;
    const beyond = !snapped && slot !== index;
    const x = this.timeScale.indexToX(beyond ? slot : index);
    const time = beyond ? this.indexToTime(slot) : bar2.time;
    const magnetY = !snapped && (this.drawings.tool || typeof drag?.part === "number") && this.magnet !== "off" && slot === index && py <= this.mainScale.height ? this.magnetY(bar2, py) : null;
    const y = snapped ? this.mainScale.priceToY(bar2.close) : magnetY ?? py;
    const pane = this.paneAt(frame, y);
    const raw = pane.scale.yToPrice(y - pane.top);
    const value = magnetY !== null ? magnetPrice(bar2, py, (p) => this.mainScale.priceToY(p), this.magnet) : pane.kind === "main" ? roundToTick(raw, this.tickSize) : raw;
    return { index, time, bar: bar2, value, pane: pane.id, x, y, source: ch.source, snapped: snapped || magnetY !== null };
  }
  /** The magnet's y for a pointer at `y` over `bar` (null: it leaves the point free). */
  magnetY(bar2, y) {
    const price = magnetPrice(bar2, y, (p) => this.mainScale.priceToY(p), this.magnet);
    return price === null ? null : this.mainScale.priceToY(price);
  }
  /** The bar containing `time`, as a crosshair without a price (nothing when it's off the data). */
  resolveSyncedCrosshair(time) {
    const bars = this.store.bars;
    const last = bars[bars.length - 1];
    if (time < bars[0].time || time >= last.time + this.barInterval()) return null;
    const index = this.store.indexAtOrBefore(time);
    const bar2 = bars[index];
    if (!bar2) return null;
    const x = this.timeScale.indexToX(index);
    if (x < 0 || x > this.timeScale.width) return null;
    return { index, time: bar2.time, bar: bar2, value: bar2.close, pane: "main", x, y: -1, source: "sync" };
  }
  /**
   * Where a press with a drawing tool goes: the pane of the drawing being placed (a drag may cross
   * into the next pane), else the pane under the pointer.
   */
  drawPane(y) {
    const f = this.frame;
    if (!f) return null;
    const draft = this.drawings.draftPane;
    const pane = draft && f.panes.find((p) => p.id === draft) || this.paneAt(f, y);
    const coords = this.coordsOf(pane.id);
    return coords ? { coords, top: pane.top, place: { pane: pane.id, paneType: this.paneTypeOf(pane.id) } } : null;
  }
  /** A drawing's pane coordinates and top, for dragging it. */
  drawingAt(id) {
    const d = this.drawings.drawings.find((x) => x.id === id);
    const pane = d && this.drawingPaneFrame(d);
    const coords = pane && this.coordsOf(pane.id);
    return pane && coords ? { coords, top: pane.top } : null;
  }
  paneAt(frame, y) {
    return frame.panes.find((p) => y >= p.top && y < p.top + p.height) ?? frame.panes[frame.panes.length - 1];
  }
  setTooltip(key) {
    if (key === this.tooltipKey) return;
    this.tooltipKey = key;
    this.invalidate(false);
  }
  executionTooltip() {
    const g = this.tooltipKey ? this.trading.executionGroup(this.tooltipKey) : void 0;
    if (!g) return null;
    const t = chartStrings(this.locale).tooltip;
    const side = g.kind === "liquidation" ? t.liquidation : g.side === "buy" ? t.buy : t.sell;
    const lines = [
      g.count > 1 ? `${side} ${t.fills(g.count)}` : side,
      `${g.count > 1 ? t.avg : t.price} ${formatPrice(roundToTick(g.averagePrice, this.tickSize), this.pricePrecision)}`
    ];
    if (g.quantity > 0) lines.push(`${t.qty} ${Number(g.quantity.toFixed(8))}`);
    lines.push(this.formatter.crosshairLabel(g.time, true));
    return { x: g.x, y: g.y, side: g.kind === "liquidation" ? "sell" : g.side, lines };
  }
  emitCrosshair(info) {
    const key = info ? `${info.index}|${info.time}|${info.value}|${info.bar.close}|${info.bar.volume ?? ""}` : "";
    if (key === this.lastCrosshairKey) return;
    this.lastCrosshairKey = key;
    this.emitter.emit("crosshairMove", info);
  }
  // ── Interaction host ───────────────────────────────────────────────
  paneScale(pane) {
    if (pane === "main") return this.mainScale;
    if (pane === "volume") return this.volumeScale;
    return this.indicatorScales.get(pane) ?? this.mainScale;
  }
  createInteractionHost() {
    return {
      zoomEase: () => this.settingsValue.zoomAnimation,
      inertia: () => this.settingsValue.scrollInertia,
      hitTest: (x, y) => {
        const f = this.frame;
        if (!f) return { area: "none", pane: null };
        if (y >= f.panesHeight) return { area: x < f.plotWidth ? "timeAxis" : "none", pane: null };
        const border = f.panes.findIndex((p, i) => i > 0 && Math.abs(y - p.top) <= PANE_BORDER_GRAB);
        if (border > 0) return { area: "paneBorder", pane: f.panes[border].id, border };
        return { area: x >= f.plotWidth ? "priceAxis" : "plot", pane: this.paneAt(f, y).id };
      },
      plotWidth: () => this.timeScale.width,
      setCrosshair: (x, y, source) => {
        this.crosshair = { x, y, source };
        this.invalidate(false);
      },
      clearCrosshair: () => {
        if (!this.crosshair) return;
        this.crosshair = null;
        this.invalidate(false);
      },
      panTime: (dx) => {
        if (this.settingsValue.lockView) return;
        this.timeScale.pan(dx);
        this.invalidate();
      },
      zoomTime: (anchorX, factor, keepLatest) => {
        if (this.settingsValue.lockView) return;
        this.timeScale.zoom(anchorX, factor, keepLatest);
        this.invalidate();
      },
      panPrice: (pane, dy, total) => {
        if (this.settingsValue.lockView) return;
        const scale = this.paneScale(pane);
        if (scale.autoScale) {
          if (pane === "main" || !total || Math.abs(total.dy) < FREE_PANE_DRAG_PX || Math.abs(total.dy) <= Math.abs(total.dx)) return;
          scale.autoScale = false;
          dy = total.dy;
        }
        scale.pan(dy);
        this.invalidate();
      },
      scalePrice: (pane, factor) => {
        if (this.settingsValue.lockView) return;
        this.paneScale(pane).zoom(factor);
        if (pane === "main" && this.settingsValue.lockRatio && this.priceBarRatio !== null) this.priceBarRatio *= factor;
        this.invalidate();
      },
      resetPriceScale: (pane) => {
        if (this.settingsValue.lockView) return;
        if (pane === "main") this.fitPrice();
        else this.paneScale(pane).autoScale = true;
        this.invalidate();
      },
      resetView: () => this.resetView(),
      resizePane: (index, dy) => this.resizePane(index, dy),
      contextMenu: (x, y) => {
        if (this.drawings.draftPane !== null) {
          this.drawings.cancel();
          this.invalidate();
          return true;
        }
        const f = this.frame;
        if (!this.emitter.has("contextMenu") || !f || x > f.plotWidth || y > f.panesHeight) return false;
        const pane = this.paneAt(f, y);
        const index = this.timeScale.xToIndex(x);
        const bar2 = this.store.at(index);
        const coords = this.coordsOf(pane.id);
        const hit = coords && (pane.kind !== "main" || y <= this.mainScale.height) ? this.drawings.hitTest(coords, x, y - pane.top, HIT_TOLERANCE.mouse, pane.id) : null;
        this.emitter.emit("contextMenu", {
          x,
          y,
          pane: pane.id,
          price: pane.kind === "main" ? roundToTick(this.mainScale.yToPrice(y), this.tickSize) : null,
          time: bar2?.time ?? null,
          drawing: hit?.kind === "drawing" ? this.getDrawings().find((d) => d.id === hit.id) ?? null : null
        });
        return true;
      },
      resetPaneSizes: () => this.resetPaneSizes(),
      togglePaneSize: (pane) => {
        if (this.maximized !== null) this.maximizePane(null);
        else if (pane !== "main") this.maximizePane(pane);
        else return false;
        return true;
      },
      indicatorAt: (x, y) => !this.erasing() && !this.cursorExclusive && this.indicatorHits.hit(x, y, HIT_TOLERANCE.mouse) !== null,
      indicatorDoubleClick: (x, y, touch) => {
        const id = this.indicatorHits.hit(x, y, touch ? HIT_TOLERANCE.touch : HIT_TOLERANCE.mouse);
        if (!id || this.erasing() || !this.emitter.has("indicatorDoubleClick")) return false;
        this.selectIndicator(id);
        this.emitter.emit("indicatorDoubleClick", id);
        return true;
      },
      drawingDoubleClick: (id) => {
        const d = this.drawings.drawings.find((x) => x.id === id);
        if (!d || this.drawings.textEditable(id)) return;
        this.emitter.emit("drawingDoubleClick", { ...d, points: d.points.map((p) => ({ ...p })) });
      },
      plotClick: (x, y, touch) => {
        if (!this.erasing()) this.selectIndicator(this.indicatorHits.hit(x, y, touch ? HIT_TOLERANCE.touch : HIT_TOLERANCE.mouse));
        if (!this.emitter.has("barClick")) return;
        const bar2 = this.store.at(this.timeScale.xToIndex(x));
        this.emitter.emit("barClick", { x, y, time: bar2?.time ?? null });
      },
      toolActive: () => (this.drawings.tool !== null || this.replaySelecting) && this.store.length > 0,
      plotCursor: () => this.drawings.tool || this.replaySelecting ? "crosshair" : this.appCursor?.css ?? CURSOR_CSS[this.cursor] ?? "crosshair",
      erasing: () => this.erasing(),
      hitObject: (x, y, touch) => {
        if (this.cursorExclusive) return null;
        const tolerance = touch ? HIT_TOLERANCE.touch : HIT_TOLERANCE.mouse;
        const f = this.frame;
        const pane = f && y > this.mainScale.height ? this.paneAt(f, y) : null;
        if (pane) {
          const coords = pane.kind === "main" ? null : this.coordsOf(pane.id);
          return coords ? this.drawings.hitTest(coords, x, y - pane.top, tolerance, pane.id) : null;
        }
        if (y > this.mainScale.height) return null;
        return this.trading.hitTest((p) => this.mainScale.priceToY(p), x, y, tolerance) ?? this.drawings.hitTest(this.paneCoords(), x, y, tolerance);
      },
      drawingSelected: (hit) => hit.kind === "drawing" && this.drawings.selectedId === hit.id,
      drawAt: (x, y, shift) => {
        if (this.replaySelecting) {
          const bars = this.store.bars;
          this.startReplay(bars[Math.min(bars.length - 1, Math.max(0, this.timeScale.xToIndex(x)))].time);
          return;
        }
        const at = this.drawPane(y);
        if (at) this.drawings.createAt(at.coords, x, y - at.top, at.place, shift);
      },
      drawPreview: (x, y, shift) => {
        const at = this.replaySelecting ? null : this.drawPane(y);
        if (at) this.drawings.previewAt(at.coords, x, y - at.top, shift);
      },
      drawRelease: (x, y, moved, shift) => {
        const at = this.replaySelecting ? null : this.drawPane(y);
        if (at) this.drawings.releaseAt(at.coords, x, y - at.top, moved, shift);
      },
      objectDown: (hit, x, y) => {
        if (hit.kind === "drawing" && this.cursor === "eraser" && !this.drawings.tool) {
          this.objectDrag = null;
          this.drawings.remove(hit.id);
          return;
        }
        this.objectDrag = hit;
        this.reclick = hit.kind === "drawing" && this.drawings.selectedId === hit.id ? { id: hit.id, x, y } : null;
        if (hit.kind === "drawing") {
          const at = this.drawingAt(hit.id);
          if (at) this.drawings.beginDrag(at.coords, hit.id, hit.part, x, y - at.top, hit.at);
        } else if (hit.kind === "execution") this.setTooltip(hit.key);
        else if (hit.kind === "pull") this.trading.beginPull(hit.id, hit.index);
        else if (hit.kind === "order" && hit.part === "line") this.trading.beginDrag(hit.id);
        else if (hit.kind === "action") {
          this.actionPress = { y };
          this.trading.beginDrag(hit.id);
        }
      },
      objectMove: (x, y, shift) => {
        const hit = this.objectDrag;
        if (!hit) return;
        if (hit.kind === "drawing") {
          const at = this.drawingAt(hit.id);
          if (at) this.drawings.dragTo(at.coords, x, y - at.top, shift);
        } else if (hit.kind === "order" && hit.part === "line") {
          this.trading.dragTo(roundToTick(this.mainScale.yToPrice(y), this.tickSize), x);
        } else if (hit.kind === "pull") this.trading.pullTo(roundToTick(this.mainScale.yToPrice(y), this.tickSize), x);
        else if (hit.kind === "action" && this.actionPress) {
          if (Math.abs(y - this.actionPress.y) < ACTION_DRAG_SLOP && !this.actionPress.dragging) return;
          this.actionPress.dragging = true;
          this.trading.dragTo(roundToTick(this.mainScale.yToPrice(y), this.tickSize), x);
        }
      },
      objectUp: (moved) => {
        const hit = this.objectDrag;
        this.objectDrag = null;
        if (!hit) return;
        if (hit.kind === "drawing") {
          this.drawings.endDrag(moved);
          this.invalidate(false);
          const again = this.reclick;
          if (!moved && again && again.id === hit.id && this.drawings.textEditable(hit.id)) this.emitTextEdit(again.id, again.x, again.y);
        } else if (hit.kind === "order" && hit.part === "line") this.trading.endDrag();
        else if (hit.kind === "pull") this.trading.endPull(moved);
        else if (hit.kind === "action") {
          const dragged = !!this.actionPress?.dragging;
          this.actionPress = null;
          if (dragged) this.trading.endDrag();
          else this.trading.cancelDrag();
          if (!moved && !dragged) {
            const root = this.root.getBoundingClientRect();
            this.trading.action(hit.id, hit.index, (r) => ({ x: root.left + r.x, y: root.top + r.y, w: r.w, h: r.h }));
          }
        } else if (hit.kind === "order" && hit.part === "cancel" && !moved) this.trading.cancel(hit.id);
      },
      hoverObject: (hit) => {
        if (this.drawings.hover(hit?.kind === "drawing" ? hit : null)) this.invalidate(false);
        this.setTooltip(hit?.kind === "execution" ? hit.key : null);
      },
      clearSelection: () => {
        this.drawings.select(null);
        this.drawings.clearTransient();
        this.setTooltip(null);
      }
    };
  }
  /** Esc cancels a drawing in progress or deselects; Delete/Backspace removes the selected drawing. */
  observeKeyboard() {
    const onKeyDown = (e) => {
      const target = e.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (e.key === "Escape" && this.replaySelecting) {
        this.setReplaySelecting(false);
      } else if (this.keyboardShortcuts && this.replayState && e.shiftKey && (e.key === "ArrowDown" || e.key === "ArrowRight")) {
        e.preventDefault();
        if (e.key === "ArrowRight") this.replayStep();
        else if (this.replayState.timer) this.replayPause();
        else this.replayPlay();
      } else if (e.key === "Escape" && (this.drawings.tool || this.drawings.selectedId)) {
        this.drawings.cancel();
      } else if (e.key === "Escape" && this.selectedIndicatorId) {
        this.selectIndicator(null);
      } else if (e.key === "Enter" && this.drawings.finishOpen()) {
        e.preventDefault();
      } else if (!this.keyboardShortcuts) {
        return;
      } else if ((e.key === "Delete" || e.key === "Backspace") && this.drawings.selectedId) {
        e.preventDefault();
        this.drawings.remove(this.drawings.selectedId);
      } else if ((e.key === "Delete" || e.key === "Backspace") && this.selectedIndicatorId) {
        e.preventDefault();
        this.removeIndicator(this.selectedIndicatorId);
      } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "c" || e.key === "C") && this.drawings.selectedId) {
        if (this.win.getSelection?.()?.toString()) return;
        if (this.copyDrawing(this.drawings.selectedId)) e.preventDefault();
      } else if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === "v" || e.key === "V") && activeChart === this && this.canPasteDrawing()) {
        e.preventDefault();
        this.pasteDrawing();
      }
    };
    this.doc.addEventListener("keydown", onKeyDown);
    activeChart ??= this;
    const onPress = () => activeChart = this;
    this.root.addEventListener("pointerdown", onPress, true);
    this.cleanups.push(() => {
      this.doc.removeEventListener("keydown", onKeyDown);
      this.root.removeEventListener("pointerdown", onPress, true);
      if (activeChart === this) activeChart = null;
    });
  }
  // ── Environment observers ──────────────────────────────────────────
  /** Repaints when the bar-close countdown ticks over (once a second, only while it shows or changes). */
  observeCountdown() {
    const timer = setInterval(() => {
      if (this.destroyed || this.doc.hidden) return;
      if (this.countdownText() !== this.countdownLabel) this.invalidate();
    }, 1e3);
    this.cleanups.push(() => clearInterval(timer));
  }
  observeSize() {
    const apply = (width, height, now = true) => {
      const dpr = this.win.devicePixelRatio || 1;
      if (width === this.size.width && height === this.size.height && dpr === this.size.dpr) return;
      this.size = { width, height, dpr };
      this.mainLayer.resize(width, height, dpr);
      this.overlayLayer.resize(width, height, dpr);
      if (!now) return this.invalidate();
      this.mainDirty = true;
      if (this.rafId) {
        this.win.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      this.render();
    };
    const ro = new this.win.ResizeObserver((entries) => {
      const rect2 = entries[entries.length - 1]?.contentRect;
      if (rect2) apply(Math.floor(rect2.width), Math.floor(rect2.height));
    });
    ro.observe(this.root);
    this.cleanups.push(() => ro.disconnect());
    let mq = null;
    const onDprChange = () => {
      apply(this.size.width, this.size.height);
      watchDpr();
    };
    const watchDpr = () => {
      mq?.removeEventListener("change", onDprChange);
      mq = this.win.matchMedia(`(resolution: ${this.win.devicePixelRatio || 1}dppx)`);
      mq.addEventListener("change", onDprChange);
    };
    watchDpr();
    this.cleanups.push(() => mq?.removeEventListener("change", onDprChange));
    const rect = this.root.getBoundingClientRect();
    apply(Math.floor(rect.width), Math.floor(rect.height), false);
  }
  /** Theme values using `var(--x)` follow the host page's dark-mode / theme switches automatically. */
  observeThemeVariables() {
    const onChange = () => {
      const t = this.theme;
      if (!Object.values(t).some((v) => typeof v === "string" && v.includes("var("))) return;
      this.refreshTheme();
    };
    const mo = new this.win.MutationObserver(onChange);
    for (const el of [this.doc.documentElement, this.doc.body]) {
      if (el) mo.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    }
    const mq = this.win.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", onChange);
    this.cleanups.push(() => {
      mo.disconnect();
      mq.removeEventListener("change", onChange);
    });
  }
};

// src/datafeed/socket.ts
var toConnectionStatus = (status) => ({ connecting: "connecting", open: "connected", reconnecting: "reconnecting", closed: "disconnected" })[status];
var WAKE_PROBE_MS = 5e3;
var QUIET_FALLBACK_MS = 6e4;
var OPEN = 1;
var CONNECTING = 0;
var decoder;
var decode = (data) => (decoder ??= new TextDecoder()).decode(data);
var hidden = () => globalThis.document?.visibilityState === "hidden";
var attemptKey = (url) => {
  try {
    return `fn-charts:ws-attempt:${new URL(url).host}`;
  } catch {
    return `fn-charts:ws-attempt:${url}`;
  }
};
var readAttempt = (key) => {
  try {
    return Number(globalThis.localStorage?.getItem(key)) || 0;
  } catch {
    return 0;
  }
};
var writeAttempt = (key, at) => {
  try {
    globalThis.localStorage?.setItem(key, String(at));
  } catch {
  }
};
var ReconnectingWebSocket = class {
  constructor(url, options) {
    this.url = url;
    this.options = options;
    this.attemptKey = attemptKey(url);
    globalThis.addEventListener?.("online", this.onWake);
    globalThis.addEventListener?.("pageshow", this.onWake);
    globalThis.document?.addEventListener?.("visibilitychange", this.onWake);
    this.connect();
  }
  url;
  options;
  ws = null;
  attempt = 0;
  everOpened = false;
  closed = false;
  retryTimer;
  idleTimer;
  pingTimer;
  pongTimer;
  /** When the unanswered ping went out (performance.now()); null with none out. */
  pingSentAt = null;
  /** This connection has answered a ping: from then on an unanswered one counts. */
  answers = false;
  /** When the last message (or the open) came. */
  heardAt = 0;
  lastAttempt = 0;
  attemptKey;
  /**
   * Back on screen or on the network: waiting to retry, it retries now; connected, it is asked
   * whether it is still alive (see the class comment).
   */
  onWake = () => {
    if (this.closed || hidden()) return;
    const ws = this.ws;
    if (!ws) {
      clearTimeout(this.retryTimer);
      return this.connect();
    }
    if (ws.readyState === OPEN) this.checkAlive(ws);
    else if (ws.readyState !== CONNECTING) this.drop(ws, 0);
  };
  get status() {
    if (this.closed) return "closed";
    if (this.ws?.readyState === OPEN) return "open";
    return this.everOpened ? "reconnecting" : "connecting";
  }
  /** Drops the current connection and reconnects as soon as allowed. */
  reconnect() {
    if (this.closed) return;
    clearTimeout(this.retryTimer);
    if (this.ws) this.drop(this.ws, 0);
    else this.connect();
  }
  send(data) {
    if (this.ws?.readyState === OPEN) this.ws.send(data);
  }
  close() {
    this.closed = true;
    clearTimeout(this.retryTimer);
    clearTimeout(this.idleTimer);
    clearTimeout(this.pongTimer);
    clearInterval(this.pingTimer);
    globalThis.removeEventListener?.("online", this.onWake);
    globalThis.removeEventListener?.("pageshow", this.onWake);
    globalThis.document?.removeEventListener?.("visibilitychange", this.onWake);
    const ws = this.ws;
    this.ws = null;
    ws?.close();
    this.options.onStatus?.("closed");
  }
  connect() {
    if (this.closed) return;
    clearTimeout(this.retryTimer);
    this.options.onStatus?.(this.everOpened ? "reconnecting" : "connecting");
    const wait = this.gapLeft();
    if (wait > 0) {
      this.retryTimer = setTimeout(() => this.connect(), wait + Math.random() * 1e3);
      return;
    }
    this.markAttempt();
    const ws = new WebSocket(this.url);
    ws.binaryType = "arraybuffer";
    this.ws = ws;
    ws.onopen = () => {
      if (this.ws !== ws) return;
      const reconnected = this.everOpened;
      this.everOpened = true;
      this.attempt = 0;
      this.heardAt = Date.now();
      this.armIdle();
      this.options.onStatus?.("open");
      this.options.onOpen?.(ws, reconnected);
      this.startPing(ws);
    };
    ws.onmessage = (event) => {
      if (this.ws !== ws) return;
      this.armIdle();
      this.heardAt = Date.now();
      const text = typeof event.data === "string" ? event.data : decode(event.data);
      const ping = this.options.ping;
      if (ping && ping.isPong(text)) {
        this.answers = true;
        if (this.pingSentAt !== null) this.options.onLatency?.(Math.round(performance.now() - this.pingSentAt));
        this.pingSentAt = null;
        return;
      }
      this.options.onMessage(text);
    };
    ws.onerror = () => this.drop(ws);
    ws.onclose = () => this.drop(ws);
  }
  /** How long until the host may be connected to again (`minConnectInterval`). */
  gapLeft() {
    const gap = this.options.minConnectInterval ?? 0;
    if (!gap) return 0;
    const last = Math.max(this.lastAttempt, readAttempt(this.attemptKey));
    return last + gap - Date.now();
  }
  markAttempt() {
    if (!this.options.minConnectInterval) return;
    this.lastAttempt = Date.now();
    writeAttempt(this.attemptKey, this.lastAttempt);
  }
  /**
   * Abandons a socket and schedules the next attempt. Doesn't wait for the close handshake:
   * on a dead network the server never answers, and `close()` alone would leave us hanging
   * with no `onclose` for a long time.
   */
  drop(ws, delay) {
    if (this.ws !== ws) return;
    ws.onopen = ws.onmessage = ws.onerror = ws.onclose = null;
    try {
      ws.close();
    } catch {
    }
    this.ws = null;
    this.answers = false;
    this.pingSentAt = null;
    clearTimeout(this.idleTimer);
    clearTimeout(this.pongTimer);
    clearInterval(this.pingTimer);
    this.scheduleReconnect(delay);
  }
  /**
   * Asks an open connection whether it is alive. Without a ping it can answer (none set, or the
   * venue hasn't answered one), judges by how long it has been silent.
   */
  checkAlive(ws) {
    const sentAt = Date.now();
    if (this.options.probe?.(ws)) return this.awaitAnswer(ws, sentAt, WAKE_PROBE_MS);
    if (this.options.ping && this.answers) return this.sendPing(ws, Math.max(WAKE_PROBE_MS, this.pongWithin()));
    const quiet = this.options.idleTimeout || QUIET_FALLBACK_MS;
    if (Date.now() - this.heardAt > quiet) this.drop(ws);
  }
  startPing(ws) {
    const ping = this.options.ping;
    if (!ping) return;
    clearInterval(this.pingTimer);
    const within = this.pongWithin();
    this.sendPing(ws, within);
    this.pingTimer = setInterval(() => this.sendPing(ws, within), ping.interval);
  }
  /**
   * Sends a ping; if nothing at all arrives within `within`, the connection is dead. Only judged
   * once this connection has answered a ping (a venue that never answers keeps the idle watchdog),
   * and never while hidden: there timers and messages run late, and coming back on screen asks again.
   */
  sendPing(ws, within) {
    const ping = this.options.ping;
    if (!ping || this.ws !== ws || ws.readyState !== OPEN) return;
    const sentAt = Date.now();
    this.pingSentAt = performance.now();
    ws.send(ping.message());
    if (this.answers) this.awaitAnswer(ws, sentAt, within);
  }
  pongWithin() {
    return this.options.pongTimeout ?? Math.min(this.options.ping?.interval ?? 1e4, 1e4);
  }
  /** Drops the connection if nothing at all has arrived `within` after `sentAt` (judged only on screen). */
  awaitAnswer(ws, sentAt, within) {
    clearTimeout(this.pongTimer);
    this.pongTimer = setTimeout(() => {
      if (this.ws !== ws || this.heardAt >= sentAt || hidden()) return;
      this.drop(ws);
    }, within);
  }
  scheduleReconnect(override) {
    if (this.closed) return;
    const min = this.options.minDelay ?? 500;
    const max = this.options.maxDelay ?? 15e3;
    const delay = override ?? Math.min(max, min * 2 ** this.attempt) * (0.5 + Math.random() * 0.5);
    this.attempt++;
    this.options.onStatus?.("reconnecting");
    this.retryTimer = setTimeout(() => this.connect(), delay);
  }
  armIdle() {
    const timeout = this.options.idleTimeout ?? 0;
    if (!timeout) return;
    clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => this.ws && this.drop(this.ws), timeout);
  }
};

// src/datafeed/latency.ts
function monitorLatency(probe, onLatency, interval = 1e4) {
  let stopped = false;
  const run = async () => {
    const start = performance.now();
    try {
      await probe();
      if (!stopped) onLatency(Math.round(performance.now() - start));
    } catch {
    }
  };
  void run();
  const timer = setInterval(run, interval);
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}

// src/datafeed/combine.ts
function combineDatafeeds(feeds) {
  const keys = Object.keys(feeds);
  if (keys.length === 0) throw new Error("combineDatafeeds: no datafeeds given");
  const split = (symbol) => {
    const i = symbol.indexOf(":");
    const key = i > 0 ? symbol.slice(0, i) : keys[0];
    const feed = feeds[key];
    if (!feed) throw new Error(`combineDatafeeds: unknown prefix "${key}"`);
    return [key, feed, i > 0 ? symbol.slice(i + 1) : symbol];
  };
  const inner = (info) => {
    const [, feed, symbol] = split(info.symbol);
    return [feed, { ...info, symbol }];
  };
  const outer = (key, info) => ({ ...info, symbol: `${key}:${info.symbol}` });
  return {
    async resolveSymbol(symbol) {
      const [key, feed, raw] = split(symbol);
      return outer(key, await feed.resolveSymbol(raw));
    },
    getBars(info, resolution, req) {
      const [feed, raw] = inner(info);
      return feed.getBars(raw, resolution, req);
    },
    subscribeBars(info, resolution, onBar, onResetCache, onConnection) {
      const [feed, raw] = inner(info);
      return feed.subscribeBars(raw, resolution, onBar, onResetCache, onConnection);
    },
    subscribeQuotes(info, onQuote) {
      const [feed, raw] = inner(info);
      return feed.subscribeQuotes?.(raw, onQuote) ?? (() => {
      });
    },
    subscribeFootprints(info, resolution, from, onFootprints) {
      const [feed, raw] = inner(info);
      return feed.subscribeFootprints?.(raw, resolution, from, onFootprints) ?? (() => {
      });
    },
    async searchSymbols(query) {
      const results = await Promise.allSettled(
        keys.map(async (key) => (await feeds[key].searchSymbols?.(query) ?? []).map((info) => outer(key, info)))
      );
      return results.flatMap((r) => r.status === "fulfilled" ? r.value : []);
    },
    /** Each feed's results as they arrive, always in the feeds' order (so rows don't jump). */
    async searchSymbolsProgressive(query, onPartial) {
      const slots = keys.map(() => null);
      const merged = () => slots.flatMap((s) => s ?? []);
      await Promise.allSettled(
        keys.map(async (key, i) => {
          try {
            slots[i] = (await feeds[key].searchSymbols?.(query) ?? []).map((info) => outer(key, info));
          } catch {
            slots[i] = [];
          }
          onPartial(merged());
        })
      );
      return merged();
    },
    getSparkline(symbol) {
      const [, feed, raw] = split(symbol);
      return feed.getSparkline?.(raw) ?? Promise.resolve([]);
    }
  };
}

return { BUILTIN_DRAWINGS, CHART_DEFAULTS_REV, CHART_STRINGS, CHART_THEMES, Chart, DEFAULT_CHART_SETTINGS, DEFAULT_TRADING_LABEL_OPTIONS, DETAIL_COLOR_KEYS, FIB_LEVELS, INDICATORS, OHLC_VALUES, PRICE_BAR_KINDS, PRICE_SOURCES, PriceBarStore, ReconnectingWebSocket, SERIES_COLORS, TIME_LINKS, TickAggregator, VOLUME_MA_COLORS, VOLUME_MA_MAX, VOLUME_MA_PERIOD_MAX, VOLUME_OPACITY_DEFAULT, VOLUME_OPACITY_MAX, VOLUME_OPACITY_MIN, WEAK_MAGNET_PX, atrBox, bollinger, browserLocale, bucketStart, chartStrings, combineDatafeeds, createChart, createTheme, darkTheme, decimalsOf, defaultTimeZone, delayLabel, derivedBase, directionColors, distToSegment, drawingLevels, drawingOption, ema, emaLookback, fallbackResolution, formatCompact, formatPrice, groupBars, intervalUnit, intlLocale, isIntradayResolution, kagi, krxTickSize, labelOrder, lightTheme, lineBreak, localize, maLines, macd, magnetPrice, matchChartTheme, monitorLatency, niceStep, parseChartState, pnf, priceBars, priceSource, registerChartStrings, renko, resolutionLabel, resolutionToMs, resolveTickSize, roundToTick, rsi, safeTimeZone, sessionStatus, shownOnInterval, sma, snapToOhlc, stdev, themeSettings, tickCount, timeZoneOffset, toConnectionStatus, volumeMaOf, volumeOpacityOf, wilderLookback, withDerivedResolutions };
})();
const ui = (function () {
const { browserLocale: browserLocale2, defaultTimeZone, drawingLevels, drawingOption, localize, timeZoneOffset, resolutionLabel, darkTheme, directionColors, lightTheme, derivedBase, localize: localize3, intlLocale, intlLocale: intlLocale2, maLines, PRICE_SOURCES, resolutionLabel: resolutionLabel2, resolutionToMs, SERIES_COLORS, localize: localize2, CHART_THEMES, DEFAULT_CHART_SETTINGS, matchChartTheme, themeSettings, resolutionToMs: resolutionToMs2, VOLUME_MA_COLORS, VOLUME_MA_MAX, VOLUME_MA_PERIOD_MAX, VOLUME_OPACITY_MAX, VOLUME_OPACITY_MIN, derivedBase: derivedBase2, resolutionToMs: resolutionToMs3, tickCount, formatPrice, intlLocale: intlLocale3, localize: localize4, browserLocale, createChart, delayLabel, formatCompact, formatPrice: formatPrice3, formatPrice: formatPrice2, browserLocale: browserLocale3, parseChartState } = core;
// src/trading-chart.tsx


// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/dist/preact.mjs
var n;
var t;
var r;
var i;
var f;
var u;
var o;
var e;
var l;
var c;
var a;
var s;
var h = /* @__PURE__ */ Symbol.for("pv");
var p = {};
var y = [];
var v = /^m(i|n|o|s|text|space)$/;
var w = Array.isArray;
var d = y.slice;
var _ = Object.assign;
function g(n2) {
  n2 && n2.parentNode && n2.remove();
}
function k(n2, t3, r3) {
  var i3, f4, u3, o4 = {}, e3 = arguments.length;
  for (u3 in t3) "key" == u3 ? i3 = t3[u3] : "ref" == u3 && "function" != typeof n2 ? f4 = t3[u3] : o4[u3] = t3[u3];
  return e3 > 2 && (o4.children = e3 > 3 ? d.call(arguments, 2) : r3), m(n2, o4, i3, f4, null);
}
function m(r3, i3, f4, u3, o4) {
  var e3 = { type: r3, props: i3, key: f4, ref: u3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
  return !o4 && n.vnode && n.vnode(e3), e3;
}
function $(n2) {
  return n2.children;
}
function x(n2, t3) {
  this.props = n2, this.context = t3, this.__g = 0;
}
function S(n2, t3) {
  if (null != t3) {
    for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
    if ("function" != typeof n2.type || n2.props.__P) return null;
  }
  return n2.__ && S(n2.__, n2.__i + 1);
}
function C(t3) {
  (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  try {
    for (var t3, r3, e3, l3, c3, a4, s3, p3 = 1; i.length; ) if (n.__k && n.__k(), i.length > p3 && i.sort(o), t3 = i.shift(), p3 = i.length, t3 && 8 & t3.__g && (c3 = t3.__P) && (l3 = (r3 = t3.__v).__e, a4 = [], s3 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c3, e3, r3, t3.__n, c3.namespaceURI, 32 & r3.__u ? [l3] : null, a4, l3 || S(r3), 32 & r3.__u, s3), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a4, e3, s3), r3.__ = r3.__e = null, e3.__e != l3)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n2) {
      return n2 && (e3.__e = n2.__e);
    });
  } finally {
    (u = i.length) && (f || queueMicrotask)(j);
  }
}
function L(n2, t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, v3, d3, _3, g3, k3, b = i3.__k || y;
  for (w(t3) || (t3 = [t3]), l3 = H(r3, t3, b, l3, g3 = t3.length), s3 = 0; s3 < g3; s3++) null != (v3 = r3.__k[s3]) && (h3 = ~v3.__i && b[v3.__i] || p, v3.__i = s3, k3 = N(n2, v3, h3, f4, u3, o4, e3, l3, c3, a4), d3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && E(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || d3, v3)), _3 = _3 || d3, !(4 & v3.__u) || v3.__v && l3 && l3 == h3.__e && "function" == typeof v3.type ? "function" == typeof v3.type && void 0 !== k3 ? l3 = k3 : d3 && (l3 = d3.nextSibling) : l3 = I(v3, l3, n2, !h3.__v), h3.__ && (h3.__ = h3.__e = null), v3.__u &= -21);
  return r3.__e = _3, l3;
}
function H(n2, t3, r3, i3, f4) {
  var u3, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k3 = n2.__k = Array(f4);
  for (u3 = 0; u3 < f4; u3++) null != (o4 = t3[u3]) && "boolean" != typeof o4 && "function" != typeof o4 ? ("object" != typeof o4 || o4.constructor === String ? o4 = k3[u3] = m(null, o4) : w(o4) ? o4 = k3[u3] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k3[u3] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k3[u3] = o4, l3 = u3 + _3, o4.__ = n2, o4.__b = n2.__b + 1, e3 = null, ~(c3 = o4.__i = A(o4, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (f4 > v3 ? _3-- : f4 < v3 && _3++), "function" != typeof o4.type && (o4.__u |= 4))) : k3[u3] = null;
  if (g3) {
    for (a4 = [], s3 = [], u3 = 0; u3 < f4; u3++) if ((o4 = k3[u3]) && 16 & o4.__u) {
      for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
      a4[_3] = o4.__i, s3[u3] = _3 + 1;
    }
    for (_3 = a4.length; u3--; ) s3[u3] && (s3[u3] == _3 ? _3-- : k3[u3].__u |= 4);
  }
  if (d3) for (u3 = 0; u3 < v3; u3++) !(e3 = r3[u3]) || 2 & e3.__u || (e3.__e == i3 && (i3 = S(e3)), F(e3, e3));
  return i3;
}
function I(n2, t3, r3, i3) {
  var f4, u3, o4, e3, l3;
  if ("function" == typeof n2.type) {
    if (n2.props.__P) return t3;
    if (f4 = n2.__k) for (u3 = 0; u3 < f4.length; u3++) (o4 = f4[u3]) && (o4.__ = n2, t3 = I(o4, t3, r3, false));
    return t3;
  }
  for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), e3 = n2.__e, l3 = t3; l3 && 8 == l3.nodeType; ) l3 = l3.nextSibling;
  for (e3 != l3 && (!i3 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && 8 == t3.nodeType && !t3.data.startsWith("$s"); ) ;
  return t3;
}
function A(n2, t3, r3, i3) {
  var f4, u3 = n2.key, o4 = n2.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
  if (null === e3 && null == u3 || l3 && u3 == e3.key && o4 == e3.type) return r3;
  if (i3 > (l3 ? 1 : 0)) {
    for (f4 = r3 - 1; f4 >= 0; f4--) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
    for (f4 = r3 + 1; f4 < t3.length; f4++) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
  }
  return -1;
}
function O(n2, t3, r3) {
  null == r3 && (r3 = ""), "-" == t3[0] ? n2.setProperty(t3, r3) : n2[t3] = r3;
}
function P(n2, t3, r3, i3, f4) {
  var u3, o4;
  if ("style" == t3) if ("string" == typeof r3) n2.style.cssText = r3;
  else {
    if ("string" == typeof i3 && (n2.style.cssText = i3 = ""), i3) for (t3 in i3) r3 && t3 in r3 || O(n2.style, t3);
    if (r3) for (t3 in r3) i3 && r3[t3] === i3[t3] || O(n2.style, t3, r3[t3]);
  }
  else if ("o" == t3[0] && "n" == t3[1]) "function" != typeof r3 && (r3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && "function" == typeof i3 || (o4 = a[t3] || (a[t3] = T(t3)), (n2.__a || (n2.__a = {}))[t3] = c, u3 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o4, u3) : n2.removeEventListener(t3, o4, u3));
  else {
    if ("http://www.w3.org/2000/svg" == f4) t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t3 && "height" != t3 && "href" != t3 && "list" != t3 && "form" != t3 && "tabIndex" != t3 && "download" != t3 && "rowSpan" != t3 && "colSpan" != t3 && "role" != t3 && "popover" != t3 && t3 in n2) try {
      return void (n2[t3] = null == r3 ? "" : r3);
    } catch (n3) {
    }
    if ("function" == typeof r3) return;
    null == r3 || false === r3 && "-" != t3[4] ? n2.removeAttribute(t3) : n2.setAttribute(t3, "popover" == t3 && 1 == r3 ? "" : r3);
  }
}
function T(t3) {
  return function(r3) {
    var i3 = this.__e;
    if (i3) {
      if (i3 = i3[t3], null == r3[e]) r3[e] = c++;
      else if (r3[e] < this.__a[t3]) return;
      return i3(n.event ? n.event(r3) : r3);
    }
  };
}
function N(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, p3, v3, w2, d3, k3, b, m3, M, C3, j2, H2, I2, q, A3, O3, P3, T2, N2 = r3.type;
  if (r3.constructor !== h) return null;
  128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], 8 == s3.nodeType ? l3 = V(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
  n: if ("function" == typeof N2) {
    v3 = e3.length;
    try {
      if (m3 = r3.props, M = (s3 = N2.prototype) && s3.render, C3 = (s3 = N2.contextType) && f4[s3.__c], j2 = s3 ? C3 ? C3.props.value : s3.__ : f4, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N2(m3, j2) : (r3.__c = w2 = new x(m3, j2), w2.constructor = N2, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f4, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N2.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N2.getDerivedStateFromProps(m3, w2.__s)))), d3 = w2.props, k3 = w2.state, w2.__v = r3, i3.__c) {
        if (m3 !== d3 && M && !N2.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j2), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && false === w2.shouldComponentUpdate(m3, w2.__s, j2)) {
          r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n2) {
            n2 && (n2.__ = r3);
          }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
          break n;
        }
        w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j2), M && w2.componentDidUpdate && w2.__h.push(function() {
          w2.componentDidUpdate(d3, k3, b);
        });
      } else M && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
      w2.context = j2, w2.props = m3, w2.__P = t3, w2.__g &= -5, H2 = n.__r, I2 = M ? 1 : 25;
      do {
        w2.__g &= -9, H2 && H2(r3), s3 = w2.render(w2.props, w2.state = w2.__s, w2.context);
      } while (8 & w2.__g && --I2);
      M && (y.push.apply(w2.__h, w2.__k), w2.__k = []), w2.state = w2.__s, w2.getChildContext && (f4 = _({}, f4, w2.getChildContext())), M && i3.__c && w2.getSnapshotBeforeUpdate && (b = w2.getSnapshotBeforeUpdate(d3, k3)), q = s3 && s3.type === $ && null == s3.key ? s3.props.children : s3, m3.__P && (s3 = l3, u3 = (t3 = m3.__P).namespaceURI, c3 = o4 = null, i3.props && i3.props.__P != t3 && (i3.__k.some(function(n2) {
        n2 && F(n2, n2);
      }), i3.__k = null), l3 = i3.__k && S(i3, 0)), l3 = L(t3, q, r3, i3, f4, u3, o4, e3, l3, c3, a4), m3.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), w2.__h.length && e3.push(w2), 1 & w2.__g && (w2.__g &= -4);
    } catch (t4) {
      if (e3.length = v3, r3.__v = null, c3 || o4) if (t4 && t4.then) {
        if (r3.__u |= 128 | c3, o4) {
          for (~(P3 = o4.indexOf(l3 || void 0)) || (P3 = o4.length); (T2 = o4[P3 - 1]) && 8 == T2.nodeType; ) P3--;
          for (; P3 < o4.length; P3++) if (T2 = o4[P3]) if (o4[P3] = null, A3) {
            if (T2 == O3) break;
          } else {
            if (8 != T2.nodeType) break;
            T2.data.startsWith("$s") && (O3 = V(A3 = T2));
          }
        }
        if (!A3) {
          for (; l3 && 8 == l3.nodeType && l3.nextSibling; ) l3 = l3.nextSibling;
          A3 = l3;
        }
        (s3 = V(A3 = r3.__c.__z || (r3.__c.__z = A3))) ? (r3.__e = A3, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
      } else o4 && o4.some(g);
      else r3.__e = i3.__e;
      r3.__k || (r3.__k = i3.__k || []), r3.__k.some(function(n2) {
        n2 && (n2.__ = r3);
      }), t4 && t4.then || z(r3), (s3 = i3.__c) && s3.__v != r3 && ((r3.__c = s3).__v = r3), n.__e(t4, r3, i3);
    }
  } else l3 = r3.__e = D(i3.__e, r3, i3, f4, u3, o4, e3, c3, a4, t3);
  return (s3 = n.diffed) && s3(r3), l3;
}
function V(n2, t3) {
  if (n2 && 8 == n2.nodeType && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
    if (8 == n2.nodeType) {
      if (n2.data.startsWith("$s")) r3++;
      else if (n2.data.startsWith("/$s") && !--r3) return n2;
    }
    t3 && t3.push(n2);
  }
}
function z(n2) {
  n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(z));
}
function B(t3, r3, i3) {
  for (var f4 = 0; f4 < i3.length; ) E(i3[f4++], i3[f4++], i3[f4++]);
  n.__c && n.__c(r3, t3), t3.some(function(r4) {
    try {
      t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
        n2.call(r4);
      });
    } catch (t4) {
      n.__e(t4, r4.__v);
    }
  });
}
function D(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, y3, w2, _3, k3, b, m3, M = i3.props || p, $2 = r3.props, x3 = r3.type;
  if ("svg" == x3 ? u3 = "http://www.w3.org/2000/svg" : "math" == x3 ? u3 = "http://www.w3.org/1998/Math/MathML" : u3 || (u3 = "http://www.w3.org/1999/xhtml"), o4) {
    for (s3 = 0; s3 < o4.length; s3++) if ((_3 = o4[s3]) && (x3 ? _3.localName == x3 : 3 == _3.nodeType)) {
      t3 = _3, o4[s3] = null;
      break;
    }
  }
  if (!t3) {
    if (m3 = a4.ownerDocument || document, !x3) return m3.createTextNode($2);
    t3 = m3.createElementNS(u3, x3, $2.is ? $2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = false), o4 = null;
  }
  if (x3) {
    if (a4 = "template" == x3 && t3.content || t3, o4 = "textarea" == x3 && null != $2.defaultValue ? null : o4 && d.call(a4.childNodes), !l3 && o4) for (M = {}, s3 = 0; s3 < t3.attributes.length; s3++) M[(_3 = t3.attributes[s3]).name] = _3.value;
    for (s3 in M) _3 = M[s3], "dangerouslySetInnerHTML" == s3 ? y3 = _3 : "children" == s3 || s3 in $2 || "value" == s3 && "defaultValue" in $2 || "checked" == s3 && "defaultChecked" in $2 || P(t3, s3, null, _3, u3);
    for (s3 in $2) _3 = $2[s3], "children" == s3 ? w2 = _3 : "dangerouslySetInnerHTML" == s3 ? h3 = _3 : "value" == s3 ? k3 = _3 : "checked" == s3 ? b = _3 : l3 && "function" != typeof _3 || M[s3] === _3 || P(t3, s3, _3, M[s3], u3);
    h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), ("foreignObject" == x3 || "http://www.w3.org/1998/Math/MathML" == u3 && v.test(x3)) && (u3 = "http://www.w3.org/1999/xhtml"), L(a4, w2, r3, i3, f4, u3, o4, e3, o4 ? o4[0] : i3.__k && S(i3, 0), l3, c3), o4 && o4.some(g)), l3 && "textarea" != x3 || (s3 = "value", "progress" == x3 && null == k3 ? t3.removeAttribute(s3) : null == k3 || k3 === t3[s3] && ("progress" != x3 || k3) || P(t3, s3, k3, M[s3], u3), s3 = "checked", null != b && b != t3[s3] && P(t3, s3, b, M[s3], u3));
  } else M === $2 || l3 && t3.data == $2 || (t3.data = $2);
  return t3;
}
function E(t3, r3, i3, f4) {
  try {
    "function" == typeof t3 ? r3 ? r3.__x = t3(r3) || 1 : f4 && (f4 = f4.__c || f4.__e) && (r3 = f4.__x) && (f4.__x = null, "function" == typeof r3 ? r3() : t3(null)) : t3.current = r3;
  } catch (t4) {
    n.__e(t4, i3);
  }
}
function F(t3, r3, i3) {
  var f4, u3, o4, e3;
  if (n.unmount && n.unmount(t3), !(f4 = t3.ref) || f4.current && f4.current != t3.__e || E(f4, null, r3, t3), f4 = t3.__c) {
    if (f4.componentWillUnmount) try {
      f4.componentWillUnmount();
    } catch (t4) {
      n.__e(t4, r3);
    }
    f4.__P = f4.__n = null;
  }
  if (f4 = t3.__k) for (e3 = 0; e3 < f4.length; e3++) f4[e3] && F(f4[e3], r3, "function" != typeof t3.type || i3 && !t3.props.__P);
  i3 || ((f4 = t3.__c) && (f4 = f4.__z) && (u3 = V(f4, o4 = [])) && (f4 == t3.__e && o4.some(g), g(u3), g(f4)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
}
function G(n2, t3, r3) {
  return this.constructor(n2, r3);
}
function J(t3, r3) {
  var i3, f4, u3, o4;
  n.__ && n.__(t3, r3), 9 == r3.nodeType && (r3 = r3.documentElement), f4 = (i3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), u3 = [], o4 = [], N(r3, r3.__k, f4 || p, p, r3.namespaceURI, f4 ? null : r3.firstChild ? d.call(r3.childNodes) : null, u3, f4 ? f4.__e : r3.firstChild, i3, o4), B(u3, r3.__k, o4), r3.__k.props.children = null;
}
function R(n2) {
  return n2.children;
}
function U(n2, t3) {
  return m(R, { __P: t3, children: n2 });
}
n = { __e: function(n2, t3, r3, i3) {
  for (var f4, o4, e3; t3 = t3.__; ) if ((f4 = t3.__c) && (t3 = f4.__v) && !(1 & f4.__g)) {
    f4.__g |= 4;
    try {
      if ((e3 = (o4 = f4.constructor) && o4.getDerivedStateFromError) && f4.setState(o4.getDerivedStateFromError(n2)), f4.componentDidCatch && (f4.componentDidCatch(n2, i3 || {}), e3 = 1), e3 && 8 & f4.__g) return void (f4.__g |= 2);
    } catch (t4) {
      n2 = t4;
    }
  }
  throw u = 0, n2;
} }, t = 0, r = function(n2) {
  return null != n2 && n2.constructor === h;
}, x.prototype.setState = function(n2, t3) {
  var r3 = this.__s;
  r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), "function" == typeof n2 && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), C(this)));
}, x.prototype.forceUpdate = function(n2) {
  this.__v && (this.__g |= 4, n2 && this.__h.push(n2), C(this));
}, x.prototype.render = $, i = [], u = 0, o = function(n2, t3) {
  return n2.__v.__b - t3.__v.__b;
}, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// src/components/drawing-toolbar.tsx


// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var o2 = Object.is;
var i2 = 0;
var f2 = [];
var c2 = [];
var e2 = n;
var a2 = e2.__r;
var v2 = e2.diffed;
var l2 = e2.__c;
var h2 = e2.unmount;
function m2(n2) {
  var u3 = t2++;
  e2.__h && e2.__h(r2, u3, i2 || n2), i2 = 0;
  var o4 = r2.__H || (r2.__H = { __: [], __h: [] });
  return o4.__[u3] || (o4.__[u3] = {});
}
function s2(n2) {
  return i2 = 1, p2(D2, n2);
}
function p2(n2, t3, u3) {
  var i3, f4 = m2(2);
  return f4.t = n2, f4.__c || (f4.__ = [u3 ? u3(t3) : D2(void 0, t3), function(n3) {
    var t4 = (f4.__N || f4.__)[0], r3 = f4.t(t4, n3);
    o2(t4, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
  }], f4.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i3 = r2.shouldComponentUpdate, function(n3, t4, r3) {
    var u4 = this.__H;
    if (!u4) return true;
    var f5 = false, c3 = this.props != n3;
    if (u4.__.some(function(n4) {
      n4.__N && (f5 = true, o2(n4.__[0], n4.__N[0]) || (c3 = true));
    }), i3) {
      var e3 = i3.call(this, n3, t4, r3);
      return f5 ? e3 || c3 : e3;
    }
    return !f5 || c3;
  }))), f4.__;
}
function y2(n2, t3) {
  var u3 = m2(3);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = true, u3.__ = n2, u3.u = t3, r2.__H.__h.push(u3));
}
function d2(n2, t3) {
  var u3 = m2(4);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = false, u3.__ = n2, u3.u = t3, r2.__h.push(u3));
}
function _2(n2) {
  return i2 = 5, A2(function() {
    return { current: n2 };
  }, []);
}
function A2(n2, t3) {
  var r3 = m2(7);
  return C2(r3.__H, t3) && (r3.__ = n2(), r3.__H = t3), r3.__;
}
function x2(n2) {
  for (var t3, r3 = [], u3 = function() {
    try {
      z2(t3);
    } catch (u4) {
      n2 ? e2.__e(u4, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
        throw u4;
      }, r3.push(t3));
    }
  }; t3 = c2.shift(); ) u3();
  c2 = r3;
}
function O2() {
  var n2;
  do {
    for (x2(1); n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], e2.__e(r3, n2.__v);
      }
    }
  } while (c2.length);
}
e2.__k = x2, e2.__r = function(n2) {
  a2 && a2(n2);
  var u3 = n2.__c, o4 = u3.__H;
  o4 && (r2 == u3 ? u3.__h = [] : (o4.__h.some(z2), o4.__h.some(B2)), o4.__h = [], o4.__.some(function(n3) {
    n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
  })), r2 = u3, t2 = 0;
}, e2.diffed = function(n2) {
  v2 && v2(n2);
  var t3 = n2.__c;
  t3 && t3.__H && (t3.__H.__h.length && k2(f2.push(t3)), t3.__H.__.some(function(n3) {
    n3.u && (n3.__H = n3.u);
  })), r2 = null;
}, e2.__c = function(n2, t3) {
  t3.some(function(n3) {
    try {
      n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
        return !n4.__ || B2(n4);
      });
    } catch (t4) {
      n3.__h = [function() {
        throw t4;
      }];
    }
  }), l2 && l2(n2, t3);
}, e2.unmount = function(n2) {
  h2 && h2(n2);
  var t3, r3, u3 = n2.__c;
  u3 && u3.__H && (u3.__H.__.some(function(u4) {
    try {
      if (u4.__P && u4.__c) {
        if (void 0 === r3) {
          for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
          r3 = r3 && r3.__c;
        }
        u4.__P = r3, k2(c2.push(u4));
      } else z2(u4);
    } catch (n3) {
      t3 = n3;
    }
  }), u3.__H = void 0, t3 && e2.__e(t3, u3.__v));
};
var P2 = "function" == typeof requestAnimationFrame;
function g2(n2) {
  var t3 = function() {
    clearTimeout(r3), P2 && cancelAnimationFrame(u3), setTimeout(n2);
  }, r3 = setTimeout(t3, 35), u3 = P2 && requestAnimationFrame(t3);
}
function k2(n2) {
  1 != n2 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
}
function z2(n2) {
  var t3 = n2.__c;
  "function" == typeof t3 && (n2.__c = void 0, t3());
}
function B2(n2) {
  n2.__c = n2.__();
}
function C2(n2, t3) {
  return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
    return !o2(t4, n2[r3]);
  });
}
function D2(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// src/i18n.ts

var STRINGS = {
  ko: {
    searchSymbol: "\uC885\uBAA9 \uAC80\uC0C9",
    searchPlaceholder: "\uC885\uBAA9\uBA85 \uB610\uB294 \uCF54\uB4DC \uAC80\uC0C9",
    noResults: "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694",
    close: "\uB2EB\uAE30",
    zoomIn: "\uD655\uB300",
    zoomOut: "\uCD95\uC18C",
    scrollBack: "\uC774\uC804 \uAD6C\uAC04",
    scrollForward: "\uB2E4\uC74C \uAD6C\uAC04",
    resetView: "\uCD08\uAE30\uD654",
    toRealtime: "\uCD5C\uC2E0\uC73C\uB85C \uC774\uB3D9",
    screenshot: "\uC2A4\uD06C\uB9B0\uC0F7 \uC800\uC7A5",
    fullscreen: "\uC804\uCCB4\uD654\uBA74",
    exitFullscreen: "\uC804\uCCB4\uD654\uBA74 \uC885\uB8CC",
    open: "\uC2DC",
    high: "\uACE0",
    low: "\uC800",
    close_: "\uC885",
    volume: "\uAC70\uB798\uB7C9",
    chartType: "\uCC28\uD2B8 \uC885\uB958",
    candles: "\uCE94\uB4E4",
    hollowCandles: "\uC18D \uBE48 \uCE94\uB4E4",
    heikinAshi: "\uD558\uC774\uD0A8\uC544\uC2DC",
    ohlcBars: "OHLC \uBC14",
    line: "\uB77C\uC778",
    stepLine: "\uACC4\uB2E8\uC120",
    baseline: "\uBCA0\uC774\uC2A4\uB77C\uC778",
    area: "\uC601\uC5ED",
    volumeCandles: "\uAC70\uB798\uB7C9 \uCE94\uB4E4",
    footprint: "\uBCFC\uB968 \uD48B\uD504\uB9B0\uD2B8",
    renko: "\uB80C\uCF54",
    kagi: "\uCE74\uAE30",
    lineBreak: "\uB77C\uC778 \uBE0C\uB808\uC774\uD06C",
    pointFigure: "P&F",
    drawingTools: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C",
    cursor: "\uCEE4\uC11C",
    trendline: "\uCD94\uC138\uC120",
    horizontal: "\uC218\uD3C9\uC120",
    fibonacci: "\uD53C\uBCF4\uB098\uCE58 \uB418\uB3CC\uB9BC",
    removeAll: "\uADF8\uB9AC\uAE30 \uBAA8\uB450 \uC0AD\uC81C",
    keepDrawing: "\uC5F0\uC18D \uADF8\uB9AC\uAE30 (\uB3C4\uAD6C \uC720\uC9C0)",
    cursorModes: "\uCEE4\uC11C \uC885\uB958",
    cursorCross: "\uC2ED\uC790",
    cursorDot: "\uC810",
    cursorArrow: "\uD654\uC0B4\uD45C",
    cursorDemo: "\uB370\uBAA8 \uCEE4\uC11C",
    cursorEraser: "\uC9C0\uC6B0\uAC1C",
    lockAll: "\uADF8\uB9BC \uBAA8\uB450 \uC7A0\uADF8\uAE30",
    unlockAll: "\uADF8\uB9BC \uBAA8\uB450 \uC7A0\uAE08 \uD480\uAE30",
    hideAll: "\uADF8\uB9BC \uBAA8\uB450 \uC228\uAE30\uAE30",
    showAll: "\uADF8\uB9BC \uBAA8\uB450 \uBCF4\uC774\uAE30",
    favoriteTool: "\uC990\uACA8\uCC3E\uAE30\uC5D0 \uCD94\uAC00",
    unfavoriteTool: "\uC990\uACA8\uCC3E\uAE30\uC5D0\uC11C \uBE7C\uAE30",
    favoritesEmpty: "\uB3C4\uAD6C \uBAA9\uB85D\uC5D0\uC11C \u2606\uB97C \uB204\uB974\uBA74 \uC5EC\uAE30\uC5D0 \uBAA8\uC5EC\uC694.",
    favoritesBarShow: "\uC990\uACA8\uCC3E\uAE30 \uB9C9\uB300 \uB744\uC6B0\uAE30",
    favoritesBarHide: "\uC990\uACA8\uCC3E\uAE30 \uB9C9\uB300 \uB2EB\uAE30",
    fontSize: "\uAE00\uC790 \uD06C\uAE30",
    collapseDrawbar: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C \uC811\uAE30",
    chartSettings: "\uCC28\uD2B8 \uC124\uC815",
    settingsTheme: "\uD14C\uB9C8",
    settingsCandles: "\uCE94\uB4E4",
    settingsUpDown: "\uC0C1\uC2B9 \xB7 \uD558\uB77D",
    settingsDisplay: "\uD45C\uC2DC",
    settingsSymbol: "\uC774 \uC885\uBAA9",
    settingsGrid: "\uACA9\uC790",
    settingUpColor: "\uC0C1\uC2B9 \uC0C9",
    settingDownColor: "\uD558\uB77D \uC0C9",
    followTheme: "\uD14C\uB9C8 \uC0C9 \uC0AC\uC6A9",
    settingHighLow: "\uCD5C\uACE0\xB7\uCD5C\uC800 \uD45C\uC2DC",
    settingLastPrice: "\uD604\uC7AC\uAC00 \uC120",
    settingVolume: "\uAC70\uB798\uB7C9",
    settingOhlcValues: "\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885 \uAC12",
    hintOhlcValues: "\uCC28\uD2B8 \uC67C\uCABD \uC704, \uC885\uBAA9 \uC774\uB984 \uC544\uB798\uC5D0 \uB098\uC624\uB294 \uBD09\uC758 \uC2DC\uAC00\xB7\uACE0\uAC00\xB7\uC800\uAC00\xB7\uC885\uAC00\uC640 \uAC70\uB798\uB7C9\uC774\uC5D0\uC694.",
    ohlcAuto: "\uC790\uB3D9 (\uAE30\uAE30\uC5D0 \uB9DE\uAC8C)",
    ohlcAlways: "\uD56D\uC0C1 \uBCF4\uAE30",
    ohlcCrosshair: "\uC2ED\uC790\uC120\uC744 \uB308 \uB54C\uB9CC",
    ohlcOff: "\uC228\uAE30\uAE30",
    settingNavButtons: "\uD655\uB300\xB7\uC774\uB3D9 \uBC84\uD2BC",
    settingCountdown: "\uBD09 \uB9C8\uAC10\uAE4C\uC9C0 \uB0A8\uC740 \uC2DC\uAC04",
    settingExtendedPrice: "\uC7A5\uC678 \uAC00\uACA9\uC120 (\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13)",
    settingsScale: "\uAC00\uACA9 \uCD95",
    scaleNormal: "\uC77C\uBC18",
    scaleLog: "\uB85C\uADF8",
    scalePercent: "%",
    scalePercentLong: "\uD37C\uC13C\uD2B8",
    scaleIndexed: "100 \uAE30\uC900",
    scaleIndexedShort: "100",
    settingsChart: "\uCC28\uD2B8",
    settingBackground: "\uBC30\uACBD",
    bgSolid: "\uB2E8\uC0C9",
    bgGradient: "\uADF8\uB77C\uB370\uC774\uC158",
    bgGradientBottom: "\uBC30\uACBD \uC544\uB798\uCABD",
    settingGridColor: "\uACA9\uC790",
    settingPaneBorder: "\uCC3D \uAD6C\uBD84\uC120",
    settingCrosshair: "\uD06C\uB85C\uC2A4\uD5E4\uC5B4",
    settingAxisText: "\uCD95 \uD14D\uC2A4\uD2B8",
    settingAxisBg: "\uCD95 \uBC30\uACBD",
    settingUpBody: "\uC0C1\uC2B9 \uCE94\uB4E4",
    settingDownBody: "\uD558\uB77D \uCE94\uB4E4",
    hintUpDownColor: "\uC8FC\uBB38 \xB7 \uD3EC\uC9C0\uC158 \xB7 \uD604\uC7AC\uAC00 \uD45C\uC2DC\uC5D0 \uC4F0\uB294 \uC0C9\uC774\uC5D0\uC694. \uCE94\uB4E4 \uC0C9\uC744 \uB530\uB85C \uC815\uD558\uC9C0 \uC54A\uC73C\uBA74 \uCE94\uB4E4\uB3C4 \uC774 \uC0C9\uC774\uC5D0\uC694.",
    hintCandleColor: "\uCE94\uB4E4\uC5D0\uB9CC \uC4F0\uB294 \uC0C9\uC774\uC5D0\uC694. \uC8FC\uBB38 \xB7 \uD3EC\uC9C0\uC158 \xB7 \uD604\uC7AC\uAC00 \uD45C\uC2DC\uB294 \uC0C1\uC2B9 \xB7 \uD558\uB77D \uC0C9\uC744 \uADF8\uB300\uB85C \uC368\uC694.",
    settingUpBorder: "\uC0C1\uC2B9 \uD14C\uB450\uB9AC",
    settingDownBorder: "\uD558\uB77D \uD14C\uB450\uB9AC",
    settingUpWick: "\uC0C1\uC2B9 \uAF2C\uB9AC",
    settingDownWick: "\uD558\uB77D \uAF2C\uB9AC",
    settingVolumeUp: "\uC0C1\uC2B9 \uAC70\uB798\uB7C9",
    settingVolumeDown: "\uD558\uB77D \uAC70\uB798\uB7C9",
    settingVolumeOpacity: "\uC9C4\uD558\uAE30",
    settingsTabLook: "\uBAA8\uC2B5",
    settingsTabMotion: "\uC560\uB2C8\uBA54\uC774\uC158",
    settingsWatermark: "\uC6CC\uD130\uB9C8\uD06C",
    settingsPreview: "\uBBF8\uB9AC\uBCF4\uAE30",
    settingsPreviewHint: "\uBC14\uAFBC \uC124\uC815\uC774 \uBC14\uB85C \uBCF4\uC5EC\uC694. \uB04C\uAC70\uB098 \uD720\uB85C \uC6C0\uC9C1\uC5EC \uBCFC \uC218 \uC788\uC5B4\uC694.",
    settingZoomAnimation: "\uD655\uB300\xB7\uCD95\uC18C \uC560\uB2C8\uBA54\uC774\uC158",
    settingScrollInertia: "\uC774\uB3D9 \uAD00\uC131",
    settingTouchCrosshairSnap: "\uD130\uCE58\uD560 \uB54C \uC2ED\uC790\uC120\uC744 \uC885\uAC00\uC5D0 \uBD99\uC774\uAE30",
    settingAxisAnimation: "\uAC00\uACA9 \uCD95 \uC560\uB2C8\uBA54\uC774\uC158",
    settingPriceAnimation: "\uAC00\uACA9 \uBCC0\uB3D9 \uC560\uB2C8\uBA54\uC774\uC158",
    settingDrawOnLoad: "\uB85C\uB4DC \uC2DC \uADF8\uB9AC\uAE30 \uD6A8\uACFC",
    settingSymbolWatermark: "\uC885\uBAA9 \uC6CC\uD130\uB9C8\uD06C",
    settingReplayWatermark: "\uB9AC\uD50C\uB808\uC774 \uC6CC\uD130\uB9C8\uD06C",
    hintZoomAnimation: "\uD720\uB85C \uD655\uB300\xB7\uCD95\uC18C\uD560 \uB54C \uD55C \uBC88\uC5D0 \uAC74\uB108\uB6F0\uC9C0 \uC54A\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uB530\uB77C\uAC00\uC694.",
    hintScrollInertia: "\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uB2E4\uAC00 \uB193\uC73C\uBA74 \uCC28\uD2B8\uAC00 \uC870\uAE08 \uB354 \uBBF8\uB044\uB7EC\uC838\uC694. \uB044\uBA74 \uB193\uC740 \uC790\uB9AC\uC5D0\uC11C \uBC14\uB85C \uBA48\uCDB0\uC694.",
    hintTouchCrosshairSnap: "\uD3F0\uC5D0\uC11C \uCC28\uD2B8\uB97C \uAE38\uAC8C \uB204\uB974\uBA74 \uC2ED\uC790\uC120 \uAC00\uB85C\uC904\uC774 \uADF8 \uBD09\uC758 \uC885\uAC00\uC5D0 \uBD99\uC5B4 \uC190\uAC00\uB77D\uC5D0 \uAC12\uC774 \uAC00\uB824\uC9C0\uC9C0 \uC54A\uC544\uC694. \uB044\uBA74 \uC190\uAC00\uB77D \uB192\uC774\uB97C \uB530\uB77C\uAC00\uC694.",
    hintAxisAnimation: "\uBCF4\uC774\uB294 \uCE94\uB4E4\uC5D0 \uB9DE\uCDB0 \uAC00\uACA9 \uCD95 \uBC94\uC704\uAC00 \uBC14\uB014 \uB54C \uAC74\uB108\uB6F0\uC9C0 \uC54A\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uC6C0\uC9C1\uC5EC\uC694.",
    hintPriceAnimation: "\uC0C8 \uAC00\uACA9\uC774 \uB4E4\uC5B4\uC624\uBA74 \uB9C8\uC9C0\uB9C9 \uCE94\uB4E4\uACFC \uD604\uC7AC\uAC00 \uC120\uC774 \uC0C8 \uAC00\uACA9\uAE4C\uC9C0 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC6C0\uC9C1\uC5EC\uC694.",
    hintDrawOnLoad: "\uC885\uBAA9\uC774\uB098 \uC8FC\uAE30\uB97C \uBC14\uAFD4 \uCC28\uD2B8\uB97C \uBD88\uB7EC\uC62C \uB54C \uCE94\uB4E4\uC774 \uC67C\uCABD\uBD80\uD130 \uCC28\uB840\uB85C \uADF8\uB824\uC838\uC694.",
    hintSymbolWatermark: "\uAC00\uACA9 \uC601\uC5ED \uAC00\uC6B4\uB370\uC5D0 \uC885\uBAA9 \uC774\uB984\uACFC \uC8FC\uAE30\uB97C \uD750\uB9AC\uAC8C \uBCF4\uC5EC\uC918\uC694.",
    settingsSplitLayout: "\uB808\uC774\uC544\uC6C3",
    settingsScope: "\uC801\uC6A9 \uBC94\uC704",
    scopeOne: "\uC774 \uCC28\uD2B8\uB9CC",
    scopeAll: "\uBAA8\uB4E0 \uCC28\uD2B8",
    hintScopeOne: "\uBC14\uAFBC \uC124\uC815\uC774 \uC120\uD0DD\uB41C \uCC28\uD2B8 \uD558\uB098\uC5D0\uB9CC \uC801\uC6A9\uB3FC\uC694.",
    hintScopeAll: "\uBC14\uAFBC \uC124\uC815\uC774 \uD654\uBA74\uC758 \uBAA8\uB4E0 \uCC28\uD2B8\uC5D0 \uC801\uC6A9\uB3FC\uC694.",
    settingsAxis: "\uB208\uAE08",
    settingsPriceMarks: "\uAC00\uACA9 \uD45C\uC2DC",
    settingsShown: "\uBCF4\uC774\uB294 \uAC83",
    settingsControl: "\uC870\uC791",
    settingsSplit: "\uAC19\uC774 \uBC14\uAFB8\uAE30",
    splitSyncCrosshair: "\uC2ED\uC790\uC120 \uAC19\uC774 \uBCF4\uAE30",
    hintSplitSyncCrosshair: "\uD55C \uCC28\uD2B8\uC5D0 \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uC5D0\uB3C4 \uAC19\uC740 \uC2DC\uAC01\uC5D0 \uC138\uB85C\uC120\uC774 \uBCF4\uC5EC\uC694.",
    splitSyncSymbol: "\uC885\uBAA9 \uAC19\uC774 \uBC14\uAFB8\uAE30",
    hintSplitSyncSymbol: "\uD55C \uCC28\uD2B8\uC758 \uC885\uBAA9\uC744 \uBC14\uAFB8\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uADF8 \uC885\uBAA9\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694.",
    splitSyncInterval: "\uC8FC\uAE30 \uAC19\uC774 \uBC14\uAFB8\uAE30",
    hintSplitSyncInterval: "\uD55C \uCC28\uD2B8\uC758 \uC8FC\uAE30\uB97C \uBC14\uAFB8\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uADF8 \uC8FC\uAE30\uB85C \uBC14\uB00C\uC5B4\uC694.",
    settingsTimeLink: "\uC2DC\uC810 \uC5F0\uB3D9",
    settingsTimeLinkHelp: "\uC2DC\uC810 \uC5F0\uB3D9 \uC124\uBA85 \uBCF4\uAE30",
    hintTimeLink: "\uCE94\uB4E4\uC744 \uD074\uB9AD\uD558\uAC70\uB098 \uCC28\uD2B8\uB97C \uC6C0\uC9C1\uC77C \uB54C, \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uAC19\uC740 \uC2DC\uC810\uC744 \uBCF4\uC5EC \uC904\uC9C0 \uC815\uD574\uC694. \uC8FC\uAE30\uC640 \uD655\uB300 \uC815\uB3C4\uB294 \uCC28\uD2B8\uB9C8\uB2E4 \uADF8\uB300\uB85C\uC608\uC694.",
    timeLinkOff: "\uB044\uAE30",
    timeLinkMark: "\uC2DC\uC810 \uD45C\uC2DC",
    timeLinkJump: "\uD074\uB9AD \uC2DC \uC774\uB3D9",
    timeLinkFollow: "\uD568\uAED8 \uC774\uB3D9",
    hintTimeLinkOff: "\uCC28\uD2B8\uB9C8\uB2E4 \uB530\uB85C \uC6C0\uC9C1\uC5EC\uC694.",
    hintTimeLinkMark: "\uD074\uB9AD\uD55C \uCE94\uB4E4\uC758 \uC2DC\uAC01\uC5D0 \uBAA8\uB4E0 \uCC28\uD2B8\uAC00 \uC138\uB85C \uC810\uC120\uC744 \uADF8\uB824\uC694. \uCC28\uD2B8\uB294 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC544\uC694.",
    hintTimeLinkJump: "\uCE94\uB4E4\uC744 \uD074\uB9AD\uD558\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uAC00 \uADF8 \uC2DC\uAC01\uC73C\uB85C \uC774\uB3D9\uD574\uC694.",
    hintTimeLinkFollow: "\uD55C \uCC28\uD2B8\uB97C \uC6C0\uC9C1\uC774\uBA74 \uB098\uBA38\uC9C0 \uCC28\uD2B8\uB3C4 \uAC19\uC740 \uC2DC\uAC01\uC73C\uB85C \uB530\uB77C\uC640\uC694.",
    hintReplayWatermark: '\uB9AC\uD50C\uB808\uC774 \uC911\uC5D0\uB294 \uAC00\uACA9 \uC601\uC5ED\uC5D0 "\uB9AC\uD50C\uB808\uC774"\uB97C \uD750\uB9AC\uAC8C \uBCF4\uC5EC\uC918\uC694.',
    undo: "\uB418\uB3CC\uB9AC\uAE30",
    tools: "\uB3C4\uAD6C",
    horizontalAt: "{price}\uC5D0 \uC218\uD3C9\uC120 \uAE0B\uAE30",
    atThisPrice: "\uC774 \uAC00\uACA9\uC5D0\uC11C\u2026",
    resetChart: "\uCC28\uD2B8 \uCD08\uAE30\uD654",
    chartSettingsMore: "\uCC28\uD2B8 \uC124\uC815\u2026",
    redo: "\uB2E4\uC2DC \uC2E4\uD589",
    compare: "\uBE44\uAD50",
    compareSymbol: "\uBE44\uAD50\uD560 \uC885\uBAA9 \uCD94\uAC00",
    removeCompare: "\uBE44\uAD50 \uD574\uC81C",
    replay: "\uB9AC\uD50C\uB808\uC774",
    replayPick: "\uC2DC\uC791\uD560 \uBD09\uC744 \uB204\uB974\uC138\uC694",
    replayPlay: "\uC7AC\uC0DD",
    replayPause: "\uC77C\uC2DC\uC815\uC9C0",
    replayStep: "\uD55C \uBD09 \uC55E\uC73C\uB85C",
    replayExit: "\uB9AC\uD50C\uB808\uC774 \uC885\uB8CC",
    replaySpeed: "\uC18D\uB3C4",
    replayRestart: "\uC2DC\uC791\uD560 \uBD09 \uB2E4\uC2DC \uACE0\uB974\uAE30",
    replayDate: "\uB0A0\uC9DC \uC120\uD0DD",
    replayRandom: "\uBB34\uC791\uC704 \uBD09",
    replayDateTitle: "\uB9AC\uD50C\uB808\uC774 \uC2DC\uC791 \uB0A0\uC9DC",
    replayStartHere: "\uC5EC\uAE30\uC11C \uC2DC\uC791",
    replayPlayRange: "\uC774 \uAD6C\uAC04 \uC7AC\uC0DD",
    replayRangePick: "\uC2DC\uC791\uD560 \uB0A0\uC9DC\uB97C \uB204\uB974\uC138\uC694",
    replayRangeFrom: "{start}\uBD80\uD130",
    replayRangeSpan: "{start} \u2013 {end}",
    replayRangeDays: "{n}\uC77C",
    replayUnsupported: "\uC774 \uCC28\uD2B8 \uC885\uB958\uB294 \uB9AC\uD50C\uB808\uC774\uB97C \uD560 \uC218 \uC5C6\uC5B4\uC694",
    replayShortcutPlay: "Shift+\u2193",
    replayShortcutStep: "Shift+\u2192",
    replayDone: "\uB05D\uAE4C\uC9C0 \uC7AC\uC0DD\uD588\uC5B4\uC694",
    searchIndicators: "\uC9C0\uD45C \uAC80\uC0C9",
    moreTools: "\uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    settingGridH: "\uAC00\uB85C \uACA9\uC790",
    settingGridV: "\uC138\uB85C \uACA9\uC790",
    settingSessionBreaks: "\uC7A5 \uC2DC\uC791 \xB7 \uB9C8\uAC10 \uC120",
    settingSessionBreaksHint: "\uBD84\uBD09\uC5D0\uC11C \uC7A5\uC774 \uC5F4\uB9AC\uACE0 \uB2EB\uD788\uB294 \uC2DC\uAC01\uC5D0 \uC138\uB85C \uC810\uC120",
    settingSessionShade: "\uC7A5\uC678 \uC2DC\uAC04 \uC74C\uC601 (\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13)",
    settingSessionShadeHint: "\uBD84\uBD09\uC5D0\uC11C \uC815\uADDC\uC7A5 \uBC16(\uD504\uB9AC\xB7\uC560\uD504\uD130\uB9C8\uCF13, \uB125\uC2A4\uD2B8\uB808\uC774\uB4DC) \uCE94\uB4E4\uC758 \uBC30\uACBD\uC744 \uCE60\uD574\uC694",
    settingSessionOpenColor: "\uC7A5 \uC2DC\uC791 \uC120 \uC0C9",
    settingSessionCloseColor: "\uC7A5 \uB9C8\uAC10 \uC120 \uC0C9",
    settingSessionCloseDate: "\uC7A5 \uB9C8\uAC10 \uC120 \uC544\uB798 \uB0A0\uC9DC",
    resetDefaults: "\uAE30\uBCF8\uAC12\uC73C\uB85C",
    done: "\uC644\uB8CC",
    expandDrawbar: "\uADF8\uB9AC\uAE30 \uB3C4\uAD6C \uD3BC\uCE58\uAE30",
    magnet: "\uC790\uC11D \uBAA8\uB4DC (\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00\uC5D0 \uBD99\uC774\uAE30)",
    magnetModes: "\uC790\uC11D \uC138\uAE30",
    magnetWeak: "\uC57D\uD55C \uC790\uC11D",
    magnetWeakSub: "\uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00 \uAC00\uAE4C\uC774 \uAC14\uC744 \uB54C\uB9CC \uBD99\uC5B4\uC694",
    magnetStrong: "\uAC15\uD55C \uC790\uC11D",
    magnetStrongSub: "\uD56D\uC0C1 \uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uC2DC\xB7\uACE0\xB7\uC800\xB7\uC885\uAC00\uC5D0 \uBD99\uC5B4\uC694",
    palette: "\uC0C9 \uACE0\uB974\uAE30",
    paletteCustom: "\uC9C1\uC811 \uACE0\uB974\uAE30",
    paletteRecent: "\uCD5C\uADFC\uC5D0 \uC4F4 \uC0C9",
    resetDrawingLook: "\uAE30\uBCF8 \uBAA8\uC591\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30",
    remove: "\uC0AD\uC81C",
    color: "\uC0C9\uC0C1",
    customColor: "\uB2E4\uB978 \uC0C9",
    partColors: "\uBD80\uBD84 \uC0C9\uC0C1",
    resetColors: "\uAE30\uBCF8 \uC0C9\uC73C\uB85C",
    templates: "\uD15C\uD50C\uB9BF",
    levels: "\uB808\uBCA8 \uC124\uC815",
    drawingOrder: "\uC21C\uC11C",
    bringToFront: "\uB9E8 \uC55E\uC73C\uB85C",
    bringForward: "\uC55E\uC73C\uB85C",
    sendBackward: "\uB4A4\uB85C",
    sendToBack: "\uB9E8 \uB4A4\uB85C",
    drawingOptions: "\uB3C4\uAD6C \uC124\uC815",
    resetOptions: "\uAE30\uBCF8 \uC124\uC815\uC73C\uB85C",
    levelShown: "\uB808\uBCA8 \uBCF4\uC774\uAE30",
    levelValue: "\uB808\uBCA8 \uAC12",
    levelColor: "\uB808\uBCA8 \uC0C9",
    levelText: "\uBB38\uC790",
    removeLevel: "\uB808\uBCA8 \uBE7C\uAE30",
    addLevel: "\uB808\uBCA8 \uCD94\uAC00",
    resetLevels: "\uAE30\uBCF8 \uB808\uBCA8\uB85C",
    saveTemplate: "\uC9C0\uAE08 \uBAA8\uC591\uC744 \uD15C\uD50C\uB9BF\uC73C\uB85C \uC800\uC7A5",
    templateName: "\uD15C\uD50C\uB9BF \uC774\uB984",
    noTemplates: "\uC774 \uB3C4\uAD6C\uB85C \uC800\uC7A5\uD55C \uD15C\uD50C\uB9BF\uC774 \uC5C6\uC5B4\uC694",
    deleteTemplate: "\uD15C\uD50C\uB9BF \uC9C0\uC6B0\uAE30",
    lineWidth: "\uC120 \uAD75\uAE30",
    lineStyle: "\uC120 \uBAA8\uC591",
    lineSolid: "\uC2E4\uC120",
    lineDashed: "\uD30C\uC120",
    lineDotted: "\uC810\uC120",
    drawingText: "\uD14D\uC2A4\uD2B8",
    textPlaceholder: "\uD14D\uC2A4\uD2B8 \uC785\uB825",
    lock: "\uC7A0\uADF8\uAE30",
    unlock: "\uC7A0\uAE08 \uD480\uAE30",
    duplicate: "\uBCF5\uC81C",
    copyDrawing: "\uBCF5\uC0AC",
    pasteDrawing: "\uBD99\uC5EC\uB123\uAE30",
    moreActions: "\uB354\uBCF4\uAE30",
    moveBar: "\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30 (\uB450 \uBC88 \uB204\uB974\uBA74 \uC81C\uC790\uB9AC)",
    indicators: "\uC9C0\uD45C",
    addIndicator: "\uC9C0\uD45C \uCD94\uAC00",
    indicatorSettings: "\uC9C0\uD45C \uC124\uC815",
    removeIndicator: "\uC9C0\uD45C \uC0AD\uC81C",
    addIndicatorOn: "\uC774 \uC9C0\uD45C \uC704\uC5D0 \uC9C0\uD45C \uCD94\uAC00",
    onIndicatorSection: "{name} \uC704\uC5D0 \uD45C\uC2DC",
    moveIndicatorUp: "\uC704\uB85C \uC62E\uAE30\uAE30",
    moveIndicatorDown: "\uC544\uB798\uB85C \uC62E\uAE30\uAE30",
    moveToChart: "\uCC28\uD2B8 \uC704\uB85C \uC62E\uAE30\uAE30",
    moveToPane: "\uC544\uB798 \uCE78\uC73C\uB85C \uC62E\uAE30\uAE30",
    placement: "\uC704\uCE58",
    placementMain: "\uCC28\uD2B8 \uC704",
    placementPane: "\uC544\uB798 \uCE78",
    scaleLabel: "\uB208\uAE08",
    scalePrice: "\uAC00\uACA9 \uB208\uAE08",
    scaleOwn: "\uC790\uAE30 \uB208\uAE08 (\uC228\uAE40)",
    scaleLeft: "\uC790\uAE30 \uB208\uAE08 (\uC67C\uCABD\uC5D0 \uD45C\uC2DC)",
    textEditHint: "Enter\uB85C \uC800\uC7A5 \xB7 Shift+Enter \uC904\uBC14\uAFC8 \xB7 Esc \uCDE8\uC18C",
    hideVolume: "\uAC70\uB798\uB7C9 \uC228\uAE30\uAE30",
    volumeSettings: "\uAC70\uB798\uB7C9 \uC124\uC815",
    volumeMa: "\uC774\uB3D9\uD3C9\uADE0\uC120",
    volumeMaNone: "\uAC70\uB798\uB7C9 \uB9C9\uB300 \uC704\uC5D0 \uD3C9\uADE0 \uAC70\uB798\uB7C9 \uC120\uC744 \uADF8\uB824\uC694.",
    addVolumeMa: "\uC774\uB3D9\uD3C9\uADE0\uC120 \uCD94\uAC00",
    volumeDesc: "\uBD09\uB9C8\uB2E4 \uAC70\uB798\uB41C \uC591 (\uAC00\uACA9 \uC544\uB798 \uC601\uC5ED)",
    apply: "\uC801\uC6A9",
    cancel: "\uCDE8\uC18C",
    numbersHint: "\uC27C\uD45C\uB85C \uAD6C\uBD84 (\uC608: 5, 20, 60)",
    show: "\uBCF4\uC774\uAE30",
    hide: "\uC228\uAE30\uAE30",
    collapse: "\uC9C0\uD45C \uC811\uAE30",
    expand: "\uC9C0\uD45C \uD3BC\uCE58\uAE30",
    indicatorCount: "\uC9C0\uD45C",
    addPeriod: "\uAE30\uAC04 \uCD94\uAC00",
    removePeriod: "\uAE30\uAC04 \uC0AD\uC81C",
    period: "\uAE30\uAC04",
    source: "\uAC00\uACA9 \uAE30\uC900",
    inputs: "\uC785\uB825\uAC12",
    style: "\uC2A4\uD0C0\uC77C",
    tabInputs: "\uC778\uD48B",
    tabStyle: "\uBAA8\uC2B5",
    tabVisibility: "\uBCF4\uC784",
    calculation: "\uACC4\uC0B0",
    timeframe: "\uD0C0\uC784\uD504\uB808\uC784",
    timeframeChart: "\uCC28\uD2B8",
    waitClose: "\uD0C0\uC784\uD504\uB808\uC784 \uB9C8\uAC10 \uB300\uAE30",
    timeframeHint: "\uC774 \uC9C0\uD45C\uB97C \uACE0\uB978 \uC2DC\uAC04 \uB2E8\uC704\uC758 \uBD09\uC73C\uB85C \uACC4\uC0B0\uD574\uC694. \uB9C8\uAC10 \uB300\uAE30\uB97C \uCF1C\uBA74 \uB2E4 \uB05D\uB09C \uBD09\uC758 \uAC12\uB9CC \uADF8\uB824\uC11C, \uADF8\uB824\uC9C4 \uC120\uC774 \uB098\uC911\uC5D0 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.",
    plotType: "\uADF8\uB9AC\uB294 \uBC29\uC2DD",
    kindLine: "\uC120",
    kindStep: "\uACC4\uB2E8",
    kindArea: "\uC601\uC5ED",
    kindHistogram: "\uD788\uC2A4\uD1A0\uADF8\uB7A8",
    kindColumns: "\uB9C9\uB300",
    kindCircles: "\uC810",
    kindCross: "\uC2ED\uC790",
    indLevels: "\uAE30\uC900\uC120",
    fillBand: "\uBC30\uACBD",
    fillBandUp: "\uC0C1\uC2B9 \uBC30\uACBD",
    fillBandDown: "\uD558\uB77D \uBC30\uACBD",
    outputValues: "\uCD9C\uB825 \uAC12",
    precision: "\uC815\uBC00\uB3C4",
    precisionDefault: "\uAE30\uBCF8\uC124\uC815",
    axisLabels: "\uD504\uB77C\uC774\uC2A4 \uC2A4\uCF00\uC77C \uB77C\uBCA8",
    statusValues: "\uC0C1\uD0DC \uB77C\uC778 \uBC38\uB958",
    inputValues: "\uC785\uB825 \uAC12",
    statusInputs: "\uC0C1\uD0DC \uD45C\uC2DC\uC904\uC758 \uC785\uB825\uAC12",
    visibilityHint: "\uCCB4\uD06C\uD55C \uC2DC\uAC04 \uB2E8\uC704\uC758 \uCC28\uD2B8\uC5D0\uC11C\uB9CC \uBCF4\uC5EC\uC694. \uBC94\uC704\uB97C \uC881\uD788\uBA74 \uADF8 \uC548\uC758 \uC8FC\uAE30\uC5D0\uC11C\uB9CC \uBCF4\uC5EC\uC694 (\uC608: \uBD84 1\u201315).",
    visSeconds: "\uCD08",
    visMinutes: "\uBD84",
    visHours: "\uC2DC\uAC04",
    visDays: "\uC77C",
    visWeeks: "\uC8FC",
    visMonths: "\uAC1C\uC6D4",
    rangeFrom: "\uBD80\uD130",
    rangeTo: "\uAE4C\uC9C0",
    defaults: "\uAE30\uBCF8\uC124\uC815",
    resetIndicator: "\uAE30\uBCF8\uAC12\uC73C\uB85C \uC7AC\uC124\uC815",
    saveDefaults: "\uAE30\uBCF8\uAC12\uC73C\uB85C \uC800\uC7A5",
    forgetDefaults: "\uC800\uC7A5\uD55C \uAE30\uBCF8\uAC12 \uC9C0\uC6B0\uAE30",
    ok: "\uD655\uC778",
    moreToolsUp: "\uC704 \uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    moreToolsDown: "\uC544\uB798 \uB3C4\uAD6C \uB354 \uBCF4\uAE30",
    lockView: "\uCC28\uD2B8 \uACE0\uC815",
    paneAutoScale: "\uC774 \uCE78 \uC790\uB3D9 \uB9DE\uCDA4",
    maximizeLowerPane: "\uC774 \uCE78 \uC804\uCCB4 \uD654\uBA74",
    restoreLowerPane: "\uC804\uCCB4 \uD654\uBA74 \uB2EB\uAE30",
    unlockView: "\uCC28\uD2B8 \uACE0\uC815 \uD480\uAE30",
    hideNavButtons: "\uD655\uB300\xB7\uC774\uB3D9 \uBC84\uD2BC \uC228\uAE30\uAE30",
    lockRatio: "\uAC00\uACA9 \uCD95 \uBE44\uC728 \uACE0\uC815",
    invertScale: "\uB208\uAE08 \uB4A4\uC9D1\uAE30",
    settingAutoScale: "\uC790\uB3D9 \uB9DE\uCDA4",
    hintAutoScale: "\uD654\uBA74\uC5D0 \uBCF4\uC774\uB294 \uCE94\uB4E4\uC5D0 \uB9DE\uCDB0 \uAC00\uACA9 \uCD95\uC744 \uB298\uC774\uACE0 \uC904\uC5EC\uC694. \uAC00\uACA9 \uCD95\uC744 \uB04C\uC5B4 \uC9C1\uC811 \uB9DE\uCD94\uBA74 \uAEBC\uC9C0\uACE0, \uAC00\uACA9 \uCD95\uC744 \uB354\uBE14\uD074\uB9AD\uD558\uBA74 \uB2E4\uC2DC \uCF1C\uC838\uC694.",
    levelValuesLabel: "\uAE30\uC900\uC120 \uAC12",
    note: "\uD14D\uC2A4\uD2B8",
    noteText: "\uD14D\uC2A4\uD2B8 \uC785\uB825",
    bold: "\uAD75\uAC8C",
    italic: "\uAE30\uC6B8\uC784",
    noteH: "\uAC00\uB85C \uC704\uCE58",
    noteV: "\uC138\uB85C \uC704\uCE58",
    alignLeft: "\uC67C\uCABD",
    alignCenter: "\uAC00\uC6B4\uB370",
    alignRight: "\uC624\uB978\uCABD",
    alignTop: "\uC704",
    alignMiddle: "\uAC00\uC6B4\uB370",
    alignBottom: "\uC544\uB798",
    textColor: "\uAE00\uC790 \uC0C9",
    coordinates: "\uC88C\uD45C",
    point: "\uC810",
    price: "\uAC00\uACA9",
    time: "\uC2DC\uAC04",
    // intervals
    intervalTicks: "\uD2F1",
    intervalMinutes: "\uBD84",
    intervalHours: "\uC2DC\uAC04",
    intervalDays: "\uC77C",
    moreIntervals: "\uC2DC\uAC04 \uB2E8\uC704 \uB354\uBCF4\uAE30",
    addFavorite: "\uC990\uACA8\uCC3E\uAE30\uC5D0 \uCD94\uAC00",
    removeFavorite: "\uC990\uACA8\uCC3E\uAE30\uC5D0\uC11C \uC81C\uAC70",
    unsupportedInterval: "\uC774 \uC885\uBAA9\uC740 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uB2E8\uC704",
    // search
    catAll: "\uC804\uCCB4",
    catKrStock: "\uAD6D\uB0B4\uC8FC\uC2DD",
    catUsStock: "\uD574\uC678\uC8FC\uC2DD",
    catCrypto: "\uCF54\uC778",
    catFutures: "\uC120\uBB3C",
    recentSearches: "\uCD5C\uADFC \uAC80\uC0C9",
    browse: "\uB458\uB7EC\uBCF4\uAE30",
    allSymbols: "\uC804\uCCB4",
    favorites: "\uC990\uACA8\uCC3E\uAE30",
    exchanges: "\uAC70\uB798\uC18C",
    showAllIn: "{exchange} {n}\uAC1C \uBAA8\uB450 \uBCF4\uAE30 \u203A",
    noFavorites: "\uC990\uACA8\uCC3E\uAE30\uD55C \uC885\uBAA9\uC774 \uC5C6\uC5B4\uC694. \u2606\uB97C \uB20C\uB7EC \uCD94\uAC00\uD574 \uBCF4\uC138\uC694",
    navigate: "\uC774\uB3D9",
    openAction: "\uC5F4\uAE30",
    clearRecent: "\uC804\uCCB4 \uC0AD\uC81C",
    removeRecent: "\uCD5C\uADFC \uAC80\uC0C9\uC5D0\uC11C \uC0AD\uC81C",
    symbols: "\uC885\uBAA9",
    searching: "\uAC80\uC0C9 \uC911",
    searchHint: "\u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD \xB7 Esc \uB2EB\uAE30",
    current: "\uD604\uC7AC",
    layout: "\uD654\uBA74 \uBD84\uD560",
    sync: "\uD654\uBA74 \uBD84\uD560 \uB3D9\uAE30\uD654",
    syncCrosshair: "\uC2ED\uC790\uC120",
    syncTime: "\uC2DC\uAC04 \uBC94\uC704",
    syncSymbol: "\uC885\uBAA9",
    syncInterval: "\uC8FC\uAE30",
    syncIndicators: "\uC9C0\uD45C",
    syncHint: "\uCF1C\uBA74 \uBAA8\uB4E0 \uCE78\uC774 \uAC19\uC774 \uC6C0\uC9C1\uC5EC\uC694",
    syncOff: "\uAEBC\uC9D0",
    maximizePane: "\uC774 \uCE78 \uD06C\uAC8C \uBCF4\uAE30",
    movePane: "\uB04C\uC5B4\uC11C \uCE78 \uC704\uCE58 \uBC14\uAFB8\uAE30",
    restorePane: "\uBD84\uD560 \uD654\uBA74\uC73C\uB85C",
    pane: "\uCE78",
    ranges: "\uAE30\uAC04",
    range1D: "1\uC77C",
    range5D: "5\uC77C",
    range1M: "1\uAC1C\uC6D4",
    range3M: "3\uAC1C\uC6D4",
    range6M: "6\uAC1C\uC6D4",
    rangeYTD: "\uC62C\uD574",
    range1Y: "1\uB144",
    range5Y: "5\uB144",
    rangeAll: "\uC804\uCCB4",
    goToDate: "\uB0A0\uC9DC\uB85C \uC774\uB3D9",
    goToDateMore: "\uB0A0\uC9DC\uB85C \uC774\uB3D9\u2026",
    smoothScroll: "\uBD80\uB4DC\uB7EC\uC6B4 \uC2A4\uD06C\uB864\xB7\uD655\uB300",
    today: "\uC624\uB298",
    prevMonth: "\uC774\uC804 \uB2EC",
    nextMonth: "\uB2E4\uC74C \uB2EC",
    prevYear: "1\uB144 \uC804",
    nextYear: "1\uB144 \uD6C4",
    goTo: "\uC774\uB3D9",
    customInterval: "\uC9C1\uC811 \uCD94\uAC00",
    addInterval: "\uCD94\uAC00",
    removeInterval: "\uC0AD\uC81C",
    unitMinutes: "\uBD84",
    unitHours: "\uC2DC\uAC04",
    unitDays: "\uC77C",
    unitWeeks: "\uC8FC",
    unitMonths: "\uAC1C\uC6D4",
    intervalCustom: "\uC9C1\uC811 \uCD94\uAC00\uD55C \uC8FC\uAE30"
  },
  en: {
    searchSymbol: "Symbol search",
    searchPlaceholder: "Search by name or code",
    noResults: "No results",
    close: "Close",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    scrollBack: "Scroll back",
    scrollForward: "Scroll forward",
    resetView: "Reset",
    toRealtime: "Go to realtime",
    screenshot: "Save screenshot",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    open: "O",
    high: "H",
    low: "L",
    close_: "C",
    volume: "Vol",
    chartType: "Chart type",
    candles: "Candles",
    hollowCandles: "Hollow candles",
    heikinAshi: "Heikin Ashi",
    ohlcBars: "Bars",
    line: "Line",
    stepLine: "Step line",
    baseline: "Baseline",
    area: "Area",
    volumeCandles: "Volume candles",
    footprint: "Volume footprint",
    renko: "Renko",
    kagi: "Kagi",
    lineBreak: "Line break",
    pointFigure: "Point & figure",
    drawingTools: "Drawing tools",
    cursor: "Cursor",
    trendline: "Trend line",
    horizontal: "Horizontal line",
    fibonacci: "Fib retracement",
    removeAll: "Remove all drawings",
    keepDrawing: "Stay in drawing mode",
    cursorModes: "Cursors",
    cursorCross: "Cross",
    cursorDot: "Dot",
    cursorArrow: "Arrow",
    cursorDemo: "Demonstration",
    cursorEraser: "Eraser",
    lockAll: "Lock all drawings",
    unlockAll: "Unlock all drawings",
    hideAll: "Hide all drawings",
    showAll: "Show all drawings",
    favoriteTool: "Add to favorites",
    unfavoriteTool: "Remove from favorites",
    favoritesEmpty: "Star a tool in its list to keep it here.",
    favoritesBarShow: "Show favorites bar",
    favoritesBarHide: "Close favorites bar",
    fontSize: "Text size",
    collapseDrawbar: "Hide drawing tools",
    chartSettings: "Chart settings",
    settingsTheme: "Theme",
    settingsCandles: "Candles",
    settingsUpDown: "Up \xB7 Down",
    settingsDisplay: "Display",
    settingsSymbol: "This symbol",
    settingsGrid: "Grid",
    settingUpColor: "Up color",
    settingDownColor: "Down color",
    followTheme: "Use theme color",
    settingHighLow: "High/low markers",
    settingLastPrice: "Last price line",
    settingVolume: "Volume",
    settingOhlcValues: "OHLC values",
    hintOhlcValues: "The bar's open, high, low, close and volume, at the top left under the symbol's name.",
    ohlcAuto: "Auto (by device)",
    ohlcAlways: "Always",
    ohlcCrosshair: "With the crosshair only",
    ohlcOff: "Hidden",
    settingNavButtons: "Zoom & scroll buttons",
    settingCountdown: "Time to bar close",
    settingExtendedPrice: "Pre / after-market price line",
    settingsScale: "Price scale",
    scaleNormal: "Regular",
    scaleLog: "Log",
    scalePercent: "%",
    scalePercentLong: "Percent",
    scaleIndexed: "Indexed to 100",
    scaleIndexedShort: "100",
    settingsChart: "Chart",
    settingBackground: "Background",
    bgSolid: "Solid",
    bgGradient: "Gradient",
    bgGradientBottom: "Background bottom",
    settingGridColor: "Grid",
    settingPaneBorder: "Pane separators",
    settingCrosshair: "Crosshair",
    settingAxisText: "Axis text",
    settingAxisBg: "Axis background",
    settingUpBody: "Up candles",
    settingDownBody: "Down candles",
    hintUpDownColor: "Used for orders, positions and the last price. Candles use it too unless they have their own color.",
    hintCandleColor: "Only the candles. Orders, positions and the last price keep the up and down colors.",
    settingUpBorder: "Up borders",
    settingDownBorder: "Down borders",
    settingUpWick: "Up wicks",
    settingDownWick: "Down wicks",
    settingVolumeUp: "Up volume",
    settingVolumeDown: "Down volume",
    settingVolumeOpacity: "Opacity",
    settingsTabLook: "Appearance",
    settingsTabMotion: "Animation",
    settingsWatermark: "Watermark",
    settingsPreview: "Preview",
    settingsPreviewHint: "Changes show here right away. Drag or scroll to try them.",
    settingZoomAnimation: "Zoom animation",
    settingScrollInertia: "Scroll inertia",
    settingTouchCrosshairSnap: "Snap touch crosshair to close",
    settingAxisAnimation: "Price axis animation",
    settingPriceAnimation: "Price change animation",
    settingDrawOnLoad: "Draw-in on load",
    settingSymbolWatermark: "Symbol watermark",
    settingReplayWatermark: "Replay watermark",
    hintZoomAnimation: "Wheel zoom eases in instead of jumping.",
    hintScrollInertia: "A mouse drag let go glides on a little. Off: the chart stops where you let go.",
    hintTouchCrosshairSnap: "On a phone, a long press puts the crosshair's price line on the bar's close so your finger doesn't hide it. Off: it follows your finger up and down.",
    hintAxisAnimation: "The price axis slides to its new range as the visible candles change, instead of jumping.",
    hintPriceAnimation: "A new price slides the last candle and the last-price line to it.",
    hintDrawOnLoad: "Candles draw in from the left when a symbol or interval loads.",
    hintSymbolWatermark: "The symbol and interval, faint in the middle of the price pane.",
    settingsSplitLayout: "Layout",
    settingsScope: "Apply to",
    scopeOne: "This chart",
    scopeAll: "All charts",
    hintScopeOne: "Changes apply to the selected chart only.",
    hintScopeAll: "Changes apply to every chart on screen.",
    settingsAxis: "Scale",
    settingsPriceMarks: "Price marks",
    settingsShown: "Shown",
    settingsControl: "Controls",
    settingsSplit: "Change together",
    splitSyncCrosshair: "Crosshair on every chart",
    hintSplitSyncCrosshair: "Hovering one chart shows a line at the same time on the others.",
    splitSyncSymbol: "Symbol on every chart",
    hintSplitSyncSymbol: "Changing one chart\u2019s symbol changes the others\u2019 too.",
    splitSyncInterval: "Interval on every chart",
    hintSplitSyncInterval: "Changing one chart\u2019s interval changes the others\u2019 too.",
    settingsTimeLink: "Time link",
    settingsTimeLinkHelp: "What these do",
    hintTimeLink: "Whether the other charts show the same moment when you click a candle or move a chart. Each keeps its own interval and zoom.",
    timeLinkOff: "Off",
    timeLinkMark: "Mark",
    timeLinkJump: "Jump on click",
    timeLinkFollow: "Move together",
    hintTimeLinkOff: "Each chart moves on its own.",
    hintTimeLinkMark: "A clicked candle\u2019s time gets a dashed line on every chart. Nothing moves.",
    hintTimeLinkJump: "Clicking a candle takes the other charts to its time.",
    hintTimeLinkFollow: "Moving one chart moves the others to the same time.",
    hintReplayWatermark: '"Replay", faint in the price pane while a replay runs.',
    undo: "Undo",
    tools: "Tools",
    horizontalAt: "Horizontal line at {price}",
    atThisPrice: "At this price\u2026",
    resetChart: "Reset chart",
    chartSettingsMore: "Chart settings\u2026",
    redo: "Redo",
    compare: "Compare",
    compareSymbol: "Add symbol to compare",
    removeCompare: "Remove comparison",
    replay: "Replay",
    replayPick: "Click the bar to start from",
    replayPlay: "Play",
    replayPause: "Pause",
    replayStep: "Step forward",
    replayExit: "Exit replay",
    replaySpeed: "Speed",
    replayRestart: "Pick a new start bar",
    replayDate: "Select date",
    replayRandom: "Random bar",
    replayDateTitle: "Replay start date",
    replayStartHere: "Start here",
    replayPlayRange: "Play this range",
    replayRangePick: "Tap the day to start from",
    replayRangeFrom: "From {start}",
    replayRangeSpan: "{start} \u2013 {end}",
    replayRangeDays: "{n} days",
    replayUnsupported: "Replay isn't available for this chart type",
    replayShortcutPlay: "Shift+\u2193",
    replayShortcutStep: "Shift+\u2192",
    replayDone: "Reached the end",
    searchIndicators: "Search indicators",
    moreTools: "More tools",
    settingGridH: "Horizontal grid",
    settingGridV: "Vertical grid",
    settingSessionBreaks: "Session open \xB7 close lines",
    settingSessionBreaksHint: "Dashed vertical lines where each session opens and closes, on intraday intervals",
    settingSessionShade: "Extended-hours shading",
    settingSessionShadeHint: "On intraday intervals, a shaded background behind pre-market and after-hours bars",
    settingSessionOpenColor: "Session open line",
    settingSessionCloseColor: "Session close line",
    settingSessionCloseDate: "Date under the close line",
    resetDefaults: "Reset",
    done: "Done",
    expandDrawbar: "Show drawing tools",
    magnet: "Magnet (snap to OHLC)",
    magnetModes: "Magnet strength",
    magnetWeak: "Weak magnet",
    magnetWeakSub: "Snaps only near an open, high, low or close",
    magnetStrong: "Strong magnet",
    magnetStrongSub: "Always snaps to the nearest open, high, low or close",
    palette: "Pick a color",
    paletteCustom: "Custom\u2026",
    paletteRecent: "Recent",
    resetDrawingLook: "Back to the default look",
    remove: "Remove",
    color: "Color",
    customColor: "Other color",
    partColors: "Part colors",
    resetColors: "Reset colors",
    templates: "Templates",
    levels: "Levels",
    drawingOrder: "Order",
    bringToFront: "Bring to front",
    bringForward: "Bring forward",
    sendBackward: "Send backward",
    sendToBack: "Send to back",
    drawingOptions: "Settings",
    resetOptions: "Default settings",
    levelShown: "Show level",
    levelValue: "Level value",
    levelColor: "Level color",
    levelText: "Text",
    removeLevel: "Remove level",
    addLevel: "Add level",
    resetLevels: "Default levels",
    saveTemplate: "Save this look as a template",
    templateName: "Template name",
    noTemplates: "No templates for this tool yet",
    deleteTemplate: "Delete template",
    lineWidth: "Line width",
    lineStyle: "Line style",
    lineSolid: "Solid",
    lineDashed: "Dashed",
    lineDotted: "Dotted",
    drawingText: "Text",
    textPlaceholder: "Type text",
    lock: "Lock",
    unlock: "Unlock",
    duplicate: "Duplicate",
    copyDrawing: "Copy",
    pasteDrawing: "Paste",
    moreActions: "More",
    moveBar: "Drag to move (double-click to reset)",
    indicators: "Indicators",
    addIndicator: "Add indicator",
    indicatorSettings: "Indicator settings",
    removeIndicator: "Remove indicator",
    addIndicatorOn: "Add indicator on this",
    onIndicatorSection: "Drawn on {name}",
    moveIndicatorUp: "Move up",
    moveIndicatorDown: "Move down",
    moveToChart: "Move onto the chart",
    moveToPane: "Move to its own pane",
    placement: "Place",
    placementMain: "On the chart",
    placementPane: "Own pane",
    scaleLabel: "Scale",
    scalePrice: "Price scale",
    scaleOwn: "Own scale (hidden)",
    scaleLeft: "Own scale (on the left)",
    textEditHint: "Enter to save \xB7 Shift+Enter for a new line \xB7 Esc to cancel",
    hideVolume: "Hide volume",
    volumeSettings: "Volume settings",
    volumeMa: "Moving average",
    volumeMaNone: "Draws the average volume as a line over the volume bars.",
    addVolumeMa: "Add moving average",
    volumeDesc: "How much traded in each bar (pane under the price)",
    apply: "Apply",
    cancel: "Cancel",
    numbersHint: "Comma separated (e.g. 5, 20, 60)",
    show: "Show",
    hide: "Hide",
    collapse: "Collapse indicators",
    expand: "Expand indicators",
    indicatorCount: "Indicators",
    addPeriod: "Add period",
    removePeriod: "Remove period",
    period: "Period",
    source: "Source",
    inputs: "Inputs",
    style: "Style",
    tabInputs: "Inputs",
    tabStyle: "Style",
    tabVisibility: "Visibility",
    calculation: "Calculation",
    timeframe: "Timeframe",
    timeframeChart: "Chart",
    waitClose: "Wait for timeframe closes",
    timeframeHint: "Computed on bars of the chosen interval. Waiting for closes draws only finished bars, so what is drawn never changes.",
    plotType: "Plot type",
    kindLine: "Line",
    kindStep: "Step line",
    kindArea: "Area",
    kindHistogram: "Histogram",
    kindColumns: "Columns",
    kindCircles: "Circles",
    kindCross: "Cross",
    indLevels: "Levels",
    fillBand: "Background",
    fillBandUp: "Up fill",
    fillBandDown: "Down fill",
    outputValues: "Output values",
    precision: "Precision",
    precisionDefault: "Default",
    axisLabels: "Labels on price scale",
    statusValues: "Values in status line",
    inputValues: "Input values",
    statusInputs: "Inputs in status line",
    visibilityHint: "Shown only on charts of the checked units; narrow a range to show it only on those intervals (e.g. minutes 1\u201315).",
    visSeconds: "Seconds",
    visMinutes: "Minutes",
    visHours: "Hours",
    visDays: "Days",
    visWeeks: "Weeks",
    visMonths: "Months",
    rangeFrom: "from",
    rangeTo: "to",
    defaults: "Defaults",
    resetIndicator: "Reset settings",
    saveDefaults: "Save as default",
    forgetDefaults: "Forget saved default",
    ok: "Ok",
    moreToolsUp: "More tools above",
    moreToolsDown: "More tools below",
    lockView: "Lock chart",
    paneAutoScale: "Auto-fit this pane",
    maximizeLowerPane: "Full screen this pane",
    restoreLowerPane: "Exit pane full screen",
    unlockView: "Unlock chart",
    hideNavButtons: "Hide zoom & scroll buttons",
    lockRatio: "Lock price to bar ratio",
    invertScale: "Invert scale",
    settingAutoScale: "Auto (fit to screen)",
    hintAutoScale: "The price axis stretches to fit the candles on screen. Dragging the axis turns it off; double-click the axis to turn it back on.",
    levelValuesLabel: "Level values",
    note: "Text",
    noteText: "Type text",
    bold: "Bold",
    italic: "Italic",
    noteH: "Horizontal",
    noteV: "Vertical",
    alignLeft: "Left",
    alignCenter: "Center",
    alignRight: "Right",
    alignTop: "Top",
    alignMiddle: "Middle",
    alignBottom: "Bottom",
    textColor: "Text color",
    coordinates: "Coordinates",
    point: "Point",
    price: "Price",
    time: "Time",
    intervalTicks: "Ticks",
    intervalMinutes: "Minutes",
    intervalHours: "Hours",
    intervalDays: "Days",
    moreIntervals: "More intervals",
    addFavorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    unsupportedInterval: "Not available for this symbol",
    catAll: "All",
    catKrStock: "KR stocks",
    catUsStock: "Global stocks",
    catCrypto: "Crypto",
    catFutures: "Futures",
    recentSearches: "Recent",
    browse: "Browse",
    allSymbols: "All",
    favorites: "Favorites",
    exchanges: "Exchanges",
    showAllIn: "All {n} on {exchange} \u203A",
    noFavorites: "No favorites yet \u2014 tap \u2606 to add one",
    navigate: "navigate",
    openAction: "open",
    clearRecent: "Clear",
    removeRecent: "Remove from recent",
    symbols: "Symbols",
    searching: "Searching",
    searchHint: "\u2191\u2193 navigate \xB7 Enter select \xB7 Esc close",
    current: "Current",
    layout: "Layout",
    sync: "Split sync",
    syncCrosshair: "Crosshair",
    syncTime: "Time range",
    syncSymbol: "Symbol",
    syncInterval: "Interval",
    syncIndicators: "Indicators",
    syncHint: "Linked panes move together",
    syncOff: "Off",
    maximizePane: "Maximize pane",
    movePane: "Drag to swap panes",
    restorePane: "Back to split view",
    pane: "Pane",
    ranges: "Range",
    range1D: "1D",
    range5D: "5D",
    range1M: "1M",
    range3M: "3M",
    range6M: "6M",
    rangeYTD: "YTD",
    range1Y: "1Y",
    range5Y: "5Y",
    rangeAll: "All",
    goToDate: "Go to date",
    goToDateMore: "Go to date\u2026",
    smoothScroll: "Smooth scroll & zoom",
    today: "Today",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    prevYear: "A year back",
    nextYear: "A year ahead",
    goTo: "Go",
    customInterval: "Add custom",
    addInterval: "Add",
    removeInterval: "Remove",
    unitMinutes: "minutes",
    unitHours: "hours",
    unitDays: "days",
    unitWeeks: "weeks",
    unitMonths: "months",
    intervalCustom: "Custom intervals"
  }
};
var merged = /* @__PURE__ */ new WeakMap();
var builtin = (locale) => /^ko\b/i.test(locale) ? STRINGS.ko : STRINGS.en;
function stringsOf(s3) {
  if (!s3.strings) return builtin(s3.locale);
  let byLocale = merged.get(s3.strings);
  if (!byLocale) merged.set(s3.strings, byLocale = {});
  return byLocale[s3.locale] ??= { ...builtin(s3.locale), ...s3.strings };
}

// ../../node_modules/.pnpm/preact@11.3.0/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f3 = /* @__PURE__ */ Symbol.for("pv");
var o3 = 0;
function a3(t3, e3, n2, u3, a4, i3) {
  e3 || (e3 = {});
  var c3, l3, p3 = e3;
  if ("ref" in p3 && "function" != typeof t3) for (l3 in p3 = {}, e3) "ref" == l3 ? c3 = e3[l3] : p3[l3] = e3[l3];
  var s3 = { type: t3, props: p3, key: n2, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
  return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
}

// src/components/interval-visibility.tsx
var INTERVAL_UNITS = [
  { unit: "seconds", max: 59, label: (t3) => t3.visSeconds },
  { unit: "minutes", max: 59, label: (t3) => t3.visMinutes },
  { unit: "hours", max: 24, label: (t3) => t3.visHours },
  { unit: "days", max: 366, label: (t3) => t3.visDays },
  { unit: "weeks", max: 52, label: (t3) => t3.visWeeks },
  { unit: "months", max: 12, label: (t3) => t3.visMonths }
];
function cleanIntervals(v3) {
  if (!v3) return void 0;
  const out = {};
  for (const { unit, max } of INTERVAL_UNITS) {
    const rule = v3[unit];
    if (rule === void 0) continue;
    if (rule === false) out[unit] = false;
    else {
      const lo = Math.max(1, Math.min(max, Math.round(rule[0]) || 1));
      const hi = Math.max(lo, Math.min(max, Math.round(rule[1]) || max));
      if (lo !== 1 || hi !== max) out[unit] = [lo, hi];
    }
  }
  return Object.keys(out).length ? out : void 0;
}
function IntervalVisibilityEditor({ t: t3, value, onChange }) {
  const v3 = value ?? {};
  const set = (unit, rule) => {
    const next = { ...v3 };
    if (rule === void 0) delete next[unit];
    else next[unit] = rule;
    onChange(next);
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-rows fnc-vis", children: INTERVAL_UNITS.map(({ unit, max, label }) => {
    const rule = v3[unit];
    const on = rule !== false;
    const [lo, hi] = Array.isArray(rule) ? rule : [1, max];
    return /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("label", { class: "fnc-vis-unit", children: [
        /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: on, onChange: (e3) => set(unit, e3.currentTarget.checked ? void 0 : false) }),
        label(t3)
      ] }),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-input-num",
          inputMode: "numeric",
          value: String(lo),
          disabled: !on,
          "aria-label": `${label(t3)} ${t3.rangeFrom}`,
          onChange: (e3) => set(unit, [Number(e3.currentTarget.value) || 1, hi])
        }
      ),
      /* @__PURE__ */ a3("span", { class: "fnc-vis-dash", children: "\u2013" }),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-input-num",
          inputMode: "numeric",
          value: String(hi),
          disabled: !on,
          "aria-label": `${label(t3)} ${t3.rangeTo}`,
          onChange: (e3) => set(unit, [lo, Number(e3.currentTarget.value) || max])
        }
      )
    ] });
  }) });
}

// src/shell.ts


// src/storage.ts
function createStorage(prefix) {
  const memory = /* @__PURE__ */ new Map();
  const ls = (() => {
    try {
      return prefix && typeof localStorage !== "undefined" ? localStorage : null;
    } catch {
      return null;
    }
  })();
  const full = (key) => `${prefix}:${key}`;
  return {
    get(key, fallback) {
      try {
        const raw = ls ? ls.getItem(full(key)) : memory.get(key) ?? null;
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      try {
        if (ls) ls.setItem(full(key), raw);
        else memory.set(key, raw);
      } catch {
        memory.set(key, raw);
      }
    }
  };
}

// src/styles.ts
var CSS = (
  /* css */
  `
.fnc-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font-family: var(--fnc-font);
  font-size: 14px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.fnc-root *, .fnc-root *::before, .fnc-root *::after { box-sizing: border-box; }
.fnc-root.fnc-pseudo-fullscreen { position: fixed; inset: 0; z-index: 2147483000; }
:where(.fnc-root) button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  margin: 0;
  padding: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.fnc-root button:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; }

/* \u2500\u2500 Toolbar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 48px;
  padding: 0 8px;
  border-bottom: 1px solid var(--fnc-border);
  flex: none;
}
.fnc-symbol {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  max-width: 220px;
  padding: 0 10px 0 8px;
  border-radius: var(--fnc-radius);
  font-weight: 700;
  font-size: 15px;
  /* The symbol gives way first when the toolbar is tight: its name truncates, never overlaps. */
  flex: 0 1 auto;
  min-width: 36px;
  overflow: hidden;
}
.fnc-symbol .fnc-icon { color: var(--fnc-text-2); display: flex; }
.fnc-symbol-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-symbol:not(:disabled):hover, .fnc-btn:hover, .fnc-chip:hover { background: var(--fnc-surface); }
.fnc-symbol:disabled { cursor: default; }
.fnc-sep { width: 1px; height: 20px; background: var(--fnc-border); margin: 0 4px; flex: none; }
.fnc-intervals {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  min-width: 0;
}
.fnc-intervals::-webkit-scrollbar { display: none; }
.fnc-chip {
  height: 32px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
  flex: none;
}
.fnc-chip[aria-pressed='true'] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-spacer { flex: 1; min-width: 8px; }
.fnc-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
  flex: none;
}
.fnc-btn:hover { color: var(--fnc-text); }
.fnc-btn[aria-pressed='true'] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-btn:disabled { opacity: 0.35; cursor: default; background: none; }
.fnc-btn-wide { width: auto; gap: 2px; padding: 0 6px 0 8px; }
.fnc-btn-drawbar { display: none; }
.fnc-btn-label { font-size: 13px; font-weight: 600; gap: 4px; padding: 0 10px 0 8px; }

.fnc-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 50%;
  object-fit: cover;
  font-weight: 700;
  line-height: 1;
  background: var(--fnc-surface);
}

/* \u2500\u2500 Menus \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-menu-wrap { position: relative; flex: none; }
.fnc-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  min-width: 140px;
  padding: 6px;
  border-radius: 12px;
  background: var(--fnc-bg);
  box-shadow: 0 8px 28px rgb(0 0 0 / 0.16), 0 0 0 1px var(--fnc-border);
}
.fnc-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 14px;
  color: var(--fnc-text-2);
  text-align: left;
}
.fnc-menu-item:hover, .fnc-menu-item[aria-checked='true'] { background: var(--fnc-surface); color: var(--fnc-text); }

/* \u2500\u2500 Chart body & overlays \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-body { position: relative; display: flex; flex: 1; min-height: 0; }
.fnc-main { position: relative; display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.fnc-stage { position: relative; flex: 1; min-width: 0; min-height: 0; }
.fnc-slot-bottom { flex: none; min-width: 0; }
.fnc-chart-host, .fnc-overlay { position: absolute; inset: 0; }

/* \u2500\u2500 Drawing tool bar (left) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* Folding (desktop): the bar's column narrows to the tab while the bar slides out to the left, and
   back \u2014 the chart widens and narrows along with it instead of jumping. The column says it's folded
   (data-collapsed, set by DrawingToolbar); the bar sits in it absolutely so it can slide. */
.fnc-drawbar-host { position: relative; flex: none; display: flex; width: 48px; }
/* Only once it's on screen: a bar folded last time opens the page folded, without sliding shut. */
.fnc-drawbar-host[data-fold-ready] { transition: width 0.24s cubic-bezier(0.22, 0.61, 0.36, 1); }
.fnc-drawbar-host[data-collapsed='true'] { width: 16px; }
.fnc-drawbar-host > .fnc-drawbar { position: absolute; top: 0; bottom: 0; left: 0; }
.fnc-drawbar-host[data-fold-ready] > .fnc-drawbar { transition: transform 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.2s ease, visibility 0s; }
.fnc-drawbar {
  /* Above the plot, so a tool list tab (it sticks out over the chart) can be clicked. */
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 48px;
  padding: 8px 0;
  border-right: 1px solid var(--fnc-border);
  background: var(--fnc-bg);
}
.fnc-hsep { width: 20px; height: 1px; background: var(--fnc-border); margin: 4px 0; flex: none; }
/* Too short for every tool (DrawingToolbar sets data-fit): closer buttons, then scrolling. */
.fnc-drawbar[data-fit] { gap: 2px; padding: 4px 0; }
.fnc-drawbar[data-fit] .fnc-btn { width: 32px; height: 32px; }
.fnc-drawbar[data-fit] .fnc-hsep { margin: 2px 0; }
.fnc-drawbar[data-fit='scroll'] { overflow-y: auto; scrollbar-width: none; }
.fnc-drawbar[data-fit='scroll']::-webkit-scrollbar { display: none; }
/* More tools that way: a strip stuck to the bar's top / bottom edge, fading the tools under it. */
.fnc-drawbar-more {
  position: sticky;
  z-index: 1;
  flex: none;
  display: grid;
  place-items: center;
  width: 100%;
  height: 24px;
  margin: -4px 0;
  color: var(--fnc-text-2);
  background: var(--fnc-bg);
}
.fnc-drawbar-more.is-up { top: -4px; box-shadow: 0 6px 8px -4px var(--fnc-bg); }
.fnc-drawbar-more.is-down { bottom: -4px; box-shadow: 0 -6px 8px -4px var(--fnc-bg); }
.fnc-drawbar-more:hover { color: var(--fnc-text); }

/* Selected drawing: floating color/delete bar */
.fnc-selbar {
  position: absolute;
  top: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 4px 4px 10px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  pointer-events: auto;
}
.fnc-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex: none;
}
.fnc-swatch[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--fnc-bg), 0 0 0 4px var(--fnc-text-2); }
.fnc-selbar .fnc-btn { width: 32px; height: 32px; }
.fnc-selbar { padding-left: 4px; }
.fnc-selbar-grip { cursor: grab; touch-action: none; }
.fnc-selbar-grip:active { cursor: grabbing; }
.fnc-swatch-add { position: relative; display: grid; place-items: center; box-sizing: border-box; overflow: hidden; border: 1px dashed var(--fnc-text-2); color: var(--fnc-text-2); cursor: pointer; }
.fnc-swatch-add svg { display: block; }
.fnc-swatch-add input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.fnc-selbar-menu { position: relative; }
.fnc-selbar-pop { top: calc(100% + 6px); left: 50%; transform: translateX(-50%); min-width: 110px; }
.fnc-selbar-pop .fnc-menu-item { gap: 10px; }
.fnc-part-menu { min-width: 150px; max-height: 320px; overflow-y: auto; }
.fnc-part { position: relative; cursor: pointer; }
.fnc-part .fnc-swatch { width: 14px; height: 14px; box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-part input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.fnc-part-reset { margin-top: 4px; border-top: 1px solid var(--fnc-border); color: var(--fnc-text-2); }
.fnc-selbar-text { width: 150px; height: 28px; padding: 0 8px; border: 1px solid var(--fnc-border); border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text); font: inherit; font-size: 13px; outline: none; }
.fnc-selbar-text:focus { border-color: var(--fnc-text-2); }
.fnc-text-edit { position: absolute; z-index: 30; display: flex; flex-direction: column; gap: 4px; pointer-events: auto; }
.fnc-text-edit textarea { width: 100%; min-height: 32px; padding: 6px 8px; border: 1px solid var(--fnc-text-2); border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text); font: inherit; font-size: 13px; line-height: 20px; resize: none; outline: none; box-shadow: var(--fnc-shadow, 0 6px 20px rgba(0,0,0,.25)); }
.fnc-text-edit small { color: var(--fnc-text-3, var(--fnc-text-2)); font-size: 11px; white-space: nowrap; text-shadow: 0 0 3px var(--fnc-bg, transparent); }
.fnc-overlay { pointer-events: none; }
.fnc-overlay button { pointer-events: auto; }

.fnc-legend {
  position: absolute;
  left: 12px;
  top: 8px;
  right: 80px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: var(--fnc-text-2);
  font-variant-numeric: tabular-nums;
}
.fnc-legend-title { display: flex; align-items: center; gap: 6px; font-size: 13px; }
.fnc-legend-title b { color: var(--fnc-text); font-weight: 700; }
.fnc-legend-delay { padding: 0 6px; border: 1px solid var(--fnc-border); border-radius: 5px; font-size: 11px; font-weight: 600; line-height: 16px; white-space: nowrap; }
.fnc-legend-values { display: flex; flex-wrap: wrap; gap: 0 10px; }
.fnc-legend-values b { font-weight: 600; }
/* legendValues: 'crosshair' \u2014 over the chart while it shows, so it gets a backing. */
.fnc-legend-values-float {
  width: fit-content;
  margin-left: -4px;
  padding: 0 4px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--fnc-bg) 88%, transparent);
}
/* \u2026and the indicator rows' values with it: each row gets the same backing while they show. */
.fnc-legend.is-tracking .fnc-ind {
  width: fit-content;
  margin-left: -4px;
  padding: 0 4px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--fnc-bg) 88%, transparent);
}
/* Indicator legend rows */
.fnc-ind {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 8px;
  min-height: 20px;
  pointer-events: auto;
  width: fit-content;
  max-width: 100%;
  border-radius: 6px;
}
.fnc-ind-title { color: var(--fnc-text-2); }
.fnc-volume-ma { color: var(--fnc-text-2); white-space: nowrap; }
.fnc-volume-ma b { font-weight: 600; }
.fnc-ind-hidden .fnc-ind-title { opacity: 0.5; text-decoration: line-through; }
.fnc-ind-eye { margin-left: -4px; }
.fnc-ind-hidden .fnc-ind-eye { color: var(--fnc-text-2); opacity: 0.7; }
.fnc-ind-collapse, .fnc-ind-handle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  height: 20px;
  margin-top: 2px;
  border-radius: 6px;
  color: var(--fnc-text-2);
  pointer-events: auto;
}
.fnc-ind-collapse { width: 24px; margin-left: -4px; }
.fnc-ind-collapse:hover, .fnc-ind-handle:hover { background: var(--fnc-surface); color: var(--fnc-text); }
/* Collapsed: a small horizontal bar centered in a comfortable tap target. */
.fnc-ind-handle { width: 40px; margin-left: -6px; }
.fnc-ind-handle span { width: 24px; height: 4px; border-radius: 2px; background: currentColor; opacity: 0.55; }
.fnc-ind-handle:hover span { opacity: 0.9; }
.fnc-ind b { font-weight: 600; }
/* \uCC28\uD2B8 \uC704 \uCEE8\uD2B8\uB864: small, in the row's text size. */
.fnc-ind-controls { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.fnc-ind-toggle, .fnc-ind-select, .fnc-ind-step {
  height: 20px;
  border: 1px solid var(--fnc-border);
  border-radius: 6px;
  background: var(--fnc-bg);
  color: var(--fnc-text-2);
  font: inherit;
  font-size: 11.5px;
}
.fnc-ind-toggle { padding: 0 7px; cursor: pointer; }
.fnc-ind-toggle:hover, .fnc-ind-select:hover, .fnc-ind-step button:hover { color: var(--fnc-text); }
.fnc-ind-toggle[aria-pressed='true'] { border-color: var(--fnc-accent); background: color-mix(in srgb, var(--fnc-accent) 14%, transparent); color: var(--fnc-accent); }
.fnc-ind-select { padding: 0 2px 0 5px; cursor: pointer; }
.fnc-ind-step { display: inline-flex; align-items: center; }
.fnc-ind-step button { width: 18px; height: 18px; border: 0; background: none; color: var(--fnc-text-2); font: inherit; cursor: pointer; }
.fnc-ind-step button:disabled { opacity: 0.35; cursor: default; }
.fnc-ind-step b { min-width: 22px; color: var(--fnc-text); text-align: center; font-variant-numeric: tabular-nums; }
.fnc-ind-actions { display: inline-flex; gap: 2px; opacity: 0; transition: opacity 0.12s; }
.fnc-ind:hover .fnc-ind-actions, .fnc-ind:focus-within .fnc-ind-actions { opacity: 1; }
.fnc-ind-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  color: var(--fnc-text-2);
}
.fnc-ind-btn:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-ind { cursor: pointer; }
.fnc-ind:hover .fnc-ind-title { color: var(--fnc-text); }
/* Selected by a click on its line (Chart.selectedIndicator): a ring around the row, its buttons out. */
.fnc-ind.is-selected { background: color-mix(in srgb, var(--fnc-bg) 88%, transparent); box-shadow: 0 0 0 1px color-mix(in srgb, var(--fnc-accent) 55%, transparent); padding-right: 2px; }
.fnc-ind.is-selected .fnc-ind-title { color: var(--fnc-text); }
.fnc-ind.is-selected .fnc-ind-actions { opacity: 1; }
/* Touch (no hover): the row's buttons come out when the row is tapped (useRowTouch); a long press
   opens its settings. No text selection or callout from that press. */
@media (hover: none) {
  .fnc-ind-actions { display: none; }
  .fnc-ind.is-touched .fnc-ind-actions, .fnc-ind.is-selected .fnc-ind-actions { display: inline-flex; opacity: 1; }
  .fnc-ind.is-touched { background: color-mix(in srgb, var(--fnc-bg) 88%, transparent); box-shadow: 0 0 0 1px var(--fnc-border); padding-right: 2px; }
  .fnc-ind { -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
}
.fnc-pane-legend { right: auto; }

/* \u2500\u2500 Thin, quiet scrollbars for every scroll area in the widget \u2500\u2500 */
.fnc-root .fnc-scroll, .fnc-root .fnc-menu, .fnc-root .fnc-dialog form {
  scrollbar-width: thin;
  scrollbar-color: var(--fnc-border) transparent;
}
.fnc-root ::-webkit-scrollbar { width: 10px; height: 10px; }
.fnc-root ::-webkit-scrollbar-track { background: transparent; }
.fnc-root ::-webkit-scrollbar-thumb {
  background: var(--fnc-border);
  border-radius: 10px;
  border: 3px solid transparent;
  background-clip: padding-box;
}
.fnc-root ::-webkit-scrollbar-thumb:hover { background-color: var(--fnc-text-2); }

/* \u2500\u2500 Interval picker \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-interval-picker { position: relative; display: flex; align-items: center; min-width: 0; }
.fnc-interval-trigger { gap: 2px; padding: 0 6px; }
.fnc-interval-current { display: none; font-size: 13px; color: var(--fnc-text); }
.fnc-chip:disabled { opacity: 0.35; cursor: default; background: none; }
.fnc-interval-menu {
  width: 208px;
  max-height: min(440px, 70vh);
  overflow-y: auto;
  gap: 0;
}
.fnc-menu-group + .fnc-menu-group { border-top: 1px solid var(--fnc-border); margin-top: 4px; padding-top: 4px; }
.fnc-menu-title { padding: 8px 10px 4px; font-size: 11px; font-weight: 700; color: var(--fnc-text-2); letter-spacing: 0.02em; }
.fnc-menu-row { display: flex; align-items: center; border-radius: var(--fnc-radius); }
.fnc-menu-row:hover { background: var(--fnc-surface); }
.fnc-menu-row .fnc-menu-item { flex: 1; background: none; }
.fnc-menu-row .fnc-menu-item[aria-checked='true'] { color: var(--fnc-accent); font-weight: 700; }
.fnc-menu-item:disabled { opacity: 0.35; cursor: default; }
.fnc-star {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex: none;
  color: var(--fnc-text-2);
  opacity: 0;
  transition: opacity 0.12s, color 0.12s;
}
.fnc-menu-row:hover .fnc-star, .fnc-star:focus-visible { opacity: 1; }
.fnc-star:hover { color: #FF9F0A; }
.fnc-menu-row.is-favorite .fnc-star { opacity: 1; color: #FF9F0A; }
@media (hover: none) { .fnc-star { opacity: 0.5; } }
/* A star under the pointer shows lit (filled, in its on color): what a click does. Pointer screens
   only \u2014 on a touch screen hover stays after a tap and would show a star just turned off as on. */
@media (hover: hover) {
  .fnc-star[aria-pressed]:hover svg, .fnc-sr-star:hover svg, .fnc-tool-fav:hover svg { fill: currentColor; }
}

/* \uC9C1\uC811 \uCD94\uAC00: the interval menu's last part \u2014 a number, its unit, \uCD94\uAC00. */
.fnc-interval-remove:hover { color: var(--fnc-down, #f04452); }
.fnc-menu-row.is-favorite .fnc-interval-remove { color: var(--fnc-text-2); }
.fnc-interval-add { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; padding: 2px 6px 6px; border-top: 1px solid var(--fnc-border); }
.fnc-interval-add .fnc-menu-title { padding: 6px 4px 0; }
.fnc-interval-add-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.fnc-interval-add .fnc-input { flex: 0 0 64px; height: 32px; padding: 0 8px; font-size: 13px; }
.fnc-interval-add-go { flex: 1; height: 32px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-size: 13px; font-weight: 700; }
.fnc-interval-units { order: 3; display: flex; flex: 1 1 100%; flex-wrap: wrap; gap: 4px; }
.fnc-interval-units button { height: 28px; padding: 0 9px; border: 1px solid var(--fnc-border); border-radius: 7px; background: transparent; color: var(--fnc-text-2); font-size: 12px; cursor: pointer; }
.fnc-interval-units button.is-on { border-color: var(--fnc-text); color: var(--fnc-text); font-weight: 700; }

/* Interval buttons keep their width; host content in the toolbar slot shrinks first. */
.fnc-interval-picker { flex: none; }

/* \u2500\u2500 Slots: host-app UI inside the widget (collapse when empty) \u2500\u2500 */
.fnc-slot:empty { display: none; }
.fnc-slot-host { display: flex; align-self: stretch; min-width: 0; flex: 0 1 auto; }
/* Buttons next to the gear keep their size (they'd otherwise slide under it on phones). */
.fnc-slot-host-fixed { flex: none; }
.fnc-slot-toolbar { position: relative; display: flex; align-items: center; min-width: 0; padding-left: 9px; margin-left: 4px; }
.fnc-slot-toolbar::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 1px;
  height: 20px;
  margin-top: -10px;
  background: var(--fnc-border);
}
.fnc-slot-below-toolbar, .fnc-slot-footer { flex: none; min-width: 0; }
.fnc-slot-toolbar-end { display: flex; align-items: center; gap: 2px; flex: none; }

/* \u2500\u2500 Drawing bar fold (desktop) \u2500\u2500 */
.fnc-drawbar .fnc-spacer { flex: 1; min-height: 8px; }
.fnc-drawbar[data-collapsed='true'] {
  transform: translateX(-100%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.fnc-drawbar-host[data-fold-ready] > .fnc-drawbar[data-collapsed='true'] { transition: transform 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.2s ease, visibility 0s 0.24s; }
.fnc-drawbar-tab {
  position: absolute;
  top: 50%;
  left: 0;
  margin-top: -28px;
  animation: fnc-tab-in 0.2s ease 0.1s both;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 56px;
  border: 1px solid var(--fnc-border);
  border-left: 0;
  border-radius: 0 8px 8px 0;
  color: var(--fnc-text-2);
  background: var(--fnc-bg);
}
.fnc-drawbar-tab:hover { color: var(--fnc-text); background: var(--fnc-surface); }
@keyframes fnc-tab-in { from { opacity: 0; transform: translateX(-6px); } }
@media (prefers-reduced-motion: reduce) {
  .fnc-drawbar-host[data-fold-ready], .fnc-drawbar-host[data-fold-ready] > .fnc-drawbar, .fnc-drawbar-host[data-fold-ready] > .fnc-drawbar[data-collapsed='true'] { transition: none; }
  .fnc-drawbar-tab { animation: none; }
}

/* \u2500\u2500 Symbol search \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-dialog.fnc-search-dialog { width: min(880px, calc(100% - 32px)); height: min(640px, 100%); max-height: none; }
.fnc-sr-body { display: flex; flex: 1; min-height: 0; }
.fnc-sr-side {
  width: 196px;
  flex: none;
  padding: 8px;
  border-right: 1px solid var(--fnc-border);
  overflow-y: auto;
}
.fnc-sr-side-title { padding: 12px 10px 6px; font-size: 12px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-sr-side-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--fnc-radius);
  font-size: 14px;
  color: var(--fnc-text);
  text-align: left;
}
.fnc-sr-side-item span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-side-item em { font-style: normal; font-size: 12px; color: var(--fnc-text-2); }
.fnc-sr-side-logo { flex: none; width: 18px; height: 18px; border-radius: 5px; object-fit: cover; background: var(--fnc-surface); }
.fnc-sr-spark-slot { display: inline-flex; flex: none; width: 72px; height: 24px; }
.fnc-sr-more { display: block; width: calc(100% - 16px); margin: 2px 8px 8px; padding: 8px 12px; border-radius: var(--fnc-radius); background: var(--fnc-surface); color: var(--fnc-text-2); font-size: 13px; font-weight: 600; text-align: left; }
.fnc-sr-more:hover { color: var(--fnc-text); }
.fnc-sr-end { height: 1px; }
.fnc-sr-side-item:hover { background: var(--fnc-surface); }
.fnc-sr-side-item[aria-pressed='true'] { background: var(--fnc-surface); font-weight: 700; }
.fnc-chip-token {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  height: 28px;
  padding: 0 4px 0 10px;
  border: 1px solid var(--fnc-border);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--fnc-text);
}
.fnc-chip-token button { display: flex; color: var(--fnc-text-2); }
.fnc-chip-token button:hover { color: var(--fnc-text); }
.fnc-kbd {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--fnc-border);
  border-radius: 6px;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  color: var(--fnc-text-2);
  background: var(--fnc-surface);
}
.fnc-sr-star {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex: none;
  margin-right: -4px;
  color: var(--fnc-text-2);
  opacity: 0.45;
  border-radius: 6px;
}
.fnc-sr-star:hover { opacity: 1; color: #ff9f0a; }
.fnc-sr-star.is-on { opacity: 1; color: #ff9f0a; }
.fnc-sr-spark { flex: none; }
.fnc-sr-quote { display: flex; flex-direction: column; align-items: flex-end; flex: none; min-width: 84px; line-height: 1.25; font-variant-numeric: tabular-nums; }
.fnc-sr-quote b { font-size: 14px; font-weight: 700; }
.fnc-sr-quote span { font-size: 12px; font-weight: 600; }
.fnc-search mark { background: none; color: var(--fnc-accent); font-weight: 700; }
.fnc-tabs {
  display: flex;
  gap: 4px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fnc-border);
  overflow-x: auto;
  scrollbar-width: none;
  flex: none;
}
.fnc-tabs::-webkit-scrollbar { display: none; }
.fnc-tab {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
  flex: none;
}
.fnc-tab:hover { color: var(--fnc-text); }
.fnc-tab[aria-selected='true'] { background: var(--fnc-text); color: var(--fnc-bg); }
.fnc-sr-list { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 8px 8px; }
.fnc-sr-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 8px 6px;
  font-size: 12px;
  font-weight: 700;
  color: var(--fnc-text-2);
}
.fnc-link { font-size: 12px; color: var(--fnc-text-2); }
.fnc-link:hover { color: var(--fnc-text); text-decoration: underline; }
.fnc-sr-row {
  width: 100%;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 8px;
  border-radius: 12px;
  cursor: pointer;
}
.fnc-sr-row[aria-selected='true'] { background: var(--fnc-surface); }
.fnc-sr-main { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.fnc-sr-name { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-meta { font-size: 12px; color: var(--fnc-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-sr-name mark, .fnc-sr-meta mark { background: none; color: var(--fnc-accent); font-weight: 700; }
.fnc-sr-current { margin-left: 6px; font-size: 11px; font-weight: 700; color: var(--fnc-accent); }
.fnc-sr-skeleton {
  height: 48px;
  margin: 8px;
  border-radius: 12px;
  background: linear-gradient(90deg, var(--fnc-surface) 0%, var(--fnc-bg) 50%, var(--fnc-surface) 100%);
  background-size: 200% 100%;
  animation: fnc-shimmer 1.2s ease-in-out infinite;
}
@keyframes fnc-shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
.fnc-sr-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--fnc-border);
  font-size: 12px;
  color: var(--fnc-text-2);
  flex: none;
}

/* Tooltip (data-tip). Hosts can restyle it with --fnc-tip-bg / --fnc-tip-text. */
.fnc-tip {
  position: fixed;
  z-index: 2147483001;
  max-width: 240px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--fnc-tip-bg, #24242b);
  color: var(--fnc-tip-text, #f2f2f4);
  font-family: var(--fnc-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  /* A short label stays on one line; a longer hint wraps inside the bubble (Korean at spaces). */
  width: max-content;
  white-space: normal;
  word-break: keep-all;
  overflow-wrap: anywhere;
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.28);
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.4, 0, 1, 1), transform 120ms cubic-bezier(0.4, 0, 1, 1), visibility 0s 120ms;
}
.fnc-tip[data-side='bottom'] { transform: translateY(-4px); }
.fnc-tip[data-side='top'] { transform: translateY(4px); }
.fnc-tip.is-on {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1), visibility 0s;
}
@media (prefers-reduced-motion: reduce) { .fnc-tip, .fnc-tip.is-on { transform: none; } }
@media (hover: none) { .fnc-tip { display: none; } }

.fnc-tools { display: flex; align-items: center; gap: 4px; flex: none; }
/* Right-hand menus open toward the left so they stay on screen. */
.fnc-tools .fnc-menu { left: auto; right: 0; }
.fnc-kbd-btn { cursor: pointer; }
.fnc-kbd-btn:hover, .fnc-sr-foot-btn:hover { color: var(--fnc-text); }
.fnc-sr-foot-btn { display: inline-flex; align-items: center; gap: 4px; font-size: inherit; color: inherit; cursor: pointer; }

.fnc-up { color: var(--fnc-up); }
.fnc-down { color: var(--fnc-down); }
.fnc-flat { color: var(--fnc-text); }
.fnc-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid var(--fnc-border);
  border-top-color: var(--fnc-text-2);
  border-radius: 50%;
  animation: fnc-spin 0.8s linear infinite;
}
@keyframes fnc-spin { to { transform: rotate(360deg); } }

.fnc-attribution {
  position: absolute;
  left: 10px;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px 0 4px;
  border-radius: 14px;
  color: var(--fnc-text);
  font-weight: 800;
  font-size: 13px;
  letter-spacing: -0.3px;
  text-decoration: none;
  pointer-events: auto;
  opacity: 0.85;
  transition: opacity 0.15s, background 0.15s;
}
.fnc-attribution:hover { opacity: 1; background: var(--fnc-bg); box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-attribution svg { flex: none; }
.fnc-attribution span { max-width: 0; overflow: hidden; transition: max-width 0.2s; }
.fnc-attribution:hover span, .fnc-attribution:focus-visible span { max-width: 80px; }

.fnc-nav {
  position: absolute;
  display: flex;
  gap: 4px;
  padding: 4px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  opacity: 0;
  transition: opacity 0.15s;
}
/* Shown while the mouse is near the chart's bottom (overlay.tsx): unseen, they don't take clicks either. */
.fnc-nav.is-near, .fnc-nav:focus-within { opacity: 1; }
.fnc-nav:not(.is-near):not(:focus-within):not(.fnc-nav-locked) .fnc-btn { pointer-events: none; }
.fnc-nav .fnc-btn { width: 32px; height: 32px; }
.fnc-nav .fnc-sep { align-self: center; height: 18px; margin: 0 1px; }
.fnc-realtime {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
}
@media (hover: none) {
  .fnc-nav { display: none; }
}
/* \uCC28\uD2B8 \uC124\uC815: an app switch's line under its label. */
.fnc-toggle-hint { display: block; margin-top: 2px; font-size: 12px; color: var(--fnc-text-2); }

/* A setting in a menu (\uBD80\uB4DC\uB7EC\uC6B4 \uC2A4\uD06C\uB864\xB7\uD655\uB300): the check at the end. */
.fnc-menu-check svg { margin-left: auto; color: var(--fnc-accent); }
/* The row's own glyph stays neutral; only the check mark is in the accent. */
.fnc-menu-check .fnc-menu-icon svg { margin-left: 0; color: var(--fnc-text-2); }

/* \uB0A0\uC9DC\uB85C \uC774\uB3D9: a date typed or picked on a month calendar. */
.fnc-goto-dialog { width: min(320px, calc(100% - 32px)); }
.fnc-goto-body { display: flex; flex-direction: column; gap: 10px; padding: 4px 16px 16px; }
/* flex: none \u2014 the base .fnc-input grows (flex: 1), which in this column squeezed it to its text height. */
.fnc-goto-dialog .fnc-goto-input { flex: none; height: 42px; padding: 0 12px; font-size: 16px; font-variant-numeric: tabular-nums; letter-spacing: 0.02em; }
.fnc-goto-input[aria-invalid="true"] { box-shadow: 0 0 0 1px var(--fnc-down, #f04452); }
.fnc-cal-head { display: flex; align-items: center; gap: 2px; }
.fnc-cal-head b { flex: 1; text-align: center; font-size: 14px; }
.fnc-cal-head .fnc-btn { width: 30px; height: 30px; font-size: 16px; }
.fnc-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; margin-top: 4px; }
.fnc-cal-wd { padding: 4px 0; text-align: center; font-size: 11px; color: var(--fnc-text-2); }
.fnc-cal-day { height: 34px; border-radius: var(--fnc-radius); font-size: 13px; font-variant-numeric: tabular-nums; color: var(--fnc-text); }
.fnc-cal-day:hover:not(:disabled) { background: var(--fnc-surface); }
.fnc-cal-day.is-today { box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-cal-day.is-on { background: var(--fnc-accent); color: #fff; font-weight: 700; }
.fnc-cal-day:disabled { opacity: 0.3; cursor: default; }
.fnc-goto-actions { display: flex; gap: 8px; }
/* \uB9AC\uD50C\uB808\uC774 \uB0A0\uC9DC (replay-range.ts): designbookmark's date range in the chart's own colors and radius. */
.fnc-rd-dialog { width: min(340px, calc(100% - 32px)); padding: 16px 14px 14px; }
/* A card on phones too (other dialogs fill the screen there): it's small, and the chart stays behind it. */
.fnc-root .fnc-dialog.fnc-rd-dialog { align-self: center; height: auto; max-height: none; width: min(360px, calc(100% - 24px)); border-radius: 16px; }
.fnc-rd { position: relative; user-select: none; -webkit-user-select: none; }
.fnc-rd-head { display: flex; align-items: center; justify-content: space-between; height: 32px; padding: 0 2px 0 6px; }
.fnc-rd-title { font-size: 16px; font-weight: 700; letter-spacing: -0.01em; color: var(--fnc-text); }
.fnc-rd-nav { display: flex; gap: 4px; }
.fnc-rd-arrow { width: 30px; height: 30px; border: 0; border-radius: 50%; background: var(--fnc-surface); color: var(--fnc-text); display: grid; place-items: center; cursor: pointer; transition: background-color .15s, opacity .2s; }
.fnc-rd-arrow:hover:not(:disabled) { background: color-mix(in srgb, var(--fnc-text) 12%, transparent); }
.fnc-rd-arrow:disabled { opacity: .3; cursor: default; }
.fnc-rd-arrow svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.fnc-rd-arrow:focus-visible { outline: 2px solid var(--fnc-text-2); outline-offset: 2px; }
.fnc-rd-week { display: grid; grid-template-columns: repeat(7, 1fr); margin-top: 12px; height: 20px; font-size: 11.5px; font-weight: 500; color: var(--fnc-text-2); text-align: center; }
.fnc-rd-view { position: relative; margin-top: 4px; overflow: hidden; touch-action: none; will-change: height; }
.fnc-rd-month { position: absolute; left: 0; top: 0; width: 100%; will-change: transform, opacity; }
.fnc-rd-layer { position: absolute; inset: 0; pointer-events: none; }
.fnc-rd-band { position: absolute; left: 0; top: 0; height: 36px; background: color-mix(in srgb, var(--fnc-accent) 16%, transparent); opacity: 0; will-change: transform, width, opacity; }
.fnc-rd-dot { position: absolute; left: 0; top: 0; width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; background: var(--fnc-accent); color: #fff; display: grid; place-items: center; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; visibility: hidden; will-change: transform, clip-path; }
.fnc-rd-dot.is-today::after { content: ''; position: absolute; left: 50%; bottom: 3px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: #fff; }
.fnc-rd-day { position: absolute; left: 0; top: 0; height: 40px; display: grid; place-items: center; cursor: pointer; font-size: 13px; font-weight: 500; color: var(--fnc-text-2); font-variant-numeric: tabular-nums; will-change: transform; transition: color var(--fnc-rd-fade, .19s) cubic-bezier(.55, .055, .675, .19); }
.fnc-rd-day.is-in { color: var(--fnc-text); transition-timing-function: cubic-bezier(.215, .61, .355, 1); }
.fnc-rd-day.is-future { opacity: .35; cursor: default; }
.fnc-rd-day.is-today::after { content: ''; position: absolute; left: 50%; bottom: 5px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--fnc-text-2); }
.fnc-rd-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; height: 32px; padding: 0 2px 0 6px; }
.fnc-rd-sum { min-width: 0; font-size: 13px; font-weight: 500; color: var(--fnc-text-2); }
.fnc-rd-chip { flex: none; height: 26px; padding: 0 11px; border-radius: 999px; background: color-mix(in srgb, var(--fnc-accent) 14%, transparent); color: var(--fnc-accent); display: grid; place-items: center; font-size: 12px; font-weight: 700; opacity: 0; will-change: transform, opacity; }
.fnc-rd-roll { display: inline-grid; overflow: hidden; }
.fnc-rd-roll span { grid-area: 1 / 1; white-space: nowrap; will-change: transform, opacity, filter; }
.fnc-rd-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.fnc-rd-actions { display: flex; gap: 8px; margin-top: 12px; }
.fnc-rd-dialog .fnc-rd-cancel { flex: none; width: auto; white-space: nowrap; height: 38px; padding: 0 16px; border-radius: var(--fnc-radius); background: var(--fnc-surface); font-weight: 600; }
.fnc-rd-dialog .fnc-rd-go { flex: 1; width: auto; height: 38px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-weight: 700; }
.fnc-rd-dialog .fnc-rd-go:disabled { opacity: .4; cursor: default; }
.fnc-goto-dialog .fnc-goto-today { flex: none; width: auto; white-space: nowrap; height: 36px; padding: 0 16px; border-radius: var(--fnc-radius); background: var(--fnc-surface); font-weight: 600; }
.fnc-goto-dialog .fnc-goto-go { flex: 1; height: 36px; }

/* The + on the price axis at the crosshair price, and its menu (a phone's: larger, on a long-press crosshair). */
.fnc-axis-plus { position: absolute; z-index: 25; }
/* As tall as the price label beside it (20px, BADGE_HEIGHT), its ring inside: 20px is what shows. */
.fnc-axis-plus-btn { display: flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 4px; background: var(--fnc-bg); color: var(--fnc-text-2); box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-axis-plus-btn:hover, .fnc-axis-plus-btn[aria-expanded="true"] { color: var(--fnc-text); background: var(--fnc-surface); }
.fnc-axis-plus-menu { position: absolute; top: 24px; left: auto; right: 0; min-width: 200px; white-space: nowrap; }
@media (hover: none) {
  .fnc-axis-plus:not(.is-touch) { display: none; }
}
/* Touch: drawn as small as with a mouse (32px sat too big beside the axis); the finger gets 44px tall, 38px wide \u2014 not over the axis. */
.fnc-axis-plus.is-touch .fnc-axis-plus-btn { position: relative; color: var(--fnc-text); }
.fnc-axis-plus.is-touch .fnc-axis-plus-btn::after { content: ''; position: absolute; inset: -12px -4px -12px -14px; }
.fnc-axis-plus.is-touch .fnc-menu-item { min-height: 44px; font-size: 13px; }
.fnc-selbar-action.is-text { width: auto; padding: 0 8px; font-size: 12px; font-weight: 600; }
.fnc-selbar-action.is-on { color: var(--fnc-accent); }
/* \uC0AD\uC81C turns red and \uC54C\uB9BC yellow under the mouse. */
.fnc-selbar .fnc-selbar-delete:hover { background: color-mix(in srgb, var(--fnc-danger, #F04452) 14%, transparent); color: var(--fnc-danger, #F04452); }
.fnc-selbar .fnc-selbar-action.is-alert:hover { background: color-mix(in srgb, #FFB400 20%, transparent); color: #D99A00; }
.fnc-selbar-action.is-on svg path:first-child { fill: currentColor; }
.fnc-axis-plus-menu .fnc-menu-item { color: var(--fnc-text); font-size: 13px; font-weight: 500; }
/* A menu row's glyph: one 18px column, so every label starts at the same x. */
.fnc-menu-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 18px; height: 18px; color: var(--fnc-text-2); }
.fnc-menu-icon svg { width: 16px; height: 16px; }

/* \uAE30\uAC04 \xB7 \uB0A0\uC9DC\uB85C \uC774\uB3D9: a row under the chart. */
.fnc-rangebar-host { flex: none; border-top: 1px solid var(--fnc-border); }
.fnc-rangebar-host:empty { display: none; }
.fnc-ranges { position: relative; display: flex; align-items: center; gap: 2px; height: 32px; padding: 0 6px; }
.fnc-ranges-scroll { display: flex; align-items: center; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.fnc-ranges-scroll::-webkit-scrollbar { display: none; }
.fnc-range-sep { flex: none; width: 1px; height: 16px; margin: 0 4px; background: var(--fnc-border); }
.fnc-range { flex: none; height: 26px; padding: 0 8px; border-radius: var(--fnc-radius); color: var(--fnc-text-2); font-size: 12px; font-weight: 600; white-space: nowrap; }
.fnc-range:hover:not(:disabled) { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-range:disabled { opacity: 0.35; cursor: default; }
.fnc-range-date { display: flex; align-items: center; padding: 0 6px; }
.fnc-goto {
  position: absolute;
  z-index: 30;
  bottom: calc(100% + 6px);
  left: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.2), 0 0 0 1px var(--fnc-border);
  white-space: nowrap;
  font-size: 12px;
  color: var(--fnc-text-2);
}
.fnc-goto .fnc-input { height: 32px; font-size: 13px; color-scheme: light dark; }
.fnc-goto-go { height: 32px; padding: 0 12px; border-radius: var(--fnc-radius); background: var(--fnc-accent); color: #fff; font-weight: 700; }


/* \u2500\u2500 Symbol search \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-backdrop {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 16px;
  background: rgb(0 0 0 / 0.32);
}
.fnc-dialog {
  display: flex;
  flex-direction: column;
  width: min(480px, calc(100% - 32px));
  max-height: min(560px, 100%);
  border-radius: 16px;
  background: var(--fnc-bg);
  box-shadow: 0 12px 40px rgb(0 0 0 / 0.2);
  overflow: hidden;
}
.fnc-search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 8px 0 16px;
  border-bottom: 1px solid var(--fnc-border);
  color: var(--fnc-text-2);
}
.fnc-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--fnc-text);
  font: inherit;
  font-size: 16px;
}
.fnc-search input::placeholder { color: var(--fnc-text-2); }
.fnc-dialog-wide { width: min(600px, calc(100% - 32px)); }
.fnc-dialog form { overflow-y: auto; }
.fnc-section { font-size: 12px; font-weight: 700; color: var(--fnc-text-2); margin-top: 2px; }
.fnc-rows { display: flex; flex-direction: column; gap: 8px; }
.fnc-row { display: flex; align-items: center; gap: 8px; min-height: 40px; }
.fnc-row-label { width: 44px; flex: none; font-size: 13px; color: var(--fnc-text-2); white-space: nowrap; }
.fnc-row-label-wide { width: 88px; }
.fnc-check { width: 18px; height: 18px; flex: none; accent-color: var(--fnc-accent); margin: 0; cursor: pointer; }
/* A row under a checked one (\uBC30\uACBD \xB7 \uD558\uB77D): lines up with the row above's label. */
.fnc-check-space { width: 18px; flex: none; }
.fnc-color {
  width: 32px;
  height: 32px;
  flex: none;
  padding: 0;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: none;
  cursor: pointer;
}
.fnc-color::-webkit-color-swatch-wrapper { padding: 3px; }
.fnc-color::-webkit-color-swatch { border: 0; border-radius: 4px; }
.fnc-select, .fnc-input {
  height: 40px;
  min-width: 0;
  padding: 0 10px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 14px;
  outline: none;
}
.fnc-select:focus, .fnc-input:focus { border-color: var(--fnc-accent); }
.fnc-input { flex: 1; font-size: 16px; }
.fnc-input-period { flex: 0 0 72px; text-align: right; }
/* \uAC70\uB798\uB7C9 \uC9C4\uD558\uAE30: a slider and its percent. */
.fnc-opacity { display: flex; flex: 1; align-items: center; gap: 8px; min-width: 0; }
.fnc-opacity input { flex: 1; min-width: 0; margin: 0; accent-color: var(--fnc-accent); cursor: pointer; }
.fnc-opacity output { flex: 0 0 38px; text-align: right; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--fnc-text-2); }
.fnc-select-width { flex: 0 0 72px; }
.fnc-select-source { flex: 1; }
.fnc-select-style { flex: 0 0 76px; }
.fnc-select-kind { flex: 1; min-width: 88px; }
.fnc-settings-tabs { gap: 22px; padding: 8px 16px; }
.fnc-style-row .fnc-row-label-wide { overflow: hidden; text-overflow: ellipsis; }
.fnc-check-row { gap: 10px; min-height: 34px; font-size: 14px; color: var(--fnc-text); cursor: pointer; }
.fnc-hint { margin: 0; font-size: 12px; line-height: 1.5; color: var(--fnc-text-2); }
.fnc-vis .fnc-row { min-height: 40px; }
.fnc-vis-unit { display: flex; align-items: center; gap: 10px; width: 96px; flex: none; font-size: 14px; color: var(--fnc-text); cursor: pointer; }
.fnc-input-num { flex: 0 0 72px; text-align: right; }
.fnc-input-num:disabled { opacity: 0.4; }
.fnc-vis-dash { color: var(--fnc-text-2); }
.fnc-coords-menu, .fnc-visibility-menu { padding: 10px 12px; min-width: 300px; }
.fnc-visibility-menu .fnc-hint { margin-bottom: 6px; max-width: 320px; }
.fnc-visibility-menu .fnc-row { min-height: 34px; }
.fnc-visibility-menu .fnc-input-num { height: 30px; flex-basis: 56px; font-size: 13px; }
.fnc-coords { display: flex; flex-direction: column; gap: 8px; }
.fnc-coord-row { display: flex; align-items: center; gap: 6px; }
.fnc-coord-name { width: 40px; flex: none; font-size: 12px; color: var(--fnc-text-2); }
.fnc-coord-price { flex: 1 1 96px; min-width: 0; height: 32px; font-size: 13px; }
.fnc-coord-time { flex: 1.6 1 150px; min-width: 0; height: 32px; font-size: 13px; }
/* Narrow phones: the time goes under the price (a date-time field needs the width). */
@media (max-width: 400px) {
  .fnc-coord-row { flex-wrap: wrap; row-gap: 4px; }
  .fnc-coord-time { flex: 1 1 100%; margin-left: 46px; }
}
.fnc-btn-on { color: var(--fnc-accent); }
/* \uCC28\uD2B8 \uACE0\uC815: the bar shows just the lock, always (not only on hover). */
.fnc-nav.fnc-nav-locked { opacity: 1; display: flex; }
.fnc-color-field { display: flex; align-items: center; gap: 6px; flex: none; }
.fnc-opacity { width: 64px; accent-color: var(--fnc-accent); }
.fnc-level-values { flex-wrap: wrap; row-gap: 6px; }
.fnc-level-values .fnc-input-num { flex: 0 0 64px; height: 34px; font-size: 14px; }
.fnc-note-menu { padding: 10px 12px; width: 300px; display: flex; flex-direction: column; gap: 8px; }
.fnc-note-menu textarea {
  min-height: 64px;
  padding: 8px 10px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 14px;
  resize: vertical;
  outline: none;
}
.fnc-note-menu textarea:focus { border-color: var(--fnc-accent); }
.fnc-note-row { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--fnc-text-2); }
.fnc-note-row .fnc-select { height: 32px; font-size: 13px; flex: 1; }
.fnc-note-toggle { height: 32px; min-width: 36px; padding: 0 8px; border: 1px solid var(--fnc-border); border-radius: 6px; font-size: 13px; color: var(--fnc-text); }
.fnc-note-toggle[aria-pressed='true'] { background: var(--fnc-text); color: var(--fnc-bg); border-color: var(--fnc-text); }
.fnc-form-actions-split .fnc-defaults { position: relative; flex: 1; display: flex; }
.fnc-form-actions-split .fnc-defaults > .fnc-action { flex: 1; }
.fnc-defaults-menu {
  position: absolute;
  left: 0;
  bottom: calc(100% + 6px);
  min-width: 200px;
  display: flex;
  flex-direction: column;
  padding: 6px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
  z-index: 2;
}
.fnc-defaults-menu button { height: 38px; padding: 0 12px; border-radius: 6px; text-align: left; font-size: 14px; color: var(--fnc-text); }
.fnc-defaults-menu button:hover { background: var(--fnc-surface); }
.fnc-defaults-menu .fnc-danger { color: var(--fnc-down, #f04452); }
.fnc-toggle-row { justify-content: space-between; min-height: 36px; cursor: pointer; font-size: 14px; }
.fnc-switch {
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  width: 40px;
  height: 24px;
  flex: none;
  margin: 0;
  border-radius: 12px;
  background: var(--fnc-border);
  cursor: pointer;
  transition: background 0.15s;
}
.fnc-switch::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2);
  transition: transform 0.15s;
}
.fnc-switch:checked { background: var(--fnc-accent); }
.fnc-switch:checked::after { transform: translateX(16px); }
.fnc-switch:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-add-row {
  height: 40px;
  border: 1px dashed var(--fnc-border);
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
  font-size: 14px;
  font-weight: 600;
}
.fnc-add-row:hover { color: var(--fnc-text); border-color: var(--fnc-text-2); }
.fnc-empty { padding: 32px 16px; text-align: center; color: var(--fnc-text-2); }
.fnc-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 8px 0 20px;
  border-bottom: 1px solid var(--fnc-border);
  font-size: 16px;
}
.fnc-group { padding: 12px 12px 4px; font-size: 12px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-form { display: flex; flex-direction: column; gap: 14px; padding: 20px; }
.fnc-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--fnc-text-2); }
.fnc-field input {
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--fnc-border);
  border-radius: var(--fnc-radius);
  background: var(--fnc-bg);
  color: var(--fnc-text);
  font: inherit;
  font-size: 16px;
  outline: none;
}
.fnc-field input:focus { border-color: var(--fnc-accent); }
/* Actions stay pinned to the bottom of long, scrolling dialogs (indicator / chart settings). */
.fnc-form-actions {
  position: sticky;
  bottom: -20px;
  display: flex;
  gap: 8px;
  margin: 6px -20px -20px;
  padding: 12px 20px 20px;
  border-top: 1px solid var(--fnc-border);
  background: var(--fnc-bg);
}
.fnc-action {
  flex: 1;
  height: 48px;
  border-radius: var(--fnc-radius);
  background: var(--fnc-surface);
  font-size: 15px;
  font-weight: 600;
}
.fnc-action-primary { background: var(--fnc-accent); color: #fff; }
.fnc-action-danger { flex: 0 0 auto; padding: 0 16px; color: var(--fnc-danger, #F04452); background: none; }

/* \u2500\u2500 Narrow widgets (split screens next to side panels): the widget's own width decides, so
   every toolbar button stays reachable. Ctrl/\u2318+Z still undoes when the buttons are hidden. \u2500\u2500 */
.fnc-root { container: fnc / inline-size; }
@container fnc (max-width: 1100px) {
  .fnc-btn-label span { display: none; }
  .fnc-toolbar .fnc-btn-label { padding: 0 6px; }
}
/* A narrower widget (beside a book and an order panel): the pinned intervals stay, as a strip that
   scrolls sideways and gives up room before the buttons do; phones (\u2264 480px) keep only the menu. */
@container fnc (max-width: 940px) {
  .fnc-interval-picker { flex: 0 1 auto; min-width: 88px; }
  .fnc-intervals { flex: 0 1 auto; }
  .fnc-chip { padding: 0 8px; }
  /* The host's toolbar content (market stats) gives up its room first. */
  .fnc-toolbar > .fnc-slot-host:not(.fnc-slot-host-fixed) { flex-shrink: 100; }
}
@container fnc (max-width: 480px) {
  .fnc-intervals { display: none; }
  .fnc-interval-current { display: inline; }
}

/* \u2500\u2500 Narrow phones (\u2264 400px): drop the menu chevrons and separators so every button fits \u2500\u2500 */
@media (max-width: 400px) {
  .fnc-toolbar .fnc-btn-wide > svg:last-child { display: none; }
  .fnc-toolbar .fnc-btn-wide { padding: 0 3px; }
  .fnc-toolbar > .fnc-sep { display: none; }
  .fnc-toolbar > .fnc-spacer { min-width: 0; }
}

/* \u2500\u2500 Multi-chart (split panes) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-grid { display: flex; flex: 1; min-width: 0; min-height: 0; }
.fnc-split { display: flex; min-width: 0; min-height: 0; }
.fnc-split-row { flex-direction: row; }
.fnc-split-col { flex-direction: column; }
.fnc-pane { position: relative; display: flex; min-width: 0; min-height: 0; }
.fnc-pane > .fnc-stage { flex: 1; min-height: 0; }
.fnc-split-on .fnc-pane-active::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--fnc-text-2);
  pointer-events: none;
  z-index: 3;
}
.fnc-splitter { position: relative; flex: none; background: var(--fnc-border); z-index: 4; touch-action: none; }
.fnc-splitter::after { content: ''; position: absolute; }
.fnc-splitter-row { width: 1px; cursor: col-resize; }
.fnc-splitter-row::after { inset: 0 -4px; }
.fnc-splitter-col { height: 1px; cursor: row-resize; }
.fnc-splitter-col::after { inset: -4px 0; }
.fnc-splitter:hover { background: var(--fnc-text-2); }
.fnc-resizing-x, .fnc-resizing-x * { cursor: col-resize !important; user-select: none; }
.fnc-resizing-y, .fnc-resizing-y * { cursor: row-resize !important; user-select: none; }
.fnc-parking { display: none; }
.fnc-pane-max {
  position: absolute;
  top: 6px;
  width: 28px;
  height: 28px;
  opacity: 0;
  background: var(--fnc-bg);
  pointer-events: auto;
  z-index: 2;
}
.fnc-pane-move { cursor: grab; touch-action: none; }
.fnc-moving-pane, .fnc-moving-pane * { cursor: grabbing !important; user-select: none; }
.fnc-pane-moving > .fnc-stage { opacity: 0.45; }
.fnc-pane-drop::before {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--fnc-accent);
  background: color-mix(in srgb, var(--fnc-accent) 14%, transparent);
  pointer-events: none;
  z-index: 4;
}
.fnc-pane-ghost {
  position: fixed;
  left: 0;
  top: 0;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--fnc-accent);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  pointer-events: none;
  z-index: 100;
}
.fnc-stage:hover .fnc-pane-max, .fnc-pane-max:focus-visible, .fnc-pane-max[aria-pressed='true'] { opacity: 1; }
@media (hover: none) { .fnc-pane-max { opacity: 0.7; } }
.fnc-pane-tabs {
  display: flex;
  gap: 4px;
  padding: 4px 8px;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid var(--fnc-border);
}
.fnc-pane-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 30px;
  padding: 0 10px 0 6px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  font-weight: 600;
  color: var(--fnc-text-2);
  white-space: nowrap;
}
.fnc-pane-tab small { font-size: 12px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-pane-tab[aria-selected='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-pane-tab-num {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: var(--fnc-surface);
  font-size: 11px;
}
.fnc-pane-tab[aria-selected='true'] .fnc-pane-tab-num { background: var(--fnc-text-2); color: var(--fnc-bg); }
.fnc-layout-menu { min-width: 0; gap: 2px; padding: 8px; }
.fnc-layout-row { display: flex; align-items: center; gap: 2px; }
.fnc-layout-count { width: 16px; flex: none; font-size: 12px; color: var(--fnc-text-2); text-align: center; }
.fnc-layout-opt {
  display: grid;
  place-items: center;
  width: 36px;
  height: 32px;
  border-radius: var(--fnc-radius);
  color: var(--fnc-text-2);
}
.fnc-layout-opt:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-layout-opt[aria-checked='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-sync-menu { min-width: 220px; }
.fnc-menu-title { display: flex; flex-direction: column; gap: 2px; padding: 6px 10px 8px; font-size: 13px; font-weight: 600; color: var(--fnc-text); }
.fnc-menu-title small { font-size: 12px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-sync-item { justify-content: space-between; }
.fnc-sync-item[aria-checked='true'] { background: none; color: var(--fnc-text-2); }
.fnc-sync-item:hover { color: var(--fnc-text); }
.fnc-sync-item:hover { background: var(--fnc-surface); }
.fnc-sync-item .fnc-switch { display: inline-block; transform: scale(0.8); transform-origin: right center; }
.fnc-switch[data-on='true'] { background: var(--fnc-text-2); }
.fnc-switch[data-on='true']::after { transform: translateX(16px); }

/* \u2500\u2500 Right-click menu \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-ctx-menu { top: 0; left: 0; z-index: 40; min-width: 220px; pointer-events: auto; }
.fnc-ctx-menu .fnc-menu-item { gap: 10px; color: var(--fnc-text); }
.fnc-ctx-menu .fnc-menu-label { flex: 1; min-width: 0; margin-right: 14px; }
.fnc-menu-check-mark { display: inline-flex; flex: none; color: var(--fnc-accent); }
.fnc-ctx-menu .fnc-menu-item:disabled { color: var(--fnc-text-2); }
.fnc-ctx-menu kbd { font: inherit; font-size: 12px; color: var(--fnc-text-2); }
.fnc-ctx-sep { height: 1px; margin: 4px 6px; background: var(--fnc-border); }

/* \u2500\u2500 \uB3C4\uAD6C menu: chart type, split, compare, replay, axis, screenshot, settings \u2500\u2500 */
.fnc-tools-menu { width: 300px; padding: 8px; gap: 2px; max-height: 72vh; overflow-y: auto; }
.fnc-tools-section { padding: 8px 6px 6px; font-size: 12px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-tools-fold { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 6px; border-radius: 6px; text-align: left; cursor: pointer; }
/* The sections read as rows of the menu (as big as the items under them), not as small captions. */
.fnc-tools-section.fnc-tools-fold { height: 36px; padding: 0 10px; font-size: 14px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-tools-fold .fnc-tools-fold-now { font-size: 13px; font-weight: 400; }
.fnc-tools-fold:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-tools-fold > span:first-child { flex: 1; }
.fnc-tools-fold-now { display: inline-flex; align-items: center; gap: 5px; font-weight: 400; color: var(--fnc-text-2); }
.fnc-tools-fold-now svg { width: 15px; height: 15px; }
.fnc-tools-fold-now { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-tools-fold > svg { width: 14px; height: 14px; transition: transform 0.15s; transform: rotate(-90deg); }
.fnc-tools-fold[aria-expanded="true"] > svg { transform: none; }
.fnc-tools-seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; margin: 0 2px 4px; }
.fnc-tools-seg[data-count="5"], .fnc-tools-seg[data-count="8"], .fnc-tools-seg[data-count="13"], .fnc-tools-seg[data-count="14"] { display: grid; grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); gap: 2px; }
.fnc-tools-seg[data-count="8"], .fnc-tools-seg[data-count="13"], .fnc-tools-seg[data-count="14"] { grid-template-columns: repeat(4, 1fr); }
.fnc-tools-seg[data-count="5"] button, .fnc-tools-seg[data-count="8"] button, .fnc-tools-seg[data-count="13"] button, .fnc-tools-seg[data-count="14"] button { flex-direction: column; gap: 2px; height: auto; min-height: 40px; padding: 5px 4px; font-size: 12px; white-space: normal; word-break: keep-all; text-align: center; line-height: 1.25; }
.fnc-tools-seg button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; padding: 0 6px; }
.fnc-tools-seg svg { width: 16px; height: 16px; flex: none; }
.fnc-template-menu { min-width: 220px; }
.fnc-timelink-seg button { flex: 1; white-space: nowrap; }
.fnc-settings-layouts { padding: 2px 0 6px; }
.fnc-settings-layouts .fnc-layout-opt { width: 40px; height: 32px; }
.fnc-section-info { display: flex; align-items: center; gap: 4px; }
/* \uC801\uC6A9 \uBC94\uC704 (split view), in the dialog's head between its title and \xD7. */
.fnc-settings-dialog .fnc-dialog-head { gap: 12px; }
.fnc-settings-dialog .fnc-dialog-head > b { flex: 1; }
.fnc-scope-seg button { min-width: 0; height: 28px; padding: 0 10px; font-size: 12.5px; }
.fnc-app-select { max-width: 55%; }
.fnc-app-link { flex: none; height: 30px; padding: 0 12px; font-size: 12.5px; }
/* \uC2DC\uC810 \uC5F0\uB3D9's i: a button that opens what each choice does right under the title. */
.fnc-info-btn { border: 0; padding: 0; cursor: pointer; }
.fnc-info-btn[aria-expanded='true'] { color: var(--fnc-text); }
.fnc-help { margin: 0 0 8px; padding: 10px 12px; border-radius: 8px; background: var(--fnc-surface); font-size: 12px; line-height: 1.5; color: var(--fnc-text-2); }
.fnc-help p { margin: 0 0 6px; }
.fnc-help dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; margin: 0; }
.fnc-help dt { font-weight: 600; color: var(--fnc-text); white-space: nowrap; }
.fnc-help dd { margin: 0; }
/* Narrow (a phone): the four choices two by two, so none is cut. */
@container fnc (max-width: 480px) {
  .fnc-seg.fnc-timelink-seg { display: grid; grid-template-columns: 1fr 1fr; }
}
.fnc-levels-menu { min-width: 340px; }
.fnc-level-text { flex: 1; min-width: 0; width: 110px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-options-menu { min-width: 280px; max-height: min(70vh, 560px); overflow-y: auto; }
/* \u2699 on a computer: \uC635\uC158 \xB7 \uC88C\uD45C \xB7 \uBCF4\uC784 as tabs over one body. */
.fnc-menu.fnc-settings-pop { width: 340px; padding: 0; }
.fnc-settings-pop .fnc-tabs { position: sticky; top: 0; z-index: 1; padding: 8px 10px; background: var(--fnc-bg); }
.fnc-settings-pop-body { display: flex; flex-direction: column; padding: 6px; }
.fnc-settings-pop-body > .fnc-coords, .fnc-settings-pop-body > .fnc-hint { padding: 4px 6px; }
.fnc-option-row { display: flex; align-items: center; gap: 8px; }
.fnc-option-row input[type='checkbox'] { width: 15px; height: 15px; margin: 0; accent-color: var(--fnc-accent, #3182f6); }
.fnc-option-field { justify-content: space-between; padding: 4px 10px; font-size: 13px; color: var(--fnc-text); }
.fnc-option-field > span:first-child { flex: 1; }
.fnc-option-number { flex: none; width: 90px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-option-unit { color: var(--fnc-text-2); font-size: 12px; }
.fnc-option-field .fnc-select { height: 28px; font-size: 13px; }
.fnc-levels-list { max-height: min(55vh, 420px); overflow-y: auto; padding: 2px 0; }
.fnc-level-row { display: flex; align-items: center; gap: 8px; padding: 3px 8px; }
.fnc-level-row input[type='checkbox'] { width: 15px; height: 15px; margin: 0; accent-color: var(--fnc-accent, #3182f6); }
.fnc-level-value { flex: none; width: 84px; height: 28px; padding: 0 8px; font-size: 13px; }
.fnc-level-color { position: relative; flex: none; overflow: hidden; }
.fnc-level-color input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.fnc-template-row { display: flex; align-items: center; }
.fnc-template-row .fnc-menu-item { flex: 1; min-width: 0; gap: 8px; }
.fnc-template-row .fnc-menu-item span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fnc-template-name { width: calc(100% - 8px); margin: 4px; }
.fnc-menu-note { padding: 8px 10px; color: var(--fnc-text-2); font-size: 12px; }
.fnc-menu-sep { height: 1px; margin: 4px 6px; background: var(--fnc-border); }
/* \u22EF on the drawing bar: \uBCF5\uC81C \xB7 \uBCF5\uC0AC \xB7 \uBD99\uC5EC\uB123\uAE30, then \uC21C\uC11C. */
.fnc-more-menu { min-width: 220px; }
.fnc-more-menu .fnc-menu-item kbd { margin-left: auto; font: inherit; font-size: 12px; color: var(--fnc-text-3); }
.fnc-more-title { padding: 6px 10px 2px; font-size: 11px; font-weight: 700; color: var(--fnc-text-2); }
.fnc-tools-layouts { display: flex; flex-direction: column; gap: 2px; padding: 0 2px 4px; }
.fnc-tools-sep { height: 1px; margin: 6px 4px; background: var(--fnc-border); }
.fnc-tools-icon { display: inline-flex; width: 20px; height: 20px; flex: none; }
.fnc-tools-icon svg { width: 100%; height: 100%; }
.fnc-tools-item svg { flex: none; color: var(--fnc-text-2); }
.fnc-tools-item[aria-pressed='true'] { background: var(--fnc-surface); color: var(--fnc-text); }
/* Why an item is off (\uB9AC\uD50C\uB808\uC774 on a renko chart\u2026). */
.fnc-tools-note { margin: -2px 12px 4px 40px; font-size: 11.5px; line-height: 1.4; color: var(--fnc-text-2); white-space: normal; }

/* \u2500\u2500 Drawing tool groups \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-tool-group { position: relative; display: flex; }
.fnc-tool-group[data-open='true'] { z-index: 30; }
/* The list opener: a corner mark on the group's button (a click on it opens the list; a mouse
   resting on the group opens it too). Every tool in the bar lights up on hover the same way.
   Touch screens show a chevron instead (no hover to open with). */
.fnc-drawbar .fnc-btn:hover { background: var(--fnc-surface); }
.fnc-tool-more {
  position: absolute;
  top: 0;
  right: -2px;
  bottom: 0;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  width: 12px;
  padding: 0 0 2px;
  color: var(--fnc-text-2);
}
.fnc-tool-corner { display: flex; opacity: 0.7; }
.fnc-tool-chevron { display: none; }
.fnc-tool-chevron svg { width: 12px; height: 12px; }
/* A mouse opens a group's list by resting on it (hover-open.ts): no tab or chevron grows out on
   hover \u2014 the corner mark stays (a group; a click on it keeps the list open), the button stays lit
   while its list is open. */
@media (hover: hover) {
  .fnc-tool-group[data-open='true'] > .fnc-btn { background: var(--fnc-surface); }
  .fnc-tool-group:hover .fnc-tool-more,
  .fnc-tool-more[aria-expanded='true'] { color: var(--fnc-text); }
  .fnc-tool-more:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; border-radius: 3px; }
}
@media (hover: none) {
  .fnc-tool-more { right: -8px; width: 10px; align-items: center; justify-content: center; padding: 0; }
  .fnc-tool-corner { display: none; }
  .fnc-tool-chevron { display: flex; }
}
.fnc-tool-menu { top: 0; left: calc(100% + 8px); min-width: 200px; max-height: min(640px, calc(100vh - 120px)); overflow-y: auto; }
.fnc-tool-section { padding: 8px 10px 4px; color: var(--fnc-text-2); font-size: 11px; font-weight: 600; }
.fnc-tool-section.is-after { margin-top: 4px; padding-top: 10px; border-top: 1px solid var(--fnc-border); }
.fnc-tool-menu .fnc-menu-item { white-space: nowrap; }
.fnc-tool-menu.is-tiles { min-width: 0; }
.fnc-tool-tiles { display: grid; grid-template-columns: repeat(8, 34px); gap: 2px; padding: 6px; }
.fnc-tool-tiles.is-after { border-top: 1px solid var(--fnc-border); }
.fnc-tool-tile { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 7px; cursor: pointer; }
.fnc-tool-tile:hover { background: var(--fnc-surface); }
.fnc-tool-tile[aria-checked='true'] { background: var(--fnc-surface); box-shadow: inset 0 0 0 1.5px var(--fnc-accent); }
.fnc-tool-tile svg { width: 24px; height: 24px; }
.fnc-tool-row { position: relative; display: flex; align-items: center; }
/* A finger's tool list (drawing-toolbar ToolSheet): a sheet from the bottom of the screen, its top
   a grip to drag it down; tap outside to close. */
.fnc-sheet-backdrop { position: absolute; inset: 0; display: flex; align-items: flex-end; background: rgb(0 0 0 / 0); transition: background 0.18s; }
.fnc-sheet-backdrop.is-shown { background: rgb(0 0 0 / 0.32); }
.fnc-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: min(70dvh, 560px);
  padding-bottom: env(safe-area-inset-bottom);
  border-radius: 16px 16px 0 0;
  background: var(--fnc-bg);
  box-shadow: 0 -8px 28px rgb(0 0 0 / 0.18);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.fnc-sheet-grip { flex: none; display: flex; align-items: center; justify-content: center; height: 30px; touch-action: none; cursor: grab; }
.fnc-sheet-grip span { width: 40px; height: 5px; border-radius: 3px; background: var(--fnc-border); }
.fnc-sheet .fnc-sheet-body { min-width: 0; max-height: none; padding: 0 8px 12px; overflow-y: auto; overscroll-behavior: contain; }
.fnc-sheet .fnc-sheet-body .fnc-menu-item { min-height: 44px; font-size: 15px; white-space: normal; }
.fnc-sheet .fnc-sheet-body .fnc-tool-fav { opacity: 1; }
.fnc-sheet .fnc-sheet-body .fnc-tool-tiles { grid-template-columns: repeat(auto-fill, minmax(40px, 1fr)); }
.fnc-sheet .fnc-sheet-body .fnc-tool-tile { width: 100%; height: 44px; }
/* A phone's drawing style sheet (drawing-toolbar StyleSheet): title and \uAE30\uBCF8\uAC12\uC73C\uB85C at the top, sections
   (\uC120 \xB7 \uD14D\uC2A4\uD2B8 \xB7 \uC635\uC158 \xB7 \uB808\uBCA8 \xB7 \uBA54\uBAA8 \xB7 \uC88C\uD45C \xB7 \uBCF4\uC774\uB294 \uC8FC\uAE30 \xB7 \uC21C\uC11C \xB7 \uD15C\uD50C\uB9BF) under it. */
.fnc-sheet.fnc-style-sheet { max-height: min(82dvh, 720px); }
.fnc-sheet .fnc-ss-head { position: relative; display: flex; align-items: center; justify-content: space-between; height: auto; padding: 20px 16px 6px; }
.fnc-ss-head > span { position: absolute; top: 8px; left: 50%; margin-left: -20px; }
.fnc-ss-head h2 { margin: 0; color: var(--fnc-text); font-size: 18px; font-weight: 700; }
.fnc-ss-reset { padding: 6px 4px; border: 0; background: none; color: var(--fnc-text-2); font: inherit; font-size: 14px; cursor: pointer; }
.fnc-ss-body { flex: 1; min-height: 0; padding: 0 16px 16px; overflow-y: auto; overscroll-behavior: contain; }
.fnc-ss-section { padding: 8px 0; border-top: 1px solid var(--fnc-border); }
.fnc-ss-section:first-child { border-top: 0; }
.fnc-ss-section h3 { margin: 6px 0 6px; color: var(--fnc-text-2); font-size: 13px; font-weight: 600; }
.fnc-ss-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 46px; color: var(--fnc-text); font-size: 15px; }
.fnc-sheet .fnc-ss-color { width: 32px; height: 32px; border-radius: 50%; }
.fnc-ss-seg { display: inline-flex; gap: 4px; padding: 3px; border-radius: 10px; background: var(--fnc-surface); }
.fnc-ss-seg button { display: grid; place-items: center; width: 46px; height: 32px; border-radius: 8px; color: var(--fnc-text-2); }
.fnc-ss-seg button[aria-checked='true'] { background: var(--fnc-bg); color: var(--fnc-text); box-shadow: 0 0 0 1px var(--fnc-border); }
.fnc-ss-step { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 999px; background: var(--fnc-surface); }
.fnc-ss-step button { width: 38px; height: 32px; border-radius: 999px; color: var(--fnc-text); font-size: 18px; }
.fnc-ss-step button:disabled { opacity: 0.35; }
.fnc-ss-step b { min-width: 30px; text-align: center; font-variant-numeric: tabular-nums; }
.fnc-ss-text { box-sizing: border-box; width: 100%; height: 42px; font-size: 15px; }
.fnc-ss-body .fnc-menu-item { min-height: 44px; font-size: 15px; }
.fnc-ss-body .fnc-levels-list { max-height: none; }
/* A list over the bar that's taller than the room scrolls, but shows no scroll bar. */
.fnc-selbar-pop { scrollbar-width: none; }
.fnc-selbar-pop::-webkit-scrollbar { display: none; }
.fnc-selbar-pop.fnc-note-menu { width: auto; }
.fnc-line-pop { padding: 6px 14px; }
.fnc-line-pop .fnc-ss-seg button { width: 42px; }
.fnc-line-pop { width: max-content; }
.fnc-line-pop .fnc-ss-row > span { white-space: nowrap; }
/* On a computer: the same two rows, mouse-sized. */
.fnc-line-pop-compact { padding: 4px 10px; }
.fnc-line-pop-compact .fnc-ss-row { min-height: 36px; gap: 16px; color: var(--fnc-text-2); font-size: 12px; }
.fnc-line-pop-compact .fnc-ss-seg button { width: 34px; height: 26px; cursor: pointer; }
.fnc-line-pop-compact .fnc-ss-seg button:hover { color: var(--fnc-text); }
.fnc-note-menu .fnc-ss-row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: var(--fnc-text-2); }
.fnc-tool-row .fnc-menu-item { flex: 1; padding-right: 36px; }
.fnc-tool-fav { position: absolute; right: 6px; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 6px; color: var(--fnc-text-2); opacity: 0; cursor: pointer; }
.fnc-tool-row:hover .fnc-tool-fav, .fnc-tool-fav:focus-visible, .fnc-tool-fav[aria-pressed='true'] { opacity: 1; }
.fnc-tool-fav[aria-pressed='true'] { color: var(--fnc-text); }
.fnc-tool-fav:hover { background: var(--fnc-surface); color: var(--fnc-text); }
@media (hover: none) { .fnc-tool-fav { opacity: 1; } }
/* \uC990\uACA8\uCC3E\uAE30: the drawing bar's star, its list, and the floating bar. */
.fnc-fav-empty { margin: 0; padding: 2px 12px 10px; max-width: 260px; color: var(--fnc-text-2); font-size: 12px; line-height: 1.5; white-space: normal; }
.fnc-favbar {
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  pointer-events: auto;
}
.fnc-favbar .fnc-btn { width: 32px; height: 32px; }
.fnc-favbar .fnc-favbar-grip { width: 18px; color: var(--fnc-text-3); cursor: grab; touch-action: none; }
.fnc-favbar .fnc-favbar-grip:active { cursor: grabbing; }
.fnc-favbar .fnc-favbar-hide { width: 22px; color: var(--fnc-text-3); }
.fnc-favbar .fnc-favbar-hide:hover { color: var(--fnc-text); }
/* Phones draw from their own sheet (the pencil): no floating bar over a small chart. */
@media (max-width: 640px), (max-height: 500px) and (pointer: coarse) { .fnc-favbar { display: none; } }
.fnc-selbar-font { min-width: 32px; font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fnc-tool-letter { font-size: 13px; font-weight: 700; }
.fnc-svg-icon { display: inline-flex; }
.fnc-svg-icon svg { width: 20px; height: 20px; }

/* \u2500\u2500 Segmented control (price scale, replay speed) \u2500\u2500\u2500\u2500 */
.fnc-seg { display: inline-flex; gap: 2px; padding: 2px; border-radius: calc(var(--fnc-radius) + 2px); background: var(--fnc-surface); }
.fnc-seg button {
  min-width: 56px;
  height: 30px;
  padding: 0 12px;
  border-radius: var(--fnc-radius);
  font-size: 13px;
  color: var(--fnc-text-2);
}
.fnc-seg button[aria-checked='true'] { background: var(--fnc-bg); color: var(--fnc-text); font-weight: 700; box-shadow: 0 1px 3px rgb(0 0 0 / 0.12); }
.fnc-seg-sm button { min-width: 36px; height: 26px; padding: 0 6px; font-size: 12px; }

/* \u2500\u2500 \uCC28\uD2B8 \uC124\uC815: tabs and settings on the left, a live demo chart on the right (on top on a phone) \u2500\u2500 */
/* The settings dialog's own layer over the page (above a fullscreen chart too). */
.fnc-root.fnc-layer { position: fixed; inset: 0; z-index: 2147483001; width: auto; height: auto; background: transparent; overflow: visible; }
.fnc-dialog.fnc-settings-dialog { width: min(940px, calc(100% - 32px)); height: min(660px, 100%); max-height: none; }
.fnc-settings-body { display: flex; flex: 1; min-height: 0; }
.fnc-settings-side { display: flex; flex-direction: column; flex: 1 1 0; min-width: 0; border-right: 1px solid var(--fnc-border); }
/* Tabs as words with a line under the chosen one (nothing reaches past the words): the row has
   the form's side padding, so the first word starts where the sections' titles (\uD14C\uB9C8, \uCC28\uD2B8\u2026) do. */
.fnc-settings-side .fnc-settings-tabs { flex: none; gap: 22px; padding: 0 20px; }
.fnc-settings-tabs .fnc-tab { display: inline-flex; align-items: center; flex: none; height: 46px; padding: 0; border-radius: 0; font-size: 14px; }
.fnc-settings-tabs .fnc-tab[aria-selected='true'] { background: none; color: var(--fnc-text); box-shadow: inset 0 -2px 0 var(--fnc-text); }
/* Settings rows packed like a list; section titles (\uD14C\uB9C8, \uCC28\uD2B8, \uCE94\uB4E4\u2026) in the text color, set apart. */
.fnc-root .fnc-dialog form.fnc-settings-form { gap: 2px; }
.fnc-settings-form .fnc-section { margin: 14px 0 4px; color: var(--fnc-text); font-size: 13px; font-weight: 700; }
.fnc-settings-form .fnc-section:first-child { margin-top: 0; }
.fnc-settings-form .fnc-toggle-row { min-height: 40px; }
.fnc-settings-form .fnc-themes, .fnc-settings-form .fnc-settings-seg { margin-bottom: 4px; }
/* A choice bar right under its title: as far from it as a switch row's text is (a row has its own air). */
.fnc-settings-form .fnc-section + .fnc-settings-seg, .fnc-settings-form .fnc-help + .fnc-settings-seg { margin-top: 6px; }
/* Color rows: the name, then (when changed) back-to-theme, then the square. */
.fnc-color-row { gap: 8px; min-height: 40px; }
.fnc-color-reset { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 8px; color: var(--fnc-text-2); }
.fnc-color-reset:hover { background: var(--fnc-surface); color: var(--fnc-text); }
.fnc-color-reset svg { width: 16px; height: 16px; }
.fnc-swatch-pick { position: relative; display: inline-flex; flex: none; width: 26px; height: 26px; border-radius: 7px; overflow: hidden; cursor: pointer; box-shadow: inset 0 0 0 1px var(--fnc-border); }
.fnc-swatch-pick > span { position: absolute; inset: 3px; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.25); }
.fnc-swatch-pick.is-see-through { background: repeating-conic-gradient(#8885 0% 25%, transparent 0% 50%) 50% / 8px 8px; }
.fnc-swatch-pick.is-see-through > span { opacity: var(--fnc-see-through, 0.35); }
.fnc-swatch-pick input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; padding: 0; }
.fnc-swatch-pick:focus-within { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-settings-select {
  height: 32px;
  padding: 0 28px 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--fnc-surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.5l3 3 3-3' fill='none' stroke='%23888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 10px center;
  color: var(--fnc-text);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  appearance: none;
  cursor: pointer;
}
.fnc-root .fnc-dialog form.fnc-settings-form { flex: 1; min-height: 0; overflow-y: auto; }
.fnc-settings-preview { display: flex; flex-direction: column; gap: 8px; flex: 1.2 1 0; min-width: 0; padding: 20px; }
.fnc-settings-preview-chart { position: relative; flex: 1; min-height: 160px; border: 1px solid var(--fnc-border); border-radius: 12px; overflow: hidden; }
/* A phone on its side (short, touch): the whole screen, the settings and the preview side by side. */
@media (max-height: 500px) and (pointer: coarse) {
  .fnc-backdrop:has(> .fnc-settings-dialog) { padding: 0; align-items: stretch; }
  .fnc-dialog.fnc-settings-dialog { width: 100%; height: 100%; border-radius: 0; }
  .fnc-settings-dialog .fnc-dialog-head { height: 44px; }
  .fnc-settings-side .fnc-settings-tabs { gap: 18px; padding: 0 16px; }
  .fnc-settings-tabs .fnc-tab { height: 38px; }
  .fnc-settings-preview { padding: 8px 12px; }
  .fnc-settings-preview .fnc-section, .fnc-settings-preview .fnc-toggle-hint { display: none; }
  .fnc-settings-preview-chart .fnc-ranges { display: none; }
  .fnc-form-actions.fnc-settings-actions { padding: 6px 16px; }
}
/* The preview is the real widget without its toolbar (and drawing bar, off by option). */
.fnc-settings-preview-chart > .fnc-root { position: absolute; inset: 0; }
.fnc-settings-preview-chart .fnc-toolbar { display: none; }
.fnc-form-actions.fnc-settings-actions { position: static; flex: none; margin: 0; padding: 12px 20px; }
.fnc-settings-seg { display: flex; }
.fnc-settings-seg button { flex: 1; min-width: 0; padding: 0 6px; white-space: nowrap; }
.fnc-toggle-label { flex: 1; min-width: 0; }
.fnc-info {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--fnc-surface);
  color: var(--fnc-text-2);
  cursor: help;
}
.fnc-info:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 2px; }
.fnc-info-tip {
  position: absolute;
  top: calc(100% + 6px);
  right: -8px;
  z-index: 2;
  width: max-content;
  max-width: 240px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--fnc-text);
  color: var(--fnc-bg);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
  box-shadow: 0 6px 20px rgb(0 0 0 / 0.18);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.12s;
}
.fnc-info:hover .fnc-info-tip, .fnc-info:focus .fnc-info-tip { opacity: 1; visibility: visible; }
/* Stacked when the widget is narrow (a phone, or one pane of a split screen). */
@container fnc (max-width: 720px) {
  /* The whole screen: the preview and the settings both need the height. */
  .fnc-backdrop:has(> .fnc-settings-dialog) { padding: 0; align-items: stretch; }
  .fnc-dialog.fnc-settings-dialog { width: 100%; height: 100%; border-radius: 0; }
  .fnc-settings-dialog .fnc-dialog-head { height: 48px; }
  .fnc-settings-body { flex-direction: column; }
  .fnc-settings-preview { order: -1; flex: none; padding: 12px 16px 4px; }
  .fnc-settings-preview .fnc-section, .fnc-settings-preview .fnc-toggle-hint { display: none; }
  /* Room for the real widget's legend and a few candles; the settings keep the rest. */
  .fnc-settings-preview-chart { flex: none; height: clamp(170px, 34dvh, 280px); min-height: 0; }
  .fnc-settings-preview-chart .fnc-ranges { display: none; }
  .fnc-settings-side { flex: 1; min-height: 0; border-right: 0; }
  .fnc-settings-side .fnc-settings-tabs { gap: 18px; padding: 0 20px; }
  .fnc-settings-tabs .fnc-tab { height: 42px; }
  .fnc-form-actions.fnc-settings-actions { padding: 8px 16px; }
}

/* \u2500\u2500 Chart themes (settings dialog) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; padding: 2px 0 6px; }
.fnc-theme {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px 4px;
  border: 1px solid transparent;
  border-radius: var(--fnc-radius);
  font-size: 12px;
  color: var(--fnc-text-2);
}
.fnc-theme:hover { background: var(--fnc-surface); }
.fnc-theme[aria-checked='true'] { border-color: var(--fnc-text-2); color: var(--fnc-text); font-weight: 700; }
.fnc-theme-swatch { width: 56px; height: 36px; display: block; }

/* \u2500\u2500 Compare legend rows \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-cmp { display: flex; align-items: center; gap: 6px; min-height: 22px; font-size: 12px; color: var(--fnc-text-2); pointer-events: auto; }
.fnc-cmp-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
.fnc-cmp-name { color: var(--fnc-text); }
.fnc-cmp b { color: var(--fnc-text); font-weight: 600; font-variant-numeric: tabular-nums; }
.fnc-cmp .fnc-ind-btn { opacity: 0; }
.fnc-cmp:hover .fnc-ind-btn, .fnc-cmp .fnc-ind-btn:focus-visible { opacity: 1; }
@media (hover: none) { .fnc-cmp .fnc-ind-btn { opacity: 1; } }

/* \u2500\u2500 Replay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.fnc-replay {
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  transform: translateX(-50%);
  border-radius: calc(var(--fnc-radius) + 4px);
  background: var(--fnc-bg);
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12), 0 0 0 1px var(--fnc-border);
  white-space: nowrap;
  pointer-events: auto;
}
.fnc-replay .fnc-btn { width: 32px; height: 32px; }
.fnc-replay .fnc-sep { height: 20px; margin: 0 2px; }
.fnc-replay-hint { gap: 8px; padding: 4px 4px 4px 12px; font-size: 13px; color: var(--fnc-text); }
.fnc-replay-hint svg { color: var(--fnc-text-2); }
.fnc-replay-note { padding: 0 6px; font-size: 12px; color: var(--fnc-text-2); }
/* \uB0A0\uC9DC \uC120\uD0DD \xB7 \uBB34\uC791\uC704 \uBD09 while picking the start: an icon and a word. */
.fnc-replay .fnc-btn.fnc-replay-word { width: auto; gap: 5px; padding: 0 10px; font-size: 12.5px; font-weight: 600; color: var(--fnc-text); }

/* Indicator picker search (shown when custom indicators make the list long) */
.fnc-ind-search { height: 48px; padding: 0 16px; }
.fnc-ind-search input { font-size: 15px; }

/* Touch: the legend's small buttons and the \xD7s in lists are hard to hit with a finger \u2014 a larger
   invisible area around each (they look the same); the period chips grow a little. */
@media (pointer: coarse) {
  .fnc-ind-btn, .fnc-ind-collapse { position: relative; }
  .fnc-ind-btn::after, .fnc-ind-collapse::after { content: ''; position: absolute; inset: -6px; }
  .fnc-ranges { height: 40px; }
  .fnc-range { height: 32px; }
}

/* \u2500\u2500 Mobile \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* A phone turned sideways (short, touch): the tool bar slides in from the pencil instead of
   taking the chart's width all the time. */
@media (max-height: 500px) and (pointer: coarse) {
  .fnc-btn-drawbar { display: flex; }
  .fnc-drawbar-tab, .fnc-drawbar-collapse { display: none; }
  .fnc-drawbar[data-collapsed='true'] { display: flex; opacity: 1; visibility: visible; pointer-events: auto; }
  .fnc-drawbar-host { position: absolute; left: 0; top: 0; bottom: 0; z-index: 5; pointer-events: none; width: auto; transition: none; }
  .fnc-drawbar-host > .fnc-drawbar { position: relative; }
  .fnc-drawbar {
    pointer-events: auto;
    transform: translateX(-100%);
    transition: transform 0.18s ease;
    box-shadow: 4px 0 16px rgb(0 0 0 / 0.08);
  }
  .fnc-drawbar[data-open='true'] { transform: none; }
  .fnc-selbar-menu { position: static; }
  .fnc-selbar-pop {
    left: 0;
    right: 0;
    transform: none;
    min-width: 0;
    /* Ends above the period bar under the chart. */
    max-height: max(120px, calc(100dvh - 210px));
    overflow-y: auto;
    z-index: 30;
  }
  .fnc-levels-list { max-height: none; }
  /* T's note on a phone on its side: a shorter field, so it fits over the chart without scrolling. */
  .fnc-note-menu { gap: 6px; padding: 8px 12px; }
  .fnc-note-menu textarea { min-height: 36px; }
  /* Thin indicator panes: their legend stays on one line (not over the pane below). */
  .fnc-pane-legend .fnc-ind { flex-wrap: nowrap; white-space: nowrap; }
  .fnc-backdrop { padding: 0; align-items: stretch; }
  .fnc-dialog { max-height: none; height: 100%; border-radius: 0; }
  .fnc-dialog-head { height: 44px; }
  .fnc-settings-tabs { padding: 4px 16px; }
  .fnc-form { padding: 12px 16px; gap: 10px; }
  .fnc-form-actions { bottom: -12px; margin: 4px -16px -12px; padding: 8px 16px; }
  .fnc-action { height: 40px; }
}

@media (max-width: 640px) {
  .fnc-toolbar { padding: 0 4px; gap: 2px; }
  .fnc-toolbar .fnc-btn { width: 32px; height: 32px; }
  .fnc-toolbar .fnc-btn-wide, .fnc-toolbar .fnc-btn-label { width: auto; padding: 0 6px; }
  .fnc-toolbar .fnc-sep { margin: 0 2px; }
  .fnc-symbol { max-width: 140px; padding: 0 8px 0 6px; }
  /* Logo only on phones; the name is in the chart legend right below. */
  .fnc-toolbar .fnc-symbol:has(.fnc-avatar) :is(.fnc-symbol-name, .fnc-icon) { display: none; }
  .fnc-chip { padding: 0 8px; }
  .fnc-btn-label span { display: none; }
  .fnc-intervals { display: none; }
  .fnc-interval-current { display: inline; }
  .fnc-interval-menu { left: auto; right: -40px; }
  .fnc-btn-drawbar { display: flex; }
  .fnc-drawbar-tab, .fnc-drawbar-collapse { display: none; }
  .fnc-drawbar[data-collapsed='true'] { display: flex; opacity: 1; visibility: visible; pointer-events: auto; }
  /* The drawing bar slides over the chart instead of taking width. */
  .fnc-drawbar-host { position: absolute; left: 0; top: 0; bottom: 0; z-index: 5; pointer-events: none; width: auto; transition: none; }
  .fnc-drawbar-host > .fnc-drawbar { position: relative; }
  .fnc-drawbar {
    pointer-events: auto;
    transform: translateX(-100%);
    transition: transform 0.18s ease;
    box-shadow: 4px 0 16px rgb(0 0 0 / 0.08);
  }
  .fnc-drawbar[data-open='true'] { transform: none; }
  /* The selected drawing's bar: as wide as its buttons, centred at the chart's bottom (in as many
     rows as it takes on a narrower chart); its menus open upward over the chart, as wide as the bar. */
  .fnc-selbar {
    top: auto !important;
    bottom: 56px;
    left: 50% !important;
    right: auto;
    width: max-content;
    max-width: calc(100% - 16px);
    /* Docked: its grip (first, on the left) moves it about the chart's bottom, up and sideways. */
    --fnc-selbar-dock: bottom;
    transform: translate(calc(-50% + var(--fnc-selbar-shift, 0px)), calc(-1 * var(--fnc-selbar-lift, 0px)));
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 4px;
  }
  .fnc-selbar-grip { width: 24px !important; }
  /* Its buttons close together (a finger still gets the full height): narrower, no gap between. */
  .fnc-selbar { gap: 0; padding: 4px; }
  .fnc-selbar .fnc-btn:not(.fnc-selbar-grip) { width: 28px; }
  .fnc-selbar > .fnc-sep { margin: 0 3px; }
  .fnc-selbar-menu { position: static; }
  .fnc-selbar-pop {
    top: auto;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    transform: none;
    min-width: 0;
    max-height: 55vh;
    overflow-y: auto;
  }
  .fnc-legend { left: 10px; right: 64px; }
  .fnc-backdrop { padding: 0; align-items: stretch; }
  .fnc-dialog { width: 100%; max-height: none; border-radius: 0; }
  .fnc-dialog.fnc-search-dialog { width: 100%; height: 100%; }
  .fnc-sr-footer, .fnc-sr-side, .fnc-hide-mobile, .fnc-sr-spark { display: none; }
  /* The interval button must stay whole; the symbol name truncates instead. */
  .fnc-symbol { flex: 0 1 auto; min-width: 36px; }
  /* MA rows wrap to two lines: [label \u2713 color width \xD7] / [source period] */
  .fnc-rows .fnc-row { flex-wrap: wrap; row-gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--fnc-border); }
  /* Basis = row \u2212 indent(52) \u2212 gap(8) \u2212 period(72): too wide for line 1, so it always wraps. */
  .fnc-rows .fnc-select-source { order: 10; flex: 0 0 calc(100% - 132px); margin-left: 52px; }
  .fnc-rows .fnc-input-period { order: 11; }
  .fnc-rows .fnc-ind-btn { margin-left: auto; }
}

/* \u2500\u2500 \uC0C9 \uACE0\uB974\uAE30 (color-picker.tsx): a board of ready colors, the recent ones, and the browser's picker \u2500\u2500 */
.fnc-palette-wrap { display: inline-flex; flex: none; }
.fnc-palette-wrap > button { padding: 0; border: 0; font: inherit; }
.fnc-palette-wrap > .fnc-swatch { border-radius: 50%; cursor: pointer; }
.fnc-palette {
  position: fixed;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: max-content;
  padding: 10px;
  border-radius: 12px;
  background: var(--fnc-bg);
  color: var(--fnc-text);
  box-shadow: 0 8px 28px rgb(0 0 0 / 0.16), 0 0 0 1px var(--fnc-border);
  cursor: default;
}
@media (pointer: coarse) {
  /* \u{1F58C}'s board for a finger: cells up to 30px, as many as the screen's width and height leave room for. */
  .fnc-palette-big .fnc-palette-grid { --cell: min(30px, calc((100vw - 81px) / 10), calc((100dvh - 142px) / 8)); grid-template-columns: repeat(10, var(--cell)); gap: 5px; }
  .fnc-palette-big .fnc-palette-cell { width: var(--cell); height: var(--cell); }
}
.fnc-palette-board { display: flex; flex-direction: column; gap: 6px; }
/* The board's page layer: only the board takes taps, the page under it stays live. */
.fnc-root.fnc-layer.fnc-layer-pass { pointer-events: none; }
.fnc-layer-pass > * { pointer-events: auto; }
.fnc-palette-grid { display: grid; grid-template-columns: repeat(10, 20px); gap: 4px; }
.fnc-palette-cell { width: 20px; height: 20px; padding: 0; border: 0; border-radius: 5px; cursor: pointer; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.22); }
.fnc-palette-cell:hover { transform: scale(1.12); }
.fnc-palette-cell[aria-selected='true'] { box-shadow: 0 0 0 2px var(--fnc-bg), 0 0 0 4px var(--fnc-text); }
.fnc-palette-cell:focus-visible { outline: 2px solid var(--fnc-accent); outline-offset: 1px; }
/* As wide as the board's grid, no wider (width 0 adds nothing to the board's own width). */
.fnc-palette-rgb { width: 0; min-width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.5fr); gap: 4px; padding-top: 4px; border-top: 1px solid var(--fnc-border); }
.fnc-palette-rgb label { display: flex; align-items: center; gap: 3px; min-width: 0; height: 28px; padding: 0 5px; border-radius: 6px; background: var(--fnc-surface); font-size: 11px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-palette-rgb label:focus-within { box-shadow: inset 0 0 0 1px var(--fnc-accent); }
.fnc-palette-rgb input { flex: 1; min-width: 0; width: 100%; padding: 0; border: 0; background: none; font: inherit; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--fnc-text); outline: none; -moz-appearance: textfield; }
.fnc-palette-rgb input::-webkit-outer-spin-button, .fnc-palette-rgb input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.fnc-palette-title { padding-top: 4px; font-size: 11px; font-weight: 600; color: var(--fnc-text-2); }
.fnc-palette-custom { position: relative; display: flex; align-items: center; gap: 8px; height: 32px; margin-top: 2px; padding: 0 8px; border-top: 1px solid var(--fnc-border); font-size: 13px; color: var(--fnc-text); cursor: pointer; }
.fnc-palette-custom:hover { background: var(--fnc-surface); border-radius: 8px; }
.fnc-palette-custom-chip { width: 16px; height: 16px; border-radius: 4px; box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.3); }
.fnc-palette-custom input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; padding: 0; }
.fnc-color-btn { box-shadow: inset 0 0 0 3px var(--fnc-bg); }
.fnc-part { gap: 10px; }

/* \uC790\uC11D \uC138\uAE30: two lines each (name, what it does) \u2014 the row grows to hold them. */
.fnc-magnet-menu { width: max-content; min-width: 240px; }
.fnc-tool-menu .fnc-magnet-item { height: auto; padding: 9px 10px; align-items: flex-start; gap: 10px; white-space: normal; }
.fnc-magnet-item > svg { flex: none; margin-top: 1px; }
.fnc-magnet-item > span { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.fnc-magnet-item b { font-size: 14px; font-weight: 600; line-height: 20px; color: var(--fnc-text); }
.fnc-magnet-item small { font-size: 12px; line-height: 17px; color: var(--fnc-text-2); white-space: nowrap; }
.fnc-magnet-item + .fnc-magnet-item { margin-top: 2px; }
`
);
var STYLE_ID = "fnc-styles";
function injectStyles(doc = document) {
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  doc.head.appendChild(style);
}

// src/shell.ts
var THEME_VARS = {
  background: "--fnc-bg",
  surface: "--fnc-surface",
  text: "--fnc-text",
  textSecondary: "--fnc-text-2",
  border: "--fnc-border",
  up: "--fnc-up",
  down: "--fnc-down",
  accent: "--fnc-accent",
  fontFamily: "--fnc-font"
};
function applyThemeVars(el, theme) {
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    el.style.setProperty(cssVar, String(theme[key]));
  }
  el.style.setProperty("--fnc-radius", `${theme.radius}px`);
}
function div(className, parent) {
  const el = document.createElement("div");
  el.className = className;
  parent?.appendChild(el);
  return el;
}
function bindTooltips(root) {
  const tip = div("fnc-tip", root);
  tip.setAttribute("role", "tooltip");
  tip.id = `fnc-tip-${Math.random().toString(36).slice(2, 8)}`;
  let current = null;
  let timer;
  let hiddenAt = 0;
  const place = (el) => {
    const r3 = el.getBoundingClientRect();
    const w2 = tip.offsetWidth;
    const h3 = tip.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let side = el.closest(".fnc-nav") ? "top" : "bottom";
    if (side === "bottom" && r3.bottom + h3 + 10 > vh) side = "top";
    let left = el.closest(".fnc-drawbar") ? r3.left : r3.left + r3.width / 2 - w2 / 2;
    const top = side === "top" ? r3.top - h3 - 6 : r3.bottom + 6;
    left = Math.max(4, Math.min(vw - w2 - 4, left));
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
    tip.dataset.side = side;
  };
  const show = (el) => {
    const text = el.dataset.tip;
    if (!text || !el.isConnected || el.closest('.fnc-tool-group[data-open="true"]')) return;
    tip.textContent = text;
    el.setAttribute("aria-describedby", tip.id);
    place(el);
    tip.classList.add("is-on");
  };
  const hide = () => {
    clearTimeout(timer);
    if (tip.classList.contains("is-on")) hiddenAt = Date.now();
    tip.classList.remove("is-on");
    current?.removeAttribute("aria-describedby");
    current = null;
  };
  const target = (e3) => e3.target instanceof Element ? e3.target.closest("[data-tip]") : null;
  const onOver = (e3) => {
    if (e3.pointerType === "touch") return;
    const el = target(e3);
    if (el === current) return;
    hide();
    if (!el || !root.contains(el)) return;
    current = el;
    timer = setTimeout(() => show(el), Date.now() - hiddenAt < 300 ? 0 : 350);
  };
  const onFocus = (e3) => {
    const el = target(e3);
    if (!el || !e3.target.matches?.(":focus-visible")) return;
    hide();
    current = el;
    show(el);
  };
  root.addEventListener("pointerover", onOver);
  root.addEventListener("pointerleave", hide);
  root.addEventListener("pointerdown", hide, true);
  root.addEventListener("wheel", hide, { passive: true });
  root.addEventListener("focusin", onFocus);
  root.addEventListener("focusout", hide);
  root.addEventListener("fnc-hide-tip", hide);
  return () => {
    hide();
    root.removeEventListener("pointerover", onOver);
    root.removeEventListener("pointerleave", hide);
    root.removeEventListener("pointerdown", hide, true);
    root.removeEventListener("wheel", hide);
    root.removeEventListener("focusin", onFocus);
    root.removeEventListener("focusout", hide);
    root.removeEventListener("fnc-hide-tip", hide);
    tip.remove();
  };
}
function createShell(container, options) {
  injectStyles(container.ownerDocument);
  const storage = createStorage(options.storageKey);
  const win = container.ownerDocument.defaultView;
  const darkQuery = win?.matchMedia?.("(prefers-color-scheme: dark)") ?? null;
  let scheme = options.colorScheme;
  let themePatch = { ...options.theme };
  let panes = () => [];
  const isDark = () => scheme === "system" ? !!darkQuery?.matches : scheme === "dark";
  const resolveTheme = () => ({ ...isDark() ? darkTheme : lightTheme, ...directionColors(options.direction), ...themePatch });
  let theme = resolveTheme();
  const root = div("fnc-root", container);
  root.translate = false;
  const applyScheme = () => {
    root.dataset.colorScheme = isDark() ? "dark" : "light";
    root.style.colorScheme = isDark() ? "dark" : "light";
    applyThemeVars(root, theme);
  };
  applyScheme();
  const toolbarHost = div("fnc-toolbar-host", root);
  const slots = {
    toolbar: div("fnc-slot fnc-slot-toolbar"),
    toolbarEnd: div("fnc-slot fnc-slot-toolbar-end"),
    belowToolbar: div("fnc-slot fnc-slot-below-toolbar", root),
    bottom: div("fnc-slot fnc-slot-bottom"),
    footer: div("fnc-slot fnc-slot-footer")
  };
  const unbindTips = bindTooltips(root);
  const body = div("fnc-body", root);
  const drawbarHost = options.drawingToolbar ? div("fnc-drawbar-host", body) : null;
  const main = div("fnc-main", body);
  const rangeHost = div("fnc-rangebar-host", main);
  main.appendChild(slots.bottom);
  root.appendChild(slots.footer);
  const refreshScheme = () => {
    theme = resolveTheme();
    applyScheme();
    for (const p3 of panes()) p3.chart.setTheme(theme);
  };
  const onSchemeChange = () => scheme === "system" && refreshScheme();
  darkQuery?.addEventListener?.("change", onSchemeChange);
  let favoriteIntervals = storage.get("favorite-intervals", [...options.favoriteIntervals]);
  let customIntervals = storage.get("custom-intervals", []);
  let drawbarCollapsed = storage.get("drawbar-collapsed", false);
  let favoriteTools = storage.get("favorite-tools", []);
  let keepDrawing = storage.get("keep-drawing", false);
  let drawingDefaults = storage.get("drawing-defaults", {});
  const isBuiltinCursor = (m3) => m3 === "cross" || m3 === "dot" || m3 === "arrow" || m3 === "demo" || m3 === "eraser";
  const storedCursor = storage.get("cursor-mode", "cross");
  let keptCursor = isBuiltinCursor(storedCursor) ? storedCursor : "cross";
  let cursorMode = keptCursor;
  const isMagnet = (m3) => m3 === "off" || m3 === "weak" || m3 === "strong";
  let magnetMode = isMagnet(storage.get("magnet", "off")) ? storage.get("magnet", "off") : "off";
  let magnetStrength = storage.get("magnet-strength", "strong") === "weak" ? "weak" : "strong";
  const magnetState = () => ({ magnet: magnetMode !== "off", magnetMode, magnetStrength });
  const applyMagnet = () => {
    for (const p3 of panes()) p3.chart.setMagnetMode(magnetMode);
    broadcast(magnetState());
  };
  const broadcast = (patch) => {
    for (const p3 of panes()) p3.store.set(patch);
  };
  const prefListeners = /* @__PURE__ */ new Set();
  const prefs = () => ({ favoriteIntervals: [...favoriteIntervals], customIntervals: [...customIntervals], favoriteTools: [...favoriteTools], keepDrawing, drawingDefaults: { ...drawingDefaults }, cursorMode: keptCursor, magnet: magnetMode, magnetStrength });
  const changed = () => {
    const now = prefs();
    for (const l3 of prefListeners) l3(now);
  };
  const isNativeFullscreen = () => document.fullscreenElement === root;
  const isFullscreen = () => isNativeFullscreen() || root.classList.contains("fnc-pseudo-fullscreen");
  const onFullscreenChange = () => broadcast({ fullscreen: isFullscreen() });
  document.addEventListener("fullscreenchange", onFullscreenChange);
  const pseudo = (on) => {
    root.classList.toggle("fnc-pseudo-fullscreen", on);
    onFullscreenChange();
  };
  return {
    root,
    toolbarHost,
    body,
    drawbarHost,
    main,
    rangeHost,
    slots,
    storage,
    theme: () => theme,
    sharedState: () => ({ fullscreen: isFullscreen(), favoriteIntervals, customIntervals, drawbarCollapsed, favoriteTools, keepDrawing, cursorMode, ...magnetState() }),
    setMagnetMode: (mode) => {
      if (!isMagnet(mode)) return;
      magnetMode = mode;
      storage.set("magnet", mode);
      if (mode !== "off") storage.set("magnet-strength", magnetStrength = mode);
      applyMagnet();
      changed();
    },
    setCursorMode: (mode) => {
      cursorMode = mode;
      const keep = isBuiltinCursor(mode) && mode !== keptCursor;
      if (keep) storage.set("cursor-mode", keptCursor = mode);
      for (const p3 of panes()) p3.chart.setCursorMode(mode);
      broadcast({ cursorMode });
      if (keep) changed();
    },
    drawingDefaults: () => drawingDefaults,
    saveDrawingDefaults: (defaults) => {
      drawingDefaults = defaults;
      storage.set("drawing-defaults", defaults);
      for (const p3 of panes()) p3.chart.setDrawingDefaults(defaults);
      changed();
    },
    toggleFavoriteTool: (tool) => {
      favoriteTools = favoriteTools.includes(tool) ? favoriteTools.filter((x3) => x3 !== tool) : [...favoriteTools, tool];
      storage.set("favorite-tools", favoriteTools);
      broadcast({ favoriteTools });
      changed();
    },
    setKeepDrawing: (on) => {
      keepDrawing = on;
      storage.set("keep-drawing", on);
      for (const p3 of panes()) p3.chart.setKeepDrawingTool(on);
      broadcast({ keepDrawing });
      changed();
    },
    setDrawingsHidden: (hidden) => {
      for (const p3 of panes()) p3.chart.setDrawingsHidden(hidden);
    },
    setPanes: (get) => {
      panes = get;
    },
    setTheme: (patch) => {
      themePatch = { ...themePatch, ...patch };
      refreshScheme();
    },
    setColorScheme: (next) => {
      scheme = next;
      refreshScheme();
    },
    isFullscreen,
    toggleFullscreen: () => {
      if (isNativeFullscreen()) void document.exitFullscreen();
      else if (root.classList.contains("fnc-pseudo-fullscreen")) pseudo(false);
      else if (root.requestFullscreen && document.fullscreenEnabled) root.requestFullscreen().catch(() => pseudo(true));
      else pseudo(true);
    },
    setDrawbarCollapsed: (collapsed) => {
      drawbarCollapsed = collapsed;
      storage.set("drawbar-collapsed", collapsed);
      broadcast({ drawbarCollapsed });
    },
    addCustomInterval: (res) => {
      if (customIntervals.includes(res)) return;
      customIntervals = [...customIntervals, res];
      storage.set("custom-intervals", customIntervals);
      broadcast({ customIntervals });
      changed();
    },
    removeCustomInterval: (res) => {
      customIntervals = customIntervals.filter((r3) => r3 !== res);
      storage.set("custom-intervals", customIntervals);
      if (favoriteIntervals.includes(res)) {
        favoriteIntervals = favoriteIntervals.filter((r3) => r3 !== res);
        storage.set("favorite-intervals", favoriteIntervals);
      }
      broadcast({ customIntervals, favoriteIntervals });
      changed();
    },
    toggleFavoriteInterval: (res) => {
      favoriteIntervals = favoriteIntervals.includes(res) ? favoriteIntervals.filter((r3) => r3 !== res) : [...favoriteIntervals, res];
      storage.set("favorite-intervals", favoriteIntervals);
      broadcast({ favoriteIntervals });
      options.onFavoriteIntervalsChange?.(favoriteIntervals);
      changed();
    },
    preferences: prefs,
    setPreferences: (patch) => {
      const list = (v3, ok) => Array.isArray(v3) && v3.every(ok) ? v3 : void 0;
      const str = (x3) => typeof x3 === "string" && x3.length > 0 && x3.length < 40;
      const fav = list(patch.favoriteIntervals, str);
      const custom = list(patch.customIntervals, str);
      const tools = list(patch.favoriteTools, str);
      if (fav) storage.set("favorite-intervals", favoriteIntervals = fav);
      if (custom) storage.set("custom-intervals", customIntervals = custom);
      if (tools) storage.set("favorite-tools", favoriteTools = tools);
      if (typeof patch.keepDrawing === "boolean") {
        storage.set("keep-drawing", keepDrawing = patch.keepDrawing);
        for (const p3 of panes()) p3.chart.setKeepDrawingTool(keepDrawing);
      }
      if (patch.drawingDefaults && typeof patch.drawingDefaults === "object") {
        storage.set("drawing-defaults", drawingDefaults = patch.drawingDefaults);
        for (const p3 of panes()) p3.chart.setDrawingDefaults(drawingDefaults);
      }
      if (patch.cursorMode === "cross" || patch.cursorMode === "dot" || patch.cursorMode === "arrow") {
        const mode = patch.cursorMode;
        storage.set("cursor-mode", keptCursor = cursorMode = mode);
        for (const p3 of panes()) p3.chart.setCursorMode(mode);
      }
      if (patch.magnetStrength === "weak" || patch.magnetStrength === "strong") storage.set("magnet-strength", magnetStrength = patch.magnetStrength);
      if (isMagnet(patch.magnet)) {
        storage.set("magnet", magnetMode = patch.magnet);
        applyMagnet();
      }
      broadcast({ favoriteIntervals, customIntervals, favoriteTools, keepDrawing, cursorMode, ...magnetState() });
    },
    onPreferences: (listener) => {
      prefListeners.add(listener);
      return () => prefListeners.delete(listener);
    },
    destroy: () => {
      unbindTips();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      darkQuery?.removeEventListener?.("change", onSchemeChange);
      if (isNativeFullscreen()) void document.exitFullscreen();
      root.remove();
    }
  };
}
function bindWidgetKeys(shell, active, searchHotkey, extra, shortcuts = true) {
  const { root } = shell;
  let focused = false;
  const onPointerDown = (e3) => focused = root.contains(e3.target);
  const onKeyDown = (e3) => {
    const pane = active();
    if (!pane) return;
    const s3 = pane.store.get();
    const target = e3.target;
    const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    const key = e3.key.toLowerCase();
    if (shortcuts && focused && !typing && !s3.dialog && !s3.searchOpen && (e3.ctrlKey || e3.metaKey) && !e3.altKey && (key === "z" || key === "y")) {
      e3.preventDefault();
      if (key === "y" || e3.shiftKey) pane.chart.redo();
      else pane.chart.undo();
      return;
    }
    if (searchHotkey && (e3.ctrlKey || e3.metaKey) && e3.key.toLowerCase() === "k" && pane.canSearch && !s3.dialog) {
      e3.preventDefault();
      pane.store.set({ searchOpen: true });
      return;
    }
    if (e3.key === "Escape" && !e3.defaultPrevented && (s3.searchOpen || s3.dialog)) {
      e3.preventDefault();
      pane.store.set(s3.searchOpen ? { searchOpen: false } : { dialog: null });
      return;
    }
    if (e3.key === "Escape" && root.classList.contains("fnc-pseudo-fullscreen") && !s3.searchOpen && !s3.dialog) {
      shell.toggleFullscreen();
      return;
    }
    if (shortcuts && extra?.(e3)) e3.preventDefault();
  };
  const onKeyUp = (e3) => {
    const pane = active();
    if (!pane) return;
    const s3 = pane.store.get();
    if (e3.key === "Escape" && (s3.searchOpen || s3.dialog)) pane.store.set(s3.searchOpen ? { searchOpen: false } : { dialog: null });
  };
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  document.addEventListener("pointerdown", onPointerDown, true);
  return () => {
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
    document.removeEventListener("pointerdown", onPointerDown, true);
  };
}

// src/components/page-layer.ts
var LOOK_VARS = ["--fnc-accent", "--fnc-bg", "--fnc-border", "--fnc-danger", "--fnc-down", "--fnc-font", "--fnc-radius", "--fnc-shadow", "--fnc-surface", "--fnc-text", "--fnc-text-2", "--fnc-text-3", "--fnc-tip-bg", "--fnc-tip-text", "--fnc-up"];
function usePageLayer(anchor, settings) {
  const [layer, setLayer] = s2(null);
  d2(() => {
    const at = anchor.current;
    if (!at) return;
    const doc = at.ownerDocument;
    const el = doc.createElement("div");
    el.className = "fnc-root fnc-layer";
    el.translate = false;
    (doc.fullscreenElement ?? doc.body).appendChild(el);
    const unbindTips = bindTooltips(el);
    setLayer(el);
    return () => {
      unbindTips();
      el.remove();
    };
  }, []);
  d2(() => {
    const at = anchor.current;
    if (!at || !layer) return;
    const copy = () => {
      const widget = at.closest(".fnc-root");
      const from = at.closest(".fnc-stage") ?? widget ?? at;
      if (widget?.dataset.colorScheme) layer.dataset.colorScheme = widget.dataset.colorScheme;
      const dir = widget?.closest("[dir]")?.getAttribute("dir");
      if (dir) layer.setAttribute("dir", dir);
      const cs = getComputedStyle(from);
      for (const name of LOOK_VARS) {
        const value = cs.getPropertyValue(name).trim();
        if (value) layer.style.setProperty(name, value);
        else layer.style.removeProperty(name);
      }
    };
    copy();
    const frame = requestAnimationFrame(copy);
    return () => cancelAnimationFrame(frame);
  }, [layer, settings]);
  return layer;
}

// src/components/color-picker.tsx
var GRAYS = ["#FFFFFF", "#F2F4F6", "#D1D6DB", "#B0B8C1", "#8B95A1", "#6B7684", "#4E5968", "#333D4B", "#191F28", "#000000"];
var HUES = ["#F04452", "#FF9F0A", "#FFD43B", "#94D82D", "#12B886", "#15AABF", "#3182F6", "#4C6EF5", "#7048E8", "#E64980"];
var hex = (n2) => Math.round(Math.max(0, Math.min(255, n2))).toString(16).padStart(2, "0");
function mix(color, t3) {
  const v3 = [1, 3, 5].map((i3) => parseInt(color.slice(i3, i3 + 2), 16));
  const to = t3 > 0 ? 255 : 0;
  const k3 = Math.abs(t3);
  return `#${v3.map((c3) => hex(c3 + (to - c3) * k3)).join("")}`.toUpperCase();
}
var PALETTE = [GRAYS, ...[0.75, 0.5, 0.25].map((t3) => HUES.map((c3) => mix(c3, t3))), HUES, ...[-0.25, -0.5].map((t3) => HUES.map((c3) => mix(c3, t3)))];
var RECENT_KEY = "fnc-drawing-colors";
var RECENT_MAX = 10;
function recentColors() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((c3) => typeof c3 === "string" && /^#[0-9a-f]{6}$/i.test(c3)).slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}
function rememberColor(color) {
  const next = [color, ...recentColors().filter((c3) => c3.toLowerCase() !== color.toLowerCase())].slice(0, RECENT_MAX);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
  }
  return next;
}
var MARGIN = 8;
var same = (a4, b) => a4.slice(0, 7).toLowerCase() === b.slice(0, 7).toLowerCase();
function PaletteBoard({ value, label, t: t3, onPick, onCustom }) {
  const [recent, setRecent] = s2(recentColors);
  const swatch = (color) => /* @__PURE__ */ a3(
    "button",
    {
      type: "button",
      class: "fnc-palette-cell",
      role: "option",
      style: { background: color },
      "aria-label": color,
      "aria-selected": same(color, value),
      onClick: () => onPick(color)
    },
    color
  );
  const hex63 = /^#[0-9a-f]{6}/i.test(value) ? value.slice(0, 7) : "";
  const typed = onCustom ?? onPick;
  const rgb = [1, 3, 5].map((i3) => hex63 ? parseInt(hex63.slice(i3, i3 + 2), 16) : 0);
  const [hexText, setHexText] = s2(hex63.slice(1).toUpperCase());
  y2(() => setHexText(hex63.slice(1).toUpperCase()), [hex63]);
  const channel = (i3, text) => {
    const n2 = Number(text);
    if (text === "" || !Number.isFinite(n2)) return;
    const next = [...rgb];
    next[i3] = Math.max(0, Math.min(255, Math.round(n2)));
    typed(`#${next.map(hex).join("")}`.toUpperCase());
  };
  const keep = () => hex63 && setRecent(rememberColor(hex63.toUpperCase()));
  return /* @__PURE__ */ a3("div", { class: "fnc-palette-board", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-palette-grid", role: "listbox", "aria-label": label, children: PALETTE.map((row2) => row2.map(swatch)) }),
    recent.length > 0 && /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("div", { class: "fnc-palette-title", children: t3.paletteRecent }),
      /* @__PURE__ */ a3("div", { class: "fnc-palette-grid", role: "listbox", "aria-label": t3.paletteRecent, children: recent.map(swatch) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-palette-rgb", children: [
      ["R", "G", "B"].map((name, i3) => /* @__PURE__ */ a3("label", { children: [
        /* @__PURE__ */ a3("span", { children: name }),
        /* @__PURE__ */ a3("input", { type: "number", min: 0, max: 255, inputMode: "numeric", "aria-label": name, value: rgb[i3], onInput: (e3) => channel(i3, e3.target.value), onBlur: keep })
      ] }, name)),
      /* @__PURE__ */ a3("label", { class: "fnc-palette-hex", children: [
        /* @__PURE__ */ a3("span", { children: "#" }),
        /* @__PURE__ */ a3(
          "input",
          {
            maxLength: 6,
            spellcheck: false,
            "aria-label": "HEX",
            value: hexText,
            onInput: (e3) => {
              const v3 = e3.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6).toUpperCase();
              setHexText(v3);
              if (v3.length === 6) typed(`#${v3}`);
            },
            onBlur: keep
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a3("label", { class: "fnc-palette-custom", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-palette-custom-chip", style: { background: hex63 || "#3182F6" } }),
      /* @__PURE__ */ a3("span", { children: t3.paletteCustom }),
      /* @__PURE__ */ a3(
        "input",
        {
          type: "color",
          value: hex63.toLowerCase() || "#3182f6",
          onInput: (e3) => (onCustom ?? onPick)(e3.target.value),
          onChange: (e3) => setRecent(rememberColor(e3.target.value))
        }
      )
    ] })
  ] });
}
function ColorPicker({
  value,
  label,
  t: t3,
  onPick,
  class: cls,
  style,
  tip,
  boardClass,
  onOpen,
  children
}) {
  const [open, setOpen] = s2(false);
  const wrap = _2(null);
  const button = _2(null);
  const pop = _2(null);
  y2(() => {
    if (!open) return;
    const close = (e3) => !wrap.current?.contains(e3.target) && !pop.current?.contains(e3.target) && setOpen(false);
    const esc = (e3) => {
      if (e3.key !== "Escape") return;
      e3.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc, true);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc, true);
    };
  }, [open]);
  return /* @__PURE__ */ a3("span", { class: "fnc-palette-wrap", ref: wrap, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        ref: button,
        class: cls,
        style,
        "data-tip": tip,
        "aria-label": label,
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        onClick: () => {
          if (!open) onOpen?.();
          setOpen(!open);
        },
        children
      }
    ),
    open && /* @__PURE__ */ a3(FloatingBoard, { anchor: button, pop, label, class: boardClass, children: /* @__PURE__ */ a3(
      PaletteBoard,
      {
        value,
        label,
        t: t3,
        onPick: (color) => {
          onPick(color);
          setOpen(false);
        },
        onCustom: onPick
      }
    ) })
  ] });
}
function FloatingBoard({ anchor, pop, label, class: cls, children }) {
  const layer = usePageLayer(anchor);
  d2(() => {
    const el = pop.current;
    const a4 = anchor.current;
    if (!layer || !el || !a4) return;
    layer.classList.add("fnc-layer-pass");
    const place = () => {
      const r3 = a4.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const below = r3.bottom + 6;
      const top = below + el.offsetHeight + MARGIN <= vh ? below : Math.max(MARGIN, r3.top - 6 - el.offsetHeight);
      const left = Math.max(MARGIN, Math.min(vw - MARGIN - el.offsetWidth, r3.left));
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [layer]);
  if (!layer) return null;
  return U(
    /* @__PURE__ */ a3("div", { class: cls ? `fnc-palette ${cls}` : "fnc-palette", ref: pop, role: "dialog", "aria-label": label, onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children }),
    layer
  );
}

// src/components/hover-open.ts
var HIDE_TIP = "fnc-hide-tip";
var OPEN_MS = 140;
var CLOSE_MS = 260;
function useHoverOpen(open, onOpen, group) {
  const timer = _2(null);
  const byHover = _2(false);
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  y2(() => {
    if (open) {
      group?.current?.dispatchEvent(new CustomEvent(HIDE_TIP, { bubbles: true }));
      return;
    }
    byHover.current = false;
    clear();
  }, [open]);
  y2(() => clear, []);
  return {
    onPointerEnter: (e3) => {
      if (e3.pointerType !== "mouse") return;
      clear();
      if (open) return;
      timer.current = setTimeout(() => {
        byHover.current = true;
        onOpen(true);
      }, OPEN_MS);
    },
    onPointerLeave: (e3) => {
      if (e3.pointerType !== "mouse") return;
      clear();
      if (!open || !byHover.current) return;
      timer.current = setTimeout(() => onOpen(false), CLOSE_MS);
    },
    /** The corner button: opens or closes the list — or, when hovering opened it, keeps it open until a click outside. */
    toggle: () => {
      clear();
      if (open && byHover.current) {
        byHover.current = false;
        return;
      }
      onOpen(!open);
    }
  };
}

// src/components/keep-in-view.ts
var MARGIN2 = 8;
function useKeepInView(open) {
  const ref = _2(null);
  d2(() => {
    const el = ref.current;
    if (!open || !el) return;
    el.style.translate = "";
    const fit2 = () => {
      el.style.translate = "";
      el.style.maxHeight = "";
      const r3 = el.getBoundingClientRect();
      const root = el.closest(".fnc-root")?.getBoundingClientRect();
      const maxY = Math.min(document.documentElement.clientHeight, root?.bottom ?? Infinity) - MARGIN2;
      if (r3.bottom > maxY) {
        el.style.maxHeight = `${Math.max(120, Math.floor(maxY - r3.top))}px`;
        el.style.overflowY = "auto";
      }
      const minX = Math.max(0, root?.left ?? 0) + MARGIN2;
      const maxX = Math.min(document.documentElement.clientWidth, root?.right ?? Infinity) - MARGIN2;
      let dx = 0;
      if (r3.right > maxX) dx = maxX - r3.right;
      if (r3.left + dx < minX) dx = minX - r3.left;
      if (dx) el.style.translate = `${Math.round(dx)}px 0`;
    };
    fit2();
    window.addEventListener("resize", fit2);
    return () => window.removeEventListener("resize", fit2);
  }, [open]);
  return ref;
}
function useBesideAnchor(open, anchor) {
  const ref = _2(null);
  d2(() => {
    const el = ref.current;
    const a4 = anchor.current;
    if (!open || !el || !a4) return;
    const place = () => {
      const r3 = a4.getBoundingClientRect();
      el.style.position = "fixed";
      el.style.left = "0px";
      el.style.top = "0px";
      const origin = el.getBoundingClientRect();
      const vh = document.documentElement.clientHeight;
      const top = Math.max(MARGIN2, Math.min(r3.top, vh - MARGIN2 - el.offsetHeight));
      el.style.left = `${Math.round(r3.right + 8 - origin.left)}px`;
      el.style.top = `${Math.round(top - origin.top)}px`;
    };
    place();
    const bar = a4.closest(".fnc-drawbar");
    window.addEventListener("resize", place);
    bar?.addEventListener("scroll", place);
    return () => {
      window.removeEventListener("resize", place);
      bar?.removeEventListener("scroll", place);
    };
  }, [open]);
  return ref;
}

// src/tabler-icons.ts
var TABLER_OUTLINE = {
  "adjustments-horizontal": [["path", { "d": "M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 6l8 0" }], ["path", { "d": "M16 6l4 0" }], ["path", { "d": "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 12l2 0" }], ["path", { "d": "M10 12l10 0" }], ["path", { "d": "M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }], ["path", { "d": "M4 18l11 0" }], ["path", { "d": "M19 18l1 0" }]],
  "arrow-back-up": [["path", { "d": "M9 14l-4 -4l4 -4" }], ["path", { "d": "M5 10h11a4 4 0 1 1 0 8h-1" }]],
  "arrow-bar-to-down": [["path", { "d": "M4 20l16 0" }], ["path", { "d": "M12 14l0 -10" }], ["path", { "d": "M12 14l4 -4" }], ["path", { "d": "M12 14l-4 -4" }]],
  "arrow-bar-to-up": [["path", { "d": "M12 10l0 10" }], ["path", { "d": "M12 10l4 4" }], ["path", { "d": "M12 10l-4 4" }], ["path", { "d": "M4 4l16 0" }]],
  "arrow-forward-up": [["path", { "d": "M15 14l4 -4l-4 -4" }], ["path", { "d": "M19 10h-11a4 4 0 1 0 0 8h1" }]],
  "arrows-diff": [["path", { "d": "M11 16h10" }], ["path", { "d": "M11 16l4 4" }], ["path", { "d": "M11 16l4 -4" }], ["path", { "d": "M13 8h-10" }], ["path", { "d": "M13 8l-4 4" }], ["path", { "d": "M13 8l-4 -4" }]],
  "arrows-maximize": [["path", { "d": "M16 4l4 0l0 4" }], ["path", { "d": "M14 10l6 -6" }], ["path", { "d": "M8 20l-4 0l0 -4" }], ["path", { "d": "M4 20l6 -6" }], ["path", { "d": "M16 20l4 0l0 -4" }], ["path", { "d": "M14 14l6 6" }], ["path", { "d": "M8 4l-4 0l0 4" }], ["path", { "d": "M4 4l6 6" }]],
  "arrows-minimize": [["path", { "d": "M5 9l4 0l0 -4" }], ["path", { "d": "M3 3l6 6" }], ["path", { "d": "M5 15l4 0l0 4" }], ["path", { "d": "M3 21l6 -6" }], ["path", { "d": "M19 9l-4 0l0 -4" }], ["path", { "d": "M15 9l6 -6" }], ["path", { "d": "M19 15l-4 0l0 4" }], ["path", { "d": "M15 15l6 6" }]],
  "arrows-move": [["path", { "d": "M18 9l3 3l-3 3" }], ["path", { "d": "M15 12h6" }], ["path", { "d": "M6 9l-3 3l3 3" }], ["path", { "d": "M3 12h6" }], ["path", { "d": "M9 18l3 3l3 -3" }], ["path", { "d": "M12 15v6" }], ["path", { "d": "M15 6l-3 -3l-3 3" }], ["path", { "d": "M12 3v6" }]],
  "arrows-vertical": [["path", { "d": "M8 7l4 -4l4 4" }], ["path", { "d": "M8 17l4 4l4 -4" }], ["path", { "d": "M12 3l0 18" }]],
  "aspect-ratio": [["path", { "d": "M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" }], ["path", { "d": "M7 12v-3h3" }], ["path", { "d": "M17 12v3h-3" }]],
  "bell": [["path", { "d": "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" }], ["path", { "d": "M9 17v1a3 3 0 0 0 6 0v-1" }]],
  "calendar": [["path", { "d": "M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" }], ["path", { "d": "M16 3v4" }], ["path", { "d": "M8 3v4" }], ["path", { "d": "M4 11h16" }]],
  "camera": [["path", { "d": "M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" }], ["path", { "d": "M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }]],
  "chart-line": [["path", { "d": "M4 19l16 0" }], ["path", { "d": "M4 15l4 -6l4 2l4 -5l4 4" }]],
  "check": [["path", { "d": "M5 12l5 5l10 -10" }]],
  "chevron-down": [["path", { "d": "M6 9l6 6l6 -6" }]],
  "chevron-left": [["path", { "d": "M15 6l-6 6l6 6" }]],
  "chevron-right": [["path", { "d": "M9 6l6 6l-6 6" }]],
  "chevron-up": [["path", { "d": "M6 15l6 -6l6 6" }]],
  "chevrons-left": [["path", { "d": "M11 7l-5 5l5 5" }], ["path", { "d": "M17 7l-5 5l5 5" }]],
  "chevrons-right": [["path", { "d": "M7 7l5 5l-5 5" }], ["path", { "d": "M13 7l5 5l-5 5" }]],
  "clock": [["path", { "d": "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }], ["path", { "d": "M12 7v5l3 3" }]],
  "copy": [["path", { "d": "M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" }], ["path", { "d": "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" }]],
  "dice-3": [["path", { "d": "M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" }], ["path", { "d": "M8 8.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }], ["path", { "d": "M15 15.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }], ["path", { "d": "M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0", "fill": "currentColor" }]],
  "eraser": [["path", { "d": "M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3" }], ["path", { "d": "M18 13.3l-6.3 -6.3" }]],
  "eye": [["path", { "d": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }], ["path", { "d": "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" }]],
  "eye-off": [["path", { "d": "M10.585 10.587a2 2 0 0 0 2.829 2.828" }], ["path", { "d": "M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" }], ["path", { "d": "M3 3l18 18" }]],
  "grip-vertical": [["path", { "d": "M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }]],
  "letter-t": [["path", { "d": "M6 4l12 0" }], ["path", { "d": "M12 4l0 16" }]],
  "link": [["path", { "d": "M9 15l6 -6" }], ["path", { "d": "M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" }], ["path", { "d": "M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" }]],
  "lock": [["path", { "d": "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6" }], ["path", { "d": "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }], ["path", { "d": "M8 11v-4a4 4 0 1 1 8 0v4" }]],
  "lock-open": [["path", { "d": "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6" }], ["path", { "d": "M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M8 11v-5a4 4 0 0 1 8 0" }]],
  "magnet": [["path", { "d": "M4 13v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a2 2 0 0 0 6 0v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a8 8 0 0 1 -16 0" }], ["path", { "d": "M4 8l5 0" }], ["path", { "d": "M15 8l4 0" }]],
  "maximize": [["path", { "d": "M4 8v-2a2 2 0 0 1 2 -2h2" }], ["path", { "d": "M4 16v2a2 2 0 0 0 2 2h2" }], ["path", { "d": "M16 4h2a2 2 0 0 1 2 2v2" }], ["path", { "d": "M16 20h2a2 2 0 0 0 2 -2v-2" }]],
  "minimize": [["path", { "d": "M15 19v-2a2 2 0 0 1 2 -2h2" }], ["path", { "d": "M15 5v2a2 2 0 0 0 2 2h2" }], ["path", { "d": "M5 15h2a2 2 0 0 1 2 2v2" }], ["path", { "d": "M5 9h2a2 2 0 0 0 2 -2v-2" }]],
  "minus": [["path", { "d": "M5 12l14 0" }]],
  "palette": [["path", { "d": "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25" }], ["path", { "d": "M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }], ["path", { "d": "M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }]],
  "pencil": [["path", { "d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" }], ["path", { "d": "M13.5 6.5l4 4" }]],
  "player-skip-back": [["path", { "d": "M20 5v14l-12 -7l12 -7" }], ["path", { "d": "M4 5l0 14" }]],
  "player-skip-forward": [["path", { "d": "M4 5v14l12 -7l-12 -7" }], ["path", { "d": "M20 5l0 14" }]],
  "plus": [["path", { "d": "M12 5l0 14" }], ["path", { "d": "M5 12l14 0" }]],
  "pointer": [["path", { "d": "M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563" }]],
  "refresh": [["path", { "d": "M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" }], ["path", { "d": "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" }]],
  "search": [["path", { "d": "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }], ["path", { "d": "M21 21l-6 -6" }]],
  "settings": [["path", { "d": "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065" }], ["path", { "d": "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }]],
  "stack-2": [["path", { "d": "M12 4l-8 4l8 4l8 -4l-8 -4" }], ["path", { "d": "M4 12l8 4l8 -4" }], ["path", { "d": "M4 16l8 4l8 -4" }]],
  "star": [["path", { "d": "M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" }]],
  "template": [["path", { "d": "M4 5a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -2" }], ["path", { "d": "M4 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" }], ["path", { "d": "M14 12l6 0" }], ["path", { "d": "M14 16l6 0" }], ["path", { "d": "M14 20l6 0" }]],
  "trash": [["path", { "d": "M4 7l16 0" }], ["path", { "d": "M10 11l0 6" }], ["path", { "d": "M14 11l0 6" }], ["path", { "d": "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" }], ["path", { "d": "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" }]],
  "wind": [["path", { "d": "M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24" }], ["path", { "d": "M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24" }], ["path", { "d": "M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24" }]],
  "x": [["path", { "d": "M18 6l-12 12" }], ["path", { "d": "M6 6l12 12" }]]
};
var TABLER_FILLED = {
  "player-pause": [["path", { "d": "M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" }], ["path", { "d": "M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" }]],
  "player-play": [["path", { "d": "M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" }]],
  "star": [["path", { "d": "M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" }]]
};

// src/icons.tsx
var TABLER_STROKE = 1.75;
function Tabler({ name, size = 20 }) {
  return /* @__PURE__ */ a3("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": TABLER_STROKE, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", children: TABLER_OUTLINE[name].map(([tag, attrs], i3) => k(tag, { key: i3, ...attrs })) });
}
function TablerFilled({ name, size = 20 }) {
  return /* @__PURE__ */ a3("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: TABLER_FILLED[name].map(([tag, attrs], i3) => k(tag, { key: i3, ...attrs })) });
}
function Icon({ children, size = 20 }) {
  return /* @__PURE__ */ a3(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.6",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      children
    }
  );
}
var SearchIcon = () => /* @__PURE__ */ a3(Tabler, { name: "search", size: 18 });
var CloseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "x" });
var CameraIcon = () => /* @__PURE__ */ a3(Tabler, { name: "camera" });
var ExpandIcon = () => /* @__PURE__ */ a3(Tabler, { name: "maximize" });
var CollapseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "minimize" });
var MinusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "minus", size: 18 });
var CheckIcon = () => /* @__PURE__ */ a3(Tabler, { name: "check", size: 16 });
var BellIcon = () => /* @__PURE__ */ a3(Tabler, { name: "bell", size: 18 });
var PlusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "plus", size: 18 });
var ChevronLeftIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-left", size: 18 });
var ChevronRightIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-right", size: 18 });
var ResetIcon = () => /* @__PURE__ */ a3(Tabler, { name: "refresh", size: 18 });
var ToRealtimeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevrons-right", size: 18 });
var ChevronDownIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-down", size: 14 });
var CursorIcon = () => /* @__PURE__ */ a3(Tabler, { name: "pointer" });
var TrendLineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M5 15L15 5" }),
  /* @__PURE__ */ a3("circle", { cx: "5", cy: "15", r: "1.6", fill: "currentColor" }),
  /* @__PURE__ */ a3("circle", { cx: "15", cy: "5", r: "1.6", fill: "currentColor" })
] });
var HorizontalLineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 10h14" }),
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "1.6", fill: "currentColor" })
] });
var FibonacciIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 3.5h14M3 7.4h14M3 9.9h14M3 12.3h14M3 16.5h14" }),
  /* @__PURE__ */ a3("path", { d: "M4.5 16.5 15.5 3.5", "stroke-dasharray": "1.6 1.8", opacity: "0.7" })
] });
var TrashIcon = () => /* @__PURE__ */ a3(Tabler, { name: "trash" });
var PencilIcon = () => /* @__PURE__ */ a3(Tabler, { name: "pencil" });
var CandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M6.5 3.5v13M13.5 3.5v13" }),
  /* @__PURE__ */ a3("rect", { x: "4.5", y: "6", width: "4", height: "6", rx: "0.8", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "11.5", y: "8", width: "4", height: "5", rx: "0.8" })
] });
var HollowCandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M6.5 3.5v2.5M6.5 12v4.5M13.5 3.5v4.5M13.5 13v3.5" }),
  /* @__PURE__ */ a3("rect", { x: "4.5", y: "6", width: "4", height: "6", rx: "0.8" }),
  /* @__PURE__ */ a3("rect", { x: "11.5", y: "8", width: "4", height: "5", rx: "0.8", fill: "currentColor" })
] });
var HeikinAshiIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M5 4v12M10 3v12M15 5v11" }),
  /* @__PURE__ */ a3("rect", { x: "3.3", y: "7", width: "3.4", height: "5", rx: "0.7", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "8.3", y: "5.5", width: "3.4", height: "6", rx: "0.7", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "13.3", y: "7.5", width: "3.4", height: "5", rx: "0.7" })
] });
var LineChartIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7" }) });
var OhlcBarsIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M6 4v12M3.5 7H6M6 13h2.5M14 3v13M11.5 12H14M14 6h2.5" }) });
var StepLineIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M3 14h4V9h4v3h3V5h3" }) });
var BaselineIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 10h14", "stroke-dasharray": "2 2" }),
  /* @__PURE__ */ a3("path", { d: "M3 12l3.5-5 3.5 3 3-6 4 9" })
] });
var AreaChartIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7" }),
  /* @__PURE__ */ a3("path", { d: "M3 14l4.5-5 3.5 3 6-7V17H3z", fill: "currentColor", "fill-opacity": "0.25", stroke: "none" })
] });
var VolumeCandlesIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M4.5 4v12M10 3v14M15.5 6v9" }),
  /* @__PURE__ */ a3("rect", { x: "3.6", y: "7", width: "1.8", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "6", width: "6", height: "7", rx: "0.8", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "14", y: "8", width: "3", height: "4", rx: "0.6" })
] });
var FootprintIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M4 3v14" }),
  /* @__PURE__ */ a3("rect", { x: "3.2", y: "6", width: "1.6", height: "7", rx: "0.4", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "4", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "4", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "8.7", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "8.7", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "7", y: "13.4", width: "4.5", height: "2.6", rx: "0.5" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "13.4", width: "4.5", height: "2.6", rx: "0.5", fill: "currentColor" })
] });
var RenkoIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("rect", { x: "2.5", y: "11", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "7.5", y: "7", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "3", width: "4", height: "4", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "12.5", y: "7.5", width: "4", height: "4", rx: "0.5" })
] });
var KagiIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 15V8h4v5h4V4h5v8" }),
  /* @__PURE__ */ a3("path", { d: "M11 4v5", "stroke-width": "2.8" })
] });
var LineBreakIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("rect", { x: "2.5", y: "11", width: "3.5", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "6.5", y: "6", width: "3.5", height: "5", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "10.5", y: "3", width: "3.5", height: "3", rx: "0.5", fill: "currentColor" }),
  /* @__PURE__ */ a3("rect", { x: "14.5", y: "3", width: "3.5", height: "9", rx: "0.5" })
] });
var PointFigureIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 12l3 3M6 12l-3 3M3 8l3 3M6 8l-3 3M3 4l3 3M6 4l-3 3", "stroke-width": "1.3" }),
  /* @__PURE__ */ a3("circle", { cx: "11", cy: "7.5", r: "1.6" }),
  /* @__PURE__ */ a3("circle", { cx: "11", cy: "11.5", r: "1.6" }),
  /* @__PURE__ */ a3("path", { d: "M14 10l3 3M17 10l-3 3M14 6l3 3M17 6l-3 3", "stroke-width": "1.3" })
] });
var IndicatorIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chart-line" });
var GearIcon = () => /* @__PURE__ */ a3(Tabler, { name: "settings", size: 14 });
var LevelsIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3 5h9M3 10h14M3 15h11" }),
  /* @__PURE__ */ a3("circle", { cx: "15", cy: "5", r: "1.4" }),
  /* @__PURE__ */ a3("circle", { cx: "17", cy: "15", r: "1.4" })
] });
var SmallPlusIcon = () => /* @__PURE__ */ a3(Tabler, { name: "plus", size: 14 });
var SmallCloseIcon = () => /* @__PURE__ */ a3(Tabler, { name: "x", size: 14 });
var EyeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eye", size: 14 });
var EyeOffIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eye-off", size: 14 });
var ChevronUpIcon = () => /* @__PURE__ */ a3(Tabler, { name: "chevron-up", size: 14 });
var ToChartIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrow-bar-to-up", size: 14 });
var ToPaneIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrow-bar-to-down", size: 14 });
var MagnetIcon = () => /* @__PURE__ */ a3(Tabler, { name: "magnet" });
var FavoritesIcon = () => /* @__PURE__ */ a3(Tabler, { name: "star" });
var StarIcon = ({ filled = false }) => filled ? /* @__PURE__ */ a3(TablerFilled, { name: "star", size: 16 }) : /* @__PURE__ */ a3(Tabler, { name: "star", size: 16 });
var CalendarIcon = () => /* @__PURE__ */ a3(Tabler, { name: "calendar", size: 16 });
var DiceIcon = () => /* @__PURE__ */ a3(Tabler, { name: "dice-3", size: 16 });
var SettingsIcon = () => /* @__PURE__ */ a3(Tabler, { name: "settings" });
var FunnestMark = () => /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ a3("rect", { width: "32", height: "32", rx: "9", fill: "#6C4DFF" }),
  /* @__PURE__ */ a3("path", { d: "M7 13.5C9.5 21.5 17 23.5 23.4 11.2", stroke: "#fff", "stroke-width": "3.2", "stroke-linecap": "round" }),
  /* @__PURE__ */ a3("circle", { cx: "24.6", cy: "8.6", r: "2.9", fill: "#FFD43B" })
] });
var MaximizeIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-maximize", size: 16 });
var MovePaneIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-move", size: 16 });
var RestoreIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-minimize", size: 16 });
var CompareIcon = () => /* @__PURE__ */ a3(Tabler, { name: "arrows-diff" });
var ReplayIcon = () => /* @__PURE__ */ a3(Tabler, { name: "player-skip-back" });
var PlayIcon = () => /* @__PURE__ */ a3(TablerFilled, { name: "player-play", size: 18 });
var PauseIcon = () => /* @__PURE__ */ a3(TablerFilled, { name: "player-pause", size: 18 });
var StepIcon = () => /* @__PURE__ */ a3(Tabler, { name: "player-skip-forward", size: 18 });
var SvgIcon = ({ markup }) => markup.trim().startsWith("<svg") ? /* @__PURE__ */ a3("span", { class: "fnc-svg-icon", dangerouslySetInnerHTML: { __html: markup } }) : /* @__PURE__ */ a3(
  "svg",
  {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.6",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    dangerouslySetInnerHTML: { __html: markup }
  }
);
var CornerIcon = () => /* @__PURE__ */ a3("svg", { width: "6", height: "6", viewBox: "0 0 6 6", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M6 0v6H0z", fill: "currentColor" }) });
var ToolsIcon = () => /* @__PURE__ */ a3(Tabler, { name: "adjustments-horizontal", size: 18 });
var GripIcon = () => /* @__PURE__ */ a3(Tabler, { name: "grip-vertical" });
var PaletteIcon = () => /* @__PURE__ */ a3(Tabler, { name: "palette" });
var LockIcon = ({ open = false }) => open ? /* @__PURE__ */ a3(Tabler, { name: "lock-open" }) : /* @__PURE__ */ a3(Tabler, { name: "lock" });
var CrossCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("path", { d: "M10 3v14M3 10h14" }) });
var DotCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "2.6", fill: "currentColor" }) });
var DemoCursorIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "6.5", opacity: "0.5" }),
  /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "2.2", fill: "currentColor" })
] });
var EraserIcon = () => /* @__PURE__ */ a3(Tabler, { name: "eraser" });
var KeepDrawingIcon = () => /* @__PURE__ */ a3(Icon, { children: [
  /* @__PURE__ */ a3("path", { d: "M3.5 13.5 11 6l3 3-7.5 7.5H3.5z" }),
  /* @__PURE__ */ a3("path", { d: "M13 3.5a3.5 3.5 0 0 1 3.5 3.5M15 2l1.5 1.5L15 5" })
] });
var DrawingsEyeIcon = ({ off = false }) => off ? /* @__PURE__ */ a3(Tabler, { name: "eye-off" }) : /* @__PURE__ */ a3(Tabler, { name: "eye" });
var TextIcon = () => /* @__PURE__ */ a3(Tabler, { name: "letter-t" });

// src/store.ts
var Store = class {
  constructor(state) {
    this.state = state;
  }
  state;
  listeners = /* @__PURE__ */ new Set();
  get() {
    return this.state;
  }
  set(patch) {
    let changed = false;
    for (const key in patch) {
      if (!Object.is(patch[key], this.state[key])) {
        changed = true;
        break;
      }
    }
    if (!changed) return;
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
};
function useStore(store) {
  const [state, setState] = s2(store.get());
  y2(() => {
    setState(store.get());
    return store.subscribe(() => setState(store.get()));
  }, [store]);
  return state;
}

// src/components/drawing-toolbar.tsx
var BUILTIN_ICONS = {
  trendline: TrendLineIcon,
  horizontal: HorizontalLineIcon,
  fibonacci: FibonacciIcon
};
function ToolIcon({ def, locale }) {
  const Builtin = BUILTIN_ICONS[def.type];
  if (Builtin) return /* @__PURE__ */ a3(Builtin, {});
  if (def.icon) return /* @__PURE__ */ a3(SvgIcon, { markup: def.icon });
  return /* @__PURE__ */ a3("span", { class: "fnc-tool-letter", children: localize(def.name, locale).slice(0, 1) });
}
function toolGroups(defs) {
  const groups = /* @__PURE__ */ new Map();
  for (const def of defs) {
    const key = def.group ?? def.type;
    groups.set(key, [...groups.get(key) ?? [], def]);
  }
  return [...groups];
}
var touchDevice = () => typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
function ToolGroup({
  ctx,
  tools,
  open,
  onOpen,
  onPick
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [chosen, setChosen] = s2(tools[0].type);
  const armed = tools.find((d3) => d3.type === s3.drawingTool);
  const current = armed ?? tools.find((d3) => d3.type === chosen) ?? tools[0];
  const name = localize(current.name, s3.locale);
  const ref = _2(null);
  const [sheet, setSheet] = s2(false);
  const finger = _2(false);
  const menu = useBesideAnchor(open && !sheet, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) setSheet(false);
  }, [open]);
  const pointer = (e3) => finger.current = e3.pointerType !== "mouse" && touchDevice();
  const openSheet = () => {
    setSheet(true);
    onOpen(true);
  };
  y2(() => {
    if (!open || sheet) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open, sheet]);
  const pick = (def) => {
    setChosen(def.type);
    onOpen(false);
    onPick(def.type);
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, ...tools.length > 1 ? { onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave } : {}, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": !!armed, onPointerDown: pointer, onClick: () => finger.current && tools.length > 1 ? openSheet() : pick(current), children: /* @__PURE__ */ a3(ToolIcon, { def: current, locale: s3.locale }) }),
    tools.length > 1 && /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.moreTools}: ${name}`, "aria-haspopup": "menu", "aria-expanded": open, onPointerDown: pointer, onClick: () => finger.current ? openSheet() : hover.toggle(), children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && sheet && /* @__PURE__ */ a3(ToolSheet, { ctx, label: name, tiles: tools.every((d3) => d3.tile), onClose: () => onOpen(false), children: list() }),
    open && !sheet && /* @__PURE__ */ a3("div", { class: `fnc-menu fnc-tool-menu${tools.every((d3) => d3.tile) ? " is-tiles" : ""}`, role: "menu", ref: menu, children: list() })
  ] });
  function list() {
    return tools.map((def, i3) => {
      const section = def.section && localize(def.section, s3.locale);
      const heading = section && section !== (tools[i3 - 1]?.section && localize(tools[i3 - 1].section, s3.locale));
      if (def.tile) {
        if (tools[i3 - 1]?.tile && !heading) return null;
        const run = [];
        for (let j2 = i3; j2 < tools.length && tools[j2].tile && (j2 === i3 || (tools[j2].section && localize(tools[j2].section, s3.locale)) === section); j2++) run.push(tools[j2]);
        return /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3("div", { class: `fnc-tool-tiles${i3 > 0 ? " is-after" : ""}`, role: "group", "aria-label": section ?? name, children: run.map((d3) => /* @__PURE__ */ a3("button", { class: "fnc-tool-tile", role: "menuitemradio", "aria-checked": d3.type === current.type, "aria-label": localize(d3.name, s3.locale), onClick: () => pick(d3), children: /* @__PURE__ */ a3(ToolIcon, { def: d3, locale: s3.locale }) })) }) }, def.type);
      }
      return /* @__PURE__ */ a3($, { children: [
        heading && /* @__PURE__ */ a3("div", { class: `fnc-tool-section${i3 > 0 ? " is-after" : ""}`, role: "presentation", children: section }),
        /* @__PURE__ */ a3("div", { class: "fnc-tool-row", children: [
          /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitemradio", "aria-checked": def.type === current.type, onClick: () => pick(def), children: [
            /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale }),
            /* @__PURE__ */ a3("span", { children: localize(def.name, s3.locale) })
          ] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-tool-fav",
              "aria-pressed": s3.favoriteTools.includes(def.type),
              "aria-label": `${s3.favoriteTools.includes(def.type) ? t3.unfavoriteTool : t3.favoriteTool}: ${localize(def.name, s3.locale)}`,
              "data-tip": s3.favoriteTools.includes(def.type) ? t3.unfavoriteTool : t3.favoriteTool,
              onClick: () => ctx.toggleFavoriteTool(def.type),
              children: /* @__PURE__ */ a3(StarIcon, { filled: s3.favoriteTools.includes(def.type) })
            }
          )
        ] })
      ] }, def.type);
    });
  }
}
function ToolSheet({ ctx, label, tiles, onClose, children }) {
  const anchor = _2(null);
  const layer = usePageLayer(anchor, ctx.chart.settings);
  const panel = _2(null);
  const body = _2(null);
  const drag = _2(null);
  const [dy, setDy] = s2(0);
  const [shown, setShown] = s2(false);
  const [leaving, setLeaving] = s2(false);
  y2(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const esc = (e3) => e3.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  const close = () => {
    setLeaving(true);
    setTimeout(onClose, 180);
  };
  const start = (e3, fromList) => {
    if (fromList && (body.current?.scrollTop ?? 0) > 0) return;
    drag.current = { id: e3.pointerId, y0: e3.clientY, t0: performance.now(), dy: 0 };
  };
  const move = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    d3.dy = Math.max(0, e3.clientY - d3.y0);
    if (d3.dy > 4 && !panel.current?.hasPointerCapture(e3.pointerId)) panel.current?.setPointerCapture(e3.pointerId);
    setDy(d3.dy);
  };
  const end = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    drag.current = null;
    const speed = d3.dy / Math.max(1, performance.now() - d3.t0);
    if (d3.dy > 90 || d3.dy > 24 && speed > 0.5) close();
    else setDy(0);
  };
  const sheet = /* @__PURE__ */ a3("div", { class: `fnc-sheet-backdrop${shown && !leaving ? " is-shown" : ""}`, onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      ref: panel,
      class: "fnc-sheet",
      role: "dialog",
      "aria-label": label,
      style: { transform: shown && !leaving ? `translateY(${dy}px)` : "translateY(100%)", transition: drag.current ? "none" : void 0 },
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: end,
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sheet-grip", onPointerDown: (e3) => start(e3, false), children: /* @__PURE__ */ a3("span", {}) }),
        /* @__PURE__ */ a3("div", { ref: body, class: `fnc-sheet-body fnc-tool-menu${tiles ? " is-tiles" : ""}`, role: "menu", onPointerDown: (e3) => start(e3, true), children })
      ]
    }
  ) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(sheet, layer)
  ] });
}
var CURSORS = [
  { mode: "cross", label: "cursorCross", Icon: CrossCursorIcon },
  { mode: "dot", label: "cursorDot", Icon: DotCursorIcon },
  { mode: "arrow", label: "cursorArrow", Icon: CursorIcon },
  { mode: "demo", label: "cursorDemo", Icon: DemoCursorIcon },
  { mode: "eraser", label: "cursorEraser", Icon: EraserIcon }
];
function CursorGroup({ ctx, open, onOpen, onPick }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  const cursors = [
    ...CURSORS.map((c3) => ({ mode: c3.mode, name: t3[c3.label], Icon: c3.Icon })),
    ...ctx.chart.cursorDefinitions().map((c3) => ({ mode: c3.mode, name: localize(c3.name, s3.locale), Icon: () => /* @__PURE__ */ a3(SvgIcon, { markup: c3.icon }) }))
  ];
  const current = cursors.find((c3) => c3.mode === s3.cursorMode) ?? cursors[0];
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const name = `${t3.cursor}: ${current.name}`;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": s3.drawingTool === null, onClick: onPick, children: /* @__PURE__ */ a3(current.Icon, {}) }),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.cursorModes}: ${current.name}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.cursorModes }),
      cursors.map((c3) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-menu-item",
          role: "menuitemradio",
          "aria-checked": c3.mode === current.mode,
          onClick: () => {
            ctx.setCursorMode(c3.mode);
            onOpen(false);
            onPick();
          },
          children: [
            /* @__PURE__ */ a3(c3.Icon, {}),
            /* @__PURE__ */ a3("span", { children: c3.name })
          ]
        },
        c3.mode
      ))
    ] })
  ] });
}
function MagnetGroup({ ctx, open, onOpen }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const strengths = [
    { mode: "weak", label: t3.magnetWeak, sub: t3.magnetWeakSub },
    { mode: "strong", label: t3.magnetStrong, sub: t3.magnetStrongSub }
  ];
  const now = strengths.find((x3) => x3.mode === (s3.magnet ? s3.magnetMode : s3.magnetStrength));
  const name = s3.magnet ? `${t3.magnet}: ${now.label}` : t3.magnet;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": name, "aria-label": name, "aria-pressed": s3.magnet, "data-magnet": s3.magnet ? s3.magnetMode : "off", onClick: () => ctx.setMagnetMode(s3.magnet ? "off" : s3.magnetStrength), children: /* @__PURE__ */ a3(MagnetIcon, {}) }),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.magnetModes}: ${now.label}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu fnc-magnet-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.magnetModes }),
      strengths.map((x3) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-menu-item fnc-magnet-item",
          role: "menuitemradio",
          "aria-checked": s3.magnet && s3.magnetMode === x3.mode,
          onClick: () => {
            ctx.setMagnetMode(x3.mode);
            onOpen(false);
          },
          children: [
            /* @__PURE__ */ a3(MagnetIcon, {}),
            /* @__PURE__ */ a3("span", { children: [
              /* @__PURE__ */ a3("b", { children: x3.label }),
              /* @__PURE__ */ a3("small", { children: x3.sub })
            ] })
          ]
        },
        x3.mode
      ))
    ] })
  ] });
}
function FavoritesGroup({
  ctx,
  favorites,
  open,
  onOpen,
  onPick,
  barShown,
  onBarShown
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const ref = _2(null);
  const menu = useBesideAnchor(open, ref);
  const hover = useHoverOpen(open, onOpen, ref);
  y2(() => {
    if (!open) return;
    const close = (e3) => !ref.current?.contains(e3.target) && onOpen(false);
    const esc = (e3) => e3.key === "Escape" && onOpen(false);
    document.addEventListener("pointerdown", close, true);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close, true);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const shown = barShown && favorites.length > 0;
  const tip = favorites.length === 0 ? t3.favorites : shown ? t3.favoritesBarHide : t3.favoritesBarShow;
  return /* @__PURE__ */ a3("div", { class: "fnc-tool-group", ref, "data-open": open, onPointerEnter: hover.onPointerEnter, onPointerLeave: hover.onPointerLeave, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-fav-group",
        "data-tip": tip,
        "aria-label": tip,
        "aria-pressed": shown,
        onClick: () => {
          if (favorites.length === 0) return hover.toggle();
          onOpen(false);
          onBarShown(!shown);
        },
        children: /* @__PURE__ */ a3(FavoritesIcon, {})
      }
    ),
    /* @__PURE__ */ a3("button", { class: "fnc-tool-more", "aria-label": `${t3.moreTools}: ${t3.favorites}`, "aria-haspopup": "menu", "aria-expanded": open, onClick: hover.toggle, children: [
      /* @__PURE__ */ a3("span", { class: "fnc-tool-corner", children: /* @__PURE__ */ a3(CornerIcon, {}) }),
      /* @__PURE__ */ a3("span", { class: "fnc-tool-chevron", children: /* @__PURE__ */ a3(ChevronRightIcon, {}) })
    ] }),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tool-menu fnc-fav-menu", role: "menu", ref: menu, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-tool-section", role: "presentation", children: t3.favorites }),
      favorites.length === 0 && /* @__PURE__ */ a3("p", { class: "fnc-fav-empty", children: t3.favoritesEmpty }),
      favorites.map((def) => /* @__PURE__ */ a3("div", { class: "fnc-tool-row", children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitemradio",
            "aria-checked": s3.drawingTool === def.type,
            onClick: () => {
              onOpen(false);
              onPick(def.type);
            },
            children: [
              /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale }),
              /* @__PURE__ */ a3("span", { children: localize(def.name, s3.locale) })
            ]
          }
        ),
        /* @__PURE__ */ a3("button", { class: "fnc-tool-fav", "aria-pressed": true, "aria-label": `${t3.unfavoriteTool}: ${localize(def.name, s3.locale)}`, "data-tip": t3.unfavoriteTool, onClick: () => ctx.toggleFavoriteTool(def.type), children: /* @__PURE__ */ a3(StarIcon, { filled: true }) })
      ] }, def.type))
    ] })
  ] });
}
var FAVBAR_KEY = "fnc-favbar";
function FavoritesBar({
  ctx,
  host,
  favorites,
  at,
  onMove,
  onHide,
  onPick
}) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const bar = _2(null);
  const [dragAt, setDragAt] = s2(null);
  const frame = () => {
    const area = host.querySelector(".fnc-grid") ?? host;
    const a4 = area.getBoundingClientRect();
    const b = host.getBoundingClientRect();
    return [a4.left - b.left, a4.top - b.top, a4.width, a4.height];
  };
  const [room, setRoom] = s2(frame);
  d2(() => {
    const ro = new ResizeObserver(() => setRoom(frame()));
    ro.observe(host);
    const area = host.querySelector(".fnc-grid");
    if (area) ro.observe(area);
    return () => ro.disconnect();
  }, [host]);
  const [size, setSize] = s2(null);
  d2(() => {
    const el = bar.current;
    if (el && (el.offsetWidth !== size?.[0] || el.offsetHeight !== size?.[1])) setSize([el.offsetWidth, el.offsetHeight]);
  });
  const clamp2 = ([x3, y3]) => {
    const [rx, ry, rw, rh] = room;
    const [w2, h3] = size ?? [0, 0];
    return [Math.round(Math.min(Math.max(rx, x3), rx + Math.max(0, rw - w2))), Math.round(Math.min(Math.max(ry, y3), ry + Math.max(0, rh - h3)))];
  };
  const home = () => [room[0] + (room[2] - (size?.[0] ?? 0)) / 2, room[1] + room[3] - (size?.[1] ?? 0) - 72];
  const place = dragAt ?? (size ? clamp2(at ?? home()) : null);
  const startMove = (e3) => {
    e3.preventDefault();
    const el = bar.current;
    if (!el) return;
    const box = host.getBoundingClientRect();
    const own = el.getBoundingClientRect();
    const from = [own.left - box.left, own.top - box.top];
    const start = [e3.clientX, e3.clientY];
    const next = (ev) => clamp2([from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]]);
    const move = (ev) => setDragAt(next(ev));
    const up = (ev) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      setDragAt(null);
      onMove(next(ev));
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  };
  return U(
    /* @__PURE__ */ a3(
      "div",
      {
        ref: bar,
        class: "fnc-favbar",
        role: "toolbar",
        "aria-label": t3.favorites,
        style: place ? { left: `${place[0]}px`, top: `${place[1]}px` } : { visibility: "hidden" },
        children: [
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-favbar-grip", "data-tip": t3.moveBar, "aria-label": t3.moveBar, onPointerDown: startMove, onDblClick: () => onMove(void 0), children: /* @__PURE__ */ a3(GripIcon, {}) }),
          favorites.map((def) => /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": localize(def.name, s3.locale),
              "aria-label": localize(def.name, s3.locale),
              "aria-pressed": s3.drawingTool === def.type,
              onClick: () => onPick(s3.drawingTool === def.type ? null : def.type),
              children: /* @__PURE__ */ a3(ToolIcon, { def, locale: s3.locale })
            },
            def.type
          )),
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-favbar-hide", "data-tip": t3.favoritesBarHide, "aria-label": t3.favoritesBarHide, onClick: onHide, children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
        ]
      }
    ),
    host
  );
}
function DrawingToolbar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [openGroup, setOpenGroup] = s2(null);
  const barRef = _2(null);
  const [more, setMore] = s2({ up: false, down: false });
  const checkMore = () => {
    const el = barRef.current;
    if (!el) return;
    const scrolls = el.dataset.fit === "scroll";
    const next = { up: scrolls && el.scrollTop > 2, down: scrolls && el.scrollTop + el.clientHeight < el.scrollHeight - 2 };
    setMore((m3) => m3.up === next.up && m3.down === next.down ? m3 : next);
  };
  d2(() => {
    const el = barRef.current;
    if (!el) return;
    const fit2 = () => {
      el.removeAttribute("data-fit");
      if (el.scrollHeight > el.clientHeight) {
        el.dataset.fit = "compact";
        if (el.scrollHeight > el.clientHeight) el.dataset.fit = "scroll";
      }
      checkMore();
    };
    fit2();
    const ro = new ResizeObserver(fit2);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scrollBar = (by) => barRef.current?.scrollBy({ top: by, behavior: "smooth" });
  d2(() => {
    const host = barRef.current?.parentElement;
    if (!host) return;
    host.setAttribute("data-collapsed", String(s3.drawbarCollapsed));
    if (host.hasAttribute("data-fold-ready")) return;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => host.setAttribute("data-fold-ready", "")));
    return () => cancelAnimationFrame(frame);
  }, [s3.drawbarCollapsed]);
  const defs = ctx.chart.drawingDefinitions();
  const groups = toolGroups(defs);
  const favorites = s3.favoriteTools.map((type) => defs.find((d3) => d3.type === type)).filter((d3) => !!d3);
  const [favbar, setFavbarState] = s2(() => readJson(FAVBAR_KEY, { shown: false }));
  const setFavbar = (next) => {
    setFavbarState(next);
    writeJson(FAVBAR_KEY, next);
  };
  const [body, setBody] = s2(null);
  d2(() => setBody(barRef.current?.closest(".fnc-body") ?? null), []);
  const allLocked = s3.drawingsLocked;
  const lockAll = () => ctx.chart.setDrawings(ctx.chart.getDrawings().map((d3) => ({ ...d3, style: { ...d3.style, locked: !allLocked } })));
  const pick = (tool) => {
    ctx.chart.setDrawingTool(tool);
    if (tool && ctx.store.get().drawbarOpen) ctx.store.set({ drawbarOpen: false });
  };
  return /* @__PURE__ */ a3($, { children: [
    s3.drawbarCollapsed && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-tab", "aria-label": t3.expandDrawbar, "data-tip": t3.expandDrawbar, onClick: () => ctx.setDrawbarCollapsed(false), children: /* @__PURE__ */ a3(ChevronRightIcon, {}) }),
    /* @__PURE__ */ a3(
      "div",
      {
        ref: barRef,
        class: "fnc-drawbar",
        role: "toolbar",
        "aria-label": t3.drawingTools,
        "aria-orientation": "vertical",
        "data-open": s3.drawbarOpen,
        "data-collapsed": s3.drawbarCollapsed,
        onScroll: checkMore,
        children: [
          more.up && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-more is-up", "aria-label": t3.moreToolsUp, onClick: () => scrollBar(-160), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          /* @__PURE__ */ a3(CursorGroup, { ctx, open: openGroup === "__cursor", onOpen: (open) => setOpenGroup((cur) => open ? "__cursor" : cur === "__cursor" ? null : cur), onPick: () => pick(null) }),
          /* @__PURE__ */ a3(
            FavoritesGroup,
            {
              ctx,
              favorites,
              open: openGroup === "__favorites",
              onOpen: (open) => setOpenGroup((cur) => open ? "__favorites" : cur === "__favorites" ? null : cur),
              onPick: pick,
              barShown: favbar.shown,
              onBarShown: (shown) => setFavbar({ ...favbar, shown })
            }
          ),
          /* @__PURE__ */ a3("div", { class: "fnc-hsep" }),
          groups.map(([key, tools]) => /* @__PURE__ */ a3(
            ToolGroup,
            {
              ctx,
              tools,
              open: openGroup === key,
              onOpen: (open) => setOpenGroup((cur) => open ? key : cur === key ? null : cur),
              onPick: pick
            },
            key
          )),
          /* @__PURE__ */ a3("div", { class: "fnc-hsep" }),
          /* @__PURE__ */ a3(MagnetGroup, { ctx, open: openGroup === "__magnet", onOpen: (open) => setOpenGroup((cur) => open ? "__magnet" : cur === "__magnet" ? null : cur) }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.keepDrawing, "aria-label": t3.keepDrawing, "aria-pressed": s3.keepDrawing, onClick: () => ctx.setKeepDrawing(!s3.keepDrawing), children: /* @__PURE__ */ a3(KeepDrawingIcon, {}) }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": allLocked ? t3.unlockAll : t3.lockAll,
              "aria-label": allLocked ? t3.unlockAll : t3.lockAll,
              "aria-pressed": allLocked,
              disabled: s3.drawingCount === 0,
              onClick: lockAll,
              children: /* @__PURE__ */ a3(LockIcon, { open: !allLocked })
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": s3.drawingsHidden ? t3.showAll : t3.hideAll,
              "aria-label": s3.drawingsHidden ? t3.showAll : t3.hideAll,
              "aria-pressed": s3.drawingsHidden,
              disabled: s3.drawingCount === 0 && !s3.drawingsHidden,
              onClick: () => ctx.setDrawingsHidden(!s3.drawingsHidden),
              children: /* @__PURE__ */ a3(DrawingsEyeIcon, { off: s3.drawingsHidden })
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn",
              "data-tip": t3.removeAll,
              "aria-label": t3.removeAll,
              disabled: s3.drawingCount === 0,
              onClick: () => ctx.chart.clearDrawings(),
              children: /* @__PURE__ */ a3(TrashIcon, {})
            }
          ),
          /* @__PURE__ */ a3("span", { class: "fnc-spacer" }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-btn fnc-drawbar-collapse",
              "data-tip": t3.collapseDrawbar,
              "aria-label": t3.collapseDrawbar,
              onClick: () => ctx.setDrawbarCollapsed(true),
              children: /* @__PURE__ */ a3(ChevronLeftIcon, {})
            }
          ),
          more.down && /* @__PURE__ */ a3("button", { class: "fnc-drawbar-more is-down", "aria-label": t3.moreToolsDown, onClick: () => scrollBar(160), children: /* @__PURE__ */ a3(ChevronDownIcon, {}) })
        ]
      }
    ),
    body && favbar.shown && favorites.length > 0 && /* @__PURE__ */ a3(
      FavoritesBar,
      {
        ctx,
        host: body,
        favorites,
        at: favbar.at,
        onMove: (at) => setFavbar(at ? { ...favbar, at } : { shown: favbar.shown }),
        onHide: () => setFavbar({ ...favbar, shown: false }),
        onPick: pick
      }
    )
  ] });
}
var SWATCHES = ["#3182F6", "#F04452", "#12B886", "#FF9F0A", "#7048E8"];
var MOD = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "\u2318" : "Ctrl+";
var WIDTHS = [1, 2, 3, 4];
var FONT_SIZES = [10, 12, 14, 16, 20, 24, 32];
var DASH_ORDER = ["solid", "dashed", "dotted"];
var POS_KEY = "fnc-selbar-pos";
var LIFT_KEY = "fnc-selbar-lift";
var SHIFT_KEY = "fnc-selbar-shift";
var TEMPLATES_KEY = "fnc-drawing-templates";
var TEMPLATES_MAX = 20;
var lookOf = (style) => {
  const { width, dash, fontSize, colors, levels, options } = style;
  return {
    ...width ? { width } : {},
    ...dash ? { dash } : {},
    ...fontSize ? { fontSize } : {},
    ...colors ? { colors: { ...colors } } : {},
    ...levels ? { levels: levels.map((l3) => ({ ...l3 })) } : {},
    ...options ? { options: { ...options } } : {}
  };
};
var readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
var writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
};
function DashGlyph({ dash, width = 2 }) {
  const pattern = dash === "dashed" ? "4 3" : dash === "dotted" ? "1 3" : void 0;
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", "stroke-width": width, "stroke-linecap": "round", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M3 10h14", "stroke-dasharray": pattern }) });
}
function MoreIcon() {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "currentColor", "aria-hidden": "true", children: [
    /* @__PURE__ */ a3("circle", { cx: "4.5", cy: "10", r: "1.5" }),
    /* @__PURE__ */ a3("circle", { cx: "10", cy: "10", r: "1.5" }),
    /* @__PURE__ */ a3("circle", { cx: "15.5", cy: "10", r: "1.5" })
  ] });
}
function DrawingCoords({ ctx, drawing, t: t3 }) {
  const tz = ctx.chart.timeZone;
  const toLocal = (time) => new Date(time + timeZoneOffset(time, tz)).toISOString().slice(0, 16);
  const fromLocal = (text) => {
    const asUtc = Date.parse(`${text}:00Z`);
    if (!Number.isFinite(asUtc)) return null;
    const guess = asUtc - timeZoneOffset(asUtc, tz);
    return asUtc - timeZoneOffset(guess, tz);
  };
  const setPoint = (i3, patch) => ctx.chart.updateDrawing(drawing.id, { points: drawing.points.map((p3, j2) => j2 === i3 ? { ...p3, ...patch } : p3) });
  return /* @__PURE__ */ a3("div", { class: "fnc-coords", children: drawing.points.map((p3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-coord-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-coord-name", children: drawing.points.length > 1 ? `${t3.point} ${i3 + 1}` : t3.point }),
    /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-input fnc-coord-price",
        type: "number",
        step: "any",
        defaultValue: String(p3.price),
        "aria-label": `${t3.point} ${i3 + 1} ${t3.price}`,
        onChange: (e3) => {
          const v3 = Number(e3.target.value);
          if (Number.isFinite(v3)) setPoint(i3, { price: v3 });
        }
      }
    ),
    /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-input fnc-coord-time",
        type: "datetime-local",
        defaultValue: toLocal(p3.time),
        "aria-label": `${t3.point} ${i3 + 1} ${t3.time}`,
        onChange: (e3) => {
          const time = fromLocal(e3.target.value);
          if (time !== null) setPoint(i3, { time });
        }
      }
    )
  ] }, `${drawing.id}:${i3}:${p3.time}:${p3.price}`)) });
}
function SelectionBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const d3 = s3.selection;
  const [offset, setOffset] = s2(() => readJson(POS_KEY, [0, 0]));
  const [lift, setLift] = s2(() => readJson(LIFT_KEY, 0));
  const [shift, setShift] = s2(() => readJson(SHIFT_KEY, 0));
  const [menu, setMenu] = s2(null);
  const [sheet, setSheet] = s2(false);
  const [settingsTab, setSettingsTab] = s2("options");
  const selectedId = d3?.id ?? null;
  const openedFor = _2(null);
  y2(() => {
    const keep = openedFor.current !== null && openedFor.current === selectedId;
    openedFor.current = null;
    if (keep) return;
    setMenu(null);
    setSheet(false);
    setNaming(null);
  }, [selectedId]);
  y2(
    () => ctx.chart.on("drawingDoubleClick", (picked) => {
      openedFor.current = picked.id;
      if (touchDevice()) {
        setMenu(null);
        setSheet(true);
        return;
      }
      const def2 = ctx.chart.drawingDefinitions().find((x3) => x3.type === picked.type);
      setSettingsTab(def2?.options?.length ? "options" : "coords");
      setMenu("options");
    }),
    [ctx.chart]
  );
  const [templates, setTemplates] = s2(() => readJson(TEMPLATES_KEY, {}));
  const [naming, setNaming] = s2(null);
  const bar = _2(null);
  d2(() => {
    const pop = bar.current?.querySelector(".fnc-selbar-pop");
    if (!pop || !bar.current) return;
    pop.style.maxHeight = "";
    pop.style.top = "";
    pop.style.bottom = "";
    const host = ctx.root.getBoundingClientRect();
    let r3 = pop.getBoundingClientRect();
    const b = bar.current.getBoundingClientRect();
    let up = r3.bottom <= b.top + 1;
    if (up && r3.height > r3.bottom - Math.max(host.top, 0) - 8 && Math.min(host.bottom, innerHeight) - b.bottom > b.top - Math.max(host.top, 0)) {
      pop.style.top = "calc(100% + 6px)";
      pop.style.bottom = "auto";
      r3 = pop.getBoundingClientRect();
      up = false;
    }
    const room = up ? r3.bottom - Math.max(host.top, 0) - 8 : Math.min(host.bottom, innerHeight) - r3.top - 8;
    if (r3.height > room) {
      pop.style.maxHeight = `${Math.max(120, Math.floor(room))}px`;
      pop.style.overflowY = "auto";
    }
  }, [menu]);
  d2(() => {
    const el = bar.current;
    if (!el || !lift && !shift) return;
    const host = ctx.root.getBoundingClientRect();
    const r3 = el.getBoundingClientRect();
    const over = Math.max(host.top, 0) + 8 - r3.top;
    if (lift && over > 0) setLift(Math.max(0, lift - Math.ceil(over)));
    if (shift > 0 && r3.right > host.right - 4) setShift(Math.max(0, shift - Math.ceil(r3.right - host.right + 4)));
    if (shift < 0 && r3.left < host.left + 4) setShift(Math.min(0, shift + Math.ceil(host.left + 4 - r3.left)));
  });
  if (!d3 || s3.layout.plotWidth <= 0) return null;
  const def = ctx.chart.drawingDefinitions().find((x3) => x3.type === d3.type);
  const style = d3.style ?? {};
  const setStyle = (patch) => ctx.chart.updateDrawing(d3.id, { style: { ...style, ...patch } });
  const setStyleRaw = (next) => ctx.chart.updateDrawing(d3.id, { style: next });
  const current = d3.color ?? SWATCHES[0];
  const pickColor = (color) => {
    if (def?.levels) {
      const { colors: _drop, ...rest } = style;
      ctx.chart.updateDrawing(d3.id, { color, style: { ...rest, levels: drawingLevels(def, d3).map((l3) => ({ ...l3, color })) } });
    } else if (style.colors || style.levels?.some((l3) => l3.color)) {
      const { colors: _drop, ...rest } = style;
      const levels = rest.levels?.map(({ color: _c, ...l3 }) => l3);
      ctx.chart.updateDrawing(d3.id, { color, style: { ...rest, ...levels ? { levels } : {} } });
    } else ctx.chart.updateDrawing(d3.id, { color });
  };
  const slots = def?.levels ? [] : def?.colors ?? [];
  const levelRows = def?.levels ? drawingLevels(def, d3) : [];
  const setLevels = (next) => {
    const { colors: _drop, ...rest } = style;
    setStyleRaw({ ...rest, levels: next });
  };
  const resetLevels = () => {
    const { colors: _c, levels: _l, ...rest } = style;
    setStyleRaw(rest);
  };
  const slotColor = (key, fallback) => style.colors?.[key] ?? d3.color ?? fallback;
  const locked = !!style.locked;
  const dash = style.dash ?? "solid";
  const mine = templates[d3.type] ?? [];
  const keepTemplates = (next) => {
    const all = { ...templates, [d3.type]: next };
    if (!next.length) delete all[d3.type];
    setTemplates(all);
    writeJson(TEMPLATES_KEY, all);
  };
  const saveTemplate = () => {
    const name = (naming ?? "").trim().slice(0, 30);
    if (!name) return setNaming(null);
    keepTemplates([{ name, ...d3.color ? { color: d3.color } : {}, style: lookOf(style) }, ...mine.filter((x3) => x3.name !== name)].slice(0, TEMPLATES_MAX));
    setNaming(null);
    setMenu(null);
  };
  const resetLook = () => {
    const { text, locked: lock, hidden, intervals } = style;
    ctx.chart.updateDrawing(d3.id, {
      color: null,
      style: { ...text !== void 0 ? { text } : {}, ...lock ? { locked: lock } : {}, ...hidden ? { hidden } : {}, ...intervals ? { intervals } : {} }
    });
    setMenu(null);
  };
  const applyTemplate = (tpl) => {
    const { text, locked: lock, hidden } = style;
    ctx.chart.updateDrawing(d3.id, {
      ...tpl.color ? { color: tpl.color } : {},
      style: { ...tpl.style, ...text !== void 0 ? { text } : {}, ...lock ? { locked: lock } : {}, ...hidden ? { hidden } : {} }
    });
    setMenu(null);
  };
  const actions = ctx.drawingActions?.(d3, ctx.chart) ?? [];
  const startMove = (e3) => {
    e3.preventDefault();
    const el = bar.current;
    if (el && getComputedStyle(el).getPropertyValue("--fnc-selbar-dock").trim() === "bottom") {
      const x0 = e3.clientX;
      const y0 = e3.clientY;
      const from2 = lift;
      const fromX = shift;
      const host = ctx.root.getBoundingClientRect();
      const r3 = el.getBoundingClientRect();
      const top = r3.top + from2 - Math.max(host.top, 0) - 8;
      const minX = fromX - Math.max(0, r3.left - host.left - 4);
      const maxX = fromX + Math.max(0, host.right - 4 - r3.right);
      const at = (ev) => Math.round(Math.min(Math.max(0, from2 + y0 - ev.clientY), Math.max(0, top)));
      const atX = (ev) => Math.round(Math.min(Math.max(minX, fromX + ev.clientX - x0), maxX));
      const move2 = (ev) => {
        setLift(at(ev));
        setShift(atX(ev));
      };
      const up2 = (ev) => {
        document.removeEventListener("pointermove", move2);
        document.removeEventListener("pointerup", up2);
        document.removeEventListener("pointercancel", up2);
        const next = at(ev);
        const nextX = atX(ev);
        setLift(next);
        setShift(nextX);
        writeJson(LIFT_KEY, next);
        writeJson(SHIFT_KEY, nextX);
      };
      document.addEventListener("pointermove", move2);
      document.addEventListener("pointerup", up2);
      document.addEventListener("pointercancel", up2);
      return;
    }
    const start = [e3.clientX, e3.clientY];
    const from = offset;
    const move = (ev) => setOffset([from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]]);
    const up = (ev) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      const next = [from[0] + ev.clientX - start[0], from[1] + ev.clientY - start[1]];
      setOffset(next);
      writeJson(POS_KEY, next);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  };
  const phone = touchDevice();
  const hasOptions = !!def?.options && def.options.length > 0;
  const settingsTabs = [
    ...hasOptions ? [["options", t3.drawingOptions]] : [],
    ["coords", t3.coordinates],
    ["visibility", t3.tabVisibility]
  ];
  const widthIndex = Math.max(0, WIDTHS.indexOf(style.width ?? 2));
  const fontIndex = Math.max(0, FONT_SIZES.indexOf(style.fontSize ?? 14));
  const colorsBody = () => /* @__PURE__ */ a3($, { children: [
    slots.map((slot) => {
      const c3 = slotColor(slot.key, slot.color);
      return /* @__PURE__ */ a3("div", { class: "fnc-menu-item fnc-part", children: [
        /* @__PURE__ */ a3(ColorPicker, { class: "fnc-swatch", style: { background: c3 }, value: c3, label: `${localize(slot.name, s3.locale)} ${t3.color}`, t: t3, onPick: (color) => setStyle({ colors: { ...style.colors, [slot.key]: color } }) }),
        /* @__PURE__ */ a3("span", { children: localize(slot.name, s3.locale) })
      ] });
    }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item fnc-part-reset",
        role: "menuitem",
        onClick: () => {
          const { colors: _drop, ...rest } = style;
          ctx.chart.updateDrawing(d3.id, { style: rest });
          setMenu(null);
        },
        children: t3.resetColors
      }
    )
  ] });
  const optionsBody = () => /* @__PURE__ */ a3($, { children: [
    (def?.options ?? []).map((o4) => {
      const value = drawingOption(def, d3, o4.key);
      const set = (v3) => setStyle({ options: { ...style.options, [o4.key]: v3 } });
      if (o4.kind === "toggle")
        return /* @__PURE__ */ a3("label", { class: "fnc-menu-item fnc-option-row", children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", checked: value === true, onChange: (e3) => set(e3.target.checked) }),
          /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) })
        ] });
      if (o4.kind === "choice")
        return /* @__PURE__ */ a3("label", { class: "fnc-option-row fnc-option-field", children: [
          /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select", value: String(value), onChange: (e3) => set(e3.target.value), children: o4.choices?.map((c3) => /* @__PURE__ */ a3("option", { value: c3.value, children: localize(c3.label, s3.locale) })) })
        ] });
      return /* @__PURE__ */ a3("label", { class: "fnc-option-row fnc-option-field", children: [
        /* @__PURE__ */ a3("span", { children: localize(o4.label, s3.locale) }),
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-option-number",
            type: "number",
            step: o4.step ?? "any",
            min: o4.min,
            max: o4.max,
            defaultValue: String(value),
            onChange: (e3) => {
              const v3 = Number(e3.target.value);
              if (Number.isFinite(v3)) set(v3);
            }
          }
        ),
        o4.unit && /* @__PURE__ */ a3("span", { class: "fnc-option-unit", children: o4.unit })
      ] }, `${o4.key}:${String(value)}`);
    }),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item",
        role: "menuitem",
        onClick: () => {
          const { options: _drop, ...rest } = style;
          setStyleRaw(rest);
        },
        children: t3.resetOptions
      }
    )
  ] });
  const levelsBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-levels-list fnc-scroll", children: levelRows.map((l3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-level-row", children: [
      /* @__PURE__ */ a3(
        "input",
        {
          type: "checkbox",
          checked: l3.on !== false,
          "aria-label": `${t3.levelShown} ${l3.value}`,
          onChange: (e3) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, on: e3.target.checked } : x3))
        }
      ),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-level-value",
          type: "number",
          step: "any",
          defaultValue: String(l3.value),
          "aria-label": t3.levelValue,
          onChange: (e3) => {
            const v3 = Number(e3.target.value);
            if (Number.isFinite(v3) && Math.abs(v3) <= 1e3) setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, value: v3 } : x3));
          }
        }
      ),
      /* @__PURE__ */ a3(
        ColorPicker,
        {
          class: "fnc-swatch fnc-level-color",
          style: { background: l3.color ?? "#3182F6" },
          tip: t3.levelColor,
          value: l3.color ?? "",
          label: `${t3.levelColor} ${l3.value}`,
          t: t3,
          onPick: (color) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, color } : x3))
        }
      ),
      /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-input fnc-level-text",
          type: "text",
          maxLength: 40,
          defaultValue: l3.text ?? "",
          placeholder: t3.levelText,
          "aria-label": `${l3.value} ${t3.levelText}`,
          onChange: (e3) => setLevels(levelRows.map((x3, j2) => j2 === i3 ? { ...x3, text: e3.target.value.trim() } : x3))
        }
      ),
      /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.removeLevel, "aria-label": `${l3.value} ${t3.removeLevel}`, onClick: () => setLevels(levelRows.filter((_3, j2) => j2 !== i3)), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] }, `${i3}:${l3.value}`)) }),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-menu-item",
        role: "menuitem",
        onClick: () => {
          const values = levelRows.map((x3) => x3.value);
          const top = values.length ? Math.max(...values) : 0;
          const gap = values.length > 1 ? Math.abs(values[values.length - 1] - values[values.length - 2]) || 1 : 1;
          setLevels([...levelRows, { value: Number((top + gap).toFixed(4)), on: true, color: current }]);
        },
        children: [
          "+ ",
          t3.addLevel
        ]
      }
    ),
    /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: resetLevels, children: t3.resetLevels })
  ] });
  const templateBody = () => /* @__PURE__ */ a3($, { children: [
    mine.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-menu-note", children: t3.noTemplates }),
    mine.map((tpl) => /* @__PURE__ */ a3("div", { class: "fnc-template-row", children: [
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: () => applyTemplate(tpl), children: [
        /* @__PURE__ */ a3("span", { class: "fnc-swatch", style: { background: tpl.color ?? current } }),
        /* @__PURE__ */ a3("svg", { width: "28", height: "12", viewBox: "0 0 28 12", "aria-hidden": "true", children: /* @__PURE__ */ a3(
          "path",
          {
            d: "M2 6h24",
            stroke: tpl.color ?? current,
            "stroke-width": tpl.style.width ?? 2,
            "stroke-linecap": "round",
            "stroke-dasharray": tpl.style.dash === "dashed" ? "4 3" : tpl.style.dash === "dotted" ? "1 3" : void 0
          }
        ) }),
        /* @__PURE__ */ a3("span", { children: tpl.name })
      ] }),
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-ind-btn",
          "data-tip": t3.deleteTemplate,
          "aria-label": `${tpl.name} ${t3.deleteTemplate}`,
          onClick: () => keepTemplates(mine.filter((x3) => x3 !== tpl)),
          children: /* @__PURE__ */ a3(SmallCloseIcon, {})
        }
      )
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-menu-sep" }),
    naming === null ? /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: () => setNaming(""), children: t3.saveTemplate }),
      /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", onClick: resetLook, children: t3.resetDrawingLook })
    ] }) : /* @__PURE__ */ a3(
      "input",
      {
        class: "fnc-selbar-text fnc-template-name",
        value: naming,
        placeholder: t3.templateName,
        "aria-label": t3.templateName,
        maxLength: 30,
        autoFocus: true,
        onInput: (e3) => setNaming(e3.target.value),
        onKeyDown: (e3) => {
          e3.stopPropagation();
          if (e3.key === "Enter") saveTemplate();
          if (e3.key === "Escape") setNaming(null);
        }
      }
    )
  ] });
  const orderBody = () => /* @__PURE__ */ a3($, { children: [
    ["front", t3.bringToFront],
    ["forward", t3.bringForward],
    ["backward", t3.sendBackward],
    ["back", t3.sendToBack]
  ].map(([where, label]) => /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitem", disabled: !ctx.chart.canMoveDrawing(d3.id, where), onClick: () => ctx.chart.moveDrawing(d3.id, where), children: label })) });
  const lineMenu = () => /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": phone ? void 0 : `${t3.lineStyle} \xB7 ${t3.lineWidth}`, "aria-label": `${t3.lineStyle} \xB7 ${t3.lineWidth}`, "aria-expanded": menu === "line", onClick: () => setMenu(menu === "line" ? null : "line"), children: /* @__PURE__ */ a3(DashGlyph, { dash, width: style.width ?? 2 }) }),
    menu === "line" && /* @__PURE__ */ a3("div", { class: phone ? "fnc-menu fnc-selbar-pop fnc-line-pop" : "fnc-menu fnc-selbar-pop fnc-line-pop fnc-line-pop-compact", role: "menu", children: [
      /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
        /* @__PURE__ */ a3("span", { children: t3.lineStyle }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineStyle, children: DASH_ORDER.map((k3) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": dash === k3, "aria-label": k3 === "solid" ? t3.lineSolid : k3 === "dashed" ? t3.lineDashed : t3.lineDotted, onClick: () => setStyle({ dash: k3 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: k3 }) })) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
        /* @__PURE__ */ a3("span", { children: t3.lineWidth }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineWidth, children: WIDTHS.map((w2) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": (style.width ?? 2) === w2, "aria-label": `${w2}px`, onClick: () => setStyle({ width: w2 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: "solid", width: w2 }) })) })
      ] })
    ] })
  ] });
  const noteBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(
      "textarea",
      {
        defaultValue: style.text ?? "",
        placeholder: t3.noteText,
        "aria-label": t3.noteText,
        onInput: (e3) => {
          const text = e3.target.value;
          const { text: _drop, ...rest } = style;
          setStyleRaw(text.trim() ? { ...rest, text } : rest);
        }
      },
      d3.id
    ),
    /* @__PURE__ */ a3("div", { class: "fnc-note-row", children: [
      /* @__PURE__ */ a3(
        ColorPicker,
        {
          class: "fnc-color fnc-color-btn",
          style: { background: style.textColor ?? d3.color ?? "#3182F6" },
          value: style.textColor ?? d3.color ?? "",
          label: t3.textColor,
          t: t3,
          onPick: (textColor) => setStyle({ textColor })
        }
      ),
      /* @__PURE__ */ a3("select", { class: "fnc-select", "aria-label": t3.fontSize, value: String(style.fontSize ?? 14), onChange: (e3) => setStyle({ fontSize: Number(e3.target.value) }), children: [10, 11, 12, 14, 16, 20, 24, 28, 32, 40].map((n2) => /* @__PURE__ */ a3("option", { value: String(n2), children: [
        n2,
        "px"
      ] })) }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-note-toggle", "aria-pressed": !!style.bold, "aria-label": t3.bold, onClick: () => setStyle({ bold: !style.bold }), children: /* @__PURE__ */ a3("b", { children: "B" }) }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-note-toggle", "aria-pressed": !!style.italic, "aria-label": t3.italic, onClick: () => setStyle({ italic: !style.italic }), children: /* @__PURE__ */ a3("i", { children: "I" }) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-note-row", children: [
      /* @__PURE__ */ a3("span", { children: t3.noteH }),
      /* @__PURE__ */ a3("select", { class: "fnc-select", "aria-label": t3.noteH, value: style.textH ?? "center", onChange: (e3) => setStyle({ textH: e3.target.value }), children: [
        /* @__PURE__ */ a3("option", { value: "left", children: t3.alignLeft }),
        /* @__PURE__ */ a3("option", { value: "center", children: t3.alignCenter }),
        /* @__PURE__ */ a3("option", { value: "right", children: t3.alignRight })
      ] }),
      /* @__PURE__ */ a3("span", { children: t3.noteV }),
      /* @__PURE__ */ a3(
        "select",
        {
          class: "fnc-select",
          "aria-label": t3.noteV,
          value: style.textV ?? (def?.note === "line" ? "top" : "middle"),
          onChange: (e3) => setStyle({ textV: e3.target.value }),
          children: [
            /* @__PURE__ */ a3("option", { value: "top", children: t3.alignTop }),
            /* @__PURE__ */ a3("option", { value: "middle", children: t3.alignMiddle }),
            /* @__PURE__ */ a3("option", { value: "bottom", children: t3.alignBottom })
          ]
        }
      )
    ] })
  ] });
  const coordsBody = () => /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3(DrawingCoords, { ctx, drawing: d3, t: t3 }) });
  const visibilityBody = () => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.visibilityHint }),
    /* @__PURE__ */ a3(
      IntervalVisibilityEditor,
      {
        t: t3,
        value: style.intervals,
        onChange: (v3) => {
          const intervals = cleanIntervals(v3);
          const { intervals: _drop, ...rest } = style;
          setStyleRaw(intervals ? { ...rest, intervals } : rest);
        }
      }
    )
  ] });
  return /* @__PURE__ */ a3("div", { ref: bar, class: "fnc-selbar", role: "toolbar", style: { left: `${s3.layout.plotWidth / 2 + offset[0]}px`, top: `${8 + offset[1]}px`, "--fnc-selbar-lift": `${lift}px`, "--fnc-selbar-shift": `${shift}px` }, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-selbar-grip",
        "data-tip": t3.moveBar,
        "aria-label": t3.moveBar,
        onPointerDown: startMove,
        onDblClick: () => {
          setOffset([0, 0]);
          writeJson(POS_KEY, [0, 0]);
          setLift(0);
          writeJson(LIFT_KEY, 0);
          setShift(0);
          writeJson(SHIFT_KEY, 0);
        },
        children: /* @__PURE__ */ a3(GripIcon, {})
      }
    ),
    !def?.plain && /* @__PURE__ */ a3(ColorPicker, { class: "fnc-btn fnc-selbar-brush", boardClass: "fnc-palette-big", value: current, label: t3.color, tip: t3.color, t: t3, onPick: pickColor, onOpen: () => setMenu(null), children: /* @__PURE__ */ a3(BrushIcon, { color: current }) }),
    !phone && def && !def.text && !def.plain && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.text ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": t3.note,
          "aria-label": t3.note,
          "aria-expanded": menu === "note",
          onClick: () => setMenu(menu === "note" ? null : "note"),
          children: /* @__PURE__ */ a3(TextIcon, {})
        }
      ),
      menu === "note" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-note-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: noteBody() })
    ] }),
    phone && def && (def.text || !def.plain) && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.text ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "aria-label": def.text ? t3.drawingText : t3.note,
          "aria-expanded": menu === "note",
          onClick: () => setMenu(menu === "note" ? null : "note"),
          children: /* @__PURE__ */ a3(TextIcon, {})
        }
      ),
      menu === "note" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-note-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: def.text ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-ss-text",
            value: style.text ?? "",
            placeholder: t3.textPlaceholder,
            "aria-label": t3.drawingText,
            maxLength: 200,
            onInput: (e3) => setStyle({ text: e3.target.value })
          }
        ),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.fontSize }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-step", children: [
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.fontSize} \u2212`, disabled: fontIndex === 0, onClick: () => setStyle({ fontSize: FONT_SIZES[fontIndex - 1] }), children: "\u2212" }),
            /* @__PURE__ */ a3("b", { children: style.fontSize ?? 14 }),
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.fontSize} +`, disabled: fontIndex >= FONT_SIZES.length - 1, onClick: () => setStyle({ fontSize: FONT_SIZES[fontIndex + 1] }), children: "+" })
          ] })
        ] })
      ] }) : noteBody() })
    ] }),
    phone && !def?.plain && lineMenu(),
    !phone && /* @__PURE__ */ a3($, { children: [
      slots.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.partColors, "aria-label": t3.partColors, "aria-expanded": menu === "colors", onClick: () => setMenu(menu === "colors" ? null : "colors"), children: /* @__PURE__ */ a3(PaletteIcon, {}) }),
        menu === "colors" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-part-menu", role: "menu", children: colorsBody() })
      ] }),
      def?.levels && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": t3.levels, "aria-label": t3.levels, "aria-expanded": menu === "levels", onClick: () => setMenu(menu === "levels" ? null : "levels"), children: /* @__PURE__ */ a3(LevelsIcon, {}) }),
        menu === "levels" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-levels-menu", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: levelsBody() })
      ] }),
      !def?.plain && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
        lineMenu()
      ] }),
      def?.text && /* @__PURE__ */ a3(
        "input",
        {
          class: "fnc-selbar-text",
          value: style.text ?? "",
          placeholder: t3.textPlaceholder,
          "aria-label": t3.drawingText,
          maxLength: 200,
          onInput: (e3) => setStyle({ text: e3.target.value }),
          onKeyDown: (e3) => e3.stopPropagation()
        }
      ),
      def?.text && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
        /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-selbar-font", "data-tip": t3.fontSize, "aria-label": t3.fontSize, "aria-expanded": menu === "font", onClick: () => setMenu(menu === "font" ? null : "font"), children: style.fontSize ?? 14 }),
        menu === "font" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop", role: "menu", children: FONT_SIZES.map((size) => /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitemradio",
            "aria-checked": (style.fontSize ?? 14) === size,
            onClick: () => {
              setStyle({ fontSize: size });
              setMenu(null);
            },
            children: /* @__PURE__ */ a3("span", { children: [
              size,
              "px"
            ] })
          }
        )) })
      ] })
    ] }),
    actions.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    actions.map((a4) => /* @__PURE__ */ a3(
      "button",
      {
        class: `fnc-btn fnc-selbar-action${a4.icon ? "" : " is-text"}${a4.icon === "alert" ? " is-alert" : ""}${a4.pressed ? " is-on" : ""}`,
        "data-tip": a4.label,
        "aria-label": a4.label,
        "aria-pressed": a4.pressed,
        onClick: () => {
          a4.onSelect();
          ctx.chart.selectDrawing(null);
        },
        children: a4.icon === "alert" ? /* @__PURE__ */ a3(BellIcon, {}) : a4.label
      }
    )),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    !phone && /* @__PURE__ */ a3($, {}),
    /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": locked ? t3.unlock : t3.lock, "aria-label": locked ? t3.unlock : t3.lock, "aria-pressed": locked, onClick: () => setStyle({ locked: !locked }), children: /* @__PURE__ */ a3(LockIcon, { open: !locked }) }),
    /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-btn",
          "data-tip": t3.moreActions,
          "aria-label": t3.moreActions,
          "aria-expanded": menu === "more",
          onClick: () => {
            setNaming(null);
            setMenu(menu === "more" ? null : "more");
          },
          children: /* @__PURE__ */ a3(MoreIcon, {})
        }
      ),
      menu === "more" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-more-menu", role: "menu", children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              setMenu(null);
              ctx.chart.duplicateDrawing(d3.id);
            },
            children: /* @__PURE__ */ a3("span", { children: t3.duplicate })
          }
        ),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              ctx.chart.copyDrawing(d3.id);
              setMenu(null);
            },
            children: [
              /* @__PURE__ */ a3("span", { children: t3.copyDrawing }),
              !phone && /* @__PURE__ */ a3("kbd", { children: [
                MOD,
                "C"
              ] })
            ]
          }
        ),
        ctx.chart.canPasteDrawing() && /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-menu-item",
            role: "menuitem",
            onClick: () => {
              setMenu(null);
              ctx.chart.pasteDrawing();
            },
            children: [
              /* @__PURE__ */ a3("span", { children: t3.pasteDrawing }),
              !phone && /* @__PURE__ */ a3("kbd", { children: [
                MOD,
                "V"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ a3("div", { class: "fnc-menu-sep", role: "separator" }),
        /* @__PURE__ */ a3("div", { class: "fnc-more-title", children: t3.drawingOrder }),
        orderBody(),
        !phone && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-menu-sep", role: "separator" }),
          /* @__PURE__ */ a3("div", { class: "fnc-more-title", children: t3.templates }),
          templateBody()
        ] })
      ] })
    ] }),
    phone && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn",
        "aria-label": t3.style,
        "aria-expanded": sheet,
        onClick: () => {
          setMenu(null);
          setSheet(true);
        },
        children: /* @__PURE__ */ a3(SettingsIcon, {})
      }
    ),
    !phone && def && /* @__PURE__ */ a3("div", { class: "fnc-selbar-menu", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: style.intervals ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": t3.drawingOptions,
          "aria-label": t3.drawingOptions,
          "aria-expanded": menu === "options",
          onClick: () => {
            setSettingsTab(hasOptions ? "options" : "coords");
            setMenu(menu === "options" ? null : "options");
          },
          children: /* @__PURE__ */ a3(SettingsIcon, {})
        }
      ),
      menu === "options" && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-selbar-pop fnc-options-menu fnc-settings-pop", role: "menu", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children: [
        /* @__PURE__ */ a3("div", { class: "fnc-tabs", role: "tablist", "aria-label": t3.drawingOptions, children: settingsTabs.map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": settingsTab === k3, onClick: () => setSettingsTab(k3), children: label })) }),
        /* @__PURE__ */ a3("div", { class: "fnc-settings-pop-body", children: [
          settingsTab === "options" && hasOptions && optionsBody(),
          settingsTab === "coords" && coordsBody(),
          settingsTab === "visibility" && visibilityBody()
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-selbar-delete", "data-tip": t3.remove, "aria-label": t3.remove, onClick: () => ctx.chart.removeDrawing(d3.id), children: /* @__PURE__ */ a3(TrashIcon, {}) }),
    phone && sheet && /* @__PURE__ */ a3(StyleSheet, { ctx, title: t3.style, resetLabel: t3.resetDefaults, onReset: resetLook, onClose: () => setSheet(false), children: [
      !def?.plain && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.color }),
          /* @__PURE__ */ a3(ColorPicker, { class: "fnc-swatch fnc-ss-color", style: { background: current }, value: current, label: t3.color, t: t3, onPick: pickColor })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.lineStyle }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-seg", role: "radiogroup", "aria-label": t3.lineStyle, children: DASH_ORDER.map((k3) => /* @__PURE__ */ a3("button", { role: "radio", "aria-checked": dash === k3, "aria-label": k3 === "solid" ? t3.lineSolid : k3 === "dashed" ? t3.lineDashed : t3.lineDotted, onClick: () => setStyle({ dash: k3 }), children: /* @__PURE__ */ a3(DashGlyph, { dash: k3 }) })) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-row", children: [
          /* @__PURE__ */ a3("span", { children: t3.lineWidth }),
          /* @__PURE__ */ a3("div", { class: "fnc-ss-step", children: [
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.lineWidth} \u2212`, disabled: widthIndex === 0, onClick: () => setStyle({ width: WIDTHS[widthIndex - 1] }), children: "\u2212" }),
            /* @__PURE__ */ a3("b", { children: style.width ?? 2 }),
            /* @__PURE__ */ a3("button", { "aria-label": `${t3.lineWidth} +`, disabled: widthIndex >= WIDTHS.length - 1, onClick: () => setStyle({ width: WIDTHS[widthIndex + 1] }), children: "+" })
          ] })
        ] })
      ] }),
      slots.length > 0 && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.partColors }),
        colorsBody()
      ] }),
      def?.options && def.options.length > 0 && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.drawingOptions }),
        optionsBody()
      ] }),
      def?.levels && /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.levels }),
        levelsBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.coordinates }),
        coordsBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.tabVisibility }),
        visibilityBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.drawingOrder }),
        orderBody()
      ] }),
      /* @__PURE__ */ a3("section", { class: "fnc-ss-section", children: [
        /* @__PURE__ */ a3("h3", { children: t3.templates }),
        templateBody()
      ] })
    ] })
  ] });
}
function BrushIcon({ color }) {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a3("path", { d: "M11.4 6.8 15 3.2a1.2 1.2 0 0 1 1.7 1.7L13.1 8.5" }),
    /* @__PURE__ */ a3("path", { d: "M10.4 7.5 12.4 9.5" }),
    /* @__PURE__ */ a3("path", { d: "M10.4 7.5C7.8 7.3 5.6 8.6 4.9 11c-.4 1.3-.5 2.4-1.1 3.4 1.2.1 2.6 0 4-.5 3.1-1 4.6-3 4.6-4.4Z" }),
    /* @__PURE__ */ a3("path", { d: "M8.3 9.9 6.4 12.6" }),
    /* @__PURE__ */ a3("rect", { x: "4.2", y: "15.4", width: "11.6", height: "2", rx: "1", fill: color, stroke: "none" })
  ] });
}
function StyleSheet({ ctx, title, resetLabel, onReset, onClose, children }) {
  const anchor = _2(null);
  const layer = usePageLayer(anchor, ctx.chart.settings);
  const panel = _2(null);
  const drag = _2(null);
  const [dy, setDy] = s2(0);
  const [shown, setShown] = s2(false);
  const [leaving, setLeaving] = s2(false);
  y2(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const esc = (e3) => e3.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  const close = () => {
    setLeaving(true);
    setTimeout(onClose, 180);
  };
  const move = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    d3.dy = Math.max(0, e3.clientY - d3.y0);
    if (d3.dy > 4 && !panel.current?.hasPointerCapture(e3.pointerId)) panel.current?.setPointerCapture(e3.pointerId);
    setDy(d3.dy);
  };
  const end = (e3) => {
    const d3 = drag.current;
    if (!d3 || d3.id !== e3.pointerId) return;
    drag.current = null;
    const speed = d3.dy / Math.max(1, performance.now() - d3.t0);
    if (d3.dy > 90 || d3.dy > 24 && speed > 0.5) close();
    else setDy(0);
  };
  const sheet = /* @__PURE__ */ a3("div", { class: `fnc-sheet-backdrop${shown && !leaving ? " is-shown" : ""}`, onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      ref: panel,
      class: "fnc-sheet fnc-style-sheet",
      role: "dialog",
      "aria-label": title,
      style: { transform: shown && !leaving ? `translateY(${dy}px)` : "translateY(100%)", transition: drag.current ? "none" : void 0 },
      onPointerMove: move,
      onPointerUp: end,
      onPointerCancel: end,
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sheet-grip fnc-ss-head", onPointerDown: (e3) => drag.current = { id: e3.pointerId, y0: e3.clientY, t0: performance.now(), dy: 0 }, children: [
          /* @__PURE__ */ a3("span", {}),
          /* @__PURE__ */ a3("h2", { children: title }),
          /* @__PURE__ */ a3("button", { class: "fnc-ss-reset", onPointerDown: (e3) => e3.stopPropagation(), onClick: onReset, children: resetLabel })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-ss-body", onKeyDown: (e3) => e3.key !== "Escape" && e3.stopPropagation(), children })
      ]
    }
  ) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(sheet, layer)
  ] });
}

// src/components/range-bar.tsx

var DAY = 864e5;
var RANGES = [
  { id: "range1D", resolution: "1", from: (now) => now - DAY },
  { id: "range5D", resolution: "5", from: (now) => now - 5 * DAY },
  { id: "range1M", resolution: "30", from: (now) => now - 30 * DAY },
  { id: "range3M", resolution: "60", from: (now) => now - 91 * DAY },
  { id: "range6M", resolution: "120", from: (now) => now - 182 * DAY },
  { id: "rangeYTD", resolution: "1D", from: (now) => Date.UTC(new Date(now).getUTCFullYear(), 0, 1) },
  { id: "range1Y", resolution: "1D", from: (now) => now - 365 * DAY },
  { id: "range5Y", resolution: "1W", from: (now) => now - 5 * 365 * DAY },
  { id: "rangeAll", resolution: "1M", from: () => null }
];
var dateInput = (time) => new Date(time).toISOString().slice(0, 10);
function RangeBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [dateOpen, setDateOpen] = s2(false);
  const [date, setDate] = s2("");
  const [busy, setBusy] = s2(false);
  if (s3.replay.active || s3.replay.selecting) return null;
  const supported = s3.symbol?.supportedResolutions;
  const usable = (resolution) => !supported || supported.includes(resolution) || !!derivedBase(resolution, supported) || resolution === "1M";
  const pick = async (r3) => {
    if (!s3.symbol || busy) return;
    setBusy(true);
    try {
      if (r3.resolution !== s3.resolution) {
        ctx.selectResolution(r3.resolution);
        await new Promise((resolve) => {
          const off = ctx.chart.on("dataChange", () => {
            off();
            resolve();
          });
          setTimeout(() => {
            off();
            resolve();
          }, 8e3);
        });
      }
      const from = r3.from(Date.now());
      if (from === null) await ctx.chart.showAll();
      else await ctx.chart.showRange(from);
    } finally {
      setBusy(false);
    }
  };
  const go = async () => {
    const time = Date.parse(`${date}T00:00:00Z`);
    if (!Number.isFinite(time) || busy) return;
    setBusy(true);
    try {
      await ctx.chart.goToTime(time);
      setDateOpen(false);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-ranges", "aria-label": t3.ranges, role: "group", "aria-busy": busy, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-ranges-scroll", children: RANGES.map((r3) => /* @__PURE__ */ a3("button", { class: "fnc-range", disabled: busy || !usable(r3.resolution), onClick: () => void pick(r3), children: t3[r3.id] })) }),
    /* @__PURE__ */ a3("span", { class: "fnc-range-sep" }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-range fnc-range-date",
        "data-tip": t3.goToDate,
        "aria-label": t3.goToDate,
        "aria-expanded": dateOpen,
        onClick: () => {
          if (!dateOpen) setDate(dateInput(ctx.chart.getVisibleTimeRange()?.from ?? Date.now()));
          setDateOpen(!dateOpen);
        },
        children: /* @__PURE__ */ a3(CalendarIcon, {})
      }
    ),
    dateOpen && /* @__PURE__ */ a3(
      "form",
      {
        class: "fnc-goto",
        onSubmit: (e3) => {
          e3.preventDefault();
          void go();
        },
        onKeyDown: (e3) => e3.key === "Escape" && setDateOpen(false),
        children: [
          /* @__PURE__ */ a3("span", { children: t3.goToDate }),
          /* @__PURE__ */ a3("input", { class: "fnc-input", type: "date", value: date, max: dateInput(Date.now()), onInput: (e3) => setDate(e3.target.value) }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-goto-go", type: "submit", disabled: busy || !date, children: t3.goTo })
        ]
      }
    )
  ] });
}

// src/components/indicator-dialogs.tsx


// src/components/go-to-date.tsx

var DAY2 = 864e5;
var ymd = (t3) => new Date(t3).toISOString().slice(0, 10);
function parseYmd(text) {
  const m3 = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m3) return Number.NaN;
  const t3 = Date.UTC(Number(m3[1]), Number(m3[2]) - 1, Number(m3[3]));
  return ymd(t3) === text ? t3 : Number.NaN;
}
function formatTyped(text) {
  const d3 = text.replace(/\D/g, "").slice(0, 8);
  return [d3.slice(0, 4), d3.slice(4, 6), d3.slice(6, 8)].filter(Boolean).join("-");
}
function GoToDateDialog({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const today = Date.now();
  const start = ctx.chart.getVisibleTimeRange()?.from ?? today;
  const [text, setText] = s2(ymd(start));
  const [month, setMonth] = s2(() => {
    const d3 = new Date(start);
    return { y: d3.getUTCFullYear(), m: d3.getUTCMonth() };
  });
  const [busy, setBusy] = s2(false);
  const input = _2(null);
  const close = () => ctx.store.set({ dialog: null });
  y2(() => input.current?.select(), []);
  const picked = parseYmd(text);
  const valid = Number.isFinite(picked) && picked <= today;
  const locale = intlLocale(s3.locale);
  const title = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", timeZone: "UTC" }).format(Date.UTC(month.y, month.m, 1));
  const weekdays = A2(() => {
    const f4 = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
    return Array.from({ length: 7 }, (_3, i3) => f4.format(Date.UTC(2023, 0, 1 + i3)));
  }, [locale]);
  const first = Date.UTC(month.y, month.m, 1);
  const lead = new Date(first).getUTCDay();
  const days = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate();
  const cells = [...Array.from({ length: lead }, () => null), ...Array.from({ length: days }, (_3, i3) => first + i3 * DAY2)];
  const shift = (months) => setMonth(({ y: y3, m: m3 }) => {
    const d3 = new Date(Date.UTC(y3, m3 + months, 1));
    return { y: d3.getUTCFullYear(), m: d3.getUTCMonth() };
  });
  const pick = (time) => {
    setText(ymd(time));
    const d3 = new Date(time);
    setMonth({ y: d3.getUTCFullYear(), m: d3.getUTCMonth() });
  };
  const go = async () => {
    if (!valid || busy) return;
    setBusy(true);
    try {
      await ctx.chart.goToTime(picked);
      close();
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-goto-dialog", role: "dialog", "aria-modal": "true", "aria-label": t3.goToDate, onKeyDown: (e3) => e3.key === "Escape" && close(), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
      /* @__PURE__ */ a3("b", { children: t3.goToDate }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": t3.close, onClick: close, children: /* @__PURE__ */ a3(CloseIcon, {}) })
    ] }),
    /* @__PURE__ */ a3(
      "form",
      {
        class: "fnc-goto-body",
        onSubmit: (e3) => {
          e3.preventDefault();
          void go();
        },
        children: [
          /* @__PURE__ */ a3(
            "input",
            {
              ref: input,
              class: "fnc-input fnc-goto-input",
              value: text,
              inputMode: "numeric",
              placeholder: "YYYY-MM-DD",
              "aria-label": t3.goToDate,
              "aria-invalid": text.length === 10 && !valid,
              onInput: (e3) => {
                const next = formatTyped(e3.target.value);
                setText(next);
                const time = parseYmd(next);
                if (Number.isFinite(time)) {
                  const d3 = new Date(time);
                  setMonth({ y: d3.getUTCFullYear(), m: d3.getUTCMonth() });
                }
              },
              onKeyDown: (e3) => e3.stopPropagation()
            }
          ),
          /* @__PURE__ */ a3("div", { class: "fnc-cal", role: "group", "aria-label": title, children: [
            /* @__PURE__ */ a3("div", { class: "fnc-cal-head", children: [
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.prevYear, "data-tip": t3.prevYear, onClick: () => shift(-12), children: "\xAB" }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.prevMonth, "data-tip": t3.prevMonth, onClick: () => shift(-1), children: /* @__PURE__ */ a3(ChevronLeftIcon, {}) }),
              /* @__PURE__ */ a3("b", { children: title }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.nextMonth, "data-tip": t3.nextMonth, disabled: first + days * DAY2 > today, onClick: () => shift(1), children: /* @__PURE__ */ a3(ChevronRightIcon, {}) }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn", "aria-label": t3.nextYear, "data-tip": t3.nextYear, disabled: Date.UTC(month.y + 1, month.m, 1) > today, onClick: () => shift(12), children: "\xBB" })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-cal-grid", children: [
              weekdays.map((w2) => /* @__PURE__ */ a3("span", { class: "fnc-cal-wd", children: w2 })),
              cells.map(
                (time) => time === null ? /* @__PURE__ */ a3("span", {}) : /* @__PURE__ */ a3(
                  "button",
                  {
                    type: "button",
                    class: `fnc-cal-day${ymd(time) === text ? " is-on" : ""}${ymd(time) === ymd(today) ? " is-today" : ""}`,
                    disabled: time > today,
                    "aria-pressed": ymd(time) === text,
                    onClick: () => pick(time),
                    onDblClick: () => {
                      pick(time);
                      void ctx.chart.goToTime(time).then(close);
                    },
                    children: new Date(time).getUTCDate()
                  }
                )
              )
            ] })
          ] }),
          /* @__PURE__ */ a3("div", { class: "fnc-goto-actions", children: [
            /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-goto-today", onClick: () => pick(Date.UTC(new Date(today).getUTCFullYear(), new Date(today).getUTCMonth(), new Date(today).getUTCDate())), children: t3.today }),
            /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-btn fnc-goto-go", disabled: !valid || busy, children: t3.goTo })
          ] })
        ]
      }
    )
  ] }) });
}

// src/components/replay-date.tsx


// src/components/replay-range.ts
var reduce = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
var S2 = (x3, k3, c3) => ({ x: x3, v: 0, t: x3, k: k3, c: reduce() ? 2 * Math.sqrt(k3) : c3 });
var step = (s3, dt) => {
  const a4 = -s3.k * (s3.x - s3.t) - s3.c * s3.v;
  s3.v += a4 * dt;
  s3.x += s3.v * dt;
};
var clamp = (v3, a4, b) => Math.max(a4, Math.min(b, v3));
var f22 = (n2) => n2.toFixed(2);
var FADE_SPRING = [420, 32];
var SOFT = [260, 24];
var PUSH = [420, 41];
var FADE = 0.19;
var PREVIEW = 0.5;
var CAP = 18;
var CH = 40;
var R2 = 18;
var DAY3 = 864e5;
function mountReplayRange(root, opts) {
  const { text } = opts;
  const TODAY = Math.floor(Date.now() / DAY3);
  const el = (tag, cls, parent = root) => {
    const e3 = parent.appendChild(document.createElement(tag));
    e3.className = cls;
    return e3;
  };
  let clock = 0;
  const out = (u3) => 1 - Math.pow(1 - u3, 3);
  const inn = (u3) => u3 * u3 * u3;
  const F2 = (v3 = 0) => ({ from: v3, to: v3, t0: -1e3 });
  const val = (f4) => {
    const u3 = reduce() ? 1 : clamp((clock - f4.t0) / FADE, 0, 1);
    return f4.from + (f4.to - f4.from) * (f4.to >= f4.from ? out(u3) : inn(u3));
  };
  const fadeTo = (f4, to) => {
    if (f4.to === to) return;
    f4.from = val(f4);
    f4.to = to;
    f4.t0 = clock;
  };
  const snap = (f4, v3) => {
    f4.from = f4.to = v3;
    f4.t0 = -1e3;
  };
  const done = (f4) => clock - f4.t0 >= FADE;
  root.style.setProperty("--fnc-rd-fade", `${FADE}s`);
  function roller(host) {
    const a5 = host.appendChild(document.createElement("span"));
    const b2 = host.appendChild(document.createElement("span"));
    const P3 = S2(0, ...FADE_SPRING);
    let cur2 = a5;
    let old = b2;
    let dir = 1;
    return {
      set(t3, d3 = 1) {
        if (cur2.textContent === t3) return;
        if (P3.x > 0.02 && cur2.textContent) {
          cur2.textContent = t3;
          return;
        }
        dir = d3;
        old.textContent = t3;
        [cur2, old] = [old, cur2];
        P3.x = 1;
        P3.v = 0;
        P3.t = 0;
      },
      put(t3) {
        cur2.textContent = t3;
        old.textContent = "";
        P3.x = P3.t = P3.v = 0;
      },
      frame: (dt) => step(P3, dt),
      render() {
        const p3 = clamp(P3.x, 0, 1);
        cur2.style.transform = `translateY(${f22(p3 * 100 * dir)}%)`;
        cur2.style.opacity = (1 - p3).toFixed(3);
        cur2.style.filter = `blur(${f22(p3 * 2)}px)`;
        cur2.style.visibility = "visible";
        old.style.transform = `translateY(${f22((p3 - 1) * 100 * dir)}%)`;
        old.style.opacity = p3.toFixed(3);
        old.style.filter = `blur(${f22((1 - p3) * 2)}px)`;
        old.style.visibility = p3 < 2e-3 ? "hidden" : "visible";
      }
    };
  }
  const head = el("div", "fnc-rd-head");
  const titleEl = el("span", "fnc-rd-title fnc-rd-roll", head);
  const nav = el("div", "fnc-rd-nav", head);
  const arrow = (label, path) => {
    const b2 = el("button", "fnc-rd-arrow", nav);
    b2.type = "button";
    b2.setAttribute("aria-label", label);
    b2.dataset.tip = label;
    b2.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    return b2;
  };
  const prevYear = arrow(text.prevYear, "M12.5 6l-6 6 6 6M18.5 6l-6 6 6 6");
  const prev = arrow(text.prevMonth, "M14.5 6l-6 6 6 6");
  const next = arrow(text.nextMonth, "M9.5 6l6 6-6 6");
  const nextYear = arrow(text.nextYear, "M5.5 6l6 6-6 6M11.5 6l6 6-6 6");
  const week = el("div", "fnc-rd-week");
  for (const w2 of text.weekdays) el("span", "", week).textContent = w2;
  const view = el("div", "fnc-rd-view");
  view.setAttribute("role", "grid");
  view.setAttribute("aria-label", text.grid);
  const foot = el("div", "fnc-rd-foot");
  const sumEl = el("span", "fnc-rd-sum fnc-rd-roll", foot);
  const chip = el("span", "fnc-rd-chip", foot);
  const nightsEl = el("span", "fnc-rd-roll", chip);
  const sr = el("p", "fnc-rd-sr");
  sr.setAttribute("role", "status");
  const title = roller(titleEl);
  const sum = roller(sumEl);
  const nights = roller(nightsEl);
  const monthOf = (y3, m3) => {
    const d0 = Date.UTC(y3, m3, 1);
    const n2 = new Date(d0);
    return { y: n2.getUTCFullYear(), m: n2.getUTCMonth(), first: Math.round(d0 / DAY3), len: new Date(Date.UTC(n2.getUTCFullYear(), n2.getUTCMonth() + 1, 0)).getUTCDate(), offset: n2.getUTCDay() };
  };
  const todayDate = new Date(TODAY * DAY3);
  const atDate = new Date(Math.min(opts.at, TODAY * DAY3));
  let cur = monthOf(atDate.getUTCFullYear(), atDate.getUTCMonth());
  const rowsOf = (M) => Math.ceil((M.offset + M.len) / 7);
  let a4 = null;
  let b = null;
  let hover = null;
  let mode = "idle";
  let drag = false;
  const bands = [];
  const dots = [];
  const H2 = S2(rowsOf(cur) * CH, ...SOFT);
  const CHIP = F2(0);
  const live = [];
  let active;
  const timers = [];
  const after = (sec, fn) => timers.push({ t: sec, fn });
  const band = () => bands.find((x3) => x3.live);
  const killBand = () => {
    const x3 = band();
    if (x3) {
      x3.live = false;
      fadeTo(x3.f, 0);
    }
  };
  function setPreview(e3) {
    let x3 = band();
    if (a4 === null || e3 === null || e3 <= a4) {
      if (x3 && x3.f.to !== 1) {
        x3.live = false;
        snap(x3.f, 0);
      }
      return;
    }
    if (!x3) {
      x3 = { a: a4, b: e3, f: F2(0), live: true };
      bands.push(x3);
    }
    x3.a = a4;
    x3.b = e3;
    snap(x3.f, PREVIEW);
  }
  function commitBand() {
    if (a4 === null || b === null) return;
    let x3 = band();
    if (!x3) {
      x3 = { a: a4, b, f: F2(0), live: true };
      bands.push(x3);
    }
    x3.a = a4;
    x3.b = b;
    fadeTo(x3.f, 1);
  }
  function setDot(role, d3) {
    const m3 = dots.find((x3) => x3.role === role);
    if (m3 && m3.d === d3) {
      fadeTo(m3.f, 1);
      return;
    }
    if (m3) {
      m3.role = null;
      fadeTo(m3.f, 0);
    }
    if (d3 === null) return;
    let n2 = dots.find((x3) => x3.role === null && x3.d === d3);
    if (!n2) {
      n2 = { d: d3, f: F2(0), role };
      dots.push(n2);
    }
    n2.role = role;
    fadeTo(n2.f, 1);
  }
  function texts() {
    if (a4 === null) sum.set(text.pickStart);
    else if (b === null) sum.set(text.startOnly(text.day(a4)));
    else sum.set(text.range(text.day(a4), text.day(b)));
    if (a4 !== null && b !== null) {
      const t3 = text.days(b - a4 + 1);
      if (val(CHIP) < 0.02) nights.put(t3);
      else nights.set(t3);
      fadeTo(CHIP, 1);
    } else fadeTo(CHIP, 0);
    paint();
    opts.onChange(a4 === null ? null : a4 * DAY3, b === null ? null : b * DAY3);
  }
  function build(M) {
    const host = el("div", "fnc-rd-month", view);
    const rows = rowsOf(M);
    const bl = el("div", "fnc-rd-layer", host);
    const cells = Array.from({ length: M.len }, (_3, k3) => {
      const e3 = el("div", "fnc-rd-day", host);
      e3.textContent = String(k3 + 1);
      const d3 = M.first + k3;
      e3.setAttribute("role", "gridcell");
      e3.setAttribute("aria-label", text.day(d3));
      if (d3 > TODAY) e3.classList.add("is-future");
      if (d3 === TODAY) e3.classList.add("is-today");
      return { e: e3, d: d3, col: (M.offset + k3) % 7, row: Math.floor((M.offset + k3) / 7) };
    });
    const dl = el("div", "fnc-rd-layer", host);
    return { M, el: host, rows, bl, dl, bandEls: [], dotEls: [], cells, X: S2(0, ...PUSH), A: S2(1, ...PUSH) };
  }
  const cw = () => view.clientWidth / 7;
  const place = (o4) => {
    const w2 = cw();
    o4.cells.forEach((c3) => {
      c3.e.style.width = `${f22(w2)}px`;
      c3.e.style.transform = `translate(${f22(c3.col * w2)}px,${c3.row * CH}px)`;
    });
  };
  const track = (o4, d3) => (o4.M.offset + d3 - o4.M.first) * cw() + cw() / 2;
  function paint() {
    const x3 = band();
    const on = !!x3 && x3.f.to === 1;
    live.forEach((o4) => o4.cells.forEach((c3) => c3.e.classList.toggle("is-in", on && c3.d >= x3.a && c3.d <= x3.b)));
  }
  const canGo = (M) => M.first <= TODAY;
  function navState() {
    const nm = monthOf(cur.y, cur.m + 1);
    const ny = monthOf(cur.y + 1, cur.m);
    next.disabled = !canGo(nm);
    nextYear.disabled = !canGo(ny) && !canGo(nm);
  }
  function go(y3, m3, dir) {
    let M = monthOf(y3, m3);
    if (!canGo(M)) M = monthOf(todayDate.getUTCFullYear(), todayDate.getUTCMonth());
    if (M.first === cur.first) return;
    const old = active;
    const W = view.clientWidth;
    old.X.t = -dir * W;
    old.A.t = 0;
    after(0.9, () => {
      old.el.remove();
      live.splice(live.indexOf(old), 1);
    });
    cur = M;
    active = build(M);
    live.push(active);
    place(active);
    paint();
    active.X.x = old.X.x + dir * W;
    active.X.t = 0;
    active.X.v = old.X.v;
    active.A.x = 0.4;
    active.A.t = 1;
    active.A.v = 0;
    H2.t = rowsOf(M) * CH;
    title.set(text.month(M.y, M.m), dir);
    navState();
  }
  prev.onclick = () => go(cur.y, cur.m - 1, -1);
  next.onclick = () => go(cur.y, cur.m + 1, 1);
  prevYear.onclick = () => go(cur.y - 1, cur.m, -1);
  nextYear.onclick = () => go(cur.y + 1, cur.m, 1);
  const dayAt = (e3) => {
    const r3 = view.getBoundingClientRect();
    const w2 = cw();
    const col2 = Math.floor((e3.clientX - r3.left - active.X.x) / w2);
    const row2 = Math.floor((e3.clientY - r3.top) / CH);
    const c3 = active.cells.find((x3) => x3.col === col2 && x3.row === row2);
    return c3 && c3.d <= TODAY ? c3.d : null;
  };
  function clear() {
    killBand();
    setDot("a", null);
    setDot("b", null);
    a4 = b = hover = null;
    mode = "idle";
    drag = false;
    texts();
  }
  function commit(d3) {
    b = d3;
    hover = null;
    mode = "done";
    drag = false;
    commitBand();
    setDot("b", b);
    texts();
    if (a4 !== null) sr.textContent = text.range(text.day(a4), text.day(b));
  }
  function down(d3) {
    if (d3 === null) return;
    if (mode !== "idle" && d3 === a4) {
      clear();
      return;
    }
    if (mode === "end" && a4 !== null && d3 > a4) {
      commit(d3);
      return;
    }
    killBand();
    setDot("b", null);
    a4 = d3;
    b = null;
    hover = null;
    mode = "end";
    drag = true;
    setDot("a", a4);
    texts();
    sr.textContent = text.startOnly(text.day(a4));
  }
  function move(d3) {
    if (mode !== "end" || d3 === hover) return;
    hover = d3;
    setPreview(d3);
  }
  function up() {
    if (!drag) return;
    drag = false;
    if (mode === "end" && a4 !== null && hover !== null && hover > a4) commit(hover);
  }
  view.addEventListener("pointerdown", (e3) => {
    view.setPointerCapture(e3.pointerId);
    down(dayAt(e3));
  });
  view.addEventListener("pointermove", (e3) => {
    if (!drag && !(e3.pointerType === "mouse" && mode === "end")) return;
    move(dayAt(e3));
  });
  view.addEventListener("pointerleave", (e3) => {
    if (!drag && e3.pointerType === "mouse" && mode === "end") move(null);
  });
  view.addEventListener("pointerup", up);
  view.addEventListener("pointercancel", up);
  active = build(cur);
  live.push(active);
  title.put(text.month(cur.y, cur.m));
  navState();
  texts();
  const ro = new ResizeObserver(() => live.forEach(place));
  ro.observe(view);
  place(active);
  function frame(dt) {
    clock += dt;
    for (let i3 = timers.length - 1; i3 >= 0; i3--) if ((timers[i3].t -= dt) <= 0) timers.splice(i3, 1)[0].fn();
    step(H2, dt);
    title.frame(dt);
    sum.frame(dt);
    nights.frame(dt);
    live.forEach((o4) => {
      step(o4.X, dt);
      step(o4.A, dt);
    });
    for (let i3 = bands.length - 1; i3 >= 0; i3--) if (!bands[i3].live && done(bands[i3].f) && val(bands[i3].f) < 1e-3) bands.splice(i3, 1);
    for (let i3 = dots.length - 1; i3 >= 0; i3--) if (dots[i3].role === null && done(dots[i3].f)) dots.splice(i3, 1);
  }
  function render() {
    view.style.height = `${f22(H2.x)}px`;
    const cp = val(CHIP);
    chip.style.opacity = cp.toFixed(3);
    chip.style.transform = `scale(${f22(0.9 + 0.1 * cp)})`;
    title.render();
    sum.render();
    nights.render();
    const w2 = cw();
    const rowLen = 7 * w2;
    live.forEach((o4) => {
      o4.el.style.transform = `translateX(${f22(o4.X.x)}px)`;
      o4.el.style.opacity = clamp(o4.A.x, 0, 1).toFixed(3);
      const m0 = o4.M.offset * w2;
      const m1 = (o4.M.offset + o4.M.len) * w2;
      bands.forEach((x3, i3) => {
        const els = o4.bandEls[i3] ??= Array.from({ length: o4.rows }, () => el("span", "fnc-rd-band", o4.bl));
        const al = val(x3.f);
        const sy = 0.9 + 0.1 * clamp(al / PREVIEW, 0, 1);
        const lo0 = track(o4, x3.a) - CAP;
        const hi0 = track(o4, x3.b) + CAP;
        const lo = Math.max(lo0, m0);
        const hi = Math.min(hi0, m1);
        els.forEach((e3, r3) => {
          const r0 = r3 * rowLen;
          const l3 = Math.max(lo, r0 + 2);
          const rr = Math.min(hi, r0 + rowLen - 2);
          if (al < 2e-3 || rr - l3 < 1) {
            e3.style.opacity = "0";
            return;
          }
          e3.style.opacity = al.toFixed(3);
          e3.style.width = `${f22(rr - l3)}px`;
          e3.style.transform = `translate(${f22(l3 - r0)}px,${r3 * CH + 2}px) scaleY(${sy.toFixed(4)})`;
          const capL = l3 === lo0 ? CAP : 8;
          const capR = rr === hi0 ? CAP : 8;
          e3.style.borderRadius = `${capL}px ${capR}px ${capR}px ${capL}px`;
        });
      });
      for (let i3 = bands.length; i3 < o4.bandEls.length; i3++) o4.bandEls[i3].forEach((e3) => e3.style.opacity = "0");
      dots.forEach((x3, i3) => {
        const e3 = o4.dotEls[i3] ??= el("span", "fnc-rd-dot", o4.dl);
        e3.classList.toggle("is-today", x3.d === TODAY);
        const p3 = val(x3.f);
        const k3 = x3.d - o4.M.first;
        if (p3 < 2e-3 || k3 < 0 || k3 >= o4.M.len) {
          e3.style.visibility = "hidden";
          return;
        }
        const n2 = String(k3 + 1);
        if (e3.textContent !== n2) e3.textContent = n2;
        const x0 = track(o4, x3.d);
        const row2 = Math.floor(x0 / rowLen);
        e3.style.visibility = "visible";
        e3.style.transform = `translate(${f22(x0 - row2 * rowLen)}px,${row2 * CH + CH / 2}px)`;
        e3.style.clipPath = `circle(${f22(R2 * p3)}px at 50% 50%)`;
      });
      for (let i3 = dots.length; i3 < o4.dotEls.length; i3++) o4.dotEls[i3].style.visibility = "hidden";
    });
  }
  let last = performance.now();
  let raf = requestAnimationFrame(function loop(now) {
    const dt = Math.min((now - last) / 1e3, 1 / 30);
    last = now;
    for (let k3 = 0; k3 < 4; k3++) frame(dt / 4);
    render();
    raf = requestAnimationFrame(loop);
  });
  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.textContent = "";
    }
  };
}

// src/components/replay-date.tsx
var DAY4 = 864e5;
function ReplayDateDialog({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const host = _2(null);
  const [range, setRange] = s2({ start: null, end: null });
  const [busy, setBusy] = s2(false);
  const close = () => ctx.store.set({ dialog: null });
  const locale = intlLocale2(s3.locale);
  const text = A2(() => {
    const thisYear = (/* @__PURE__ */ new Date()).getUTCFullYear();
    const month = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", timeZone: "UTC" });
    const day = new Intl.DateTimeFormat(locale, { month: s3.locale === "ko" ? "long" : "short", day: "numeric", timeZone: "UTC" });
    const dayYear = new Intl.DateTimeFormat(locale, { year: "numeric", month: s3.locale === "ko" ? "long" : "short", day: "numeric", timeZone: "UTC" });
    const wd = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
    const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_3, k3) => vars[k3] ?? "");
    return {
      month: (y3, m3) => month.format(Date.UTC(y3, m3, 1)),
      day: (d3) => (new Date(d3 * DAY4).getUTCFullYear() === thisYear ? day : dayYear).format(d3 * DAY4),
      // 2023-01-01 was a Sunday.
      weekdays: Array.from({ length: 7 }, (_3, i3) => wd.format(Date.UTC(2023, 0, 1 + i3))),
      pickStart: t3.replayRangePick,
      startOnly: (start2) => fill(t3.replayRangeFrom, { start: start2 }),
      range: (start2, end) => fill(t3.replayRangeSpan, { start: start2, end }),
      days: (n2) => fill(t3.replayRangeDays, { n: String(n2) }),
      prevMonth: t3.prevMonth,
      nextMonth: t3.nextMonth,
      prevYear: t3.prevYear,
      nextYear: t3.nextYear,
      grid: t3.replayDateTitle
    };
  }, [locale]);
  y2(() => {
    if (!host.current) return;
    const at = ctx.chart.getVisibleTimeRange()?.from ?? Date.now();
    const picker = mountReplayRange(host.current, { text, at, onChange: (start2, end) => setRange({ start: start2, end }) });
    return () => picker.destroy();
  }, [text]);
  const start = async () => {
    if (range.start === null || busy) return;
    setBusy(true);
    try {
      await ctx.chart.startReplayAt(range.start, range.end === null ? null : range.end + DAY4 - 1);
      close();
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3(
    "div",
    {
      class: "fnc-dialog fnc-rd-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t3.replayDateTitle,
      onKeyDown: (e3) => {
        if (e3.key === "Escape") close();
        if (e3.key === "Enter") void start();
      },
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-rd", ref: host }),
        /* @__PURE__ */ a3("div", { class: "fnc-rd-actions", children: [
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-rd-cancel", onClick: close, children: t3.cancel }),
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-btn fnc-rd-go", disabled: range.start === null || busy, onClick: () => void start(), children: range.end === null ? t3.replayStartHere : t3.replayPlayRange })
        ] })
      ]
    }
  ) });
}

// src/components/indicator-settings.tsx

var WIDTHS2 = [1, 2, 3, 4];
var KINDS = ["line", "step", "area", "histogram", "columns", "circles", "cross"];
var STYLES = ["solid", "dashed", "dotted"];
var PRECISIONS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
var TIMEFRAMES = ["3", "5", "15", "30", "60", "120", "240", "1D", "1W", "1M"];
var hex6 = (c3) => /^#[0-9a-f]{6}/i.test(c3) ? c3.slice(0, 7) : "#3182f6";
var alphaOf = (c3) => /^#[0-9a-f]{8}$/i.test(c3) ? Math.round(parseInt(c3.slice(7, 9), 16) / 255 * 100) : 100;
var withAlpha = (hex2, pct) => {
  const base = hex6(hex2);
  return pct >= 100 ? base : `${base}${Math.round(Math.max(0, pct) / 100 * 255).toString(16).padStart(2, "0")}`;
};
function ColorField({ value, label, t: t3, onChange }) {
  const pct = alphaOf(value);
  return /* @__PURE__ */ a3("span", { class: "fnc-color-field", children: [
    /* @__PURE__ */ a3(ColorPicker, { class: "fnc-color fnc-color-btn", style: { background: hex6(value) }, value: hex6(value), label, t: t3, onPick: (c3) => onChange(withAlpha(c3, pct)) }),
    /* @__PURE__ */ a3(
      "input",
      {
        type: "range",
        class: "fnc-opacity",
        min: 0,
        max: 100,
        step: 5,
        value: pct,
        "aria-label": `${label} %`,
        title: `${pct}%`,
        onInput: (e3) => onChange(withAlpha(value, Number(e3.currentTarget.value)))
      }
    )
  ] });
}
function seriesRows(def, params, styles, lines) {
  const own = def.compute([], params).series;
  if (lines) {
    return lines.map((l3, i3) => {
      const key = `l${i3}`;
      const s3 = own[i3];
      const st = styles?.[key];
      const color = st?.color ?? s3?.color ?? SERIES_COLORS[i3 % SERIES_COLORS.length];
      return { key, label: `${l3.period || "?"}`, color, width: st?.width ?? s3?.width ?? 1, visible: st?.visible ?? true, lineStyle: st?.lineStyle ?? s3?.lineStyle ?? "solid", kind: st?.kind ?? "line", ownKind: "line" };
    });
  }
  return own.map((s3) => {
    const st = styles?.[s3.key];
    return {
      key: s3.key,
      label: s3.label,
      color: st?.color ?? s3.color,
      width: st?.width ?? s3.width,
      visible: st?.visible ?? s3.visible,
      lineStyle: st?.lineStyle ?? s3.lineStyle ?? "solid",
      kind: st?.kind ?? s3.kind,
      ownKind: s3.kind
    };
  });
}
function SourceSelect({ value, locale, label, onChange }) {
  return /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value, "aria-label": label, onChange: (e3) => onChange(e3.currentTarget.value), children: PRICE_SOURCES.map((s3) => /* @__PURE__ */ a3("option", { value: s3.value, children: localize2(s3.label, locale) })) });
}
function Check({ label, checked, onChange }) {
  return /* @__PURE__ */ a3("label", { class: "fnc-row fnc-check-row", children: [
    /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked, onChange: (e3) => onChange(e3.currentTarget.checked) }),
    /* @__PURE__ */ a3("span", { children: label })
  ] });
}
function IndicatorSettings({ ctx, id, Dialog: Dialog2 }) {
  const { locale, indicators, resolution, customIntervals, symbol } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const config = indicators.find((c3) => c3.id === id);
  const def = config ? ctx.chart.indicatorDefinition(config.type) ?? null : null;
  const hasLines = !!def?.params.some((p3) => p3.kind === "lines");
  const onIndicator = !!config?.on;
  const initLines = (c3, params = c3?.params) => params && hasLines ? maLines(params).map((l3) => ({ period: String(l3.period), source: l3.source })) : [];
  const [tab, setTab] = s2("inputs");
  const [lines, setLines] = s2(() => initLines(config));
  const [values, setValues] = s2(
    () => Object.fromEntries(Object.entries(config?.params ?? {}).filter(([, v3]) => !Array.isArray(v3)).map(([k3, v3]) => [k3, String(v3)]))
  );
  const [rows, setRows] = s2(() => config && def ? seriesRows(def, config.params, config.styles, hasLines ? initLines(config) : null) : []);
  const [display, setDisplay] = s2(() => ({ ...config?.display ?? {} }));
  const [timeframe, setTimeframe] = s2(config?.timeframe ?? "");
  const [waitClose, setWaitClose] = s2(config?.waitClose !== false);
  const nativeMain = !!def?.overlay;
  const [placement, setPlacement] = s2(config?.placement ?? (nativeMain ? "main" : "pane"));
  const [scale, setScale] = s2(config?.scale);
  const [menu, setMenu] = s2(false);
  const close = () => ctx.store.set({ dialog: null });
  if (!config || !def) return null;
  const probe = def.compute([], config.params);
  const hasLevels = !!probe.levels?.length;
  const hasFill = !!probe.fill || !!probe.fills?.length;
  const downFill = [probe.fill, ...probe.fills ?? []].find((f4) => f4?.downColor)?.downColor;
  const shade = (c3) => /^#[0-9a-f]{8}$/i.test(c3 ?? "") ? c3 : /^#[0-9a-f]{6}$/i.test(c3 ?? "") ? `${c3}${downFill ? "29" : "26"}` : "#3182f626";
  const chartMs = (() => {
    try {
      return resolutionToMs(resolution);
    } catch {
      return 0;
    }
  })();
  const supported = symbol?.supportedResolutions;
  const timeframes = [.../* @__PURE__ */ new Set([...TIMEFRAMES, ...customIntervals])].filter((r3) => {
    try {
      return resolutionToMs(r3) > chartMs && (!supported?.length || supported.includes(r3));
    } catch {
      return false;
    }
  }).sort((a4, b) => resolutionToMs(a4) - resolutionToMs(b));
  if (timeframe && !timeframes.includes(timeframe)) timeframes.push(timeframe);
  const patchRow = (i3, p3) => setRows(rows.map((r3, j2) => j2 === i3 ? { ...r3, ...p3 } : r3));
  const setLinesAndRows = (next) => {
    setLines(next);
    setRows(
      next.map((l3, i3) => {
        const r3 = rows[i3];
        return r3 ? { ...r3, label: l3.period || "?" } : { key: `l${i3}`, label: l3.period || "?", color: SERIES_COLORS[i3 % SERIES_COLORS.length], width: 1, visible: true, lineStyle: "solid", kind: "line", ownKind: "line" };
      })
    );
  };
  const collect = () => {
    const params = {};
    for (const spec of def.params) {
      const clamp2 = (n2) => Math.min(spec.max ?? Infinity, Math.max(spec.min ?? -Infinity, n2));
      if (spec.kind === "lines") params[spec.key] = lines.filter((l3) => Number(l3.period) > 0).map((l3) => ({ period: clamp2(Math.round(Number(l3.period))), source: l3.source }));
      else if (spec.kind === "source") params[spec.key] = values[spec.key] ?? "close";
      else {
        const n2 = Number(values[spec.key]);
        if (Number.isFinite(n2)) params[spec.key] = clamp2(n2);
      }
    }
    const kept = hasLines ? rows.filter((_3, i3) => Number(lines[i3]?.period) > 0) : rows;
    const styles = {};
    kept.forEach((r3, i3) => {
      const key = hasLines ? `l${i3}` : r3.key;
      styles[key] = { color: r3.color, width: r3.width, visible: r3.visible, ...r3.lineStyle !== "solid" ? { lineStyle: r3.lineStyle } : {}, ...r3.kind !== r3.ownKind ? { kind: r3.kind } : {} };
    });
    const d3 = { ...display };
    const intervals = cleanIntervals(d3.intervals);
    if (intervals) d3.intervals = intervals;
    else delete d3.intervals;
    for (const k3 of Object.keys(d3)) if (d3[k3] === void 0) delete d3[k3];
    return { params, styles, display: d3, timeframe, waitClose };
  };
  const apply = (e3) => {
    e3.preventDefault();
    const c3 = collect();
    ctx.chart.updateIndicator(id, {
      params: c3.params,
      styles: c3.styles,
      display: c3.display,
      timeframe: c3.timeframe,
      waitClose: c3.waitClose,
      ...onIndicator ? {} : { placement, ...scale ? { scale } : {} }
    });
    close();
  };
  const reset = () => {
    const params = { ...def.defaults };
    const l3 = hasLines ? maLines(params).map((x3) => ({ period: String(x3.period), source: x3.source })) : [];
    setLines(l3);
    setValues(Object.fromEntries(Object.entries(params).filter(([, v3]) => !Array.isArray(v3)).map(([k3, v3]) => [k3, String(v3)])));
    setRows(seriesRows(def, params, void 0, hasLines ? l3 : null));
    setDisplay({});
    setTimeframe("");
    setWaitClose(true);
    setMenu(false);
  };
  const saveDefaults = () => {
    const c3 = collect();
    ctx.chart.saveIndicatorDefaults(config.type, { params: c3.params, styles: c3.styles, display: c3.display, ...c3.timeframe ? { timeframe: c3.timeframe } : {}, ...c3.waitClose ? {} : { waitClose: false } });
    setMenu(false);
  };
  const hasSaved = !!ctx.chart.indicatorDefaults(config.type);
  const forgetDefaults = () => {
    ctx.chart.saveIndicatorDefaults(config.type, null);
    setMenu(false);
  };
  const setD = (p3) => {
    const next = { ...display, ...p3 };
    for (const k3 of Object.keys(next)) if (next[k3] === void 0) delete next[k3];
    setDisplay(next);
  };
  const kindLabel = (k3) => ({ line: t3.kindLine, step: t3.kindStep, area: t3.kindArea, histogram: t3.kindHistogram, columns: t3.kindColumns, circles: t3.kindCircles, cross: t3.kindCross })[k3];
  const styleLabel = (s3) => ({ solid: t3.lineSolid, dashed: t3.lineDashed, dotted: t3.lineDotted })[s3];
  return /* @__PURE__ */ a3(Dialog2, { title: localize2(def.name, locale), onClose: close, wide: true, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-tabs fnc-settings-tabs", role: "tablist", children: [
      ["inputs", t3.tabInputs],
      ["style", t3.tabStyle],
      ["visibility", t3.tabVisibility]
    ].map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": tab === k3, onClick: () => setTab(k3), children: label })) }),
    /* @__PURE__ */ a3("form", { class: "fnc-form", onSubmit: apply, children: [
      tab === "inputs" && /* @__PURE__ */ a3($, { children: [
        hasLines ? /* @__PURE__ */ a3("div", { class: "fnc-rows", children: [
          lines.map((l3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label", children: [
              t3.period,
              i3 + 1
            ] }),
            /* @__PURE__ */ a3(
              "input",
              {
                class: "fnc-input fnc-input-period",
                inputMode: "numeric",
                value: l3.period,
                "aria-label": `${t3.period}${i3 + 1}`,
                onInput: (e3) => setLinesAndRows(lines.map((x3, j2) => j2 === i3 ? { ...x3, period: e3.currentTarget.value.replace(/\D/g, "") } : x3))
              }
            ),
            !onIndicator && /* @__PURE__ */ a3(SourceSelect, { value: l3.source, locale, label: t3.source, onChange: (source) => setLines(lines.map((x3, j2) => j2 === i3 ? { ...x3, source } : x3)) }),
            /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                class: "fnc-ind-btn",
                "aria-label": t3.removePeriod,
                "data-tip": t3.removePeriod,
                onClick: () => {
                  setLines(lines.filter((_3, j2) => j2 !== i3));
                  setRows(rows.filter((_3, j2) => j2 !== i3));
                },
                children: /* @__PURE__ */ a3(SmallCloseIcon, {})
              }
            )
          ] })),
          /* @__PURE__ */ a3(
            "button",
            {
              type: "button",
              class: "fnc-add-row",
              onClick: () => {
                const last = lines[lines.length - 1];
                setLinesAndRows([...lines, { period: String(last ? Number(last.period) * 2 || 10 : 5), source: "close" }]);
              },
              children: [
                "+ ",
                t3.addPeriod
              ]
            }
          )
        ] }) : def.params.filter((spec) => !(onIndicator && spec.kind === "source")).map((spec) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: localize2(spec.label, locale) }),
          spec.kind === "source" ? /* @__PURE__ */ a3(SourceSelect, { value: values[spec.key] ?? "close", locale, label: localize2(spec.label, locale), onChange: (v3) => setValues({ ...values, [spec.key]: v3 }) }) : /* @__PURE__ */ a3("input", { class: "fnc-input", inputMode: "decimal", value: values[spec.key] ?? "", "aria-label": localize2(spec.label, locale), onInput: (e3) => setValues({ ...values, [spec.key]: e3.currentTarget.value }) })
        ] })),
        /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.calculation }),
          /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.timeframe }),
            /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value: timeframe, "aria-label": t3.timeframe, onChange: (e3) => setTimeframe(e3.currentTarget.value), children: [
              /* @__PURE__ */ a3("option", { value: "", children: t3.timeframeChart }),
              timeframes.map((r3) => /* @__PURE__ */ a3("option", { value: r3, children: resolutionLabel2(r3, locale, "long") }))
            ] })
          ] }),
          /* @__PURE__ */ a3(Check, { label: t3.waitClose, checked: waitClose, onChange: setWaitClose }),
          timeframe && /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.timeframeHint })
        ] })
      ] }),
      tab === "style" && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-rows", children: rows.map((r3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row fnc-style-row", children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: r3.visible, "aria-label": r3.visible ? t3.hide : t3.show, onChange: (e3) => patchRow(i3, { visible: e3.currentTarget.checked }) }),
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", title: r3.label, children: r3.label }),
          /* @__PURE__ */ a3(ColorField, { t: t3, value: /^#[0-9a-f]{6}/i.test(r3.color) ? r3.color : hex6(r3.color), label: t3.color, onChange: (color) => patchRow(i3, { color }) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-width", value: r3.width, "aria-label": t3.lineWidth, onChange: (e3) => patchRow(i3, { width: Number(e3.currentTarget.value) }), children: WIDTHS2.map((w2) => /* @__PURE__ */ a3("option", { value: w2, children: [
            w2,
            "px"
          ] })) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-style", value: r3.lineStyle, "aria-label": t3.lineStyle, onChange: (e3) => patchRow(i3, { lineStyle: e3.currentTarget.value }), children: STYLES.map((s3) => /* @__PURE__ */ a3("option", { value: s3, children: styleLabel(s3) })) }),
          /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-kind", value: r3.kind, "aria-label": t3.plotType, onChange: (e3) => patchRow(i3, { kind: e3.currentTarget.value }), children: KINDS.map((k3) => /* @__PURE__ */ a3("option", { value: k3, children: kindLabel(k3) })) })
        ] })) }),
        (hasLevels || hasFill) && /* @__PURE__ */ a3($, { children: [
          hasLevels && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: display.levels !== false, "aria-label": t3.indLevels, onChange: (e3) => setD({ levels: e3.currentTarget.checked ? void 0 : false }) }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.indLevels }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.levelColor ?? "#8b95a1", label: t3.color, onChange: (levelColor) => setD({ levelColor }) })
          ] }),
          hasLevels && display.levels !== false && /* @__PURE__ */ a3("div", { class: "fnc-row fnc-level-values", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.levelValuesLabel }),
            probe.levels.map((l3, i3) => {
              const own = typeof l3 === "number" ? l3 : l3.value;
              const v3 = display.levelValues?.[i3];
              return /* @__PURE__ */ a3(
                "input",
                {
                  class: "fnc-input fnc-input-num",
                  inputMode: "decimal",
                  defaultValue: String(v3 ?? own),
                  "aria-label": `${t3.levelValuesLabel} ${i3 + 1}`,
                  onChange: (e3) => {
                    const n2 = Number(e3.currentTarget.value);
                    const next = probe.levels.map((x3, j2) => display.levelValues?.[j2] ?? (typeof x3 === "number" ? x3 : x3.value));
                    next[i3] = Number.isFinite(n2) ? n2 : own;
                    const same2 = next.every((x3, j2) => x3 === (typeof probe.levels[j2] === "number" ? probe.levels[j2] : probe.levels[j2].value));
                    setD({ levelValues: same2 ? void 0 : next });
                  }
                },
                `${i3}:${v3 ?? own}`
              );
            })
          ] }),
          hasFill && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", class: "fnc-check", checked: display.fill !== false, "aria-label": t3.fillBand, onChange: (e3) => setD({ fill: e3.currentTarget.checked ? void 0 : false }) }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: downFill ? t3.fillBandUp : t3.fillBand }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.fillColor ?? shade(probe.fill?.color ?? probe.fills?.[0]?.color), label: downFill ? t3.fillBandUp : t3.color, onChange: (fillColor) => setD({ fillColor }) })
          ] }),
          hasFill && downFill && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-check-space" }),
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.fillBandDown }),
            /* @__PURE__ */ a3(ColorField, { t: t3, value: display.fillDownColor ?? shade(downFill), label: t3.fillBandDown, onChange: (fillDownColor) => setD({ fillDownColor }) })
          ] })
        ] }),
        !onIndicator && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.placement }),
            /* @__PURE__ */ a3("select", { class: "fnc-select fnc-select-source", value: placement, "aria-label": t3.placement, onChange: (e3) => setPlacement(e3.currentTarget.value), children: [
              /* @__PURE__ */ a3("option", { value: "main", children: t3.placementMain }),
              /* @__PURE__ */ a3("option", { value: "pane", children: t3.placementPane })
            ] })
          ] }),
          placement === "main" && /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.scaleLabel }),
            /* @__PURE__ */ a3(
              "select",
              {
                class: "fnc-select fnc-select-source",
                value: scale ?? (nativeMain ? "price" : "own"),
                "aria-label": t3.scaleLabel,
                onChange: (e3) => setScale(e3.currentTarget.value),
                children: [
                  /* @__PURE__ */ a3("option", { value: "price", children: t3.scalePrice }),
                  /* @__PURE__ */ a3("option", { value: "own", children: t3.scaleOwn }),
                  /* @__PURE__ */ a3("option", { value: "left", children: t3.scaleLeft })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.outputValues }),
        /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.precision }),
          /* @__PURE__ */ a3(
            "select",
            {
              class: "fnc-select fnc-select-source",
              value: display.precision === void 0 ? "" : String(display.precision),
              "aria-label": t3.precision,
              onChange: (e3) => setD({ precision: e3.currentTarget.value === "" ? void 0 : Number(e3.currentTarget.value) }),
              children: [
                /* @__PURE__ */ a3("option", { value: "", children: t3.precisionDefault }),
                PRECISIONS.map((n2) => /* @__PURE__ */ a3("option", { value: String(n2), children: n2 === 0 ? "1" : `0.${"0".repeat(n2 - 1)}1` }))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a3(Check, { label: t3.axisLabels, checked: display.axisLabels !== false, onChange: (v3) => setD({ axisLabels: v3 ? void 0 : false }) }),
        /* @__PURE__ */ a3(Check, { label: t3.statusValues, checked: display.statusValues !== false, onChange: (v3) => setD({ statusValues: v3 ? void 0 : false }) }),
        /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.inputValues }),
        /* @__PURE__ */ a3(Check, { label: t3.statusInputs, checked: display.statusInputs !== false, onChange: (v3) => setD({ statusInputs: v3 ? void 0 : false }) })
      ] }),
      tab === "visibility" && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.visibilityHint }),
        /* @__PURE__ */ a3(IntervalVisibilityEditor, { t: t3, value: display.intervals, onChange: (intervals) => setD({ intervals }) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-form-actions fnc-form-actions-split", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-defaults", children: [
          /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-menu", "aria-haspopup": "menu", "aria-expanded": menu, onClick: () => setMenu(!menu), children: [
            t3.defaults,
            " \u25BE"
          ] }),
          menu && /* @__PURE__ */ a3("div", { class: "fnc-defaults-menu", role: "menu", children: [
            /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: reset, children: t3.resetIndicator }),
            /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: saveDefaults, children: t3.saveDefaults }),
            hasSaved && /* @__PURE__ */ a3("button", { type: "button", role: "menuitem", onClick: forgetDefaults, children: t3.forgetDefaults }),
            /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                role: "menuitem",
                class: "fnc-danger",
                onClick: () => {
                  ctx.chart.removeIndicator(id);
                  close();
                },
                children: t3.remove
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action", onClick: close, children: t3.cancel }),
        /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-action fnc-action-primary", children: t3.ok })
      ] })
    ] })
  ] });
}

// src/components/settings-dialog.tsx


// src/layouts.ts
var row = (...children) => ({ dir: "row", children });
var col = (...children) => ({ dir: "col", children });
var LAYOUTS = {
  "1": 0,
  "2-cols": row(0, 1),
  "2-rows": col(0, 1),
  "3-cols": row(0, 1, 2),
  "3-rows": col(0, 1, 2),
  "3-left": row(0, col(1, 2)),
  "3-top": col(0, row(1, 2)),
  "4-grid": col(row(0, 1), row(2, 3)),
  "4-cols": row(0, 1, 2, 3),
  "4-left": row(0, col(1, 2, 3)),
  "6-grid": col(row(0, 1, 2), row(3, 4, 5)),
  "8-grid": col(row(0, 1, 2, 3), row(4, 5, 6, 7))
};
var LAYOUT_GROUPS = [
  ["1"],
  ["2-cols", "2-rows"],
  ["3-cols", "3-rows", "3-left", "3-top"],
  ["4-grid", "4-cols", "4-left"],
  ["6-grid", "8-grid"]
];
var MAX_PANES = 8;
function isLayoutId(value) {
  return typeof value === "string" && value in LAYOUTS;
}
function paneCount(node) {
  if (typeof node === "number") return 1;
  let n2 = 0;
  for (const child of node.children) n2 += paneCount(child);
  return n2;
}
function sizesFor(sizes, key, count) {
  const s3 = sizes[key];
  return s3 && s3.length === count && s3.every((v3) => Number.isFinite(v3) && v3 > 0) ? s3 : Array(count).fill(1);
}
function resizePair(weights, i3, deltaFraction, min = 0.12) {
  const total = weights.reduce((a5, b2) => a5 + b2, 0);
  const a4 = weights[i3];
  const b = weights[i3 + 1];
  const pair = a4 + b;
  const delta = deltaFraction * total;
  const nextA = Math.min(pair * (1 - min), Math.max(pair * min, a4 + delta));
  const next = [...weights];
  next[i3] = nextA;
  next[i3 + 1] = pair - nextA;
  return next;
}
function layoutRects(node, x3 = 0, y3 = 0, w2 = 20, h3 = 16, gap = 1.6) {
  if (typeof node === "number") return [{ x: x3, y: y3, w: w2, h: h3 }];
  const n2 = node.children.length;
  const out = [];
  node.children.forEach((child, i3) => {
    if (node.dir === "row") {
      const cw = (w2 - gap * (n2 - 1)) / n2;
      out.push(...layoutRects(child, x3 + i3 * (cw + gap), y3, cw, h3, gap));
    } else {
      const ch = (h3 - gap * (n2 - 1)) / n2;
      out.push(...layoutRects(child, x3, y3 + i3 * (ch + gap), w2, ch, gap));
    }
  });
  return out;
}

// src/components/layout-menu.tsx
function LayoutGlyph({ id }) {
  return /* @__PURE__ */ a3("svg", { width: "20", height: "16", viewBox: "0 0 20 16", "aria-hidden": "true", children: layoutRects(LAYOUTS[id]).map((r3) => /* @__PURE__ */ a3("rect", { x: r3.x + 0.5, y: r3.y + 0.5, width: Math.max(0, r3.w - 1), height: Math.max(0, r3.h - 1), rx: "1.5", fill: "none", stroke: "currentColor", "stroke-width": "1.2" })) });
}

// src/components/volume-settings.tsx

var NEXT_PERIODS = [20, 5, 10, 60, 120];
var hex62 = (c3) => /^#[0-9a-f]{6}/i.test(c3) ? c3.slice(0, 7) : toHex(c3);
function VolumeOpacity({ value, t: t3, onChange }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-opacity", children: [
    /* @__PURE__ */ a3(
      "input",
      {
        type: "range",
        min: VOLUME_OPACITY_MIN,
        max: VOLUME_OPACITY_MAX,
        step: 5,
        value,
        "aria-label": `${t3.settingVolume} ${t3.settingVolumeOpacity}`,
        "aria-valuetext": `${value}%`,
        onInput: (e3) => onChange(Number(e3.currentTarget.value))
      }
    ),
    /* @__PURE__ */ a3("output", { children: [
      value,
      "%"
    ] })
  ] });
}
function VolumeSettings({ ctx, Dialog: Dialog2 }) {
  const t3 = stringsOf(ctx.store.get());
  const [before] = s2(() => {
    const s3 = ctx.chart.settings;
    return { volumeMa: s3.volumeMa, volumeUpColor: s3.volumeUpColor, volumeDownColor: s3.volumeDownColor, volumeOpacity: s3.volumeOpacity };
  });
  const [settings, setSettings] = s2(ctx.chart.settings);
  y2(() => ctx.chart.on("settingsChange", setSettings), [ctx.chart]);
  const [typed, setTyped] = s2(() => settings.volumeMa.map((m3) => String(m3.period)));
  const lines = settings.volumeMa;
  const palette = ctx.chart.paletteInUse;
  const close = () => ctx.store.set({ dialog: null });
  const cancel = () => (ctx.chart.setSettings(before), close());
  const setLines = (next) => ctx.chart.setSettings({ volumeMa: next });
  const colorOf = (m3, i3) => m3.color ?? VOLUME_MA_COLORS[i3 % VOLUME_MA_COLORS.length];
  const add = () => {
    const used = new Set(lines.map((m3) => m3.period));
    const period = NEXT_PERIODS.find((p3) => !used.has(p3)) ?? Math.min(VOLUME_MA_PERIOD_MAX, (lines[lines.length - 1]?.period ?? 10) * 2);
    setLines([...lines, { period, color: null }]);
    setTyped([...typed.slice(0, lines.length), String(period)]);
  };
  const remove = (i3) => {
    setLines(lines.filter((_3, j2) => j2 !== i3));
    setTyped(typed.filter((_3, j2) => j2 !== i3));
  };
  const setPeriod = (i3, text) => {
    const digits = text.replace(/\D/g, "").slice(0, 3);
    setTyped(typed.map((x3, j2) => j2 === i3 ? digits : x3));
    const period = Number(digits);
    if (period >= 1) setLines(lines.map((m3, j2) => j2 === i3 ? { ...m3, period: Math.min(VOLUME_MA_PERIOD_MAX, period) } : m3));
  };
  return /* @__PURE__ */ a3(Dialog2, { title: t3.volumeSettings, onClose: cancel, children: /* @__PURE__ */ a3("form", { class: "fnc-form", onSubmit: (e3) => (e3.preventDefault(), close()), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.volumeMa }),
    /* @__PURE__ */ a3("div", { class: "fnc-rows", children: [
      lines.length === 0 && /* @__PURE__ */ a3("p", { class: "fnc-hint", children: t3.volumeMaNone }),
      lines.map((m3, i3) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-row-label", children: t3.period }),
        /* @__PURE__ */ a3(
          "input",
          {
            class: "fnc-input fnc-input-period",
            inputMode: "numeric",
            value: typed[i3] ?? String(m3.period),
            "aria-label": `${t3.volumeMa} ${i3 + 1} ${t3.period}`,
            onInput: (e3) => setPeriod(i3, e3.currentTarget.value),
            onBlur: () => setTyped(typed.map((x3, j2) => j2 === i3 ? String(lines[i3].period) : x3))
          }
        ),
        /* @__PURE__ */ a3(
          ColorPicker,
          {
            class: "fnc-color fnc-color-btn",
            style: { background: hex62(colorOf(m3, i3)) },
            value: hex62(colorOf(m3, i3)),
            label: `${t3.volumeMa} ${i3 + 1} ${t3.color}`,
            t: t3,
            onPick: (color) => setLines(lines.map((x3, j2) => j2 === i3 ? { ...x3, color } : x3))
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-ind-btn", "aria-label": `${t3.volumeMa} ${i3 + 1} ${t3.removePeriod}`, "data-tip": t3.removePeriod, onClick: () => remove(i3), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
      ] })),
      lines.length < VOLUME_MA_MAX && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-add-row", onClick: add, children: [
        "+ ",
        t3.addVolumeMa
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.color }),
    [
      ["volumeUpColor", t3.settingVolumeUp, palette.volumeUp],
      ["volumeDownColor", t3.settingVolumeDown, palette.volumeDown]
    ].map(([key, label, shown]) => /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: label }),
      /* @__PURE__ */ a3(ColorPicker, { class: "fnc-color fnc-color-btn", style: { background: hex62(shown) }, value: hex62(shown), label, t: t3, onPick: (c3) => ctx.chart.setSettings({ [key]: c3 }) })
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-row-label fnc-row-label-wide", children: t3.settingVolumeOpacity }),
      /* @__PURE__ */ a3(VolumeOpacity, { value: settings.volumeOpacity, t: t3, onChange: (volumeOpacity) => ctx.chart.setSettings({ volumeOpacity }) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-form-actions", children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action", onClick: cancel, children: t3.cancel }),
      /* @__PURE__ */ a3("button", { type: "submit", class: "fnc-action fnc-action-primary", children: t3.ok })
    ] })
  ] }) });
}

// src/components/settings-dialog.tsx
function toHex(color) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return "#000000";
  ctx.fillStyle = "#000000";
  ctx.fillStyle = color;
  return ctx.fillStyle.startsWith("#") ? ctx.fillStyle : "#000000";
}
var GRID = [
  { key: "gridHorizontal", label: "settingGridH" },
  { key: "gridVertical", label: "settingGridV" },
  { key: "sessionBreaks", label: "settingSessionBreaks", hint: "settingSessionBreaksHint" },
  { key: "sessionShade", label: "settingSessionShade", hint: "settingSessionShadeHint" }
];
var AXIS_ROWS = [
  { key: "lockRatio", label: "lockRatio" },
  { key: "invertScale", label: "invertScale" }
];
var PRICE_MARK_ROWS = [
  { key: "lastPriceLine", label: "settingLastPrice" },
  { key: "countdown", label: "settingCountdown" },
  { key: "extendedPriceLine", label: "settingExtendedPrice" },
  { key: "highLowMarkers", label: "settingHighLow" }
];
var OHLC_CHOICES = [
  ["auto", "ohlcAuto"],
  ["always", "ohlcAlways"],
  ["crosshair", "ohlcCrosshair"],
  ["off", "ohlcOff"]
];
var VIEW_ROWS = [{ key: "volume", label: "settingVolume" }];
var CONTROL_ROWS = [
  { key: "navigationButtons", label: "settingNavButtons" },
  { key: "touchCrosshairSnap", label: "settingTouchCrosshairSnap", hint: "hintTouchCrosshairSnap" },
  { key: "lockView", label: "lockView" }
];
var WATERMARK_ROWS = [
  { key: "symbolWatermark", label: "settingSymbolWatermark", hint: "hintSymbolWatermark" },
  { key: "replayWatermark", label: "settingReplayWatermark", hint: "hintReplayWatermark" }
];
var SPLIT_SYNC = [
  { key: "crosshair", label: "splitSyncCrosshair", hint: "hintSplitSyncCrosshair" },
  { key: "symbol", label: "splitSyncSymbol", hint: "hintSplitSyncSymbol" },
  { key: "interval", label: "splitSyncInterval", hint: "hintSplitSyncInterval" }
];
var TIME_LINK_CHOICES = [
  { link: "off", label: "timeLinkOff", hint: "hintTimeLinkOff" },
  { link: "mark", label: "timeLinkMark", hint: "hintTimeLinkMark" },
  { link: "jump", label: "timeLinkJump", hint: "hintTimeLinkJump" },
  { link: "follow", label: "timeLinkFollow", hint: "hintTimeLinkFollow" }
];
var MOTION_ROWS = [
  { key: "zoomAnimation", label: "settingZoomAnimation", hint: "hintZoomAnimation" },
  // 이동 관성: how a drag eases out — a motion, with the other animations.
  { key: "scrollInertia", label: "settingScrollInertia", hint: "hintScrollInertia" },
  { key: "priceAxisAnimation", label: "settingAxisAnimation", hint: "hintAxisAnimation" },
  { key: "priceAnimation", label: "settingPriceAnimation", hint: "hintPriceAnimation" },
  { key: "drawOnLoad", label: "settingDrawOnLoad", hint: "hintDrawOnLoad" }
];
var CHART_COLORS = [
  { key: "gridColor", label: "settingGridColor", shown: (p3) => p3.grid },
  { key: "paneBorderColor", label: "settingPaneBorder", shown: (p3) => p3.border },
  { key: "crosshairColor", label: "settingCrosshair", shown: (p3) => p3.crosshair },
  { key: "axisTextColor", label: "settingAxisText", shown: (p3) => p3.axisText },
  { key: "axisBackground", label: "settingAxisBg", shown: (p3) => p3.axisBackground }
];
var UP_DOWN_COLORS = [
  { key: "upColor", label: "settingUpColor", shown: (p3) => p3.up, hint: "hintUpDownColor" },
  { key: "downColor", label: "settingDownColor", shown: (p3) => p3.down, hint: "hintUpDownColor" }
];
var CANDLE_COLORS = [
  { key: "upCandleColor", label: "settingUpBody", shown: (p3) => p3.upCandle, hint: "hintCandleColor" },
  { key: "downCandleColor", label: "settingDownBody", shown: (p3) => p3.downCandle, hint: "hintCandleColor" },
  { key: "upBorderColor", label: "settingUpBorder", shown: (p3) => p3.upBorder },
  { key: "downBorderColor", label: "settingDownBorder", shown: (p3) => p3.downBorder },
  { key: "upWickColor", label: "settingUpWick", shown: (p3) => p3.upWick },
  { key: "downWickColor", label: "settingDownWick", shown: (p3) => p3.downWick }
];
var VOLUME_COLORS = [
  { key: "volumeUpColor", label: "settingVolumeUp", shown: (p3) => p3.volumeUp, seeThrough: true },
  { key: "volumeDownColor", label: "settingVolumeDown", shown: (p3) => p3.volumeDown, seeThrough: true }
];
var SCALES = [
  { mode: "normal", label: "scaleNormal" },
  { mode: "percent", label: "scalePercentLong" },
  { mode: "indexed", label: "scaleIndexed" },
  { mode: "log", label: "scaleLog" }
];
function SettingsDialog({ ctx }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const [settings, setSettings] = s2(ctx.chart.settings);
  const [tab, setTab] = s2("look");
  const [, bump] = s2(0);
  const appToggles = ctx.settingsToggles?.(ctx.chart) ?? [];
  y2(() => ctx.chart.on("settingsChange", setSettings), [ctx.chart]);
  const close = () => ctx.store.set({ dialog: null });
  const split = useSplitCount(ctx) > 1;
  const [scope, setScope] = s2(() => readScope() === "one" ? "one" : "all");
  const pickScope = (next) => {
    setScope(next);
    writeScope(next);
  };
  const set = (patch) => scope === "all" && ctx.multi ? ctx.multi.applySettings(patch) : ctx.chart.setSettings(patch);
  const appSections = ctx.settingsSections?.(ctx.chart) ?? [];
  const themeColor = (name) => toHex(getComputedStyle(ctx.root).getPropertyValue(name).trim());
  const currentTheme = matchChartTheme(settings);
  const palette = ctx.chart.paletteInUse;
  const colorRow = ({ key, label, shown: shown2, seeThrough, hint }) => /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
    hint && /* @__PURE__ */ a3(Info, { text: t3[hint] }),
    settings[key] && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-color-reset", title: t3.followTheme, "aria-label": `${t3[label]} ${t3.followTheme}`, onClick: () => set({ [key]: null }), children: /* @__PURE__ */ a3(ResetIcon, {}) }),
    /* @__PURE__ */ a3(Swatch, { t: t3, label: t3[label], color: toHex(shown2(palette)), seeThrough: seeThrough ? settings.volumeOpacity / 100 : void 0, onPick: (c3) => set({ [key]: c3 }) })
  ] });
  const sessionLineRow = (kind) => {
    const open = kind === "open";
    const colorKey = open ? "sessionOpenColor" : "sessionCloseColor";
    const widthKey = open ? "sessionOpenWidth" : "sessionCloseWidth";
    const styleKey = open ? "sessionOpenStyle" : "sessionCloseStyle";
    const label = t3[open ? "settingSessionOpenColor" : "settingSessionCloseColor"];
    return /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: label }),
      settings[colorKey] && /* @__PURE__ */ a3("button", { type: "button", class: "fnc-color-reset", title: t3.followTheme, "aria-label": `${label} ${t3.followTheme}`, onClick: () => set({ [colorKey]: null }), children: /* @__PURE__ */ a3(ResetIcon, {}) }),
      /* @__PURE__ */ a3("select", { class: "fnc-settings-select", "aria-label": `${label} ${t3.lineWidth}`, value: String(settings[widthKey]), onChange: (e3) => set({ [widthKey]: Number(e3.currentTarget.value) }), children: [1, 2, 3, 4].map((w2) => /* @__PURE__ */ a3("option", { value: String(w2), children: [
        w2,
        "px"
      ] })) }),
      /* @__PURE__ */ a3("select", { class: "fnc-settings-select", "aria-label": `${label} ${t3.lineStyle}`, value: settings[styleKey], onChange: (e3) => set({ [styleKey]: e3.currentTarget.value }), children: [
        /* @__PURE__ */ a3("option", { value: "solid", children: t3.lineSolid }),
        /* @__PURE__ */ a3("option", { value: "dashed", children: t3.lineDashed }),
        /* @__PURE__ */ a3("option", { value: "dotted", children: t3.lineDotted })
      ] }),
      /* @__PURE__ */ a3(Swatch, { t: t3, label, color: toHex(ctx.chart.sessionLineColors[kind]), onPick: (c3) => set({ [colorKey]: c3 }) })
    ] });
  };
  const tabs = [
    ["look", t3.settingsTabLook],
    ["scale", t3.settingsScale],
    ["view", t3.settingsDisplay],
    // 화면 분할: only in the split-view widget (its layout, what its charts share, one moment).
    ...ctx.multi ? [["split", t3.layout]] : [],
    ["motion", t3.settingsTabMotion],
    ...appToggles.length > 0 ? [["symbol", t3.settingsSymbol]] : []
  ];
  const shown = tabs.some(([k3]) => k3 === tab) ? tab : "look";
  const setRow = (key, on) => ctx.multi && WATERMARK_ROWS.some((r3) => r3.key === key) ? ctx.multi.applySettings({ [key]: on }) : set({ [key]: on });
  const appRows = (tab2) => appSections.filter((sec) => sec.tab === tab2 && sec.rows.length).map((sec) => /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: sec.title }),
    sec.rows.map(
      (row2) => "checked" in row2 ? /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: row2.checked, onChange: (e3) => (row2.onChange(e3.currentTarget.checked), bump((n2) => n2 + 1)) })
      ] }) : "options" in row2 ? /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("select", { class: "fnc-settings-select fnc-app-select", value: row2.value, onChange: (e3) => (row2.onChange(e3.currentTarget.value), bump((n2) => n2 + 1)), children: row2.options.map((o4) => /* @__PURE__ */ a3("option", { value: o4.value, children: o4.label })) })
      ] }) : /* @__PURE__ */ a3("div", { class: "fnc-row fnc-toggle-row", children: [
        /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: row2.label }),
        row2.hint && /* @__PURE__ */ a3(Info, { text: row2.hint }),
        /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-app-link", onClick: () => (close(), row2.onSelect()), children: row2.action })
      ] })
    )
  ] }));
  const toggles = (rows) => rows.map(({ key, label, hint }) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
    hint && /* @__PURE__ */ a3(Info, { text: t3[hint] }),
    /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: settings[key], onChange: (e3) => setRow(key, e3.currentTarget.checked) })
  ] }));
  const [autoScale, setAutoScale] = s2(() => ctx.chart.priceAutoScale);
  const autoScaleRow = /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
    /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingAutoScale }),
    /* @__PURE__ */ a3(Info, { text: t3.hintAutoScale }),
    /* @__PURE__ */ a3(
      "input",
      {
        type: "checkbox",
        role: "switch",
        class: "fnc-switch",
        checked: autoScale,
        disabled: settings.lockView,
        onChange: (e3) => {
          ctx.chart.setPriceAutoScale(e3.currentTarget.checked);
          setAutoScale(ctx.chart.priceAutoScale);
        }
      }
    )
  ] });
  const anchor = _2(null);
  const layer = usePageLayer(anchor, settings);
  const dialog = /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-settings-dialog", role: "dialog", "aria-modal": "true", "aria-label": t3.chartSettings, onKeyDown: (e3) => e3.key === "Escape" && close(), children: [
    /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
      /* @__PURE__ */ a3("b", { children: t3.chartSettings }),
      split && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-scope-seg", role: "radiogroup", "aria-label": t3.settingsScope, children: ["one", "all"].map((k3) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": scope === k3, "data-tip": k3 === "one" ? t3.hintScopeOne : t3.hintScopeAll, onClick: () => pickScope(k3), children: k3 === "one" ? t3.scopeOne : t3.scopeAll })) }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": t3.close, onClick: close, children: /* @__PURE__ */ a3(CloseIcon, {}) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-settings-body", children: [
      /* @__PURE__ */ a3("div", { class: "fnc-settings-side", children: [
        /* @__PURE__ */ a3("div", { class: "fnc-tabs fnc-settings-tabs", role: "tablist", "aria-label": t3.chartSettings, children: tabs.map(([k3, label]) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tab", role: "tab", "aria-selected": shown === k3, onClick: () => setTab(k3), children: label })) }),
        /* @__PURE__ */ a3("form", { class: "fnc-form fnc-settings-form", onSubmit: (e3) => (e3.preventDefault(), close()), children: [
          shown === "look" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsTheme }),
            /* @__PURE__ */ a3("div", { class: "fnc-themes", role: "radiogroup", "aria-label": t3.settingsTheme, children: CHART_THEMES.map((theme) => {
              const c3 = theme.colors;
              const bg = c3.background ?? themeColor("--fnc-bg");
              const grid = c3.gridColor ?? themeColor("--fnc-border");
              const up = c3.upColor ?? themeColor("--fnc-up");
              const down = c3.downColor ?? themeColor("--fnc-down");
              return /* @__PURE__ */ a3("button", { type: "button", role: "radio", class: "fnc-theme", "aria-checked": currentTheme?.id === theme.id, onClick: () => set(themeSettings(theme)), children: [
                /* @__PURE__ */ a3("svg", { class: "fnc-theme-swatch", viewBox: "0 0 56 36", "aria-hidden": "true", children: [
                  /* @__PURE__ */ a3("rect", { x: "0.5", y: "0.5", width: "55", height: "35", rx: "5", fill: bg, stroke: grid }),
                  /* @__PURE__ */ a3("path", { d: "M4 12h48M4 24h48", stroke: grid }),
                  /* @__PURE__ */ a3("path", { d: "M21 6v24", stroke: up, "stroke-width": "1.5" }),
                  /* @__PURE__ */ a3("rect", { x: "17", y: "11", width: "8", height: "13", rx: "1", fill: up }),
                  /* @__PURE__ */ a3("path", { d: "M35 8v22", stroke: down, "stroke-width": "1.5" }),
                  /* @__PURE__ */ a3("rect", { x: "31", y: "13", width: "8", height: "11", rx: "1", fill: down })
                ] }),
                /* @__PURE__ */ a3("span", { children: locale === "ko" ? theme.name.ko : theme.name.en })
              ] });
            }) }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsChart }),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingBackground }),
              (settings.background || settings.backgroundBottom || settings.backgroundStyle !== "solid") && /* @__PURE__ */ a3(
                "button",
                {
                  type: "button",
                  class: "fnc-color-reset",
                  title: t3.followTheme,
                  "aria-label": `${t3.settingBackground} ${t3.followTheme}`,
                  onClick: () => set({ background: null, backgroundBottom: null, backgroundStyle: "solid" }),
                  children: /* @__PURE__ */ a3(ResetIcon, {})
                }
              ),
              /* @__PURE__ */ a3(
                "select",
                {
                  class: "fnc-settings-select",
                  "aria-label": t3.settingBackground,
                  value: settings.backgroundStyle,
                  onChange: (e3) => set({ backgroundStyle: e3.currentTarget.value }),
                  children: [
                    /* @__PURE__ */ a3("option", { value: "solid", children: t3.bgSolid }),
                    /* @__PURE__ */ a3("option", { value: "gradient", children: t3.bgGradient })
                  ]
                }
              ),
              /* @__PURE__ */ a3(Swatch, { t: t3, label: t3.settingBackground, color: toHex(palette.background), onPick: (c3) => set({ background: c3 }) }),
              settings.backgroundStyle === "gradient" && /* @__PURE__ */ a3(Swatch, { t: t3, label: t3.bgGradientBottom, color: toHex(palette.backgroundBottom ?? palette.background), onPick: (c3) => set({ backgroundBottom: c3 }) })
            ] }),
            CHART_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsUpDown }),
            UP_DOWN_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsCandles }),
            CANDLE_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingVolume }),
            VOLUME_COLORS.map(colorRow),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-color-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingVolumeOpacity }),
              /* @__PURE__ */ a3(VolumeOpacity, { value: settings.volumeOpacity, t: t3, onChange: (volumeOpacity) => set({ volumeOpacity }) })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-row fnc-toggle-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.volumeMa }),
              /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-app-link", onClick: () => ctx.store.set({ dialog: { kind: "volumeSettings" } }), children: settings.volumeMa.length ? settings.volumeMa.map((m3) => `MA${m3.period}`).join(" \xB7 ") : t3.addVolumeMa })
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsGrid }),
            toggles(GRID),
            settings.sessionBreaks && /* @__PURE__ */ a3($, { children: [
              sessionLineRow("open"),
              sessionLineRow("close"),
              toggles([{ key: "sessionCloseDate", label: "settingSessionCloseDate" }])
            ] })
          ] }),
          shown === "scale" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsAxis }),
            /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-settings-seg", role: "radiogroup", "aria-label": t3.settingsScale, children: SCALES.map(({ mode, label }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": settings.priceScale === mode, onClick: () => set({ priceScale: mode }), children: t3[label] })) }),
            autoScaleRow,
            toggles(AXIS_ROWS),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsPriceMarks }),
            toggles(PRICE_MARK_ROWS),
            appRows("scale")
          ] }),
          shown === "view" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsShown }),
            toggles(VIEW_ROWS),
            /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
              /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3.settingOhlcValues }),
              /* @__PURE__ */ a3(Info, { text: t3.hintOhlcValues }),
              /* @__PURE__ */ a3(
                "select",
                {
                  class: "fnc-settings-select fnc-app-select",
                  "aria-label": t3.settingOhlcValues,
                  value: settings.ohlcValues,
                  onChange: (e3) => set({ ohlcValues: e3.currentTarget.value }),
                  children: OHLC_CHOICES.map(([v3, label]) => /* @__PURE__ */ a3("option", { value: v3, children: t3[label] }))
                }
              )
            ] }),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsControl }),
            toggles(CONTROL_ROWS),
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsWatermark }),
            toggles(WATERMARK_ROWS),
            appRows("view")
          ] }),
          shown === "split" && ctx.multi && /* @__PURE__ */ a3(SplitSettings, { multi: ctx.multi, timeLink: settings.timeLink, t: t3 }),
          shown === "motion" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsTabMotion }),
            toggles(MOTION_ROWS)
          ] }),
          shown === "symbol" && appToggles.map((item) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: [
              item.label,
              item.hint && /* @__PURE__ */ a3("small", { class: "fnc-toggle-hint", children: item.hint })
            ] }),
            /* @__PURE__ */ a3(
              "input",
              {
                type: "checkbox",
                role: "switch",
                class: "fnc-switch",
                checked: item.checked,
                onChange: (e3) => {
                  item.onChange(e3.currentTarget.checked);
                  bump((n2) => n2 + 1);
                }
              }
            )
          ] }))
        ] })
      ] }),
      /* @__PURE__ */ a3(Preview, { ctx, settings, t: t3 })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-form-actions fnc-settings-actions", children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-danger", onClick: () => set(DEFAULT_CHART_SETTINGS), children: t3.resetDefaults }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-action fnc-action-primary", onClick: close, children: t3.done })
    ] })
  ] }) });
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("span", { ref: anchor, hidden: true }),
    layer && U(dialog, layer)
  ] });
}
function Swatch({ label, color, seeThrough, t: t3, onPick }) {
  return /* @__PURE__ */ a3(
    ColorPicker,
    {
      class: seeThrough !== void 0 ? "fnc-swatch-pick is-see-through" : "fnc-swatch-pick",
      style: seeThrough !== void 0 ? { "--fnc-see-through": String(seeThrough) } : {},
      tip: label,
      value: color,
      label,
      t: t3,
      onPick,
      children: /* @__PURE__ */ a3("span", { style: { background: color } })
    }
  );
}
function Info({ text }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-info", tabIndex: 0, role: "img", "aria-label": text, onClick: (e3) => e3.preventDefault(), children: [
    /* @__PURE__ */ a3("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
      /* @__PURE__ */ a3("circle", { cx: "9", cy: "5.6", r: "1.25", fill: "currentColor" }),
      /* @__PURE__ */ a3("rect", { x: "8", y: "7.9", width: "2", height: "5.6", rx: "1", fill: "currentColor" })
    ] }),
    /* @__PURE__ */ a3("span", { class: "fnc-info-tip", "aria-hidden": "true", children: text })
  ] });
}
function Preview({ ctx, settings, t: t3 }) {
  const host = _2(null);
  const demo = _2(null);
  const reload = _2(() => {
  });
  y2(() => {
    const el = host.current;
    if (!el) return;
    const real = ctx.chart;
    const locale = ctx.store.get().locale;
    const resolution = real.currentResolution ?? "1D";
    const interval = Math.min(resolutionToMs2(resolution), 7 * 864e5);
    const symbol = {
      symbol: PREVIEW_SYMBOL,
      name: locale === "ko" ? "\uD380\uB124\uC2A4\uD2B8" : "Funnest",
      exchange: locale === "ko" ? "\uB370\uBAA8" : "Demo",
      timezone: real.symbolInfo?.timezone ?? "Asia/Seoul",
      session: "24x7",
      pricePrecision: 0,
      tickSize: 1,
      logoUrl: FUNNEST_LOGO,
      supportedResolutions: [resolution]
    };
    const volume = 12e5;
    const bars = demoBars(PREVIEW_PRICE, interval, 400, volume);
    let timer = null;
    const feed = {
      resolveSymbol: async () => symbol,
      getBars: async () => ({ bars: bars.slice(), noMoreData: true }),
      subscribeBars: (_s, _r, onBar) => {
        let ticks = 0;
        timer = setInterval(() => {
          const last = bars[bars.length - 1];
          const close = Math.round(last.close + last.close * 25e-4 * (Math.random() - 0.48));
          if (++ticks % 8 === 0) {
            bars.push({ time: last.time + interval, open: last.close, high: Math.max(last.close, close), low: Math.min(last.close, close), close, volume: volume * 0.05 * Math.random() });
          } else {
            bars[bars.length - 1] = { ...last, close, high: Math.max(last.high, close), low: Math.min(last.low, close), volume: (last.volume ?? 0) + volume * 0.04 * Math.random() };
          }
          onBar(bars[bars.length - 1]);
        }, 450);
        return () => {
          if (timer) clearInterval(timer);
          timer = null;
        };
      }
    };
    const scheme = ctx.root.closest("[data-color-scheme]")?.dataset.colorScheme === "dark" ? "dark" : "light";
    const widget = createTradingChart(el, {
      datafeed: feed,
      symbol: PREVIEW_SYMBOL,
      resolution,
      storageKey: null,
      searchHotkey: false,
      drawingToolbar: false,
      attribution: false,
      chartType: real.type,
      colorScheme: scheme,
      theme: real.themeTokens,
      locale,
      settings: real.settings,
      pauseWhenHidden: false
    });
    demo.current = widget.chart;
    const state = { ...real.save(), symbol: PREVIEW_SYMBOL, resolution, indicators: [], drawings: {}, compares: [], paneWeights: {} };
    const load = () => void widget.load(state).catch(() => {
    });
    reload.current = load;
    load();
    return () => {
      demo.current = null;
      widget.destroy();
    };
  }, [ctx.chart]);
  const drawOnLoad = _2(settings.drawOnLoad);
  y2(() => {
    demo.current?.setSettings(settings);
    if (settings.drawOnLoad && !drawOnLoad.current) reload.current();
    drawOnLoad.current = settings.drawOnLoad;
  }, [settings]);
  return /* @__PURE__ */ a3("div", { class: "fnc-settings-preview", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsPreview }),
    /* @__PURE__ */ a3("div", { class: "fnc-settings-preview-chart", ref: host }),
    /* @__PURE__ */ a3("small", { class: "fnc-toggle-hint", children: t3.settingsPreviewHint })
  ] });
}
var PREVIEW_SYMBOL = "__fnc_preview";
var PREVIEW_PRICE = 12500;
var FUNNEST_LOGO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B6CFF"/><stop offset="1" stop-color="#5A3BF0"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/><path d="M7 13.5C9.5 21.5 17 23.5 23.4 11.2" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="24.6" cy="8.6" r="2.9" fill="#FFD43B"/></svg>'
)}`;
function demoBars(price, interval, count, volume) {
  const bars = [];
  const end = Math.floor(Date.now() / interval) * interval;
  let close = price * (1 + (Math.random() - 0.5) * 0.04);
  for (let i3 = count - 1; i3 >= 0; i3--) {
    const open = close;
    close = open * (1 + (Math.random() - 0.49) * 0.012);
    const high = Math.max(open, close) * (1 + Math.random() * 4e-3);
    const low = Math.min(open, close) * (1 - Math.random() * 4e-3);
    bars.push({ time: end - i3 * interval, open, high, low, close, volume: volume * (0.3 + Math.random() * 1.4) });
  }
  const shift = price - close;
  const won = (v3) => Math.round(v3 + shift);
  return bars.map((b) => ({ ...b, open: won(b.open), high: won(b.high), low: won(b.low), close: won(b.close) }));
}
function SplitSettings({ multi, timeLink, t: t3 }) {
  const m3 = useStore(multi.store);
  const [help, setHelp] = s2(false);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsSplitLayout }),
    /* @__PURE__ */ a3("div", { class: "fnc-tools-layouts fnc-settings-layouts", role: "radiogroup", "aria-label": t3.layout, children: LAYOUT_GROUPS.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-layout-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-layout-count", children: group[0].split("-")[0] }),
      group.map((id) => /* @__PURE__ */ a3("button", { type: "button", class: "fnc-layout-opt", role: "radio", "aria-checked": id === m3.layout, "aria-label": `${t3.layout} ${id}`, "data-layout": id, onClick: () => multi.setLayout(id), children: /* @__PURE__ */ a3(LayoutGlyph, { id }) }))
    ] })) }),
    /* @__PURE__ */ a3("div", { class: "fnc-section", children: t3.settingsSplit }),
    SPLIT_SYNC.map(({ key, label, hint }) => /* @__PURE__ */ a3("label", { class: "fnc-row fnc-toggle-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-toggle-label", children: t3[label] }),
      /* @__PURE__ */ a3(Info, { text: t3[hint] }),
      /* @__PURE__ */ a3("input", { type: "checkbox", role: "switch", class: "fnc-switch", checked: m3.sync[key], onChange: (e3) => multi.setSync({ [key]: e3.currentTarget.checked }) })
    ] })),
    /* @__PURE__ */ a3("div", { class: "fnc-section fnc-section-info", children: [
      /* @__PURE__ */ a3("span", { children: t3.settingsTimeLink }),
      /* @__PURE__ */ a3("button", { type: "button", class: "fnc-info fnc-info-btn", "aria-expanded": help, "aria-label": t3.settingsTimeLinkHelp, "data-tip": help ? void 0 : t3.settingsTimeLinkHelp, onClick: () => setHelp(!help), children: /* @__PURE__ */ a3("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
        /* @__PURE__ */ a3("circle", { cx: "9", cy: "5.6", r: "1.25", fill: "currentColor" }),
        /* @__PURE__ */ a3("rect", { x: "8", y: "7.9", width: "2", height: "5.6", rx: "1", fill: "currentColor" })
      ] }) })
    ] }),
    help && /* @__PURE__ */ a3("div", { class: "fnc-help", role: "note", children: [
      /* @__PURE__ */ a3("p", { children: t3.hintTimeLink }),
      /* @__PURE__ */ a3("dl", { children: TIME_LINK_CHOICES.map((c3) => /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("dt", { children: t3[c3.label] }),
        /* @__PURE__ */ a3("dd", { children: t3[c3.hint] })
      ] })) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-settings-seg fnc-timelink-seg", role: "radiogroup", "aria-label": t3.settingsTimeLink, children: TIME_LINK_CHOICES.map(({ link, label, hint }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": timeLink === link, "data-tip": t3[hint], onClick: () => multi.applySettings({ timeLink: link }), children: t3[label] })) })
  ] });
}
var SCOPE_KEY = "fnc-settings-scope";
var readScope = () => {
  try {
    return localStorage.getItem(SCOPE_KEY);
  } catch {
    return null;
  }
};
var writeScope = (v3) => {
  try {
    localStorage.setItem(SCOPE_KEY, v3);
  } catch {
  }
};
function useSplitCount(ctx) {
  const m3 = ctx.multi ? useStore(ctx.multi.store) : null;
  return m3 ? paneCount(LAYOUTS[m3.layout]) : 0;
}

// src/components/indicator-dialogs.tsx
function Dialog({ title, onClose, children, wide }) {
  const ref = _2(null);
  y2(() => {
    ref.current?.querySelector("input, button.fnc-sr-row")?.focus();
  }, []);
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && onClose(), children: /* @__PURE__ */ a3(
    "div",
    {
      class: wide ? "fnc-dialog fnc-dialog-wide" : "fnc-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title,
      ref,
      onKeyDown: (e3) => e3.key === "Escape" && onClose(),
      children: [
        /* @__PURE__ */ a3("div", { class: "fnc-dialog-head", children: [
          /* @__PURE__ */ a3("b", { children: title }),
          /* @__PURE__ */ a3("button", { class: "fnc-btn", "aria-label": "close", onClick: onClose, children: /* @__PURE__ */ a3(CloseIcon, {}) })
        ] }),
        children
      ]
    }
  ) });
}
var SEARCH_THRESHOLD = 8;
function paramsOnIndicator(def) {
  if (!Array.isArray(def.defaults.lines)) return void 0;
  return { lines: [{ period: def.type === "ema" ? 9 : 14, source: "close" }] };
}
function IndicatorOnPicker({ ctx, on }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const close = () => ctx.store.set({ dialog: null });
  const host = ctx.chart.indicatorLegend().find((i3) => i3.id === on);
  if (!host) return null;
  const defs = ctx.chart.indicatorsOnIndicator();
  return /* @__PURE__ */ a3(Dialog, { title: t3.addIndicatorOn, onClose: close, children: /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", children: [
    /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: t3.onIndicatorSection.replace("{name}", host.title) }),
    defs.map((def) => /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-sr-row",
        onClick: () => {
          ctx.chart.addIndicatorOn(on, def.type, paramsOnIndicator(def));
          close();
        },
        children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: localize3(def.name, locale) }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: localize3(def.description, locale) })
        ] })
      }
    ))
  ] }) });
}
function IndicatorPicker({ ctx }) {
  const { locale } = useStore(ctx.store);
  const t3 = stringsOf(ctx.store.get());
  const [query, setQuery] = s2("");
  const close = () => ctx.store.set({ dialog: null });
  const add = (type) => {
    ctx.chart.addIndicator(type);
    close();
  };
  const all = ctx.chart.indicatorDefinitions().filter((d3) => !d3.hidden);
  const q = query.trim().toLowerCase();
  const matches = (d3) => !q || [d3.type, ...Object.values(d3.name), localize3(d3.description, locale)].some((s3) => s3?.toLowerCase().includes(q));
  const volumeHidden = !ctx.chart.settings.volume && (!q || [t3.settingVolume, t3.volume, "volume"].some((s3) => s3.toLowerCase().includes(q)));
  const showVolume = () => {
    ctx.chart.setVolumeVisible(true);
    close();
  };
  const groups = [
    { label: locale === "ko" ? "\uAC00\uACA9 \uCC28\uD2B8\uC5D0 \uD45C\uC2DC" : "On price", defs: all.filter((d3) => d3.overlay && matches(d3)), volume: false },
    { label: locale === "ko" ? "\uC544\uB798 \uC601\uC5ED\uC5D0 \uD45C\uC2DC" : "Separate pane", defs: all.filter((d3) => !d3.overlay && matches(d3)), volume: volumeHidden }
  ].filter((g3) => g3.defs.length > 0 || g3.volume);
  const first = groups.find((g3) => g3.defs.length)?.defs[0];
  return /* @__PURE__ */ a3(Dialog, { title: t3.addIndicator, onClose: close, children: [
    all.length > SEARCH_THRESHOLD && /* @__PURE__ */ a3("div", { class: "fnc-search fnc-ind-search", children: /* @__PURE__ */ a3(
      "input",
      {
        value: query,
        placeholder: t3.searchIndicators,
        "aria-label": t3.searchIndicators,
        autocomplete: "off",
        onInput: (e3) => setQuery(e3.currentTarget.value),
        onKeyDown: (e3) => e3.key === "Enter" && first && add(first.type)
      }
    ) }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", children: [
      groups.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-empty", children: t3.noResults }),
      groups.map(({ label, defs, volume }) => /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: label }),
        volume && /* @__PURE__ */ a3("button", { class: "fnc-sr-row", onClick: showVolume, children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
          /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: t3.settingVolume }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: t3.volumeDesc })
        ] }) }),
        defs.map((def) => {
          const type = def.type;
          return /* @__PURE__ */ a3("button", { class: "fnc-sr-row", onClick: () => add(type), children: /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: localize3(def.name, locale) }),
            /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: localize3(def.description, locale) })
          ] }) });
        })
      ] }))
    ] })
  ] });
}
function Dialogs({ ctx }) {
  const { dialog } = useStore(ctx.store);
  if (dialog?.kind === "indicators") return dialog.on ? /* @__PURE__ */ a3(IndicatorOnPicker, { ctx, on: dialog.on }) : /* @__PURE__ */ a3(IndicatorPicker, { ctx });
  if (dialog?.kind === "indicatorSettings") return /* @__PURE__ */ a3(IndicatorSettings, { ctx, id: dialog.id, Dialog }, dialog.id);
  if (dialog?.kind === "chartSettings") return /* @__PURE__ */ a3(SettingsDialog, { ctx });
  if (dialog?.kind === "volumeSettings") return /* @__PURE__ */ a3(VolumeSettings, { ctx, Dialog });
  if (dialog?.kind === "goToDate") return dialog.replay ? /* @__PURE__ */ a3(ReplayDateDialog, { ctx }) : /* @__PURE__ */ a3(GoToDateDialog, { ctx });
  return null;
}

// src/components/interval-picker.tsx

var GROUP_LABEL = {
  ticks: "intervalTicks",
  minutes: "intervalMinutes",
  hours: "intervalHours",
  days: "intervalDays"
};
var UNITS = [
  { id: "unitMinutes", of: (n2) => String(n2) },
  { id: "unitHours", of: (n2) => String(n2 * 60) },
  { id: "unitDays", of: (n2) => `${n2}D` },
  { id: "unitWeeks", of: (n2) => `${n2}W` },
  { id: "unitMonths", of: (n2) => `${n2}M` }
];
function IntervalPicker({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [open, setOpen] = s2(false);
  const ref = _2(null);
  const menuRef = useKeepInView(open);
  y2(() => {
    if (!open) return;
    const onDown = (e3) => !ref.current?.contains(e3.target) && setOpen(false);
    const onKey = (e3) => e3.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const supported = s3.symbol?.supportedResolutions;
  const isSupported = (r3) => tickCount(r3) !== null ? !!supported?.includes(r3) : !supported || supported.includes(r3) || !!derivedBase2(r3, supported);
  const groups = ctx.intervalGroups.filter((g3) => g3.id !== "ticks" || g3.intervals.some(isSupported));
  const listed = new Set(ctx.intervalGroups.flatMap((g3) => g3.intervals));
  const custom = s3.customIntervals.filter((r3) => !listed.has(r3)).sort((a4, b) => resolutionToMs3(a4) - resolutionToMs3(b));
  const [amount, setAmount] = s2("2");
  const [unit, setUnit] = s2(1);
  const add = () => {
    const n2 = Math.floor(Number(amount));
    if (!(n2 >= 1 && n2 <= 999)) return;
    const r3 = UNITS[unit].of(n2);
    if (!listed.has(r3)) ctx.addCustomInterval(r3);
    select(r3);
  };
  const favorites = s3.favoriteIntervals;
  const byTime = (a4, b) => {
    const ta = tickCount(a4), tb = tickCount(b);
    if (ta !== null || tb !== null) return ta === null ? 1 : tb === null ? -1 : ta - tb;
    return resolutionToMs3(a4) - resolutionToMs3(b);
  };
  const chips = [.../* @__PURE__ */ new Set([...favorites, ...s3.resolution ? [s3.resolution] : []])].sort(byTime);
  const select = (r3) => {
    setOpen(false);
    ctx.selectResolution(r3);
  };
  const strip = _2(null);
  d2(() => {
    const el = strip.current;
    if (!el) return;
    const reveal = () => {
      const on = el.querySelector('[aria-pressed="true"]');
      if (!on || el.scrollWidth <= el.clientWidth) return;
      const left = on.offsetLeft - el.offsetLeft;
      if (left < el.scrollLeft) el.scrollLeft = left;
      else if (left + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = left + on.offsetWidth - el.clientWidth;
    };
    reveal();
    const ro = new ResizeObserver(reveal);
    ro.observe(el);
    return () => ro.disconnect();
  }, [s3.resolution, chips.join(",")]);
  return /* @__PURE__ */ a3("div", { class: "fnc-interval-picker", ref, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-intervals", ref: strip, children: chips.map((r3) => /* @__PURE__ */ a3(
      "button",
      {
        class: favorites.includes(r3) ? "fnc-chip" : "fnc-chip fnc-chip-extra",
        "aria-pressed": r3 === s3.resolution,
        disabled: !isSupported(r3),
        "data-tip": isSupported(r3) ? resolutionLabel(r3, s3.locale, "long") : t3.unsupportedInterval,
        onClick: () => select(r3),
        children: resolutionLabel(r3, s3.locale)
      }
    )) }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-wide fnc-interval-trigger",
        "data-tip": t3.moreIntervals,
        "aria-label": t3.moreIntervals,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ a3("b", { class: "fnc-interval-current", children: resolutionLabel(s3.resolution, s3.locale) }),
          /* @__PURE__ */ a3(ChevronDownIcon, {})
        ]
      }
    ),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-interval-menu", role: "menu", ref: menuRef, children: [
      groups.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-menu-group", role: "group", "aria-label": t3[GROUP_LABEL[group.id]], children: [
        /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3[GROUP_LABEL[group.id]] }),
        group.intervals.map((r3) => {
          const favorite = s3.favoriteIntervals.includes(r3);
          const ok = isSupported(r3);
          return /* @__PURE__ */ a3("div", { class: `fnc-menu-row${favorite ? " is-favorite" : ""}`, children: [
            /* @__PURE__ */ a3(
              "button",
              {
                class: "fnc-menu-item",
                role: "menuitemradio",
                "aria-checked": r3 === s3.resolution,
                disabled: !ok,
                "data-tip": ok ? void 0 : t3.unsupportedInterval,
                onClick: () => select(r3),
                children: resolutionLabel(r3, s3.locale, "long")
              }
            ),
            /* @__PURE__ */ a3(
              "button",
              {
                class: "fnc-star",
                "aria-pressed": favorite,
                "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${favorite ? t3.removeFavorite : t3.addFavorite}`,
                "data-tip": favorite ? t3.removeFavorite : t3.addFavorite,
                onClick: () => ctx.toggleFavoriteInterval(r3),
                children: /* @__PURE__ */ a3(StarIcon, { filled: favorite })
              }
            )
          ] });
        })
      ] })),
      custom.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-menu-group", role: "group", "aria-label": t3.intervalCustom, children: [
        /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3.intervalCustom }),
        custom.map((r3) => {
          const favorite = s3.favoriteIntervals.includes(r3);
          const ok = isSupported(r3);
          return /* @__PURE__ */ a3("div", { class: `fnc-menu-row${favorite ? " is-favorite" : ""}`, children: [
            /* @__PURE__ */ a3("button", { class: "fnc-menu-item", role: "menuitemradio", "aria-checked": r3 === s3.resolution, disabled: !ok, "data-tip": ok ? void 0 : t3.unsupportedInterval, onClick: () => select(r3), children: resolutionLabel(r3, s3.locale, "long") }),
            /* @__PURE__ */ a3("button", { class: "fnc-star", "aria-pressed": favorite, "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${favorite ? t3.removeFavorite : t3.addFavorite}`, "data-tip": favorite ? t3.removeFavorite : t3.addFavorite, onClick: () => ctx.toggleFavoriteInterval(r3), children: /* @__PURE__ */ a3(StarIcon, { filled: favorite }) }),
            /* @__PURE__ */ a3("button", { class: "fnc-star fnc-interval-remove", "aria-label": `${resolutionLabel(r3, s3.locale, "long")} ${t3.removeInterval}`, "data-tip": t3.removeInterval, onClick: () => ctx.removeCustomInterval(r3), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
          ] });
        })
      ] }),
      /* @__PURE__ */ a3(
        "form",
        {
          class: "fnc-interval-add",
          "aria-label": t3.customInterval,
          onSubmit: (e3) => {
            e3.preventDefault();
            add();
          },
          children: [
            /* @__PURE__ */ a3("div", { class: "fnc-menu-title", children: t3.customInterval }),
            /* @__PURE__ */ a3("div", { class: "fnc-interval-add-row", children: [
              /* @__PURE__ */ a3("input", { class: "fnc-input", type: "number", min: 1, max: 999, inputMode: "numeric", value: amount, "aria-label": t3.customInterval, onInput: (e3) => setAmount(e3.target.value) }),
              /* @__PURE__ */ a3("div", { class: "fnc-interval-units", role: "radiogroup", "aria-label": t3.customInterval, children: UNITS.map((u3, i3) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": unit === i3, class: unit === i3 ? "is-on" : void 0, onClick: () => setUnit(i3), children: t3[u3.id] })) }),
              /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-interval-add-go", type: "submit", children: t3.addInterval })
            ] })
          ]
        }
      )
    ] })
  ] });
}

// src/components/slot.tsx
function Slot({ el, fixed = false }) {
  const ref = _2(null);
  d2(() => {
    ref.current?.appendChild(el);
    return () => el.remove();
  }, [el]);
  return /* @__PURE__ */ a3("div", { class: fixed ? "fnc-slot-host fnc-slot-host-fixed" : "fnc-slot-host", ref });
}

// src/components/symbol-avatar.tsx
function hue(text) {
  let h3 = 0;
  for (const ch of text) h3 = (h3 * 31 + ch.charCodeAt(0)) % 360;
  return h3;
}
function SymbolAvatar({ info, size = 24 }) {
  const [failed, setFailed] = s2(false);
  y2(() => setFailed(false), [info.logoUrl]);
  const style = { width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * 0.46)}px` };
  if (info.logoUrl && !failed) {
    return /* @__PURE__ */ a3("img", { class: "fnc-avatar", src: info.logoUrl, alt: "", style, onError: () => setFailed(true) });
  }
  const h3 = hue(info.symbol);
  return /* @__PURE__ */ a3(
    "span",
    {
      class: "fnc-avatar fnc-avatar-initial",
      "aria-hidden": "true",
      style: { ...style, background: `hsl(${h3} 70% 50% / 0.16)`, color: `hsl(${h3} 60% 42%)` },
      children: (info.name || info.symbol).trim().charAt(0).toUpperCase()
    }
  );
}

// src/components/symbol-search.tsx

var localizeMaybe = (text, locale) => text ? localize4(text, locale) : void 0;
var DEBOUNCE_MS = 150;
var RECENT_KEY2 = "recent-symbols";
var FAVORITE_KEY = "favorite-symbols";
var MAX_RECENT = 8;
var FIRST_ROWS = 40;
var MORE_ROWS = 80;
var displayCode = (symbol) => symbol.slice(symbol.lastIndexOf(":") + 1);
var toStored = (info) => JSON.parse(JSON.stringify({ ...info, tickSize: 0, price: void 0, changePercent: void 0, sparkline: void 0 }));
function Highlight({ text, query }) {
  const q = query.trim();
  if (!q) return /* @__PURE__ */ a3($, { children: text });
  const parts = [];
  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  let i3 = 0;
  for (let at = lower.indexOf(needle); at >= 0; at = lower.indexOf(needle, i3)) {
    if (at > i3) parts.push(text.slice(i3, at));
    parts.push(/* @__PURE__ */ a3("mark", { children: text.slice(at, at + q.length) }));
    i3 = at + q.length;
  }
  parts.push(text.slice(i3));
  return /* @__PURE__ */ a3($, { children: parts });
}
var sparkCache = /* @__PURE__ */ new Map();
var SPARK_TTL = 12e4;
var SPARK_DWELL_MS = 300;
function LazySparkline({ ctx, info, up }) {
  const ref = _2(null);
  const [values, setValues] = s2(info.sparkline ?? null);
  y2(() => {
    if (info.sparkline || !ctx.datafeed.getSparkline || !ref.current) return;
    let alive = true;
    const load = () => {
      let hit = sparkCache.get(info.symbol);
      if (!hit || Date.now() - hit.at > SPARK_TTL) {
        hit = { at: Date.now(), values: ctx.datafeed.getSparkline(info.symbol).catch(() => []) };
        sparkCache.set(info.symbol, hit);
      }
      void hit.values.then((v3) => alive && setValues(v3));
    };
    let timer;
    const io = new IntersectionObserver((entries) => {
      clearTimeout(timer);
      if (!entries.some((e3) => e3.isIntersecting)) return;
      timer = setTimeout(() => {
        io.disconnect();
        load();
      }, SPARK_DWELL_MS);
    });
    io.observe(ref.current);
    return () => {
      alive = false;
      clearTimeout(timer);
      io.disconnect();
    };
  }, [info.symbol]);
  return /* @__PURE__ */ a3("span", { ref, class: "fnc-sr-spark-slot", children: values && /* @__PURE__ */ a3(Sparkline, { values, up }) });
}
function Sparkline({ values, up }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const w2 = 72;
  const h3 = 24;
  const points = values.map((v3, i3) => `${(i3 / (values.length - 1) * w2).toFixed(1)},${(h3 - 2 - (v3 - min) / (max - min || 1) * (h3 - 4)).toFixed(1)}`).join(" ");
  return /* @__PURE__ */ a3("svg", { class: `fnc-sr-spark ${up ? "fnc-up" : "fnc-down"}`, width: w2, height: h3, viewBox: `0 0 ${w2} ${h3}`, "aria-hidden": "true", children: /* @__PURE__ */ a3("polyline", { points, fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linejoin": "round" }) });
}
function SymbolSearch({ ctx }) {
  const { locale, symbol: current, searchTarget } = useStore(ctx.store);
  const comparing = searchTarget === "compare";
  const t3 = stringsOf(ctx.store.get());
  const [query, setQuery] = s2("");
  const [category, setCategory] = s2(ctx.searchCategories[0]?.id ?? "all");
  const [view, setView] = s2({ kind: "all" });
  const [exchange, setExchange] = s2(null);
  const [results, setResults] = s2(null);
  const [loading, setLoading] = s2(true);
  const [pending, setPending] = s2(true);
  const [recent, setRecent] = s2(() => ctx.storage.get(RECENT_KEY2, []));
  const [favorites, setFavorites] = s2(() => ctx.storage.get(FAVORITE_KEY, []));
  const [active, setActive] = s2(0);
  const [limit, setLimit] = s2(FIRST_ROWS);
  const inputRef = _2(null);
  const listRef = _2(null);
  const endRef = _2(null);
  y2(() => inputRef.current?.focus(), []);
  y2(() => {
    let alive = true;
    setLoading(true);
    setPending(true);
    const id = setTimeout(() => {
      const feed = ctx.datafeed;
      const search = feed.searchSymbolsProgressive ? feed.searchSymbolsProgressive(query.trim(), (partial) => {
        if (!alive) return;
        setResults(partial);
        setLoading(false);
      }) : feed.searchSymbols?.(query.trim());
      search?.then((items) => alive && setResults(items)).catch(() => alive && setResults([])).finally(() => {
        if (!alive) return;
        setLoading(false);
        setPending(false);
      });
    }, DEBOUNCE_MS);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [query]);
  const matchCategory = ctx.searchCategories.find((c3) => c3.id === category)?.match ?? (() => true);
  const categoryOf = (info) => ctx.searchCategories.find((c3) => c3.id !== "all" && c3.match(info));
  const favoriteSet = A2(() => new Set(favorites.map((f4) => f4.symbol)), [favorites]);
  const isFavorite = (info) => favoriteSet.has(info.symbol);
  const filter = (list) => list.filter((i3) => matchCategory(i3) && (!exchange || i3.exchange === exchange));
  const exchanges = A2(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const r3 of results ?? []) if (matchCategory(r3)) counts.set(r3.exchange, (counts.get(r3.exchange) ?? 0) + 1);
    const declared = ctx.searchExchanges.map((e3) => ({ ...e3, count: counts.get(e3.name) }));
    const others = [...counts.entries()].filter(([name]) => !ctx.searchExchanges.some((e3) => e3.name === name)).sort((a4, b) => b[1] - a4[1]).map(([name, count]) => ({ name, label: void 0, logoUrl: void 0, count }));
    return [...declared, ...others];
  }, [results, category]);
  const q = query.trim().toLowerCase();
  const favoriteRows = filter(favorites).filter((f4) => !q || f4.name.toLowerCase().includes(q) || f4.symbol.toLowerCase().includes(q));
  const showRecent = view.kind === "all" && !q && recent.length > 0;
  const recentRows = showRecent ? filter(recent) : [];
  const allResults = view.kind === "favorites" ? favoriteRows : filter(results ?? []);
  const preview = ctx.searchPreviewPerExchange;
  const more = /* @__PURE__ */ new Map();
  let resultRows = allResults;
  if (preview > 0 && view.kind === "all" && !exchange) {
    const seen = /* @__PURE__ */ new Map();
    const total = /* @__PURE__ */ new Map();
    for (const r3 of allResults) total.set(r3.exchange, (total.get(r3.exchange) ?? 0) + 1);
    resultRows = [];
    for (const r3 of allResults) {
      const n2 = (seen.get(r3.exchange) ?? 0) + 1;
      seen.set(r3.exchange, n2);
      if (n2 > preview) continue;
      resultRows.push(r3);
      if (n2 === preview && (total.get(r3.exchange) ?? 0) > preview) more.set(resultRows.length - 1, { exchange: r3.exchange, count: total.get(r3.exchange) });
    }
  }
  const rows = [...recentRows, ...resultRows];
  const shownRows = resultRows.length > limit ? resultRows.slice(0, limit) : resultRows;
  const exchangeLabel = (name) => localizeMaybe(ctx.searchExchanges.find((e3) => e3.name === name)?.label, locale) ?? name;
  y2(() => setActive(0), [query, category, exchange, view, results]);
  y2(() => {
    setLimit(FIRST_ROWS);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query, category, exchange, view]);
  const hasMore = resultRows.length > limit;
  y2(() => {
    const end = endRef.current;
    if (!hasMore || !end) return;
    const io = new IntersectionObserver((entries) => entries.some((e3) => e3.isIntersecting) && setLimit((l3) => l3 + MORE_ROWS), {
      root: listRef.current,
      rootMargin: "0px 0px 600px 0px"
    });
    io.observe(end);
    return () => io.disconnect();
  }, [hasMore, limit]);
  const scrollToActive = _2(false);
  y2(() => {
    if (active - recentRows.length >= limit - 1) {
      scrollToActive.current = true;
      setLimit(active - recentRows.length + MORE_ROWS);
    } else listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);
  y2(() => {
    if (!scrollToActive.current) return;
    scrollToActive.current = false;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [limit]);
  const close = () => ctx.setSearchOpen(false);
  const save = (key, next, set) => {
    set(next);
    ctx.storage.set(key, next);
  };
  const toggleFavorite = (info) => save(FAVORITE_KEY, isFavorite(info) ? favorites.filter((f4) => f4.symbol !== info.symbol) : [...favorites, toStored(info)], setFavorites);
  const choose = (info) => {
    if (!info) return;
    save(RECENT_KEY2, [toStored(info), ...recent.filter((r3) => r3.symbol !== info.symbol)].slice(0, MAX_RECENT), setRecent);
    close();
    if (comparing) ctx.chart.addCompare(info.symbol).catch((error) => console.error("funnest-charts: compare failed", error));
    else ctx.selectSymbol(info.symbol);
  };
  const onKeyDown = (e3) => {
    const count = rows.length;
    if (e3.key === "Escape") close();
    else if (e3.key === "ArrowDown" && count) setActive((a4) => (a4 + 1) % count);
    else if (e3.key === "ArrowUp" && count) setActive((a4) => (a4 - 1 + count) % count);
    else if (e3.key === "Enter") choose(rows[active]);
    else if (e3.key === "Backspace" && !query && exchange) setExchange(null);
    else return;
    e3.preventDefault();
  };
  const row2 = (info, index, isRecent) => {
    const cat = categoryOf(info);
    const fav = isFavorite(info);
    const change = info.changePercent ?? 0;
    const up = change >= 0;
    const trend = change > 0 ? "fnc-up" : change < 0 ? "fnc-down" : "fnc-flat";
    return /* @__PURE__ */ a3(
      "div",
      {
        class: "fnc-sr-row",
        role: "option",
        "aria-selected": index === active,
        "data-index": index,
        onPointerMove: () => setActive(index),
        onClick: () => choose(info),
        children: [
          /* @__PURE__ */ a3(
            "button",
            {
              class: `fnc-sr-star${fav ? " is-on" : ""}`,
              "aria-pressed": fav,
              "aria-label": `${info.name} ${fav ? t3.removeFavorite : t3.addFavorite}`,
              "data-tip": fav ? t3.removeFavorite : t3.addFavorite,
              onClick: (e3) => {
                e3.stopPropagation();
                toggleFavorite(info);
              },
              children: /* @__PURE__ */ a3(StarIcon, { filled: fav })
            }
          ),
          ctx.showLogo && /* @__PURE__ */ a3(SymbolAvatar, { info, size: 32 }),
          /* @__PURE__ */ a3("span", { class: "fnc-sr-main", children: [
            /* @__PURE__ */ a3("span", { class: "fnc-sr-name", children: [
              /* @__PURE__ */ a3(Highlight, { text: info.name, query }),
              current?.symbol === info.symbol && /* @__PURE__ */ a3("span", { class: "fnc-sr-current", children: t3.current })
            ] }),
            /* @__PURE__ */ a3("span", { class: "fnc-sr-meta", children: [
              /* @__PURE__ */ a3(Highlight, { text: displayCode(info.symbol), query }),
              " \xB7 ",
              info.exchange,
              cat && ` \xB7 ${localize4(cat.label, locale)}`
            ] })
          ] }),
          (info.sparkline || ctx.datafeed.getSparkline) && /* @__PURE__ */ a3(LazySparkline, { ctx, info, up }, info.symbol),
          info.price !== void 0 && /* @__PURE__ */ a3("span", { class: "fnc-sr-quote", children: [
            /* @__PURE__ */ a3("b", { children: formatPrice(info.price, info.pricePrecision) }),
            info.changePercent !== void 0 && /* @__PURE__ */ a3("span", { class: trend, children: [
              change > 0 ? "\u2191 " : change < 0 ? "\u2193 " : "",
              Math.abs(info.changePercent).toFixed(2),
              "%"
            ] })
          ] }),
          isRecent && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "aria-label": `${info.name} ${t3.removeRecent}`,
              "data-tip": t3.removeRecent,
              onClick: (e3) => {
                e3.stopPropagation();
                save(RECENT_KEY2, recent.filter((r3) => r3.symbol !== info.symbol), setRecent);
              },
              children: /* @__PURE__ */ a3(SmallCloseIcon, {})
            }
          )
        ]
      },
      (isRecent ? "recent:" : "") + info.symbol
    );
  };
  const sideItem = (label, selected, onClick, extra, logoUrl) => /* @__PURE__ */ a3("button", { class: "fnc-sr-side-item", "aria-pressed": selected, onClick, children: [
    logoUrl !== void 0 && (logoUrl ? /* @__PURE__ */ a3("img", { class: "fnc-sr-side-logo", src: logoUrl, alt: "", "aria-hidden": "true" }) : /* @__PURE__ */ a3("i", { class: "fnc-sr-side-logo", "aria-hidden": "true" })),
    /* @__PURE__ */ a3("span", { children: label }),
    extra
  ] });
  return /* @__PURE__ */ a3("div", { class: "fnc-backdrop", onPointerDown: (e3) => e3.target === e3.currentTarget && close(), children: /* @__PURE__ */ a3("div", { class: "fnc-dialog fnc-search-dialog", role: "dialog", "aria-modal": "true", "aria-label": comparing ? t3.compareSymbol : t3.searchSymbol, onKeyDown, children: [
    /* @__PURE__ */ a3("div", { class: "fnc-search", children: [
      /* @__PURE__ */ a3(SearchIcon, {}),
      exchange && /* @__PURE__ */ a3("span", { class: "fnc-chip-token", children: [
        exchange,
        /* @__PURE__ */ a3("button", { "aria-label": `${exchange} ${t3.cancel}`, onClick: () => setExchange(null), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
      ] }),
      /* @__PURE__ */ a3(
        "input",
        {
          ref: inputRef,
          value: query,
          placeholder: comparing ? t3.compareSymbol : t3.searchPlaceholder,
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": "fnc-search-results",
          autocomplete: "off",
          spellcheck: false,
          onInput: (e3) => setQuery(e3.currentTarget.value)
        }
      ),
      query && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "aria-label": t3.cancel, onClick: () => (setQuery(""), inputRef.current?.focus()), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) }),
      /* @__PURE__ */ a3("button", { class: "fnc-kbd fnc-kbd-btn fnc-hide-mobile", "aria-label": t3.close, "data-tip": t3.close, onClick: close, children: "ESC" })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-tabs", role: "tablist", children: ctx.searchCategories.map((c3) => /* @__PURE__ */ a3("button", { class: "fnc-tab", role: "tab", "aria-selected": c3.id === category, onClick: () => setCategory(c3.id), children: localize4(c3.label, locale) })) }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-body", children: [
      /* @__PURE__ */ a3("nav", { class: "fnc-sr-side fnc-scroll", "aria-label": t3.searchSymbol, children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sr-side-title", children: t3.browse }),
        sideItem(t3.allSymbols, view.kind === "all" && !exchange, () => (setView({ kind: "all" }), setExchange(null))),
        sideItem(t3.favorites, view.kind === "favorites", () => (setView({ kind: "favorites" }), setExchange(null)), /* @__PURE__ */ a3("em", { children: favorites.length || "" })),
        exchanges.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sr-side-title", children: t3.exchanges }),
        exchanges.map(
          (x3) => sideItem(
            localizeMaybe(x3.label, locale) ?? x3.name,
            exchange === x3.name,
            () => (setView({ kind: "all" }), setExchange(exchange === x3.name ? null : x3.name)),
            /* @__PURE__ */ a3("em", { children: x3.count ?? (pending ? "" : 0) }),
            ctx.searchExchanges.length ? x3.logoUrl ?? "" : void 0
          )
        )
      ] }),
      /* @__PURE__ */ a3("div", { class: "fnc-sr-list fnc-scroll", id: "fnc-search-results", role: "listbox", ref: listRef, children: [
        recentRows.length > 0 && /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: [
          /* @__PURE__ */ a3("span", { children: t3.recentSearches }),
          /* @__PURE__ */ a3("button", { class: "fnc-link", onClick: () => save(RECENT_KEY2, [], setRecent), children: t3.clearRecent })
        ] }),
        recentRows.map((info, i3) => row2(info, i3, true)),
        (recentRows.length > 0 || view.kind === "favorites") && /* @__PURE__ */ a3("div", { class: "fnc-sr-section", children: view.kind === "favorites" ? t3.favorites : t3.symbols }),
        loading && !results && view.kind === "all" ? Array.from({ length: 6 }, () => /* @__PURE__ */ a3("div", { class: "fnc-sr-skeleton", "aria-hidden": "true" })) : shownRows.map((info, i3) => {
          const m3 = more.get(i3);
          return m3 ? /* @__PURE__ */ a3($, { children: [
            row2(info, recentRows.length + i3, false),
            /* @__PURE__ */ a3("button", { class: "fnc-sr-more", onClick: () => (setView({ kind: "all" }), setExchange(m3.exchange)), children: t3.showAllIn.replace("{exchange}", exchangeLabel(m3.exchange)).replace("{n}", m3.count.toLocaleString(intlLocale3(locale))) })
          ] }, info.symbol) : row2(info, recentRows.length + i3, false);
        }),
        hasMore && /* @__PURE__ */ a3("div", { ref: endRef, class: "fnc-sr-end", "aria-hidden": "true" }),
        !loading && rows.length === 0 && /* @__PURE__ */ a3("div", { class: "fnc-empty", children: view.kind === "favorites" && favorites.length === 0 ? t3.noFavorites : t3.noResults })
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-sr-footer", children: [
      /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "\u2191\u2193" }),
        " ",
        t3.navigate
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "\u21B5" }),
        " ",
        t3.openAction
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-sr-foot-btn", onClick: close, children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: "ESC" }),
        " ",
        t3.close
      ] }),
      /* @__PURE__ */ a3("span", { class: "fnc-spacer" }),
      ctx.searchHotkey && /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("kbd", { class: "fnc-kbd", children: [
          /Mac|iPhone|iPad/.test(navigator.platform) ? "\u2318" : "Ctrl",
          " + K"
        ] }),
        " ",
        t3.searchSymbol
      ] })
    ] })
  ] }) });
}

// src/components/tools-menu.tsx
var TYPES = [
  { type: "candles", label: "candles", icon: CandlesIcon },
  { type: "hollow", label: "hollowCandles", icon: HollowCandlesIcon },
  { type: "heikin", label: "heikinAshi", icon: HeikinAshiIcon },
  { type: "bars", label: "ohlcBars", icon: OhlcBarsIcon },
  { type: "line", label: "line", icon: LineChartIcon },
  { type: "step", label: "stepLine", icon: StepLineIcon },
  { type: "baseline", label: "baseline", icon: BaselineIcon },
  { type: "area", label: "area", icon: AreaChartIcon },
  { type: "volumeCandles", label: "volumeCandles", icon: VolumeCandlesIcon },
  { type: "footprint", label: "footprint", icon: FootprintIcon },
  { type: "renko", label: "renko", icon: RenkoIcon },
  { type: "kagi", label: "kagi", icon: KagiIcon },
  { type: "lineBreak", label: "lineBreak", icon: LineBreakIcon },
  { type: "pnf", label: "pointFigure", icon: PointFigureIcon }
];
var SCALES2 = [
  { mode: "normal", label: "scaleNormal" },
  { mode: "percent", label: "scalePercent" },
  { mode: "indexed", label: "scaleIndexedShort" },
  { mode: "log", label: "scaleLog" }
];
var SYNC_KEYS = [
  { key: "crosshair", label: "syncCrosshair" },
  { key: "symbol", label: "syncSymbol" },
  { key: "interval", label: "syncInterval" },
  { key: "indicators", label: "syncIndicators" }
];
function Fold({ label, open, onToggle, children }) {
  return /* @__PURE__ */ a3("button", { type: "button", class: "fnc-tools-section fnc-tools-fold", "aria-expanded": open, onClick: onToggle, children: [
    /* @__PURE__ */ a3("span", { children: label }),
    /* @__PURE__ */ a3("span", { class: "fnc-tools-fold-now", children }),
    /* @__PURE__ */ a3(ChevronDownIcon, {})
  ] });
}
function LayoutSection({ ctx, multi, close, open, onToggle }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  const t3 = stringsOf(s3);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Fold, { label: t3.layout, open, onToggle, children: /* @__PURE__ */ a3(LayoutGlyph, { id: m3.layout }) }),
    open && /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3("div", { class: "fnc-tools-layouts", children: LAYOUT_GROUPS.map((group) => /* @__PURE__ */ a3("div", { class: "fnc-layout-row", children: [
      /* @__PURE__ */ a3("span", { class: "fnc-layout-count", children: group[0].split("-")[0] }),
      group.map((id) => /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-layout-opt",
          role: "menuitemradio",
          "aria-checked": id === m3.layout,
          "aria-label": `${t3.layout} ${id}`,
          "data-layout": id,
          onClick: () => {
            multi.setLayout(id);
            close();
          },
          children: /* @__PURE__ */ a3(LayoutGlyph, { id })
        }
      ))
    ] })) }) })
  ] });
}
function SyncSection({ ctx, multi, open, onToggle }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  const t3 = stringsOf(s3);
  const on = SYNC_KEYS.filter(({ key }) => m3.sync[key]).map(({ label }) => t3[label]);
  const now = on.length === 0 ? t3.syncOff : on.length <= 2 ? on.join(" \xB7 ") : `${on[0]} +${on.length - 1}`;
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Fold, { label: t3.sync, open, onToggle, children: now }),
    open && /* @__PURE__ */ a3($, { children: SYNC_KEYS.map(({ key, label }) => /* @__PURE__ */ a3("button", { class: "fnc-menu-item fnc-sync-item", role: "menuitemcheckbox", "aria-checked": m3.sync[key], onClick: () => multi.setSync({ [key]: !m3.sync[key] }), children: [
      /* @__PURE__ */ a3("span", { children: t3[label] }),
      /* @__PURE__ */ a3("span", { class: "fnc-switch", "data-on": m3.sync[key] ? "true" : "false", "aria-hidden": "true" })
    ] })) })
  ] });
}
function ToolsMenu({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [open, setOpen] = s2(false);
  const [typesOpen, setTypesOpen] = s2(false);
  const [layoutOpen, setLayoutOpen] = s2(false);
  const [syncOpen, setSyncOpen] = s2(false);
  const [scaleOpen, setScaleOpen] = s2(false);
  const [scale, setScale] = s2(ctx.chart.settings.priceScale);
  const ref = _2(null);
  const menuRef = useKeepInView(open);
  const canSearch = typeof ctx.datafeed.searchSymbols === "function";
  const close = () => setOpen(false);
  y2(() => ctx.chart.on("settingsChange", (settings) => setScale(settings.priceScale)), [ctx.chart]);
  y2(() => {
    if (!open) return;
    const onDown = (e3) => !ref.current?.contains(e3.target) && setOpen(false);
    const onKey = (e3) => e3.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const item = (cls, label, icon, onClick, opts = {}) => /* @__PURE__ */ a3(
    "button",
    {
      class: `fnc-menu-item fnc-tools-item ${cls}`,
      role: "menuitem",
      disabled: opts.disabled,
      "aria-pressed": opts.pressed,
      onClick: () => {
        close();
        onClick();
      },
      children: [
        icon,
        /* @__PURE__ */ a3("span", { children: label })
      ]
    }
  );
  return /* @__PURE__ */ a3("div", { class: "fnc-menu-wrap fnc-tools-wrap", ref, children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-wide fnc-btn-label fnc-btn-tools",
        "data-tip": t3.tools,
        "aria-label": t3.tools,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-pressed": s3.replay.active || s3.replay.selecting || s3.compares.length > 0,
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ a3(ToolsIcon, {}),
          /* @__PURE__ */ a3("span", { children: t3.tools }),
          /* @__PURE__ */ a3(ChevronDownIcon, {})
        ]
      }
    ),
    open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-tools-menu", role: "menu", "aria-label": t3.tools, ref: menuRef, children: [
      /* @__PURE__ */ a3(Fold, { label: t3.chartType, open: typesOpen, onToggle: () => setTypesOpen(!typesOpen), children: (() => {
        const now = TYPES.find((x3) => x3.type === s3.chartType) ?? TYPES[0];
        return /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(now.icon, {}),
          t3[now.label]
        ] });
      })() }),
      typesOpen && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-tools-seg", role: "radiogroup", "aria-label": t3.chartType, "data-count": TYPES.length, children: TYPES.map(({ type, label, icon: Icon2 }) => /* @__PURE__ */ a3(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": s3.chartType === type,
          "data-type": type,
          onClick: () => {
            ctx.chart.setChartType(type);
            ctx.store.set({ chartType: type });
          },
          children: [
            /* @__PURE__ */ a3(Icon2, {}),
            /* @__PURE__ */ a3("span", { children: t3[label] })
          ]
        }
      )) }),
      ctx.multi && /* @__PURE__ */ a3(LayoutSection, { ctx, multi: ctx.multi, close, open: layoutOpen, onToggle: () => setLayoutOpen(!layoutOpen) }),
      ctx.multi && /* @__PURE__ */ a3(SyncSection, { ctx, multi: ctx.multi, open: syncOpen, onToggle: () => setSyncOpen(!syncOpen) }),
      /* @__PURE__ */ a3(Fold, { label: t3.settingsScale, open: scaleOpen, onToggle: () => setScaleOpen(!scaleOpen), children: t3[(SCALES2.find((x3) => x3.mode === scale) ?? SCALES2[0]).label] }),
      scaleOpen && /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-tools-seg", role: "radiogroup", "aria-label": t3.settingsScale, children: SCALES2.map(({ mode, label }) => /* @__PURE__ */ a3("button", { type: "button", role: "radio", "aria-checked": scale === mode, onClick: () => ctx.chart.setSettings({ priceScale: mode }), children: /* @__PURE__ */ a3("span", { children: t3[label] }) })) }),
      /* @__PURE__ */ a3("div", { class: "fnc-tools-sep" }),
      canSearch && item("fnc-btn-compare", t3.compareSymbol, /* @__PURE__ */ a3(CompareIcon, {}), () => ctx.setSearchOpen(true, "compare"), {
        disabled: s3.compares.length >= 5
      }),
      item(
        "fnc-btn-replay",
        s3.replay.active ? t3.replayExit : t3.replay,
        /* @__PURE__ */ a3(ReplayIcon, {}),
        () => s3.replay.active ? ctx.chart.stopReplay() : ctx.chart.setReplaySelecting(true),
        // Renko · Kagi · P&F · line break · 볼륨 풋프린트 don't replay (as TradingView's).
        { pressed: s3.replay.active || s3.replay.selecting, disabled: !s3.replay.active && !s3.replay.supported }
      ),
      !s3.replay.active && !s3.replay.supported && /* @__PURE__ */ a3("p", { class: "fnc-tools-note", children: t3.replayUnsupported }),
      item("fnc-btn-screenshot", t3.screenshot, /* @__PURE__ */ a3(CameraIcon, {}), ctx.screenshot),
      /* @__PURE__ */ a3("div", { class: "fnc-tools-sep" }),
      (ctx.toolsMenuItems?.(ctx.chart) ?? []).map(
        (extra) => item(
          "fnc-tools-app",
          extra.label,
          // The app's own SVG markup (it's the app's string, not user input).
          /* @__PURE__ */ a3("span", { class: "fnc-tools-icon", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: extra.icon ?? "" } }),
          () => extra.onSelect(ctx.chart),
          { disabled: extra.disabled ?? false }
        )
      ),
      item("fnc-btn-settings", t3.chartSettingsMore, /* @__PURE__ */ a3(SettingsIcon, {}), () => ctx.store.set({ dialog: { kind: "chartSettings" } }))
    ] })
  ] });
}

// src/components/toolbar.tsx
function Toolbar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const canSearch = typeof ctx.datafeed.searchSymbols === "function";
  return /* @__PURE__ */ a3("div", { class: "fnc-toolbar", role: "toolbar", children: [
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-symbol",
        disabled: !canSearch,
        "data-tip": canSearch ? t3.searchSymbol : void 0,
        "aria-haspopup": "dialog",
        onClick: () => ctx.setSearchOpen(true, "symbol"),
        children: [
          ctx.showLogo && s3.symbol ? /* @__PURE__ */ a3(SymbolAvatar, { info: s3.symbol, size: 24 }) : canSearch && /* @__PURE__ */ a3("span", { class: "fnc-icon", children: /* @__PURE__ */ a3(SearchIcon, {}) }),
          /* @__PURE__ */ a3("span", { class: "fnc-symbol-name", children: s3.symbol?.name ?? "\u2014" }),
          canSearch && ctx.showLogo && /* @__PURE__ */ a3("span", { class: "fnc-icon", children: /* @__PURE__ */ a3(ChevronDownIcon, {}) })
        ]
      }
    ),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    /* @__PURE__ */ a3(IntervalPicker, { ctx }),
    /* @__PURE__ */ a3(Slot, { el: ctx.slots.toolbar }),
    /* @__PURE__ */ a3("div", { class: "fnc-spacer" }),
    /* @__PURE__ */ a3("div", { class: "fnc-tools", children: [
      /* @__PURE__ */ a3(
        "button",
        {
          class: "fnc-btn fnc-btn-wide fnc-btn-label fnc-btn-indicators",
          "data-tip": t3.addIndicator,
          "aria-label": t3.addIndicator,
          "aria-haspopup": "dialog",
          onClick: () => ctx.onIndicatorsClick ? ctx.onIndicatorsClick(ctx.chart) : ctx.store.set({ dialog: { kind: "indicators" } }),
          children: [
            /* @__PURE__ */ a3(IndicatorIcon, {}),
            /* @__PURE__ */ a3("span", { children: t3.indicators })
          ]
        }
      ),
      /* @__PURE__ */ a3(ToolsMenu, { ctx })
    ] }),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    ctx.drawingToolbar && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-drawbar",
        "data-tip": t3.drawingTools,
        "aria-label": t3.drawingTools,
        "aria-pressed": s3.drawbarOpen || s3.drawingTool !== null,
        onClick: () => ctx.store.set({ drawbarOpen: !s3.drawbarOpen }),
        children: /* @__PURE__ */ a3(PencilIcon, {})
      }
    ),
    /* @__PURE__ */ a3(Slot, { el: ctx.slots.toolbarEnd, fixed: true }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-btn fnc-btn-fullscreen",
        "data-tip": s3.fullscreen ? t3.exitFullscreen : t3.fullscreen,
        "aria-label": s3.fullscreen ? t3.exitFullscreen : t3.fullscreen,
        onClick: ctx.toggleFullscreen,
        children: s3.fullscreen ? /* @__PURE__ */ a3(CollapseIcon, {}) : /* @__PURE__ */ a3(ExpandIcon, {})
      }
    ),
    s3.searchOpen && canSearch && /* @__PURE__ */ a3(SymbolSearch, { ctx }),
    /* @__PURE__ */ a3(Dialogs, { ctx })
  ] });
}

// src/pane.tsx


// src/components/overlay.tsx


// src/components/menu-icon.tsx
var GLYPHS = {
  alert: "bell",
  // 주문 만들기: a long and a short.
  order: "arrows-diff",
  date: "calendar",
  reset: "refresh",
  undo: "arrow-back-up",
  redo: "arrow-forward-up",
  // 이동 관성: something gliding.
  smooth: "wind",
  lock: "lock",
  // 가격 · 봉 비율 고정.
  ratio: "aspect-ratio",
  settings: "settings",
  eye: "eye",
  clock: "clock",
  // 가격 복사.
  copy: "copy",
  // 이 칸 자동 맞춤: fit the pane top to bottom.
  fit: "arrows-vertical",
  // 이 칸 전체 화면 / 전체 화면 닫기.
  maximize: "arrows-maximize",
  minimize: "arrows-minimize"
};
function MenuIcon({ name }) {
  return /* @__PURE__ */ a3("span", { class: "fnc-menu-icon", children: name === "line" ? /* @__PURE__ */ a3(HorizontalLineIcon, {}) : /* @__PURE__ */ a3(Tabler, { name: GLYPHS[name], size: 16 }) });
}

// src/components/context-menu.tsx
var MARGIN3 = 8;
function ContextMenu({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [target, setTarget] = s2(null);
  const ref = _2(null);
  y2(() => ctx.chart.on("contextMenu", setTarget), [ctx.chart]);
  y2(() => {
    if (!target) return;
    const close = () => setTarget(null);
    const onDown = (e3) => !ref.current?.contains(e3.target) && close();
    const onKey = (e3) => e3.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("wheel", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", close);
      window.removeEventListener("resize", close);
    };
  }, [target]);
  d2(() => {
    const el = ref.current;
    const stage = el?.closest(".fnc-stage");
    if (!el || !target || !stage) return;
    const w2 = el.offsetWidth;
    const h3 = el.offsetHeight;
    const { width, height } = stage.getBoundingClientRect();
    const x3 = target.x + w2 + MARGIN3 > width ? Math.max(MARGIN3, target.x - w2) : target.x;
    const y3 = target.y + h3 + MARGIN3 > height ? Math.max(MARGIN3, target.y - h3) : target.y;
    el.style.transform = `translate(${Math.round(x3)}px, ${Math.round(y3)}px)`;
  }, [target]);
  if (!target) return null;
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const mod = mac ? "\u2318" : "Ctrl+";
  const extra = ctx.contextMenuItems?.({ ...target, chart: ctx.chart }) ?? [];
  const items = [
    { label: t3.undo, icon: "undo", ...ctx.keyboardShortcuts ? { shortcut: `${mod}Z` } : {}, disabled: !s3.canUndo, onSelect: () => ctx.chart.undo() },
    { label: t3.redo, icon: "redo", ...ctx.keyboardShortcuts ? { shortcut: `${mod}${mac ? "\u21E7" : "Shift+"}Z` } : {}, disabled: !s3.canRedo, onSelect: () => ctx.chart.redo() },
    "separator",
    ...extra.length ? [...extra, "separator"] : []
  ];
  const { lockView } = ctx.chart.settings;
  items.push(
    { label: t3.goToDateMore, icon: "date", onSelect: () => ctx.store.set({ dialog: { kind: "goToDate" } }) },
    { label: t3.lockView, icon: "lock", checked: lockView, onSelect: () => ctx.chart.setSettings({ lockView: !lockView }) }
  );
  if (target.pane !== "main") {
    const pane = target.pane;
    const auto = ctx.chart.paneAutoScale(pane);
    items.push({ label: t3.paneAutoScale, icon: "fit", checked: auto, disabled: lockView, onSelect: () => ctx.chart.setPaneAutoScale(pane, !auto) });
  }
  const big = ctx.chart.maximizedPane;
  if (big !== null) items.push({ label: t3.restoreLowerPane, icon: "minimize", checked: true, onSelect: () => ctx.chart.maximizePane(null) });
  else if (target.pane !== "main") {
    const pane = target.pane;
    items.push({ label: t3.maximizeLowerPane, icon: "maximize", onSelect: () => ctx.chart.maximizePane(pane) });
  }
  items.push(
    "separator",
    { label: t3.resetChart, icon: "reset", disabled: lockView, onSelect: () => ctx.chart.resetView() },
    { label: t3.chartSettingsMore, icon: "settings", onSelect: () => ctx.store.set({ dialog: { kind: "chartSettings" } }) }
  );
  return /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-ctx-menu", role: "menu", ref, onContextMenu: (e3) => e3.preventDefault(), children: items.map(
    (item) => item === "separator" ? /* @__PURE__ */ a3("div", { class: "fnc-ctx-sep", role: "separator" }) : /* @__PURE__ */ a3(
      "button",
      {
        class: `fnc-menu-item${item.checked !== void 0 ? " fnc-menu-check" : ""}`,
        role: item.checked !== void 0 ? "menuitemcheckbox" : "menuitem",
        "aria-checked": item.checked,
        disabled: item.disabled,
        onClick: () => {
          setTarget(null);
          item.onSelect();
        },
        children: [
          item.icon ? /* @__PURE__ */ a3(MenuIcon, { name: item.icon }) : /* @__PURE__ */ a3("span", { class: "fnc-menu-icon" }),
          /* @__PURE__ */ a3("span", { class: "fnc-menu-label", children: item.label }),
          item.shortcut && /* @__PURE__ */ a3("kbd", { children: item.shortcut }),
          item.checked && /* @__PURE__ */ a3("span", { class: "fnc-menu-check-mark", children: /* @__PURE__ */ a3(CheckIcon, {}) })
        ]
      }
    )
  ) });
}

// src/components/price-axis-plus.tsx

function PriceAxisPlus({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [at, setAt] = s2(null);
  const [open, setOpen] = s2(false);
  const held = _2(false);
  const ref = _2(null);
  y2(
    () => ctx.chart.on("crosshairMove", (info) => {
      if (held.current) return;
      setAt(info && (info.source === "mouse" || info.source === "touch") && info.pane === "main" && info.y >= 0 ? { y: info.y, price: info.value, touch: info.source === "touch" } : null);
    }),
    [ctx.chart]
  );
  y2(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      held.current = false;
    };
    const onDown = (e3) => !ref.current?.contains(e3.target) && close();
    const onKey = (e3) => e3.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const { plotWidth, panesHeight } = s3.layout;
  if (!ctx.priceAxisActions || !at || plotWidth <= 0 || at.y > panesHeight || s3.replay.active) return null;
  const precision = s3.symbol?.pricePrecision ?? 2;
  const price = Number(at.price.toFixed(precision));
  const items = open ? [
    ...ctx.priceAxisActions({ price, chart: ctx.chart }),
    {
      label: t3.horizontalAt.replace("{price}", formatPrice2(price, precision)),
      icon: "line",
      onSelect: () => {
        const time = ctx.chart.bars[ctx.chart.bars.length - 1]?.time ?? Date.now();
        ctx.chart.addDrawing({ type: "horizontal", points: [{ time, price }] });
      }
    }
  ] : [];
  return /* @__PURE__ */ a3(
    "div",
    {
      class: `fnc-axis-plus${at.touch ? " is-touch" : ""}`,
      ref,
      style: { left: `${plotWidth - 24}px`, top: `${Math.round(at.y) - 10}px` },
      onPointerEnter: () => held.current = true,
      onPointerLeave: () => !open && (held.current = false),
      children: [
        /* @__PURE__ */ a3("button", { class: "fnc-axis-plus-btn", "data-tip": t3.atThisPrice, "aria-label": t3.atThisPrice, "aria-expanded": open, onClick: () => setOpen(!open), children: /* @__PURE__ */ a3(SmallPlusIcon, {}) }),
        open && /* @__PURE__ */ a3("div", { class: "fnc-menu fnc-axis-plus-menu", role: "menu", children: items.map(
          (item) => item === "separator" ? /* @__PURE__ */ a3("div", { class: "fnc-ctx-sep", role: "separator" }) : /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-menu-item",
              role: "menuitem",
              disabled: "disabled" in item ? item.disabled : false,
              onClick: () => {
                setOpen(false);
                held.current = false;
                setAt(null);
                item.onSelect();
              },
              children: [
                item.icon && /* @__PURE__ */ a3(MenuIcon, { name: item.icon }),
                /* @__PURE__ */ a3("span", { children: item.label })
              ]
            }
          )
        ) })
      ]
    }
  );
}

// src/components/overlay.tsx
var ZOOM_STEP = 1.25;
var CONTROL_OFFSET = 52;
var NAV_NEAR = 100;
var dirClass = (v3) => v3 > 0 ? "fnc-up" : v3 < 0 ? "fnc-down" : "fnc-flat";
function IndicatorControls({ ctx, id, controls }) {
  const set = (key, value) => ctx.chart.setIndicatorControl(id, key, value);
  const keep = (e3) => e3.stopPropagation();
  return /* @__PURE__ */ a3("span", { class: "fnc-ind-controls", onClick: keep, onPointerDown: keep, onKeyDown: keep, children: controls.map((c3) => {
    if (c3.kind === "toggle")
      return /* @__PURE__ */ a3("button", { type: "button", class: "fnc-ind-toggle", "aria-pressed": c3.value === true, title: c3.label, onClick: () => set(c3.key, c3.value !== true), children: c3.label });
    if (c3.kind === "select")
      return /* @__PURE__ */ a3(
        "select",
        {
          class: "fnc-ind-select",
          "aria-label": c3.label,
          title: c3.label,
          value: String(c3.value),
          onChange: (e3) => {
            const raw = e3.currentTarget.value;
            const option = c3.options?.find((o4) => String(o4.value) === raw);
            if (option) set(c3.key, option.value);
          },
          children: (c3.options ?? []).map((o4) => /* @__PURE__ */ a3("option", { value: String(o4.value), children: o4.label }))
        }
      );
    const n2 = Number(c3.value);
    const step2 = c3.step && c3.step > 0 ? c3.step : 1;
    const decimals = Math.max(0, (String(step2).split(".")[1] ?? "").length);
    const bound = (v3) => Math.min(c3.max ?? Infinity, Math.max(c3.min ?? -Infinity, Number(v3.toFixed(decimals))));
    return /* @__PURE__ */ a3("span", { class: "fnc-ind-step", title: c3.label, children: [
      /* @__PURE__ */ a3("button", { type: "button", "aria-label": `${c3.label} \u2212`, disabled: c3.min !== void 0 && n2 <= c3.min, onClick: () => set(c3.key, bound(n2 - step2)), children: "\u2212" }),
      /* @__PURE__ */ a3("b", { children: Number.isFinite(n2) ? n2.toFixed(decimals) : "\u2014" }),
      /* @__PURE__ */ a3("button", { type: "button", "aria-label": `${c3.label} +`, disabled: c3.max !== void 0 && n2 >= c3.max, onClick: () => set(c3.key, bound(n2 + step2)), children: "+" })
    ] });
  }) });
}
function useRowTouch(onLong) {
  const [shown, setShown] = s2(false);
  const row2 = _2(null);
  const press = _2({ x: 0, y: 0, timer: null, long: false, touch: false });
  const stop = () => {
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = null;
  };
  y2(() => {
    if (!shown) return;
    const away = (e3) => !row2.current?.contains(e3.target) && setShown(false);
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, [shown]);
  y2(() => stop, []);
  return {
    shown,
    props: {
      ref: row2,
      onPointerDown: (e3) => {
        const p3 = press.current;
        p3.touch = e3.pointerType !== "mouse" && typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
        p3.long = false;
        stop();
        if (!p3.touch || !onLong || e3.target.closest(".fnc-ind-actions, .fnc-ind-eye, .fnc-ind-controls")) return;
        p3.x = e3.clientX;
        p3.y = e3.clientY;
        p3.timer = setTimeout(() => {
          p3.timer = null;
          p3.long = true;
          setShown(false);
          onLong();
        }, 450);
      },
      onPointerMove: (e3) => {
        const p3 = press.current;
        if (p3.timer && Math.hypot(e3.clientX - p3.x, e3.clientY - p3.y) > 8) stop();
      },
      onPointerUp: stop,
      onPointerCancel: stop,
      onContextMenu: (e3) => press.current.touch && e3.preventDefault()
    },
    /** Handles a click: true when the finger already did (long press, or a tap that shows / hides). */
    tap: (e3) => {
      const p3 = press.current;
      if (!p3.touch) return false;
      if (p3.long) {
        p3.long = false;
        return true;
      }
      if (e3.target.closest(".fnc-ind-actions, .fnc-ind-eye, .fnc-ind-controls")) return false;
      setShown((v3) => !v3);
      return true;
    }
  };
}
function IndicatorItem({ ctx, item, values = true, selected = false }) {
  const t3 = stringsOf(ctx.store.get());
  const settings = () => ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } });
  const touch = useRowTouch(settings);
  return /* @__PURE__ */ a3(
    "div",
    {
      ...touch.props,
      class: `${item.visible && !item.offInterval ? "fnc-ind" : "fnc-ind fnc-ind-hidden"}${touch.shown ? " is-touched" : ""}${selected ? " is-selected" : ""}`,
      role: "button",
      tabIndex: 0,
      "aria-label": `${item.title} ${t3.indicatorSettings}`,
      onClick: (e3) => {
        if (touch.tap(e3)) return;
        if (e3.target.closest(".fnc-ind-actions")) return;
        settings();
      },
      onKeyDown: (e3) => e3.key === "Enter" && ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } }),
      children: [
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-ind-btn fnc-ind-eye",
            "data-tip": item.visible ? t3.hide : t3.show,
            "aria-label": `${item.title} ${item.visible ? t3.hide : t3.show}`,
            "aria-pressed": !item.visible,
            onClick: (e3) => {
              e3.stopPropagation();
              ctx.chart.setIndicatorVisible(item.id, !item.visible);
            },
            children: item.visible ? /* @__PURE__ */ a3(EyeIcon, {}) : /* @__PURE__ */ a3(EyeOffIcon, {})
          }
        ),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: item.title }),
        item.controls && item.visible && /* @__PURE__ */ a3(IndicatorControls, { ctx, id: item.id, controls: item.controls }),
        values && item.visible && item.values.map((v3) => /* @__PURE__ */ a3("b", { style: { color: v3.color }, "data-tip": v3.label, children: v3.value })),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
          ctx.chart.canMoveIndicator(item.id, -1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorUp, "aria-label": `${item.title} ${t3.moveIndicatorUp}`, onClick: (e3) => {
            e3.stopPropagation();
            ctx.chart.moveIndicator(item.id, -1);
          }, children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          ctx.chart.canMoveIndicator(item.id, 1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorDown, "aria-label": `${item.title} ${t3.moveIndicatorDown}`, onClick: (e3) => {
            e3.stopPropagation();
            ctx.chart.moveIndicator(item.id, 1);
          }, children: /* @__PURE__ */ a3(ChevronDownIcon, {}) }),
          !item.parent && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": item.placement === "main" ? t3.moveToPane : t3.moveToChart,
              "aria-label": `${item.title} ${item.placement === "main" ? t3.moveToPane : t3.moveToChart}`,
              onClick: (e3) => {
                e3.stopPropagation();
                ctx.chart.setIndicatorPlacement(item.id, item.placement === "main" ? "pane" : "main");
              },
              children: item.placement === "main" ? /* @__PURE__ */ a3(ToPaneIcon, {}) : /* @__PURE__ */ a3(ToChartIcon, {})
            }
          ),
          item.hostable && ctx.chart.indicatorsOnIndicator().length > 0 && /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.addIndicatorOn,
              "aria-label": `${item.title} ${t3.addIndicatorOn}`,
              onClick: (e3) => {
                e3.stopPropagation();
                ctx.store.set({ dialog: { kind: "indicators", on: item.id } });
              },
              children: /* @__PURE__ */ a3(SmallPlusIcon, {})
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.indicatorSettings,
              "aria-label": `${item.title} ${t3.indicatorSettings}`,
              onClick: () => ctx.store.set({ dialog: { kind: "indicatorSettings", id: item.id } }),
              children: /* @__PURE__ */ a3(GearIcon, {})
            }
          ),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.removeIndicator,
              "aria-label": `${item.title} ${t3.removeIndicator}`,
              onClick: () => ctx.chart.removeIndicator(item.id),
              children: /* @__PURE__ */ a3(SmallCloseIcon, {})
            }
          )
        ] })
      ]
    }
  );
}
function AppItem({ ctx, item }) {
  const t3 = stringsOf(ctx.store.get());
  const touch = useRowTouch(item.onSettings ? () => item.onSettings?.() : void 0);
  return /* @__PURE__ */ a3("div", { ...touch.props, class: `${item.visible ? "fnc-ind" : "fnc-ind fnc-ind-hidden"}${touch.shown ? " is-touched" : ""}`, onClick: (e3) => touch.tap(e3), children: [
    item.onToggle && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-ind-btn fnc-ind-eye",
        "data-tip": item.visible ? t3.hide : t3.show,
        "aria-label": `${item.name} ${item.visible ? t3.hide : t3.show}`,
        "aria-pressed": !item.visible,
        onClick: () => ctx.chart.setLegendItemVisible(item.id, !item.visible),
        children: item.visible ? /* @__PURE__ */ a3(EyeIcon, {}) : /* @__PURE__ */ a3(EyeOffIcon, {})
      }
    ),
    /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: item.name }),
    /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
      item.onSettings && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.indicatorSettings, "aria-label": `${item.name} ${t3.indicatorSettings}`, onClick: () => item.onSettings?.(), children: /* @__PURE__ */ a3(GearIcon, {}) }),
      item.onRemove && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.removeIndicator, "aria-label": `${item.name} ${t3.removeIndicator}`, onClick: () => item.onRemove?.(), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] })
  ] });
}
function VolumeItem({ ctx, value, averages, locale }) {
  const t3 = stringsOf(ctx.store.get());
  const open = () => ctx.store.set({ dialog: { kind: "volumeSettings" } });
  const touch = useRowTouch(open);
  return /* @__PURE__ */ a3(
    "div",
    {
      ...touch.props,
      class: `fnc-ind fnc-volume-item${touch.shown ? " is-touched" : ""}`,
      role: "button",
      tabIndex: 0,
      "aria-label": t3.volumeSettings,
      onClick: (e3) => !touch.tap(e3) && !e3.target.closest(".fnc-ind-actions") && open(),
      onKeyDown: (e3) => e3.key === "Enter" && open(),
      children: [
        /* @__PURE__ */ a3("span", { class: "fnc-ind-title", children: t3.settingVolume }),
        value !== null && /* @__PURE__ */ a3("b", { class: "fnc-flat", children: value }),
        averages.map((a4) => /* @__PURE__ */ a3("span", { class: "fnc-volume-ma", children: [
          "MA",
          a4.period,
          " ",
          /* @__PURE__ */ a3("b", { style: { color: a4.color }, children: a4.value === null ? "\u2014" : formatCompact(a4.value, locale) })
        ] })),
        /* @__PURE__ */ a3("span", { class: "fnc-ind-actions", children: [
          ctx.chart.canMoveIndicator("volume", -1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorUp, "aria-label": `${t3.settingVolume} ${t3.moveIndicatorUp}`, onClick: () => ctx.chart.moveIndicator("volume", -1), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }),
          ctx.chart.canMoveIndicator("volume", 1) && /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.moveIndicatorDown, "aria-label": `${t3.settingVolume} ${t3.moveIndicatorDown}`, onClick: () => ctx.chart.moveIndicator("volume", 1), children: /* @__PURE__ */ a3(ChevronDownIcon, {}) }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "fnc-ind-btn",
              "data-tip": t3.volumeSettings,
              "aria-label": t3.volumeSettings,
              onClick: () => ctx.store.set({ dialog: { kind: "volumeSettings" } }),
              children: /* @__PURE__ */ a3(GearIcon, {})
            }
          ),
          /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "data-tip": t3.hideVolume, "aria-label": t3.hideVolume, onClick: () => ctx.chart.setVolumeVisible(false), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
        ] })
      ]
    }
  );
}
function Legend({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [hover, setHover] = s2(null);
  const [, refresh] = p2((n2) => n2 + 1, 0);
  const [collapsed, setCollapsed] = s2(false);
  y2(() => {
    const offs = [
      ctx.chart.on(
        "crosshairMove",
        (info) => setHover(info ? { bar: info.bar, prev: ctx.chart.bars[info.index - 1], index: info.index } : null)
      ),
      ctx.chart.on("dataChange", () => refresh(void 0)),
      // 차트 설정 › 시·고·저·종 값.
      ctx.chart.on("settingsChange", () => refresh(void 0)),
      // Compare values are % from the first visible bar, so they change while scrolling.
      ctx.chart.on("visibleRangeChange", () => ctx.store.get().compares.length > 0 && refresh(void 0))
    ];
    return () => offs.forEach((off) => off());
  }, [ctx.chart]);
  const ref = _2(null);
  const chosen = ctx.chart.settings.ohlcValues;
  const mode = chosen === "auto" || !chosen ? ctx.legendValues : chosen;
  const modeRef = _2(mode);
  modeRef.current = mode;
  const tracking = _2(false);
  tracking.current = mode === "crosshair" && !!hover;
  const hovering = _2(false);
  hovering.current = !!hover;
  const measure = _2(() => {
  });
  const kept = _2({ key: "", px: 0 });
  y2(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (tracking.current || hovering.current) return;
      const floating = modeRef.current === "crosshair" ? el.querySelector(".fnc-legend-values") : null;
      const px = el.offsetTop + el.offsetHeight - (floating ? floating.offsetHeight + 2 : 0) + 4;
      const { symbol, resolution } = ctx.store.get();
      const key = `${symbol?.symbol ?? ""}|${resolution}|${el.offsetWidth}|${el.getElementsByTagName("*").length}`;
      kept.current = key === kept.current.key ? { key, px: Math.max(kept.current.px, px) } : { key, px };
      ctx.chart.setTopInset(kept.current.px);
    };
    measure.current = update;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ctx.chart]);
  y2(() => {
    if (!hover) measure.current();
  }, [!!hover]);
  if (!s3.symbol) return /* @__PURE__ */ a3("div", { class: "fnc-legend", ref });
  const bars = ctx.chart.bars;
  const bar = hover?.bar ?? bars[bars.length - 1];
  const prev = hover ? hover.prev : bars[bars.length - 2];
  const fmt = (p3) => formatPrice3(p3, s3.symbol.pricePrecision);
  let values = null;
  if (bar && mode !== "off" && (mode === "always" || hover)) {
    const cls = dirClass(bar.close - bar.open);
    const change = prev ? bar.close - prev.close : 0;
    const pct = prev && prev.close ? change / Math.abs(prev.close) * 100 : 0;
    const sign = change > 0 ? "+" : "";
    values = /* @__PURE__ */ a3("div", { class: mode === "crosshair" ? "fnc-legend-values fnc-legend-values-float" : "fnc-legend-values", children: [
      /* @__PURE__ */ a3("span", { children: [
        t3.open,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.open) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.high,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.high) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.low,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.low) })
      ] }),
      /* @__PURE__ */ a3("span", { children: [
        t3.close_,
        " ",
        /* @__PURE__ */ a3("b", { class: cls, children: fmt(bar.close) })
      ] }),
      /* @__PURE__ */ a3("b", { class: dirClass(change), children: [
        sign,
        fmt(change),
        " (",
        sign,
        pct.toFixed(2),
        "%)"
      ] }),
      bar.volume !== void 0 && /* @__PURE__ */ a3("span", { children: [
        t3.volume,
        " ",
        /* @__PURE__ */ a3("b", { class: "fnc-flat", children: formatCompact(bar.volume, s3.locale) })
      ] })
    ] });
  }
  const items = s3.indicators.length ? ctx.chart.indicatorLegend(hover?.index) : [];
  const showValues = mode !== "crosshair" || !!hover;
  const overlayItems = items.filter((i3) => i3.overlay);
  const paneLegends = s3.layout.panes.filter((p3) => p3.kind === "indicator").map((pane) => ({ pane, item: items.find((i3) => i3.id === pane.id), kids: items.filter((i3) => i3.parent === pane.id) }));
  const volumePane = s3.layout.panes.find((p3) => p3.kind === "volume");
  const big = ctx.chart.maximizedPane !== null;
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: tracking.current ? "fnc-legend is-tracking" : "fnc-legend", ref, style: { display: big ? "none" : "" }, children: [
      /* @__PURE__ */ a3("div", { class: "fnc-legend-title", children: [
        ctx.showLogo && /* @__PURE__ */ a3(SymbolAvatar, { info: s3.symbol, size: 18 }),
        /* @__PURE__ */ a3("b", { children: s3.symbol.name }),
        /* @__PURE__ */ a3("span", { children: "\xB7" }),
        /* @__PURE__ */ a3("span", { children: resolutionLabel(s3.resolution, s3.locale) }),
        /* @__PURE__ */ a3("span", { children: "\xB7" }),
        /* @__PURE__ */ a3("span", { children: s3.symbol.exchange }),
        !!s3.symbol.delayMinutes && /* @__PURE__ */ a3("span", { class: "fnc-legend-delay", children: delayLabel(s3.symbol.delayMinutes, s3.locale) }),
        s3.loading && /* @__PURE__ */ a3("span", { class: "fnc-spinner", role: "status" })
      ] }),
      values,
      s3.compares.length > 0 && ctx.chart.compareLegend(hover?.index).map((c3) => /* @__PURE__ */ a3("div", { class: "fnc-cmp", children: [
        /* @__PURE__ */ a3("i", { class: "fnc-cmp-dot", style: { background: c3.color } }),
        /* @__PURE__ */ a3("span", { class: "fnc-cmp-name", children: c3.name }),
        /* @__PURE__ */ a3("b", { children: c3.value }),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "fnc-ind-btn",
            "data-tip": t3.removeCompare,
            "aria-label": `${c3.name} ${t3.removeCompare}`,
            onClick: () => ctx.chart.removeCompare(c3.symbol),
            children: /* @__PURE__ */ a3(SmallCloseIcon, {})
          }
        )
      ] })),
      overlayItems.filter((item) => !collapsed || item.id === s3.selectedIndicator).map((item) => /* @__PURE__ */ a3(IndicatorItem, { ctx, item, values: showValues, selected: item.id === s3.selectedIndicator })),
      !collapsed && s3.legendItems.map((item) => /* @__PURE__ */ a3(AppItem, { ctx, item })),
      overlayItems.length + s3.legendItems.length > 0 && (collapsed ? /* @__PURE__ */ a3("button", { class: "fnc-ind-handle", "aria-expanded": "false", "aria-label": t3.expand, "data-tip": t3.expand, onClick: () => setCollapsed(false), children: /* @__PURE__ */ a3("span", {}) }) : /* @__PURE__ */ a3("button", { class: "fnc-ind-collapse", "aria-expanded": "true", "aria-label": t3.collapse, "data-tip": t3.collapse, onClick: () => setCollapsed(true), children: /* @__PURE__ */ a3(ChevronUpIcon, {}) }))
    ] }),
    volumePane && /* @__PURE__ */ a3("div", { class: "fnc-legend fnc-pane-legend", style: { top: `${volumePane.top + 4}px` }, children: /* @__PURE__ */ a3(VolumeItem, { ctx, value: bar?.volume !== void 0 ? formatCompact(bar.volume, s3.locale) : null, averages: ctx.chart.volumeAverages(hover?.index), locale: s3.locale }) }),
    paneLegends.map(
      ({ pane, item, kids }) => item && /* @__PURE__ */ a3("div", { class: tracking.current ? "fnc-legend fnc-pane-legend is-tracking" : "fnc-legend fnc-pane-legend", style: { top: `${pane.top + 4}px` }, children: [
        /* @__PURE__ */ a3(IndicatorItem, { ctx, item, values: showValues, selected: item.id === s3.selectedIndicator }),
        kids.map((kid) => /* @__PURE__ */ a3(IndicatorItem, { ctx, item: kid, values: showValues, selected: kid.id === s3.selectedIndicator }))
      ] })
    )
  ] });
}
function NavControls({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const [showButtons, setShowButtons] = s2(ctx.chart.settings.navigationButtons);
  const [locked, setLocked] = s2(ctx.chart.settings.lockView);
  y2(
    () => ctx.chart.on("settingsChange", (settings) => {
      setShowButtons(settings.navigationButtons);
      setLocked(settings.lockView);
    }),
    [ctx.chart]
  );
  const nav = _2(null);
  const [near, setNear] = s2(false);
  const { plotWidth, panesHeight } = s3.layout;
  const shown = (showButtons || locked) && !(s3.replay.active || s3.replay.selecting);
  y2(() => {
    const overlay = nav.current?.closest(".fnc-overlay");
    const host = overlay?.parentElement;
    if (!shown || !overlay || !host) return;
    const move = (e3) => {
      if (e3.pointerType !== "mouse") return;
      const r3 = overlay.getBoundingClientRect();
      const x3 = e3.clientX - r3.left;
      const y3 = e3.clientY - r3.top;
      setNear(x3 >= 0 && x3 <= plotWidth && y3 >= panesHeight - NAV_NEAR && y3 <= panesHeight + 30);
    };
    const leave = () => setNear(false);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [shown, plotWidth, panesHeight]);
  if (plotWidth <= 0) return null;
  const top = panesHeight - CONTROL_OFFSET;
  const page = () => Math.max(1, Math.round(plotWidth / ctx.chart.timeScale.barSpacing / 3));
  const button = (label, onClick, icon) => /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": label, "aria-label": label, onClick, children: icon });
  return /* @__PURE__ */ a3($, { children: [
    shown && /* @__PURE__ */ a3("div", { ref: nav, class: `fnc-nav${locked ? " fnc-nav-locked" : ""}${near ? " is-near" : ""}`, style: { left: `${plotWidth / 2}px`, top: `${top}px` }, children: [
      !locked && button(t3.zoomOut, () => ctx.chart.zoom(1 / ZOOM_STEP), /* @__PURE__ */ a3(MinusIcon, {})),
      !locked && button(t3.zoomIn, () => ctx.chart.zoom(ZOOM_STEP), /* @__PURE__ */ a3(PlusIcon, {})),
      !locked && button(t3.scrollBack, () => ctx.chart.scrollBars(-page()), /* @__PURE__ */ a3(ChevronLeftIcon, {})),
      !locked && button(t3.scrollForward, () => ctx.chart.scrollBars(page()), /* @__PURE__ */ a3(ChevronRightIcon, {})),
      !locked && button(t3.resetView, () => ctx.chart.resetView(), /* @__PURE__ */ a3(ResetIcon, {})),
      /* @__PURE__ */ a3(
        "button",
        {
          class: locked ? "fnc-btn fnc-btn-on" : "fnc-btn",
          "data-tip": locked ? t3.unlockView : t3.lockView,
          "aria-label": locked ? t3.unlockView : t3.lockView,
          "aria-pressed": locked,
          onClick: () => ctx.chart.setSettings({ lockView: !locked }),
          children: /* @__PURE__ */ a3(LockIcon, { open: !locked })
        }
      ),
      !locked && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
        button(t3.hideNavButtons, () => ctx.chart.setSettings({ navigationButtons: false }), /* @__PURE__ */ a3(SmallCloseIcon, {}))
      ] })
    ] }),
    !s3.atRealtime && /* @__PURE__ */ a3(
      "button",
      {
        class: "fnc-realtime",
        style: { left: `${plotWidth - 44}px`, top: `${top}px` },
        "data-tip": t3.toRealtime,
        "aria-label": t3.toRealtime,
        onClick: () => ctx.chart.scrollToRealtime(),
        children: /* @__PURE__ */ a3(ToRealtimeIcon, {})
      }
    )
  ] });
}
var ATTRIBUTION_URL = "https://charts.funnest.xyz/?utm_source=chart&utm_medium=attribution";
function Attribution({ ctx }) {
  const s3 = useStore(ctx.store);
  const { panesHeight, plotWidth } = s3.layout;
  if (!ctx.attribution || plotWidth <= 0) return null;
  const label = s3.locale === "ko" ? "Funnest \uCC28\uD2B8" : "Charts by Funnest";
  return /* @__PURE__ */ a3(
    "a",
    {
      class: "fnc-attribution",
      href: ATTRIBUTION_URL,
      target: "_blank",
      rel: "noopener",
      "data-tip": label,
      "aria-label": label,
      style: { top: `${panesHeight - 36}px` },
      children: [
        /* @__PURE__ */ a3(FunnestMark, {}),
        /* @__PURE__ */ a3("span", { children: "funnest" })
      ]
    }
  );
}
function PaneTools({ ctx }) {
  return ctx.multi ? /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(PaneMove, { ctx, multi: ctx.multi }),
    /* @__PURE__ */ a3(PaneMaximize, { ctx, multi: ctx.multi })
  ] }) : null;
}
function PaneMove({ ctx, multi }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  if (s3.layout.plotWidth <= 0 || m3.narrow || m3.maximized !== null || paneCount(LAYOUTS[m3.layout]) < 2) return null;
  const label = stringsOf(s3).movePane;
  return /* @__PURE__ */ a3(
    "button",
    {
      class: "fnc-btn fnc-pane-max fnc-pane-move",
      style: { left: `${s3.layout.plotWidth - 66}px` },
      "data-tip": label,
      "aria-label": label,
      onPointerDown: (e3) => multi.dragPane(e3, e3.currentTarget),
      children: /* @__PURE__ */ a3(MovePaneIcon, {})
    }
  );
}
function PaneMaximize({ ctx, multi }) {
  const s3 = useStore(ctx.store);
  const m3 = useStore(multi.store);
  if (s3.layout.plotWidth <= 0 || m3.narrow && paneCount(LAYOUTS[m3.layout]) > 2 || m3.layout === "1" && m3.maximized === null) return null;
  const t3 = stringsOf(s3);
  const maximized = m3.maximized !== null;
  const label = maximized ? t3.restorePane : t3.maximizePane;
  return /* @__PURE__ */ a3(
    "button",
    {
      class: "fnc-btn fnc-pane-max",
      style: { left: `${s3.layout.plotWidth - 36}px` },
      "data-tip": `${label} (Alt+Enter)`,
      "aria-label": label,
      "aria-pressed": maximized,
      onClick: () => {
        const index = multi.store.get().active;
        multi.toggleMaximize(index);
      },
      children: maximized ? /* @__PURE__ */ a3(RestoreIcon, {}) : /* @__PURE__ */ a3(MaximizeIcon, {})
    }
  );
}
var REPLAY_SPEEDS = [
  { label: "1x", interval: 1e3 },
  { label: "3x", interval: 333 },
  { label: "10x", interval: 100 }
];
function ReplayBar({ ctx }) {
  const s3 = useStore(ctx.store);
  const t3 = stringsOf(s3);
  const r3 = s3.replay;
  const { plotWidth, panesHeight } = s3.layout;
  if (plotWidth <= 0 || !r3.active && !r3.selecting) return null;
  const style = { left: `${plotWidth / 2}px`, top: `${panesHeight - CONTROL_OFFSET}px` };
  const pickDate = () => ctx.store.set({ dialog: { kind: "goToDate", replay: true } });
  const pickRandom = () => void ctx.chart.startReplayRandom();
  if (!r3.active) {
    return /* @__PURE__ */ a3("div", { class: "fnc-replay fnc-replay-hint", style, role: "status", children: [
      /* @__PURE__ */ a3(ReplayIcon, {}),
      /* @__PURE__ */ a3("span", { children: t3.replayPick }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-replay-word", "data-tip": t3.replayDate, onClick: pickDate, children: [
        /* @__PURE__ */ a3(CalendarIcon, {}),
        /* @__PURE__ */ a3("span", { children: t3.replayDate })
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-btn fnc-replay-word", "data-tip": t3.replayRandom, onClick: pickRandom, children: [
        /* @__PURE__ */ a3(DiceIcon, {}),
        /* @__PURE__ */ a3("span", { children: t3.replayRandom })
      ] }),
      /* @__PURE__ */ a3("button", { class: "fnc-ind-btn", "aria-label": t3.cancel, "data-tip": `${t3.cancel} (Esc)`, onClick: () => ctx.chart.setReplaySelecting(false), children: /* @__PURE__ */ a3(SmallCloseIcon, {}) })
    ] });
  }
  const done = r3.remaining === 0;
  const button = (label, onClick, icon, disabled = false, shortcut = "") => /* @__PURE__ */ a3("button", { class: "fnc-btn", "data-tip": shortcut ? `${label} (${shortcut})` : label, "aria-label": label, disabled, onClick, children: icon });
  return /* @__PURE__ */ a3("div", { class: "fnc-replay", style, role: "toolbar", "aria-label": t3.replay, children: [
    r3.playing ? button(t3.replayPause, () => ctx.chart.replayPause(), /* @__PURE__ */ a3(PauseIcon, {}), false, t3.replayShortcutPlay) : button(t3.replayPlay, () => ctx.chart.replayPlay(), /* @__PURE__ */ a3(PlayIcon, {}), done, t3.replayShortcutPlay),
    button(t3.replayStep, () => ctx.chart.replayStep(), /* @__PURE__ */ a3(StepIcon, {}), done, t3.replayShortcutStep),
    /* @__PURE__ */ a3("div", { class: "fnc-seg fnc-seg-sm", role: "radiogroup", "aria-label": t3.replaySpeed, children: REPLAY_SPEEDS.map((speed) => /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": r3.interval === speed.interval,
        onClick: () => ctx.chart.setReplayInterval(speed.interval),
        children: speed.label
      }
    )) }),
    done && /* @__PURE__ */ a3("span", { class: "fnc-replay-note", children: t3.replayDone }),
    /* @__PURE__ */ a3("div", { class: "fnc-sep" }),
    button(t3.replayRestart, () => ctx.chart.setReplaySelecting(true), /* @__PURE__ */ a3(ReplayIcon, {})),
    button(t3.replayDate, pickDate, /* @__PURE__ */ a3(CalendarIcon, {})),
    button(t3.replayRandom, pickRandom, /* @__PURE__ */ a3(DiceIcon, {})),
    button(t3.replayExit, () => ctx.chart.stopReplay(), /* @__PURE__ */ a3(SmallCloseIcon, {}))
  ] });
}
var TEXT_MAX = 200;
function TextEditor({ ctx }) {
  const t3 = stringsOf(useStore(ctx.store));
  const [edit, setEdit] = s2(null);
  const ref = _2(null);
  y2(() => {
    let pressed = false;
    let pending = null;
    const down = () => pressed = true;
    const up = () => {
      pressed = false;
      const open = pending;
      pending = null;
      if (open) setTimeout(open, 0);
    };
    window.addEventListener("pointerdown", down, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
    const off = ctx.chart.on("drawingTextEdit", ({ id, x: x3, y: y3, field }) => {
      const open = () => {
        const d3 = ctx.chart.getDrawings().find((x4) => x4.id === id);
        if (d3) setEdit({ id, x: x3, y: y3, field, before: d3.style?.text ?? "" });
      };
      if (pressed) pending = open;
      else open();
    });
    return () => {
      off();
      window.removeEventListener("pointerdown", down, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
    };
  }, [ctx.chart]);
  d2(() => {
    const el = ref.current;
    if (!el || !edit) return;
    el.value = edit.before;
    el.focus();
    el.select();
    fit(el);
  }, [edit]);
  if (!edit) return null;
  const write = (text) => {
    const d3 = ctx.chart.getDrawings().find((x3) => x3.id === edit.id);
    if (d3) ctx.chart.updateDrawing(edit.id, { style: { ...d3.style, text } });
  };
  const close = (keep) => {
    if (!keep) write(edit.before);
    setEdit(null);
  };
  const plot = ctx.chart.layout.plotWidth;
  const f4 = edit.field;
  const width = f4 ? Math.max(160, Math.min(f4.width, plot - 8)) : 220;
  const left = Math.max(4, Math.min(f4 ? f4.x : edit.x - 8, plot - width - 4));
  const top = Math.max(4, f4 ? f4.y : edit.y - 18);
  return /* @__PURE__ */ a3("div", { class: "fnc-text-edit", style: { left: `${left}px`, top: `${top}px`, width: `${width}px` }, children: [
    /* @__PURE__ */ a3(
      "textarea",
      {
        ref,
        rows: 1,
        maxLength: TEXT_MAX,
        "aria-label": t3.drawingText,
        placeholder: f4?.placeholder ?? t3.textPlaceholder,
        onInput: (e3) => {
          const el = e3.target;
          fit(el);
          write(el.value);
        },
        onKeyDown: (e3) => {
          e3.stopPropagation();
          if (e3.key === "Escape") {
            e3.preventDefault();
            close(false);
          } else if (e3.key === "Enter" && !e3.shiftKey && !e3.isComposing) {
            e3.preventDefault();
            close(true);
          }
        },
        onBlur: () => close(true),
        onPointerDown: (e3) => e3.stopPropagation()
      }
    ),
    /* @__PURE__ */ a3("small", { children: t3.textEditHint })
  ] });
}
function fit(el) {
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 5 * 20 + 8)}px`;
}
function Overlay({ ctx }) {
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3(Attribution, { ctx }),
    /* @__PURE__ */ a3(Legend, { ctx }),
    /* @__PURE__ */ a3(NavControls, { ctx }),
    /* @__PURE__ */ a3(PriceAxisPlus, { ctx }),
    /* @__PURE__ */ a3(ReplayBar, { ctx }),
    /* @__PURE__ */ a3(SelectionBar, { ctx }),
    /* @__PURE__ */ a3(TextEditor, { ctx }),
    /* @__PURE__ */ a3(PaneTools, { ctx }),
    /* @__PURE__ */ a3(ContextMenu, { ctx })
  ] });
}

// src/pane.tsx
function createPane(shell, config) {
  const stage = div("fnc-stage");
  const chartHost = div("fnc-chart-host", stage);
  const overlayHost = div("fnc-overlay", stage);
  const chart = createChart(chartHost, {
    ...config.chartOptions,
    theme: shell.theme(),
    datafeed: config.datafeed,
    displayTimezone: config.displayTimezone
  });
  chart.setChartType(config.chartType);
  chart.setKeepDrawingTool(shell.sharedState().keepDrawing);
  chart.setCursorMode(shell.sharedState().cursorMode);
  chart.setMagnetMode(shell.sharedState().magnetMode);
  chart.setDrawingDefaults(shell.drawingDefaults());
  const canvasVars = (s3) => {
    const muted = s3.textColor && /^#[0-9a-f]{6}$/i.test(s3.textColor) ? `${s3.textColor}99` : null;
    const vars = [
      ["--fnc-bg", s3.background],
      ["--fnc-text", s3.textColor],
      ["--fnc-text-2", muted],
      ["--fnc-border", s3.gridColor],
      ["--fnc-surface", s3.gridColor],
      // Legend values and other up/down text match the candles.
      ["--fnc-up", s3.upColor],
      ["--fnc-down", s3.downColor]
    ];
    for (const [name, value] of vars) {
      if (value) stage.style.setProperty(name, value);
      else stage.style.removeProperty(name);
    }
    chart.refreshTheme();
  };
  canvasVars(chart.settings);
  chart.on("settingsChange", canvasVars);
  const store = new Store({
    locale: config.chartOptions.locale ?? browserLocale(),
    strings: config.strings,
    symbol: null,
    resolution: config.resolution,
    loading: false,
    layout: chart.layout,
    atRealtime: true,
    searchOpen: false,
    searchTarget: "symbol",
    canUndo: chart.canUndo,
    canRedo: chart.canRedo,
    compares: chart.getCompares(),
    legendItems: chart.legendItems,
    replay: chart.replay,
    chartType: config.chartType,
    drawingTool: null,
    selection: null,
    selectedIndicator: chart.selectedIndicator,
    drawingCount: 0,
    drawingsLocked: false,
    drawbarOpen: false,
    drawingsHidden: chart.drawingsHidden,
    indicators: chart.getIndicators(),
    dialog: null,
    ...shell.sharedState()
  });
  const syncRealtime = () => store.set({ atRealtime: chart.isAtRealtime() });
  const offs = [
    chart.on("symbolChange", (info) => store.set({ symbol: info, resolution: chart.currentResolution ?? store.get().resolution })),
    chart.on("loadingChange", (loading) => store.set({ loading })),
    chart.on("layoutChange", (layout) => store.set({ layout })),
    chart.on("visibleRangeChange", syncRealtime),
    chart.on("dataChange", syncRealtime),
    chart.on("drawingToolChange", (drawingTool) => store.set({ drawingTool })),
    chart.on("selectionChange", (selection) => store.set({ selection })),
    chart.on("indicatorSelect", (selectedIndicator) => store.set({ selectedIndicator })),
    // A double-click on an indicator's line opens its settings, as one on its legend row does.
    chart.on("indicatorDoubleClick", (id) => store.set({ dialog: { kind: "indicatorSettings", id } })),
    chart.on("drawingsChange", (drawings) => store.set({ drawingCount: drawings.length, drawingsLocked: drawings.length > 0 && drawings.every((d3) => d3.style?.locked) })),
    chart.on("indicatorsChange", (indicators) => store.set({ indicators })),
    chart.on("magnetModeChange", (magnetMode) => store.set({ magnet: magnetMode !== "off", magnetMode })),
    chart.on("drawingsHiddenChange", (drawingsHidden) => store.set({ drawingsHidden })),
    chart.on("cursorModeChange", (cursorMode) => store.set({ cursorMode })),
    // A color or style picked for a drawing: remembered for the tool, in every pane.
    chart.on("drawingDefaultsChange", (defaults) => shell.saveDrawingDefaults(defaults)),
    chart.on("chartTypeChange", (chartType) => store.set({ chartType })),
    chart.on("historyChange", ({ canUndo, canRedo }) => store.set({ canUndo, canRedo })),
    chart.on("comparesChange", (compares) => store.set({ compares })),
    chart.on("legendItemsChange", (legendItems) => store.set({ legendItems })),
    chart.on("replayChange", (replay) => store.set({ replay }))
  ];
  const load = (sym, res) => {
    store.set({ resolution: res });
    return chart.setSymbol(sym, res).catch((error) => {
      console.error("funnest-charts: failed to load", sym, res, error);
      store.set({ loading: false });
    });
  };
  const ctx = {
    root: shell.root,
    chart,
    datafeed: config.datafeed,
    store,
    storage: shell.storage,
    intervalGroups: config.intervalGroups,
    searchCategories: config.searchCategories,
    searchExchanges: config.searchExchanges ?? [],
    searchPreviewPerExchange: config.searchPreviewPerExchange ?? 0,
    displayTimezone: config.displayTimezone,
    showLogo: config.symbolLogo,
    searchHotkey: config.searchHotkey,
    keyboardShortcuts: config.chartOptions.keyboardShortcuts !== false,
    drawingToolbar: config.drawingToolbar,
    attribution: config.attribution,
    contextMenuItems: config.contextMenuItems,
    priceAxisActions: config.priceAxisActions,
    drawingActions: config.drawingActions,
    toolsMenuItems: config.toolsMenuItems,
    settingsToggles: config.settingsToggles,
    settingsSections: config.settingsSections,
    legendValues: config.legendValues ?? "always",
    onIndicatorsClick: config.onIndicatorsClick,
    slots: shell.slots,
    multi: config.multi,
    setDrawbarCollapsed: shell.setDrawbarCollapsed,
    selectSymbol: (sym) => void load(sym, store.get().resolution),
    selectResolution: (res) => {
      const current = store.get().symbol;
      if (current) void load(current.symbol, res);
    },
    toggleFavoriteInterval: shell.toggleFavoriteInterval,
    addCustomInterval: shell.addCustomInterval,
    removeCustomInterval: shell.removeCustomInterval,
    toggleFavoriteTool: shell.toggleFavoriteTool,
    setKeepDrawing: shell.setKeepDrawing,
    setCursorMode: shell.setCursorMode,
    setMagnetMode: shell.setMagnetMode,
    setDrawingsHidden: shell.setDrawingsHidden,
    setSearchOpen: (open, target = "symbol") => store.set(open ? { searchOpen: true, searchTarget: target } : { searchOpen: false }),
    screenshot: () => {
      const s3 = store.get();
      chart.takeScreenshot({ legend: true }).toBlob((blob) => {
        if (!blob) return;
        const a4 = document.createElement("a");
        a4.href = URL.createObjectURL(blob);
        a4.download = `${s3.symbol?.symbol ?? "chart"}_${s3.resolution}_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.png`;
        a4.click();
        setTimeout(() => URL.revokeObjectURL(a4.href), 1e3);
      });
    },
    toggleFullscreen: shell.toggleFullscreen
  };
  J(/* @__PURE__ */ a3(Overlay, { ctx }), overlayHost);
  return {
    stage,
    chart,
    store,
    ctx,
    canSearch: typeof config.datafeed.searchSymbols === "function",
    load,
    setDisplayTimezone: (timeZone) => {
      chart.setDisplayTimezone(timeZone);
      ctx.displayTimezone = timeZone;
    },
    destroy: () => {
      offs.forEach((off) => off());
      J(null, overlayHost);
      chart.destroy();
      stage.remove();
    }
  };
}

// src/trading-chart.tsx
function openWidgetDialog(pane, kind) {
  if (kind === "volumeSettings" && !pane.chart.settings.volume) pane.chart.setSettings({ volume: true });
  pane.store.set({ dialog: { kind } });
}
var DEFAULT_INTERVAL_GROUPS = [
  { id: "ticks", intervals: ["10T", "100T", "1000T"] },
  { id: "minutes", intervals: ["1", "5", "15", "30"] },
  { id: "hours", intervals: ["60", "240"] },
  { id: "days", intervals: ["1D", "1W", "1M", "3M", "6M", "12M"] }
];
var DEFAULT_FAVORITE_INTERVALS = ["1", "5", "15", "60", "240", "1D"];
var stockLike = (i3) => i3.type === "stock" || i3.type === "etf" || i3.type === "index";
var DEFAULT_SEARCH_CATEGORIES = [
  { id: "all", label: { ko: "\uC804\uCCB4", en: "All" }, match: () => true },
  { id: "kr-stock", label: { ko: "\uAD6D\uB0B4\uC8FC\uC2DD", en: "KR stocks" }, match: (i3) => stockLike(i3) && i3.country === "KR" },
  { id: "global-stock", label: { ko: "\uD574\uC678\uC8FC\uC2DD", en: "Global stocks" }, match: (i3) => stockLike(i3) && i3.country !== "KR" },
  { id: "crypto", label: { ko: "\uCF54\uC778", en: "Crypto" }, match: (i3) => i3.type === "crypto" },
  { id: "futures", label: { ko: "\uC120\uBB3C", en: "Futures" }, match: (i3) => i3.type === "futures" }
];
function defaultDisplayTimezone(locale, explicit) {
  return explicit ?? (locale === "ko" ? "Asia/Seoul" : defaultTimeZone());
}
function createTradingChart(container, options) {
  const {
    datafeed,
    symbol,
    resolution = "1D",
    intervalGroups = DEFAULT_INTERVAL_GROUPS,
    favoriteIntervals,
    onFavoriteIntervalsChange,
    searchCategories = DEFAULT_SEARCH_CATEGORIES,
    searchExchanges = [],
    searchPreviewPerExchange = 0,
    storageKey = "funnest-charts",
    searchHotkey = true,
    symbolLogo = true,
    drawingToolbar = true,
    chartType = "candles",
    attribution = true,
    colorScheme = "system",
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    theme,
    strings,
    direction,
    ...chartOptions
  } = options;
  const locale = chartOptions.locale ??= browserLocale2();
  const displayTimezone = defaultDisplayTimezone(locale, chartOptions.displayTimezone);
  const shell = createShell(container, {
    colorScheme,
    theme,
    direction: direction ?? (locale === "ko" ? "kr" : "global"),
    storageKey,
    drawingToolbar,
    favoriteIntervals: favoriteIntervals ?? DEFAULT_FAVORITE_INTERVALS,
    onFavoriteIntervalsChange
  });
  const pane = createPane(shell, {
    datafeed,
    chartOptions,
    displayTimezone,
    resolution,
    chartType,
    intervalGroups,
    searchCategories,
    searchExchanges,
    searchPreviewPerExchange,
    symbolLogo,
    searchHotkey,
    drawingToolbar,
    attribution,
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    strings
  });
  shell.main.insertBefore(pane.stage, shell.rangeHost);
  shell.setPanes(() => [pane]);
  const unbindKeys = bindWidgetKeys(shell, () => pane, searchHotkey, void 0, chartOptions.keyboardShortcuts !== false);
  J(/* @__PURE__ */ a3(Toolbar, { ctx: pane.ctx }), shell.toolbarHost);
  J(/* @__PURE__ */ a3(RangeBar, { ctx: pane.ctx }), shell.rangeHost);
  if (shell.drawbarHost) J(/* @__PURE__ */ a3(DrawingToolbar, { ctx: pane.ctx }), shell.drawbarHost);
  void pane.load(symbol, resolution);
  return {
    chart: pane.chart,
    slots: shell.slots,
    openDialog: (kind) => openWidgetDialog(pane, kind),
    setSymbol: (sym, res) => pane.load(sym, res ?? pane.store.get().resolution),
    setResolution: (res) => {
      const current = pane.store.get().symbol;
      return current ? pane.load(current.symbol, res) : Promise.resolve();
    },
    setLocale: (locale2) => {
      pane.chart.setLocale(locale2);
      pane.store.set({ locale: locale2 });
    },
    setDisplayTimezone: (timeZone) => pane.setDisplayTimezone(timeZone),
    save: () => pane.chart.save(),
    load: (state) => pane.chart.load(state),
    setTheme: shell.setTheme,
    setColorScheme: shell.setColorScheme,
    destroy: () => {
      unbindKeys();
      J(null, shell.toolbarHost);
      if (shell.drawbarHost) J(null, shell.drawbarHost);
      pane.destroy();
      shell.destroy();
    }
  };
}

// src/multi-chart.tsx

var DEFAULT_SYNC = { crosshair: true, time: false, symbol: false, interval: false, indicators: false };
function PaneTab({ pane, index, active, onSelect }) {
  const s3 = useStore(pane.store);
  const t3 = stringsOf(s3);
  return /* @__PURE__ */ a3("button", { class: "fnc-pane-tab", role: "tab", "aria-selected": active, onClick: onSelect, children: [
    /* @__PURE__ */ a3("span", { class: "fnc-pane-tab-num", children: index + 1 }),
    s3.symbol?.name ?? `${t3.pane} ${index + 1}`,
    /* @__PURE__ */ a3("small", { children: resolutionLabel(s3.resolution, s3.locale) })
  ] });
}
function PaneTabs({ multi, panes }) {
  const m3 = useStore(multi.store);
  const visible = panes().slice(0, paneCount(LAYOUTS[m3.layout]));
  if (!m3.narrow || visible.length < 3) return null;
  return /* @__PURE__ */ a3("div", { class: "fnc-pane-tabs", role: "tablist", children: visible.map((p3, i3) => /* @__PURE__ */ a3(PaneTab, { pane: p3, index: i3, active: i3 === m3.active, onSelect: () => multi.activate(i3) })) });
}
function createMultiChart(container, options) {
  const {
    datafeed,
    panes: paneSpecs,
    layout: initialLayout = "1",
    sync: initialSync,
    narrowWidth = 640,
    resolution = "1D",
    intervalGroups = DEFAULT_INTERVAL_GROUPS,
    favoriteIntervals,
    onFavoriteIntervalsChange,
    searchCategories = DEFAULT_SEARCH_CATEGORIES,
    searchExchanges = [],
    searchPreviewPerExchange = 0,
    storageKey = "funnest-charts",
    searchHotkey = true,
    symbolLogo = true,
    drawingToolbar = true,
    chartType = "candles",
    attribution = true,
    colorScheme = "system",
    contextMenuItems,
    priceAxisActions,
    drawingActions,
    settingsToggles,
    settingsSections,
    toolsMenuItems,
    legendValues,
    onIndicatorsClick,
    theme,
    strings,
    direction,
    ...chartOptions
  } = options;
  if (paneSpecs.length === 0) throw new Error("funnest-charts: createMultiChart needs at least one pane");
  const locale = chartOptions.locale ??= browserLocale3();
  let displayTimezone = defaultDisplayTimezone(locale, chartOptions.displayTimezone);
  const shell = createShell(container, {
    colorScheme,
    theme,
    direction: direction ?? (locale === "ko" ? "kr" : "global"),
    storageKey,
    drawingToolbar,
    favoriteIntervals: favoriteIntervals ?? DEFAULT_FAVORITE_INTERVALS,
    onFavoriteIntervalsChange
  });
  shell.root.classList.add("fnc-multi");
  const tabsHost = div("fnc-pane-tabs-host");
  shell.root.insertBefore(tabsHost, shell.body);
  const grid = div("fnc-grid");
  shell.main.insertBefore(grid, shell.rangeHost);
  const parking = div("fnc-parking", shell.root);
  const listeners = /* @__PURE__ */ new Map();
  const emit = (event, payload) => {
    for (const l3 of listeners.get(event) ?? []) l3(payload);
  };
  let stateQueued = false;
  const queueState = () => {
    if (stateQueued) return;
    stateQueued = true;
    queueMicrotask(() => {
      stateQueued = false;
      emit("stateChange", void 0);
    });
  };
  const store = new Store({
    layout: isLayoutId(initialLayout) ? initialLayout : "1",
    sync: { ...DEFAULT_SYNC, ...initialSync },
    active: 0,
    maximized: null,
    narrow: false
  });
  let sizes = {};
  const panes = [];
  const stale = /* @__PURE__ */ new Set();
  const cells = [];
  let driver = -1;
  const visibleCount = () => Math.min(paneCount(LAYOUTS[store.get().layout]), MAX_PANES);
  const visible = () => panes.slice(0, visibleCount());
  const controls = {
    store,
    setLayout: (layout) => setLayout(layout),
    setSync: (patch) => setSync(patch),
    activate: (index) => activate(index),
    toggleMaximize: (index) => toggleMaximize(index),
    swapPanes: (a4, b) => swapPanes(a4, b),
    dragPane: (e3, handle) => dragPane(e3, handle),
    applySettings: (patch) => {
      for (const p3 of panes) p3.chart.setSettings(patch);
    }
  };
  function makePane(index, spec) {
    const pane = createPane(shell, {
      datafeed,
      chartOptions,
      displayTimezone,
      resolution: spec.resolution ?? resolution,
      chartType,
      intervalGroups,
      searchCategories,
      searchExchanges,
      searchPreviewPerExchange,
      symbolLogo,
      searchHotkey,
      drawingToolbar,
      // One badge for the whole widget, not one per pane.
      attribution: attribution && index === 0,
      contextMenuItems,
      priceAxisActions,
      drawingActions,
      settingsToggles,
      settingsSections,
      toolsMenuItems,
      legendValues,
      onIndicatorsClick,
      multi: controls
    });
    const cell = div("fnc-pane");
    cell.appendChild(pane.stage);
    const touch = () => {
      driver = panes.indexOf(pane);
      if (driver >= 0 && driver !== store.get().active) activate(driver);
    };
    cell.addEventListener("pointerdown", touch, true);
    cell.addEventListener("wheel", () => driver = panes.indexOf(pane), { capture: true, passive: true });
    const c3 = pane.chart;
    c3.on("crosshairMove", (info) => {
      if (!store.get().sync.crosshair || info?.source === "sync") return;
      for (const other of visible()) if (other !== pane) other.chart.setSyncedCrosshair(info ? info.time : null);
    });
    c3.on("visibleRangeChange", () => {
      if (panes[driver] !== pane) return;
      if (c3.settings.timeLink === "follow") followTime(pane);
    });
    c3.on("barClick", ({ time }) => {
      const link = c3.settings.timeLink;
      if (time === null || link === "off" || visible().length < 2) return;
      if (markTime === time) return setMark(null);
      setMark(time);
      if (link === "jump" || link === "follow") {
        for (const other of visible()) if (other !== pane) void other.chart.goToTime(time);
      }
    });
    c3.on("settingsChange", (s3) => {
      if (s3.timeLink === "off" && markTime !== null) setMark(null);
    });
    marks.set(pane, c3.addOverlay({ render: (rc) => drawMark(rc) }));
    c3.on("symbolChange", (info) => {
      queueState();
      if (panes[store.get().active] !== pane) return;
      const res = c3.currentResolution;
      const { sync } = store.get();
      if (!sync.symbol && !sync.interval) return;
      for (const other of visible()) {
        if (other === pane) continue;
        const sym = sync.symbol ? info.symbol : other.chart.symbolInfo?.symbol;
        const r3 = sync.interval && res ? res : other.chart.currentResolution ?? other.store.get().resolution;
        if (sym && (sym !== other.chart.symbolInfo?.symbol || r3 !== other.chart.currentResolution)) void other.load(sym, r3);
      }
    });
    c3.on("indicatorsChange", (list) => {
      if (store.get().sync.indicators && panes[store.get().active] === pane) shareIndicators(pane, list);
    });
    c3.on("stateChange", queueState);
    panes[index] = pane;
    cells[index] = cell;
    void pane.load(spec.symbol, spec.resolution ?? resolution);
    return pane;
  }
  function shareIndicators(from, list = from.chart.getIndicators()) {
    const json = JSON.stringify(list);
    for (const other of visible()) {
      if (other === from || JSON.stringify(other.chart.getIndicators()) === json) continue;
      other.chart.setIndicators(JSON.parse(json));
    }
  }
  let markTime = null;
  const marks = /* @__PURE__ */ new Map();
  function setMark(time) {
    markTime = time;
    for (const m3 of marks.values()) m3.redraw();
  }
  function drawMark(rc) {
    if (markTime === null || visible().length < 2) return;
    const x3 = rc.coords.timeToX(markTime);
    if (!(x3 >= 0 && x3 <= rc.coords.plotWidth)) return;
    rc.painter.line(x3, 0, x3, rc.coords.height, rc.palette.accent, 1.5, [5, 4]);
  }
  const following = /* @__PURE__ */ new Set();
  function followTime(from) {
    const range = from.chart.getVisibleTimeRange();
    if (!range) return;
    const mid = (range.from + range.to) / 2;
    const res = from.chart.currentResolution;
    for (const other of visible()) {
      if (other === from) continue;
      if (other.chart.currentResolution === res) {
        other.chart.setVisibleTimeRange(range);
        continue;
      }
      const own = other.chart.getVisibleTimeRange();
      const first = other.chart.bars[0];
      if (!own || !first) continue;
      if (mid < first.time) {
        if (following.has(other)) continue;
        following.add(other);
        void other.chart.goToTime(mid).finally(() => following.delete(other));
        continue;
      }
      const span = own.to - own.from;
      other.chart.setVisibleTimeRange({ from: mid - span / 2, to: mid + span / 2 });
    }
  }
  function ensurePanes(count) {
    for (let i3 = 0; i3 < Math.min(count, panes.length); i3++) {
      const old = panes[i3];
      if (!stale.has(old)) continue;
      stale.delete(old);
      const src = panes[store.get().active] ?? panes[0];
      if (src && src !== old && !stale.has(src) && src.chart.symbolInfo) void old.chart.load({ ...src.chart.save(), drawings: {} });
    }
    for (let i3 = panes.length; i3 < count; i3++) {
      const src = panes[store.get().active] ?? panes[0];
      const given = paneSpecs[i3];
      const spec = given ?? {
        symbol: src?.chart.symbolInfo?.symbol ?? paneSpecs[0].symbol,
        resolution: src?.chart.currentResolution ?? src?.store.get().resolution ?? resolution
      };
      const pane = makePane(i3, spec);
      if (!src) continue;
      if (!given && src.chart.symbolInfo) {
        const state = src.chart.save();
        void pane.chart.load({ ...state, drawings: {} });
      } else {
        const { symbolWatermark, replayWatermark } = src.chart.settings;
        pane.chart.setSettings({ symbolWatermark, replayWatermark });
      }
    }
  }
  function buildNode(node, path, layout) {
    if (typeof node === "number") return cells[node];
    const box = div(`fnc-split fnc-split-${node.dir}`);
    const key = `${layout}:${path}`;
    const weights = sizesFor(sizes, key, node.children.length);
    const children = node.children.map((child, i3) => {
      const el = buildNode(child, path ? `${path}.${i3}` : String(i3), layout);
      el.style.flex = `${weights[i3]} 1 0px`;
      return el;
    });
    children.forEach((el, i3) => {
      box.appendChild(el);
      if (i3 < children.length - 1) box.appendChild(makeSplitter(box, node.dir, key, i3, children));
    });
    return box;
  }
  function makeSplitter(box, dir, key, i3, children) {
    const bar = div(`fnc-splitter fnc-splitter-${dir}`);
    bar.setAttribute("role", "separator");
    bar.setAttribute("aria-orientation", dir === "row" ? "vertical" : "horizontal");
    let last = null;
    const apply = (next) => {
      sizes = { ...sizes, [key]: next };
      next.forEach((w2, j2) => children[j2].style.flex = `${w2} 1 0px`);
      queueState();
    };
    bar.addEventListener("pointerdown", (e3) => {
      bar.setPointerCapture(e3.pointerId);
      last = dir === "row" ? e3.clientX : e3.clientY;
      shell.root.classList.add(dir === "row" ? "fnc-resizing-x" : "fnc-resizing-y");
    });
    bar.addEventListener("pointermove", (e3) => {
      if (last === null) return;
      const pos = dir === "row" ? e3.clientX : e3.clientY;
      const length = dir === "row" ? box.clientWidth : box.clientHeight;
      if (length <= 0) return;
      apply(resizePair(sizesFor(sizes, key, children.length), i3, (pos - last) / length));
      last = pos;
    });
    const end = () => {
      last = null;
      shell.root.classList.remove("fnc-resizing-x", "fnc-resizing-y");
    };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
    bar.addEventListener("dblclick", () => apply(Array(children.length).fill(1)));
    return bar;
  }
  function renderGrid() {
    const s3 = store.get();
    const count = visibleCount();
    for (let i3 = 0; i3 < panes.length; i3++) {
      if (i3 >= count) parking.appendChild(cells[i3]);
      cells[i3].classList.toggle("fnc-pane-active", i3 === s3.active && count > 1);
    }
    const stacked = s3.narrow && count === 2;
    const single = s3.maximized ?? (s3.narrow && !stacked ? s3.active : null);
    const top = single !== null && single < count ? cells[single] : stacked ? buildNode(LAYOUTS["2-rows"], "", "2-rows") : buildNode(LAYOUTS[s3.layout], "", s3.layout);
    top.style.flex = "1 1 0px";
    grid.replaceChildren(top);
    shell.root.classList.toggle("fnc-split-on", count > 1 && single === null);
  }
  function bindToolbar() {
    const pane = panes[store.get().active];
    J(/* @__PURE__ */ a3(Toolbar, { ctx: pane.ctx }, store.get().active), shell.toolbarHost);
    J(/* @__PURE__ */ a3(RangeBar, { ctx: pane.ctx }, store.get().active), shell.rangeHost);
    if (shell.drawbarHost) J(/* @__PURE__ */ a3(DrawingToolbar, { ctx: pane.ctx }, store.get().active), shell.drawbarHost);
  }
  function activate(index) {
    const s3 = store.get();
    if (index < 0 || index >= visibleCount() || index === s3.active) return;
    panes[s3.active]?.chart.setDrawingTool(null);
    store.set({ active: index, maximized: s3.maximized === null ? null : index });
    bindToolbar();
    renderGrid();
    emit("activeChange", { index, chart: panes[index].chart });
    queueState();
  }
  function setLayout(layout) {
    if (!isLayoutId(layout)) return;
    const count = paneCount(LAYOUTS[layout]);
    ensurePanes(count);
    const s3 = store.get();
    for (const p3 of panes.slice(count)) p3.chart.setSyncedCrosshair(null);
    store.set({ layout, maximized: null, active: Math.min(s3.active, count - 1) });
    if (s3.active !== store.get().active) bindToolbar();
    if (s3.sync.indicators) shareIndicators(panes[store.get().active]);
    renderGrid();
    emit("layoutChange", { layout, panes: count });
    queueState();
  }
  function setSync(patch) {
    if (patch.time !== void 0) {
      const { time, ...rest } = patch;
      if (time) controls.applySettings({ timeLink: "follow" });
      else if (panes[store.get().active]?.chart.settings.timeLink === "follow") controls.applySettings({ timeLink: "off" });
      patch = rest;
    }
    const before = store.get().sync;
    const sync = { ...before, ...patch, time: false };
    store.set({ sync });
    const active = panes[store.get().active];
    if (!sync.crosshair) for (const p3 of panes) p3.chart.setSyncedCrosshair(null);
    if (sync.indicators && !before.indicators) shareIndicators(active);
    if (sync.symbol && !before.symbol || sync.interval && !before.interval) {
      const info = active.chart.symbolInfo;
      const res = active.chart.currentResolution;
      for (const other of visible()) {
        if (other === active || !info) continue;
        const sym = sync.symbol ? info.symbol : other.chart.symbolInfo?.symbol ?? info.symbol;
        const r3 = sync.interval && res ? res : other.chart.currentResolution ?? other.store.get().resolution;
        if (sym !== other.chart.symbolInfo?.symbol || r3 !== other.chart.currentResolution) void other.load(sym, r3);
      }
    }
    queueState();
  }
  function toggleMaximize(index) {
    const s3 = store.get();
    const target = index ?? s3.active;
    if (s3.maximized !== null) store.set({ maximized: null });
    else if (visibleCount() > 1) {
      if (target !== s3.active) activate(target);
      store.set({ maximized: target });
    }
    renderGrid();
  }
  function swapPanes(a4, b) {
    const count = visibleCount();
    const ok = (i3) => Number.isInteger(i3) && i3 >= 0 && i3 < count;
    if (a4 === b || !ok(a4) || !ok(b)) return;
    const moved = (i3) => i3 === a4 ? b : i3 === b ? a4 : i3;
    [panes[a4], panes[b]] = [panes[b], panes[a4]];
    [cells[a4], cells[b]] = [cells[b], cells[a4]];
    driver = moved(driver);
    const s3 = store.get();
    const active = moved(s3.active);
    store.set({ active, maximized: s3.maximized === null ? null : moved(s3.maximized) });
    if (active !== s3.active) bindToolbar();
    renderGrid();
    if (active !== s3.active) emit("activeChange", { index: active, chart: panes[active].chart });
    emit("layoutChange", { layout: s3.layout, panes: count });
    queueState();
  }
  let cancelDrag = null;
  function dragPane(e3, handle) {
    if (e3.button !== 0 || cancelDrag) return;
    const cell = cells.find((c3) => c3.contains(handle));
    if (!cell) return;
    e3.preventDefault();
    const { pointerId, clientX: x0, clientY: y0 } = e3;
    let ghost = null;
    let target = null;
    const aim = (next) => {
      if (next === target) return;
      target?.classList.remove("fnc-pane-drop");
      next?.classList.add("fnc-pane-drop");
      target = next;
    };
    const move = (ev) => {
      if (ev.pointerId !== pointerId) return;
      if (!ghost) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
        ghost = div("fnc-pane-ghost", shell.root);
        ghost.textContent = panes[cells.indexOf(cell)]?.chart.symbolInfo?.name ?? "";
        cell.classList.add("fnc-pane-moving");
        shell.root.classList.add("fnc-moving-pane");
      }
      ghost.style.transform = `translate(${ev.clientX + 12}px, ${ev.clientY + 12}px)`;
      aim(
        cells.slice(0, visibleCount()).find((c3) => {
          const r3 = c3.getBoundingClientRect();
          return c3 !== cell && ev.clientX >= r3.left && ev.clientX < r3.right && ev.clientY >= r3.top && ev.clientY < r3.bottom;
        }) ?? null
      );
    };
    const end = () => {
      aim(null);
      ghost?.remove();
      cell.classList.remove("fnc-pane-moving");
      shell.root.classList.remove("fnc-moving-pane");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("keydown", key, true);
      cancelDrag = null;
    };
    const up = (ev) => {
      if (ev.pointerId !== pointerId) return;
      const to = target;
      end();
      if (to) swapPanes(cells.indexOf(cell), cells.indexOf(to));
    };
    const cancel = (ev) => ev.pointerId === pointerId && end();
    const key = (ev) => {
      if (ev.key !== "Escape") return;
      ev.preventDefault();
      ev.stopPropagation();
      end();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("keydown", key, true);
    cancelDrag = end;
  }
  const offPrefs = shell.onPreferences((prefs) => emit("preferencesChange", prefs));
  makePane(0, paneSpecs[0]);
  ensurePanes(Math.max(visibleCount(), Math.min(paneSpecs.length, MAX_PANES)));
  shell.setPanes(() => panes);
  bindToolbar();
  J(/* @__PURE__ */ a3(PaneTabs, { multi: controls, panes: () => panes }), tabsHost);
  renderGrid();
  const resize = new ResizeObserver(() => {
    const narrow = shell.root.clientWidth > 0 && shell.root.clientWidth < narrowWidth;
    if (narrow === store.get().narrow) return;
    store.set({ narrow });
    renderGrid();
  });
  resize.observe(shell.root);
  const unbindKeys = bindWidgetKeys(
    shell,
    () => panes[store.get().active] ?? null,
    searchHotkey,
    (e3) => {
      if (!e3.altKey || e3.ctrlKey || e3.metaKey) return false;
      if (e3.key === "Enter") {
        toggleMaximize();
        return true;
      }
      const digit = /^Digit([1-8])$/.exec(e3.code)?.[1];
      if (!digit) return false;
      activate(Number(digit) - 1);
      return true;
    },
    chartOptions.keyboardShortcuts !== false
  );
  const save = () => {
    const s3 = store.get();
    return { version: 1, layout: s3.layout, sync: { ...s3.sync }, active: s3.active, sizes: { ...sizes }, panes: panes.filter((p3) => !stale.has(p3)).map((p3) => p3.chart.save()) };
  };
  return {
    slots: shell.slots,
    get charts() {
      return visible().map((p3) => p3.chart);
    },
    get activeChart() {
      return panes[store.get().active].chart;
    },
    get activeIndex() {
      return store.get().active;
    },
    get layout() {
      return store.get().layout;
    },
    get sync() {
      return { ...store.get().sync };
    },
    openDialog: (kind) => openWidgetDialog(panes[store.get().active], kind),
    setLayout,
    setSync,
    activate,
    toggleMaximize,
    swapPanes,
    setSymbol: (sym, res) => {
      const pane = panes[store.get().active];
      return pane.load(sym, res ?? pane.store.get().resolution);
    },
    setResolution: (res) => {
      const pane = panes[store.get().active];
      const current = pane.store.get().symbol;
      return current ? pane.load(current.symbol, res) : Promise.resolve();
    },
    setLocale: (locale2) => {
      for (const p3 of panes) {
        p3.chart.setLocale(locale2);
        p3.store.set({ locale: locale2 });
      }
    },
    setDisplayTimezone: (timeZone) => {
      if (timeZone === displayTimezone) return;
      new Intl.DateTimeFormat("en-US", { timeZone });
      displayTimezone = timeZone;
      for (const p3 of panes) p3.setDisplayTimezone(timeZone);
    },
    setTheme: shell.setTheme,
    setColorScheme: shell.setColorScheme,
    save,
    load: async (input) => {
      const raw = input;
      if (!raw || typeof raw !== "object" || raw.version !== 1 || !Array.isArray(raw.panes) || raw.panes.length === 0) {
        throw new Error("funnest-charts: unsupported multi-chart state (expected version 1)");
      }
      const states = raw.panes.slice(0, MAX_PANES).map((p3) => parseChartState(p3));
      sizes = raw.sizes && typeof raw.sizes === "object" ? { ...raw.sizes } : {};
      const layout = isLayoutId(raw.layout) ? raw.layout : "1";
      stale.clear();
      ensurePanes(Math.max(states.length, paneCount(LAYOUTS[layout])));
      store.set({ sync: { ...DEFAULT_SYNC, ...raw.sync } });
      setLayout(layout);
      activate(Math.min(Math.max(0, Number(raw.active) || 0), visibleCount() - 1));
      await Promise.all(states.map((state, i3) => panes[i3].chart.load(state)));
      for (const p3 of panes.slice(Math.max(states.length, visibleCount()))) stale.add(p3);
      if (raw.sync?.time && panes.every((p3) => p3.chart.settings.timeLink === "off")) controls.applySettings({ timeLink: "follow" });
      store.set({ sync: { ...store.get().sync, time: false } });
    },
    setCursorMode: shell.setCursorMode,
    preferences: () => shell.preferences(),
    setPreferences: (patch) => shell.setPreferences(patch),
    on: (event, listener) => {
      let set = listeners.get(event);
      if (!set) listeners.set(event, set = /* @__PURE__ */ new Set());
      set.add(listener);
      return () => set.delete(listener);
    },
    destroy: () => {
      cancelDrag?.();
      offPrefs();
      unbindKeys();
      resize.disconnect();
      J(null, shell.toolbarHost);
      if (shell.drawbarHost) J(null, shell.drawbarHost);
      J(null, tabsHost);
      for (const p3 of panes) p3.destroy();
      listeners.clear();
      shell.destroy();
    }
  };
}

return { DEFAULT_FAVORITE_INTERVALS, DEFAULT_INTERVAL_GROUPS, DEFAULT_SEARCH_CATEGORIES, LAYOUTS, LAYOUT_GROUPS, MAX_PANES, STRINGS, createMultiChart, createTradingChart, paneCount, resolutionLabel, stringsOf };
})();
window.FunnestCharts = { core, ui };
})();
