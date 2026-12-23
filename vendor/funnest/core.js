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
export {
  BUILTIN_DRAWINGS,
  CHART_DEFAULTS_REV,
  CHART_STRINGS,
  CHART_THEMES,
  Chart,
  DEFAULT_CHART_SETTINGS,
  DEFAULT_TRADING_LABEL_OPTIONS,
  DETAIL_COLOR_KEYS,
  FIB_LEVELS,
  INDICATORS,
  OHLC_VALUES,
  PRICE_BAR_KINDS,
  PRICE_SOURCES,
  PriceBarStore,
  ReconnectingWebSocket,
  SERIES_COLORS,
  TIME_LINKS,
  TickAggregator,
  VOLUME_MA_COLORS,
  VOLUME_MA_MAX,
  VOLUME_MA_PERIOD_MAX,
  VOLUME_OPACITY_DEFAULT,
  VOLUME_OPACITY_MAX,
  VOLUME_OPACITY_MIN,
  WEAK_MAGNET_PX,
  atrBox,
  bollinger,
  browserLocale,
  bucketStart,
  chartStrings,
  combineDatafeeds,
  createChart,
  createTheme,
  darkTheme,
  decimalsOf,
  defaultTimeZone,
  delayLabel,
  derivedBase,
  directionColors,
  distToSegment,
  drawingLevels,
  drawingOption,
  ema,
  emaLookback,
  fallbackResolution,
  formatCompact,
  formatPrice,
  groupBars,
  intervalUnit,
  intlLocale,
  isIntradayResolution,
  kagi,
  krxTickSize,
  labelOrder,
  lightTheme,
  lineBreak,
  localize,
  maLines,
  macd,
  magnetPrice,
  matchChartTheme,
  monitorLatency,
  niceStep,
  parseChartState,
  pnf,
  priceBars,
  priceSource,
  registerChartStrings,
  renko,
  resolutionLabel,
  resolutionToMs,
  resolveTickSize,
  roundToTick,
  rsi,
  safeTimeZone,
  sessionStatus,
  shownOnInterval,
  sma,
  snapToOhlc,
  stdev,
  themeSettings,
  tickCount,
  timeZoneOffset,
  toConnectionStatus,
  volumeMaOf,
  volumeOpacityOf,
  wilderLookback,
  withDerivedResolutions
};
