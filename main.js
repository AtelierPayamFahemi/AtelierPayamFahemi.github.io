/* =====================================================================
   MAIN.JS — behaviour of the whole website
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file.
   Texts and images live in content.js.

   01  HELPERS
   02  IMAGES (finds .png / .jpg / .jpeg automatically)
   03  HEADER & MENU
   04  SCROLL ENGINE (pinned scenes, steps, curtain reveals)
   05  FLYING TITLES (centre → header)
   06  POP-UP CARDS
   10  MAIN PAGE
   20  CERTIFICATES PAGE
   30  STORYTELLER PAGE
   40  PROJECT PAGE
   99  START
   ===================================================================== */
(() => {
"use strict";

/* =====================================================================
   01  HELPERS
   ===================================================================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp  = (a, b, t) => a + (b - a) * t;
const snap  = v => Math.round(v * devicePixelRatio) / devicePixelRatio;   // whole device pixels → sharp text
const smooth = t => t * t * (3 - 2 * t);
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const DESK = window.matchMedia("(min-width: 900px) and (min-height: 560px)");
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesk = () => DESK.matches;
const page = document.body.dataset.page;

const ICON = {
  ne: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  se: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 4v6H4" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  e:  '<svg viewBox="0 0 14 12" aria-hidden="true"><path d="M1 6h11M8 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  w:  '<svg viewBox="0 0 14 12" aria-hidden="true"><path d="M13 6H2M6 2 2 6l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
};
const html = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (i < vals.length ? vals[i] ?? "" : ""), "");
const make = (markup) => { const t = document.createElement("template"); t.innerHTML = markup.trim(); return t.content.firstElementChild; };
const plusLink = (label, attrs = "", cls = "") => {
  const txt = String(label).replace(/^\+\s*/, "");
  return `<button class="plus-link ${cls}" ${attrs}><span class="p">+</span><span>${txt}</span></button>`;
};
const linkAttrs = (url) => url ? `href="${url}" target="_blank" rel="noopener"` : `href="#" data-empty-link`;


/* =====================================================================
   02  IMAGES — <img data-img="NAME"> tries NAME.png → .jpg → .jpeg
   ===================================================================== */
function img(name, cls = "", alt = "") {
  return name ? `<img data-img="${name}" class="${cls}" alt="${alt}" decoding="async">` : "";
}
function hydrateImages(root = document) {
  $$("img[data-img]", root).forEach(el => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const base = el.dataset.img.startsWith("Source/") ? el.dataset.img : "Source/" + el.dataset.img;
    const exts = /\.(png|jpe?g|gif|webp|svg)$/i.test(base) ? [""] : [".png", ".jpg", ".jpeg"];
    let i = 0;
    const next = () => {
      if (i >= exts.length) { el.classList.add("img-missing"); el.onerror = null; el.closest("[data-ph]")?.classList.add("is-missing"); return; }
      el.src = encodeURI(base + exts[i++]);
    };
    el.onerror = next;
    el.addEventListener("load", () => { el.classList.remove("img-missing"); el.closest("[data-ph]")?.classList.remove("is-missing"); Engine.requestLayout(); });
    next();
  });
}


/* =====================================================================
   03  HEADER & MENU
   ===================================================================== */
function buildMenu() {
  const menu = make(html`
    <nav class="menu" aria-hidden="true">
      <button class="menu-close" aria-label="Close menu">+</button>
      <ul class="menu-list">${MENU.map(m => `<li><a href="${m.href}">${m.label}</a></li>`).join("")}</ul>
      <p class="menu-foot">${SITE.copyright}</p>
    </nav>`);
  document.body.appendChild(menu);
  const open = () => { menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); };
  const close = () => { menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); };
  $$(".hdr-burger, .side-menu").forEach(b => b.addEventListener("click", open));
  $(".menu-close", menu).addEventListener("click", close);
  $$("a", menu).forEach(a => a.addEventListener("click", e => {
    const [file, hash] = a.getAttribute("href").split("#");
    if (page === "main" && file === "index.html" && hash) {   // same page → smooth scroll
      e.preventDefault(); close(); scrollToId(hash);
    } else close();
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // logo always goes home
  $$(".hdr-logo").forEach(l => l.addEventListener("click", e => {
    if (page === "main") { e.preventDefault(); scrollToId("home"); }
  }));
}
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === "home" ? 0 : el.getBoundingClientRect().top + scrollY + 2;
  window.scrollTo({ top: y, behavior: REDUCED ? "auto" : "smooth" });
}
// empty links (LinkedIn / YouTube not filled yet) do nothing
document.addEventListener("click", e => {
  if (e.target.closest("[data-empty-link]")) e.preventDefault();
  const s = e.target.closest("[data-scroll]");
  if (s) { e.preventDefault(); scrollToId(s.dataset.scroll); }
});


/* =====================================================================
   04  SCROLL ENGINE
   ---------------------------------------------------------------------
   <section class="pin" data-steps="N">  → pinned for N steps (desktop).
   Inside:  data-step="k"  → gets .is-on from step k onward
            data-only="k"  → gets .is-on only at step k
   Elsewhere / mobile: elements get .is-on when they scroll into view.
   ===================================================================== */
const Engine = {
  pins: [], flowEls: [], frameHooks: [], layoutHooks: [], lastY: -1, needLayout: true,
  stepLen() { return window.innerHeight * 0.72; },
  isPinned(sec) { return isDesk() || sec.hasAttribute("data-pin-mobile"); },

  init() {
    this.pins = $$(".pin").map(sec => ({
      sec, stepsDesk: +sec.dataset.steps || 0, steps: +sec.dataset.steps || 0, step: null, t: -9, top: 0,
      els: [], onStep: null, onFrame: null, stage: $(".stage", sec)
    }));
    addEventListener("resize", () => this.requestLayout());
    DESK.addEventListener?.("change", () => this.requestLayout());
    if (document.fonts) document.fonts.ready.then(() => this.requestLayout());
    addEventListener("load", () => this.requestLayout());
    const loop = (time) => { this.frame(time); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  },
  get(sec) { return this.pins.find(p => p.sec === sec); },
  requestLayout() { this.needLayout = true; },

  layout() {
    const L = this.stepLen(), vh = innerHeight;
    this.pins.forEach(p => {
      p.pinned = this.isPinned(p.sec);
      p.steps = (!isDesk() && p.sec.dataset.stepsMobile !== undefined) ? +p.sec.dataset.stepsMobile : p.stepsDesk;
      p.coveredBy = null;
    });
    // cover transition (desktop/tablet): the next section slides over the still page
    this.pins.forEach((p, i) => {
      const prev = this.pins[i - 1];
      p.covers = isDesk() && p.pinned && !!prev && prev.pinned && p.sec.previousElementSibling === prev.sec;
      if (p.covers) prev.coveredBy = p;
    });
    this.pins.forEach(p => {
      p.sec.style.height = p.pinned ? (vh + p.steps * L + (p.coveredBy ? vh : 0)) + "px" : "";
      p.sec.style.marginTop = p.covers ? -vh + "px" : "";
      p.sec.classList.remove("is-covering");
      p.stage.style.setProperty("--draw", 0); p.stage.style.setProperty("--line", 0);
    });
    this.pins.forEach(p => {
      p.top = p.sec.getBoundingClientRect().top + scrollY; p.step = null;
      p.els = $$("[data-step],[data-only]", p.sec);
    });
    this.flowEls = $$("[data-step],[data-only],[data-reveal]").filter(el => {
      const p = this.pins.find(q => q.sec.contains(el));
      return !p || !p.pinned;
    });
    this.layoutHooks.forEach(fn => fn());
    this.needLayout = false;
    this.lastY = -1;
  },

  frame(time) {
    if (this.needLayout) this.layout();
    const y = scrollY, vh = innerHeight, L = this.stepLen();
    const moved = y !== this.lastY;
    this.lastY = y;

    this.pins.forEach(p => {
      p.t = (y - p.top) / L;
      if (!p.pinned) return;
      const step = clamp(Math.floor(p.t + 0.3), -1, p.steps);
      if (step !== p.step) {
        p.step = step;
        p.sec.dataset.stepNow = step;
        p.els.forEach(el => {
          if (el.dataset.step !== undefined) el.classList.toggle("is-on", step >= +el.dataset.step);
          else el.classList.toggle("is-on", step === +el.dataset.only);
        });
        p.onStep && p.onStep(step);
      }
    });

    if (moved) this.flowEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) el.classList.add("is-on");
      else if (r.top > vh) el.classList.remove("is-on");
    });

    // cover transition: the page underneath stays as it is; the rising page carries a navy line
    // on its top edge that draws left → right, rides up with it and fades as it arrives under the header
    this.pins.forEach(p => {
      if (!p.covers) return;
      p.sec.classList.toggle("is-covering", p.t < -0.001);
      const v = clamp((vh - p.sec.getBoundingClientRect().top) / vh);
      p.stage.style.setProperty("--draw", clamp(v / 0.3).toFixed(3));
      p.stage.style.setProperty("--line", (v > 0 ? 1 - clamp((v - 0.85) / 0.15) : 0).toFixed(3));
    });

    this.pins.forEach(p => p.onFrame && p.onFrame(p.t, time, p));
    this.frameHooks.forEach(fn => fn(time, moved));
  },

  // jump to a step of a pinned section (or to the element on mobile)
  goToStep(sec, k, el) {
    const p = this.get(sec);
    let top;
    if (p && p.pinned) top = p.top + (k + 0.12) * this.stepLen();
    else top = (el || sec).getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64) - 10;
    window.scrollTo({ top, behavior: REDUCED ? "auto" : "smooth" });
  }
};


/* =====================================================================
   05  FLYING TITLES
   ---------------------------------------------------------------------
   <h2 class="sec-title" data-title="SOLUTIONS"> inside a section:
   a copy flies from the centre (big, gray) into the header (navy).
   ===================================================================== */
const GRAY = [171, 171, 171], NAVY = [0, 45, 85];
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(" ")})`;
const GRAY_A = a => `rgb(171 171 171 / ${a.toFixed(3)})`;
const Flyers = {
  list: [],
  init() {
    $$(".sec-title[data-title]").forEach(slot => {
      const el = make(`<div class="flyer flyer-title" aria-hidden="true"><span class="plus">+&nbsp;</span>${slot.dataset.title}</div>`);
      document.body.appendChild(el);
      slot.innerHTML = `+&nbsp;${slot.dataset.title}`;
      const sec = slot.closest(".pin, section");
      this.list.push({ slot, el, sec, plus: $(".plus", el) });
    });
    Engine.layoutHooks.push(() => this.measure());
    Engine.frameHooks.push(() => this.update());
  },
  measure() {
    this.list.forEach(f => {
      f.w = f.el.offsetWidth; f.h = f.el.offsetHeight;
      f.S = parseFloat(getComputedStyle(f.slot).fontSize) / parseFloat(getComputedStyle(f.el).fontSize);
      f.pin = Engine.get(f.sec);
      const r = f.slot.getBoundingClientRect();
      f.y0 = Math.min(innerHeight * 0.3, r.top + scrollY + r.height / 2);
    });
  },
  update() {
    const anchor = $(".hdr-anchor");
    if (!anchor || !this.list.length) return;
    const a = anchor.getBoundingClientRect(), vh = innerHeight;
    this.list.forEach((f, i) => {
      const r = f.slot.getBoundingClientRect();
      let p;
      if (f.slot.hasAttribute("data-docked")) p = 1;   // already in the header (project page)
      else if (f.pin && f.pin.pinned) p = clamp(f.pin.t / 0.6);
      else p = clamp((f.y0 - (r.top + r.height / 2)) / (vh * 0.2));
      const e = ease(p);
      const x = lerp(r.left, a.left - f.w, e);
      const y = lerp(r.top, a.top + a.height / 2 - f.h / 2, e);
      const s = lerp(f.S, 1, e);
      let o = 1;
      const next = this.list[i + 1];
      if (next) o = clamp((next.sec.getBoundingClientRect().top - vh * 0.15) / (vh * 0.55));
      if (r.top > vh && e === 0) o = 0;
      // 2D transform on whole pixels, no GPU layer: the text is redrawn sharp in every frame
      f.el.style.transform = `translate(${snap(x)}px, ${snap(y)}px) scale(${s})`;
      f.el.style.color = mix(GRAY, NAVY, e).replace(")", ` / ${o.toFixed(3)})`);   // colour fades keep the text sharp
      f.plus.style.color = GRAY_A(o * (1 - e));
    });
  }
};


/* =====================================================================
   06  POP-UP CARDS — any element with data-card="id" opens CARDS[id]
   ===================================================================== */
const Cards = {
  init() {
    this.layer = make(html`
      <div class="card-layer" aria-hidden="true">
        <div class="card-backdrop"></div>
        <article class="card" role="dialog" aria-modal="true">
          <button class="card-close" aria-label="Close">+</button>
          <figure class="card-media"><img alt=""><figcaption></figcaption><div class="card-dots"></div></figure>
          <div class="card-body"><h3></h3><p></p><h4></h4><ul></ul><div class="card-link"></div></div>
        </article>
      </div>`);
    document.body.appendChild(this.layer);
    $(".card-backdrop", this.layer).addEventListener("click", () => this.close());
    $(".card-close", this.layer).addEventListener("click", () => this.close());
    document.addEventListener("keydown", e => e.key === "Escape" && this.close());
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-card]");
      if (t) { e.preventDefault(); this.open(t.dataset.card); }
    });
  },
  open(id) {
    const c = (typeof CARDS !== "undefined" && CARDS[id]) || { title: "" };
    const L = this.layer, card = $(".card", L), media = $(".card-media", L);
    const images = (c.images || []).filter(Boolean);
    card.className = "card " + (images.length ? "card--media" : "card--text");
    media.hidden = !images.length;
    $("figcaption", media).innerHTML = c.caption || "";
    $("figcaption", media).hidden = !c.caption;
    const im = $("img", media), dots = $(".card-dots", media);
    const show = (k) => {
      im.removeAttribute("data-done"); im.dataset.img = images[k]; hydrateImages(media);
      $$("button", dots).forEach((b, j) => b.classList.toggle("is-on", j === k));
    };
    dots.innerHTML = images.length > 1 ? images.map((_, k) => `<button aria-label="Image ${k + 1}"></button>`).join("") : "";
    $$("button", dots).forEach((b, k) => b.addEventListener("click", () => show(k)));
    if (images.length) show(0);

    const body = $(".card-body", L);
    $("h3", body).innerHTML = c.title || "";
    const hasAny = c.text || (c.list && c.list.length) || images.length;
    $("p", body).innerHTML = c.text || (hasAny ? "" : '<span class="card-empty">Content coming soon.</span>');
    $("p", body).hidden = !$("p", body).innerHTML;
    $("h4", body).innerHTML = (c.list && c.list.length) ? (c.listTitle || "") : "";
    $("h4", body).hidden = !$("h4", body).innerHTML;
    $("ul", body).innerHTML = (c.list || []).map(li => `<li>${li}</li>`).join("");
    $("ul", body).hidden = !(c.list && c.list.length);
    $(".card-link", body).innerHTML = c.link ? `<a class="pill pill--navy" ${linkAttrs(c.link.url)}>${c.link.label}</a>` : "";
    if (card.classList.contains("card--text")) $$(".pill", body).forEach(p => p.classList.replace("pill--navy", "pill--ghost"));

    L.classList.add("is-open"); L.setAttribute("aria-hidden", "false");
    setTimeout(() => $(".card-close", L).focus({ preventScroll: true }), 60);
  },
  close() { this.layer.classList.remove("is-open"); this.layer.setAttribute("aria-hidden", "true"); }
};


/* =====================================================================
   10  MAIN PAGE
   ===================================================================== */
function initMain() {
  /* ---- 10.1 hero: name + buttons fly into the header ---- */
  const name = make(`<a class="flyer flyer-name" href="#home" aria-label="${SITE.name}"><span class="fp">${SITE.name}</span></a>`);
  const ctaMarkup = `<div class="cta"><a class="btn-cv" href="${SITE.cv}" download>CV${ICON.se}</a><a class="pill" href="storyteller.html" target="_blank" rel="noopener">STORYTELLER</a></div>`;
  const cta = make(`<div class="flyer flyer-cta">${ctaMarkup}</div>`);
  $(".hdr-slot-cta").innerHTML = ctaMarkup;
  document.body.append(name, cta);
  name.addEventListener("click", e => { e.preventDefault(); scrollToId("home"); });
  // when the entrance (focus pull) ends, release its GPU layer so the text stays sharp
  $(".fp", name).addEventListener("animationend", ev => { ev.target.style.animation = "none"; ev.target.style.opacity = "1"; });

  const solutions = $("#solutions");
  let nm = {}, cm = {};
  Engine.layoutHooks.push(() => {
    nm = { w: name.offsetWidth, h: name.offsetHeight };
    cm = { w: cta.offsetWidth, h: cta.offsetHeight };
  });
  Engine.frameHooks.push(() => {
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const pad = parseFloat(getComputedStyle($(".hdr")).paddingLeft);
    const e = ease(clamp(scrollY / (vh * 0.7)));
    const ns = $(".hdr-slot-name").getBoundingClientRect();
    const S0 = (vw - pad * 2) / nm.w;
    // 2D transform on whole pixels, no GPU layer: sharp at every moment, no switch when it lands
    name.style.transform = `translate(${snap(lerp(pad, ns.left, e))}px, ${snap(lerp(vh * 0.055, ns.top, e))}px) scale(${lerp(S0, 1, e)})`;
    const cs = $(".hdr-slot-cta").getBoundingClientRect();
    cta.style.transform = `translate(${snap(lerp(vw - pad - cm.w, cs.left, e))}px, ${snap(lerp(vh * 0.9 - cm.h, cs.top, e))}px)`;

    const nav = solutions.getBoundingClientRect().top < vh * 0.55;
    document.body.classList.toggle("hdr-nav", nav);
    document.body.classList.toggle("hdr-intro", !nav);
    document.body.classList.toggle("show-side-menu", !nav && scrollY > vh * 0.6);
  });

  /* ---- 10.2 solutions ---- */
  initSolutions();
  /* ---- 10.3 key projects ---- */
  initKeyProjects();
  /* ---- 10.4 contacts ---- */
  initContacts();
}

/* ---------- 10.2 SOLUTIONS : floating network ---------- */
function initSolutions() {
  const sec = $("#solutions"), stage = $(".stage", sec);
  const net = $(".net", sec), svg = $(".net-lines", sec), core = $(".net-core", sec);
  const panels = $(".sol-panels", sec);

  // panels
  panels.innerHTML = SOLUTIONS.map((s, i) => html`
    <article class="sol-panel rv" id="solution-${i + 1}" data-only="${4 + i}">
      <h3>+ ${s.label}</h3>
      <p class="sol-intro">${s.intro}</p>
      <div class="tags">${s.tools.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="sol-pr">
        <p><b>Problem:</b> ${s.problem}</p>
        <p><b>Result:</b> ${s.result}</p>
      </div>
    </article>`).join("");

  // nodes
  const OVER = [ // position relative to the core (fraction of stage w / h) + label placement
    { x: -0.065, y:  0.20, lab: "translate(-50%, 12px)" },
    { x: -0.135, y: -0.07, lab: "translate(calc(-100% + 14px), -26px)" },
    { x:  0.115, y: -0.14, lab: "translate(-14px, -26px)" },
    { x:  0.125, y:  0.10, lab: "translate(-10px, 10px)" }
  ];
  const OVER_M = [ { x: -0.18, y: 0.30 }, { x: -0.30, y: -0.14 }, { x: 0.22, y: -0.30 }, { x: 0.28, y: 0.16 } ];
  const nodes = SOLUTIONS.map((s, i) => {
    const n = make(`<div class="net-node"><i></i><button>+ ${s.label}</button></div>`);
    net.appendChild(n);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    svg.appendChild(line);
    $("button", n).addEventListener("click", () => Engine.goToStep(sec, 4 + i, $(`#solution-${i + 1}`)));
    return { n, line, btn: $("button", n), x: 0, y: 0, ph: Math.random() * 6.28, sp: 0.7 + Math.random() * 0.6 };
  });
  core.addEventListener("click", () => Engine.goToStep(sec, 3));

  // ambient floating dots
  const cv = $(".dots-canvas", sec), ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, dots = [];
  const sizeCanvas = () => {
    const r = stage.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr;
    const count = Math.round(clamp(W * H / 26000, 18, 60));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2.2,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, a: .12 + Math.random() * .4
    }));
  };
  Engine.layoutHooks.push(sizeCanvas);

  const pin = () => Engine.get(sec);
  let amp = 0, speed = 1, cx = 0, cy = 0;
  pin().onStep = (step) => {
    sec.classList.toggle("net-core-on", step >= 2);
    sec.classList.toggle("net-open", step >= 3);
  };
  pin().onFrame = (t, time) => {
    const r = stage.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const desk = pin().pinned, step = pin().step ?? -1;
    const nb = net.getBoundingClientRect();
    const w = nb.width, h = nb.height;
    const detail = desk && step >= 4, active = detail ? step - 4 : -1;

    // targets
    const tcx = detail ? 0.625 * w : 0.5 * w, tcy = detail ? 0.565 * h : (desk ? 0.53 : 0.5) * h;
    const k = REDUCED ? 1 : 0.07;
    cx = cx ? lerp(cx, tcx, k) : tcx; cy = cy ? lerp(cy, tcy, k) : tcy;
    amp = lerp(amp, (detail ? 0.006 : 0.03) * Math.min(w, h), 0.05);
    speed = lerp(speed, detail ? 0.3 : 1, 0.05);
    core.style.transform = `translate(${cx}px, ${cy}px)`;

    nodes.forEach((nd, i) => {
      let tx, ty;
      if (detail) { tx = 0.765 * w; ty = (0.43 + i * 0.09) * h; }
      else if (desk) { tx = tcx + OVER[i].x * w; ty = tcy + OVER[i].y * h; }
      else { tx = tcx + OVER_M[i].x * w; ty = tcy + OVER_M[i].y * h; }
      nd.x = nd.x ? lerp(nd.x, tx, k) : tx; nd.y = nd.y ? lerp(nd.y, ty, k) : ty;
      const ft = REDUCED ? 0 : time * 0.0006 * nd.sp;
      const fx = nd.x + Math.sin(ft + nd.ph) * amp, fy = nd.y + Math.cos(ft * 0.83 + nd.ph * 1.7) * amp;
      nd.n.style.transform = `translate(${fx}px, ${fy}px)`;
      nd.btn.style.transform = detail ? "translate(-8px, -26px)"
        : desk ? OVER[i].lab
        : (OVER_M[i].x > 0 ? "translate(calc(-100% + 8px), -26px)" : "translate(-8px, -26px)");
      nd.n.classList.toggle("is-on", i === active);
      nd.line.setAttribute("x1", cx); nd.line.setAttribute("y1", cy);
      nd.line.setAttribute("x2", fx); nd.line.setAttribute("y2", fy);
      nd.line.classList.toggle("is-on", i === active);
    });

    // dots
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      if (!REDUCED) { d.x += d.vx * speed; d.y += d.vy * speed; }
      if (d.x < -5) d.x = W + 5; if (d.x > W + 5) d.x = -5;
      if (d.y < -5) d.y = H + 5; if (d.y > H + 5) d.y = -5;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283);
      ctx.fillStyle = `rgba(0,45,85,${d.a})`; ctx.fill();
    });
  };
}

/* ---------- 10.3 KEY PROJECTS ---------- */
function initKeyProjects() {
  const sec = $("#key-projects"), wrap = $(".kp-wrap", sec), dots = $(".kp-dots", sec);
  sec.dataset.steps = PROJECTS.length;
  wrap.innerHTML = PROJECTS.map((p, i) => html`
    <article class="kp" data-step="${i + 1}" style="z-index:${i + 1}">
      <div class="kp-embed" data-embed="${p.embed || ""}"></div>
      <div class="kp-card">
        <h3 class="kp-title">${p.id} | ${p.title}</h3>
        <p class="kp-tools">${p.tools}</p>
        <p><b>Challenge:</b> ${p.challenge}</p>
        <p><b>Solution:</b> ${p.solution}</p>
        <a class="plus-link" href="project.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener"><span class="p">+</span><span>See the project</span></a>
      </div>
    </article>`).join("");
  dots.innerHTML = PROJECTS.map((p, i) => `<button aria-label="Project ${p.id}"></button>`).join("");
  $$("button", dots).forEach((b, i) => b.addEventListener("click", () => Engine.goToStep(sec, i + 1)));
  loadEmbeds(sec);
  const p = Engine.get(sec); p.stepsDesk = PROJECTS.length;
  p.onStep = (step) => $$("button", dots).forEach((b, i) => b.classList.toggle("is-on", i === clamp(step - 1, 0, PROJECTS.length - 1)));
}
function loadEmbeds(root) {
  $$("[data-embed]", root).forEach(box => {
    const src = box.dataset.embed;
    if (!src || location.protocol === "file:") return;
    fetch(src, { method: "HEAD" }).then(r => {
      if (r.ok) box.innerHTML = `<iframe src="${src}" title="Project preview"></iframe>`;
    }).catch(() => {});
  });
}

/* ---------- 10.4 CONTACTS ---------- */
function initContacts() {
  $(".ct-pages").innerHTML = MENU.map(m => `<li><a href="${m.href}">${m.label}</a></li>`).join("");
  $$(".ct-pages a").forEach(a => a.addEventListener("click", e => { e.preventDefault(); scrollToId(a.getAttribute("href").split("#")[1]); }));
  $(".ct-contacts").innerHTML = html`
    <li>${SITE.location}</li>
    <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
    ${SITE.phone ? `<li><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></li>` : ""}
    <li><a ${linkAttrs(SITE.linkedin)}>LinkedIn${ICON.ne}</a></li>
    <li><a ${linkAttrs(SITE.youtube)}>YouTube${ICON.ne}</a></li>`;
  $(".ct-cta").innerHTML = `<a class="pill pill--navy" href="storyteller.html" target="_blank" rel="noopener">STORYTELLER</a><a class="btn-cv" href="${SITE.cv}" download>CV${ICON.se}</a>`;
  $(".ct-copy").textContent = SITE.copyright;
  $(".ct-top").addEventListener("click", () => scrollToId("home"));
}


/* =====================================================================
   20  CERTIFICATES PAGE
   ===================================================================== */
function initCertificates() {
  const sec = $("#certificates"), track = $(".cert-track", sec), dots = $(".cert-dots", sec);
  const N = CERTIFICATES.length, pad = n => String(n).padStart(2, "0");
  sec.dataset.steps = N;
  track.innerHTML = CERTIFICATES.map((c, i) => html`
    <article class="cert rv-x" style="z-index:${i + 1}" data-i="${i}">
      <div class="cert-img" data-ph="${c.image}">${img(c.image, "", c.title)}</div>
      <div class="cert-card">
        <p class="cert-count">Certificate ${pad(i + 1)}/${pad(N)}</p>
        <h2 class="cert-title">${pad(i + 1)} | ${c.title}</h2>
        <p class="cert-text">${c.text}</p>
        <div class="cert-rows">
          <div><span>Course hour:</span><span>${c.hours}</span></div>
          <div><span>Issued by:</span><span>${c.issuer}</span></div>
          <div><span>Year:</span><span>${c.year}</span></div>
        </div>
      </div>
    </article>`).join("");
  dots.innerHTML = CERTIFICATES.map((_, i) => `<button aria-label="Certificate ${i + 1}"></button>`).join("");
  const certs = $$(".cert", track), btns = $$("button", dots);
  const setActive = (a) => {
    certs.forEach((c, i) => c.classList.toggle("is-on", i <= a));
    btns.forEach((b, i) => b.classList.toggle("is-on", i === a));
  };
  btns.forEach((b, i) => b.addEventListener("click", () => {
    if (isDesk()) Engine.goToStep(sec, i + 1);
    else track.scrollTo({ left: certs[i].offsetLeft - track.offsetLeft - 20, behavior: "smooth" });
  }));
  const p = Engine.get(sec); p.stepsDesk = N;
  p.onStep = (step) => { if (isDesk()) setActive(step - 1); };
  // mobile: swipe carousel
  const io = new IntersectionObserver(entries => {
    if (isDesk()) return;
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-on"); btns.forEach((b, i) => b.classList.toggle("is-on", i === +en.target.dataset.i)); } });
  }, { root: track, threshold: 0.6 });
  certs.forEach(c => io.observe(c));
  Engine.layoutHooks.push(() => { if (!isDesk()) { certs.forEach(c => c.getBoundingClientRect().left < innerWidth && c.classList.add("is-on")); } });
}


/* =====================================================================
   30  STORYTELLER PAGE
   ---------------------------------------------------------------------
   30.1  build: intro, chapter list, chapters, chapter bar
   30.2  chapters I–III: scattered icons → focus (left) + rail (right)
   30.3  media box (opens only on "+ See …")
   30.4  chapter IV: gallery (grid / list) with descriptions
   30.5  chapter bar, jumps, chapter list
   ===================================================================== */
const ROMAN = ["I", "II", "III", "IV", "V"];
const ST = { media: [], chapters: [] };            // runtime registry
const mediaSrc = s => /^(https?:|Source\/)/.test(s) ? s : "Source/" + s;
const mediaKind = s => /youtu\.?be/i.test(s) ? "youtube" : /\.html?([?#]|$)/i.test(s) ? "html"
  : /\.(mp4|webm|mov)([?#]|$)/i.test(s) ? "video" : "image";
const ytEmbed = u => { const m = u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/); return m ? `https://www.youtube.com/embed/${m[1]}` : u; };
const seeBtn = (see, ci, k) => {
  if (!see) return "";
  const list = (see.media || []).map(m => typeof m === "string" ? { src: m } : m);
  if (see.text) list.unshift({ title: see.title, text: see.text });   // text card (no image) shown first
  ST.media.push({ ci, k, list });
  return plusLink(see.label, `data-see="${ST.media.length - 1}"`);
};

/* workshop "+ See": the image and the description open right under the link, pushing the next one down */
const checkMore = see => {
  if (!see) return "";
  const pics = (see.media || []).map(m => typeof m === "string" ? m : m.src);
  return plusLink(see.label, "data-more") +
    `<div class="st-more"><div>${pics.map(s => img(s, "st-more-img", "")).join("")}${see.text ? `<p>${see.text}</p>` : ""}</div></div>`;
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-more]"); if (!b) return;
  e.preventDefault();
  const li = b.closest("li"), open = !li.classList.contains("is-open");
  $$(".st-checks li.is-open", li.parentNode).forEach(x => x.classList.remove("is-open"));   // one at a time
  li.classList.toggle("is-open", open);
});

/* ---------- 30.1 BUILD ---------- */
function stItemText(it, ci, k) {
  return html`
    ${it.year ? `<p class="st-year">${it.year}</p>` : ""}
    ${it.title ? `<p class="st-title" data-mt>${it.title}</p>` : ""}
    ${it.heading ? `<p class="st-heading">${it.heading}</p>` : ""}
    ${it.text ? `<p class="st-text" data-mx>${it.text}</p>` : ""}
    ${it.small ? `<p class="st-small">${it.small}</p>` : ""}
    ${it.lines ? `<ul class="st-lines">${it.lines.map(l => `<li>${l}</li>`).join("")}</ul>` : ""}
    ${it.checks ? `<ul class="st-checks">${it.checks.map(c => html`
      <li>${img("storyteller/ch3-checkmark.png", "st-check", "done")}
        <div><p><b>${c.title}</b></p><p>${c.text || ""}</p>${checkMore(c.see)}</div></li>`).join("")}</ul>` : ""}
    ${it.grade ? `<p class="st-grade"><b>${it.grade.score}</b>/${it.grade.of}${img("storyteller/ch3-grade-icon.png", "", "")}</p>` : ""}
    ${it.see ? seeBtn(it.see, ci, k) : ""}
    ${it.link ? `<a class="st-ext" ${linkAttrs(it.link.url)} aria-label="Open">${ICON.ne}</a>` : ""}`;
}
function stIcon(it) {
  if (it.label) {
    const geo = it.motion === "geometry"
      ? `<svg class="st-geo" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46" pathLength="1"/><polygon points="0,-46 39.8,23 -39.8,23" pathLength="1"/></svg>` : "";
    return `<span class="st-ico-in st-label">${geo}<span>${it.label}</span></span>`;
  }
  return `<span class="st-ico-in${it.round ? " st-round" : ""}">${img(it.icon, "", "")}</span>`;
}
function stChapterHTML(c, ci) {
  if (c.type === "today") return html`
    <section class="pin chs chs--today" id="chapter-${ci + 1}" data-steps="3" data-ch="${ci}">
      <div class="stage">
        <div class="st-today">
          <div class="rv" data-step="1"><p>${c.lead}</p><p>${c.sub}</p></div>
          <p class="st-today-big rv" data-step="2">${c.big}</p>
          <div class="rv" data-step="3"><p class="st-today-close">${c.closing}</p>
            <div class="st-today-row">
              <a class="btn-cv" href="${SITE.cv}" download>CV${ICON.se}</a>
              <a class="pill pill--navy" href="index.html#key-projects">KEY PROJECTS</a>
              <a class="pill pill--navy" href="index.html#contacts">CONTACTS</a>
            </div></div>
        </div>
      </div>
    </section>`;

  if (c.type === "work") {
    let n = 0;
    const items = c.gallery.map((g, gi) => {
      if (g.quote) return `<div class="chw-item chw-item--quote" data-g="${gi}"><p class="chw-quote">${g.quote}</p></div>`;
      n++;
      return html`
        <div class="chw-item" data-g="${gi}" data-n="${n}">
          <figure class="chw-tile">
            <div class="chw-img">${img(g.image, "", g.project)}</div>
            <figcaption>
              <p class="chw-name">${g.project} ${g.year}</p>
              <p class="chw-firm">${g.firm}</p>
              <button class="chw-arrow" aria-label="Show the description" aria-expanded="false">${ICON.ne}</button>
            </figcaption>
          </figure>
          <div class="chw-desc">
            <p class="chw-role"><b>${g.role || ""}</b></p>
            ${g.text ? `<p>${g.text}</p>` : ""}
            ${g.list && g.list.length ? `<p class="chw-lt"><b>${g.listTitle || ""}</b></p><ul>${g.list.map(l => `<li>${l}</li>`).join("")}</ul>` : ""}
            ${g.more && g.more.length ? `<div class="chw-more">${g.more.map(m => img(m, "", g.project)).join("")}</div>` : ""}
          </div>
        </div>`;
    }).join("");
    const rows = c.gallery.filter(g => !g.quote).map((g, k) => html`
      <button class="chw-row" data-n="${k + 1}"><span>${String(k + 1).padStart(2, "0")}</span><span>${g.project}</span><span>${g.year}</span><span>${g.firm}</span><span>${g.role}</span></button>`).join("");
    return html`
      <section class="pin chs chs--work" id="chapter-${ci + 1}" data-steps="1" data-ch="${ci}">
        <div class="stage">
          <div class="chs-top"><p class="chs-sub">${c.subtitle || ""}</p><button class="chw-latest">Go to the latest project</button></div>
          <div class="chw-view"><div class="chw-track">
            <div class="chw-grid">${items}</div>
            <div class="chw-list" hidden>
              <div class="chw-row chw-head"><span>No.</span><span>Project</span><span>Year</span><span>Firm</span><span>Responsibility</span></div>
              ${rows}
            </div>
          </div></div>
        </div>
      </section>`;
  }

  const items = c.items.map((it, k) => html`
    <div class="chs-item" data-k="${k}">
      <button class="chs-icon m-${it.motion || "float"}${it.label ? " is-label" : ""}" data-k="${k}" aria-label="${(it.label || it.title || it.heading || "").replace(/<[^>]+>/g, "")}">${stIcon(it)}</button>
      <div class="chs-text" data-k="${k}" data-reveal>${stItemText(it, ci, k)}</div>
    </div>`).join("");
  return html`
    <section class="pin chs" id="chapter-${ci + 1}" data-steps="${c.items.length}" data-ch="${ci}">
      <div class="stage">
        <div class="chs-top"><p class="chs-sub">${c.subtitle || ""}</p></div>
        <div class="chs-field">
          ${items}
          <div class="chs-media" aria-hidden="true">
            <div class="chs-media-box"><div class="chs-media-view"></div>
              <button class="chs-media-close" aria-label="Close">+</button></div>
            <div class="chs-media-nav"><span class="chs-media-count"></span>
              <button class="chs-prev" aria-label="Previous">${ICON.w}</button><button class="chs-next" aria-label="Next">${ICON.e}</button></div>
          </div>
          ${c.end ? `<p class="chs-end"><span>${c.end.text}</span>${plusLink(c.end.goto, `data-goto="${ci + 1}"`, "chs-goto")}</p>` : ""}
        </div>
      </div>
    </section>`;
}

function initStory() {
  const main = $("#story"), chapters = STORY.chapters;
  let out = html`
    <section class="pin st-intro" id="story-intro" data-steps="1" data-pin-mobile>
      <div class="stage">
        <h2 class="sec-title" data-title="${STORY.intro.title}"></h2>
        <div class="st-intro-panel" data-step="1">
          <h1>${STORY.intro.title}</h1>
          <p>${STORY.intro.text}</p>
        </div>
      </div>
    </section>
    <section class="pin st-list" id="chapters" data-steps="${chapters.length + 1}" data-pin-mobile>
      <div class="stage">
        <nav class="st-chapters" aria-label="Chapters">${chapters.map((c, i) =>
          `<button data-step="${i + 1}" data-goto="${i}"><span class="p">+</span> ${c.title}</button>`).join("")}</nav>
        <p class="st-hint" data-step="${chapters.length + 1}">Choose a chapter — or keep scrolling.</p>
      </div>
    </section>`;
  chapters.forEach((c, ci) => { out += stChapterHTML(c, ci); });
  main.innerHTML = out;

  // chapter bar (fixed under the header): tabs + progress line + Grid / list
  const bar = make(html`
    <div class="stb">
      <nav class="stb-tabs">${chapters.map((c, i) => html`
        <button class="stb-tab" data-goto="${i}"><span class="n"><span class="w">CHAPTER </span>${c.roman || ROMAN[i]}</span><span class="t">+ ${c.title}</span></button>`).join("")}</nav>
      <div class="stb-tools"><button data-view="grid" class="is-on">Grid</button><button data-view="list">list</button></div>
      <span class="stb-line"><i></i></span>
    </div>`);
  document.body.appendChild(bar);
}

/* ---------- 30.2 CHAPTERS I–III ---------- */
function initStoryChapter(c, ci) {
  const sec = $(`#chapter-${ci + 1}`), p = Engine.get(sec), field = $(".chs-field", sec);
  const icons = $$(".chs-icon", sec), texts = $$(".chs-text", sec), end = $(".chs-end", sec);
  const its = c.items.map((it, k) => ({ it, el: icons[k], tx: texts[k], w0: 0, h0: 0 }));
  let F = { w: 1, h: 1 }, state = -2;

  const place = (o, x, y, s) => {
    if (o.it.label) {   // word icons: position + font size, so the words are never a scaled layer (stay sharp)
      o.el.style.left = snap(x) + "px"; o.el.style.top = snap(y) + "px";
      $(".st-label", o.el).style.fontSize = `calc(var(--fs-3) * ${s})`;
    } else o.el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };
  const render = (step) => {
    if (!isDesk()) return;
    const vw = innerWidth, active = step - 1, n = its.length;
    const railW = Math.max(70, vw * 0.07), focusTop = F.h * 0.08;
    const rail = its.filter((_, k) => k !== active);
    sec.classList.toggle("is-focus", active >= 0);
    its.forEach((o, k) => {
      const lab = !!o.it.label;
      o.el.classList.toggle("is-rail", active >= 0 && k !== active);
      o.el.classList.toggle("is-active", k === active);
      if (active < 0) {                                     // scattered
        place(o, o.it.at[0] / 100 * F.w - o.w0 / 2, o.it.at[1] / 100 * F.h - o.h0 / 2, 1);
      } else if (k === active) {                             // focus: left column
        const s = lab ? 1 : Math.min(o.w0 * 1.1, vw * 0.12) / o.w0;
        place(o, 0, focusTop, s);
        o.tx.style.top = (lab ? focusTop : focusTop + o.h0 * s + 18) + "px";
      } else {                                               // rail: right column
        const r = rail.indexOf(o), m = rail.length;
        const s = lab ? 0.8 : Math.min(o.w0, vw * 0.045) / o.w0;
        const cy = F.h * (0.04 + 0.92 * (r + 0.5) / m);
        place(o, F.w - railW / 2 - o.w0 * s / 2, cy - o.h0 * s / 2, s);
      }
    });
    texts.forEach((t, k) => t.classList.toggle("is-on", k === active));
    end && end.classList.toggle("is-on", active === n - 1);
  };
  const layout = () => {
    const vw = innerWidth;
    if (!isDesk()) {   // phones: simple vertical sequence
      its.forEach(o => { o.el.style.transform = o.el.style.left = o.el.style.top = ""; o.el.style.width = ""; o.tx.style.top = "";
        const l = $(".st-label", o.el); if (l) l.style.fontSize = ""; });
      return;
    }
    F = { w: field.clientWidth, h: field.clientHeight };
    its.forEach(o => {
      o.el.style.width = o.it.label ? "" : (o.it.size || 6) * vw / 100 + "px";
      o.w0 = o.el.offsetWidth; o.h0 = o.el.offsetHeight;
    });
    state = -2; render(p.step ?? 0);
  };
  Engine.layoutHooks.push(layout);
  p.onStep = (step) => {
    if (step === state) return;
    state = step; StMedia.close(); render(Math.max(0, step));
  };
  icons.forEach((b, k) => b.addEventListener("click", () => {
    if (isDesk()) Engine.goToStep(sec, k + 1);
  }));
  ST.chapters[ci] = { sec };
}

/* ---------- 30.3 MEDIA BOX ---------- */
const StMedia = {
  cur: null, idx: 0, orig: null,
  open(id, btn) {
    const m = ST.media[id]; if (!m) return;
    const sec = $(`#chapter-${m.ci + 1}`), box = $(".chs-media", sec);
    if (this.cur === m && box.classList.contains("is-open")) { this.close(); return; }
    this.close();
    this.cur = m; this.idx = 0; this.box = box; this.sec = sec;
    const tx = btn.closest(".chs-text");
    this.tx = tx; this.orig = tx ? { t: $("[data-mt]", tx)?.innerHTML, x: $("[data-mx]", tx)?.innerHTML } : null;
    if (!isDesk()) btn.closest(".chs-text").after(box);       // phones: open right under the text
    this.show();
    box.classList.add("is-open"); box.setAttribute("aria-hidden", "false");
    sec.classList.add("is-media");
  },
  show() {
    const m = this.cur, list = m.list, view = $(".chs-media-view", this.box);
    const e = list[this.idx];
    let inner = "";
    const tgt = this.tx && $("[data-mx]", this.tx);
    if (e && !e.src) {          // text only: written inside the box
      inner = `<div class="chs-media-text">${e.title ? `<p class="st-title">${e.title}</p>` : ""}<p>${e.text || ""}</p></div>`;
    } else if (e) {
      const src = mediaSrc(e.src), k = mediaKind(src);
      if (k === "image") inner = `<img src="${encodeURI(src)}" alt="">`;
      else if (k === "html") inner = `<iframe src="${src}" title="Media"></iframe>`;
      else if (k === "video") inner = `<video src="${encodeURI(src)}" controls playsinline></video>`;
      else inner = `<iframe src="${ytEmbed(e.src)}" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      if (e.text && !tgt) inner = `<div class="chs-media-card">${inner}<p>${e.text}</p></div>`;   // nowhere to write it: image + text together
      else if (this.tx && (e.title || e.text)) {   // the image's own title + description replace the whole text block
        if ($("[data-mt]", this.tx)) $("[data-mt]", this.tx).innerHTML = e.title || "";
        if (tgt) tgt.innerHTML = e.text || "";
        this.tx.classList.add("is-swapped");
      } else if (this.tx) this.tx.classList.remove("is-swapped");
    }
    view.innerHTML = inner;
    const many = list.length > 1;
    $(".chs-media-nav", this.box).classList.toggle("is-many", many);
    $(".chs-media-count", this.box).textContent = list.length ? `${this.idx + 1} / ${list.length}` : "";
  },
  step(d) { if (!this.cur || this.cur.list.length < 2) return; this.idx = (this.idx + d + this.cur.list.length) % this.cur.list.length; this.show(); },
  close() {
    if (!this.cur) return;
    const box = this.box;
    box.classList.remove("is-open"); box.setAttribute("aria-hidden", "true");
    this.sec.classList.remove("is-media");
    const v = $(".chs-media-view", box); setTimeout(() => { if (!box.classList.contains("is-open")) v.innerHTML = ""; }, 700);
    if (this.tx) this.tx.classList.remove("is-swapped");
    if (this.tx && this.orig) {
      if (this.orig.t !== undefined && $("[data-mt]", this.tx)) $("[data-mt]", this.tx).innerHTML = this.orig.t;
      if (this.orig.x !== undefined && $("[data-mx]", this.tx)) $("[data-mx]", this.tx).innerHTML = this.orig.x;
    }
    this.cur = null; this.tx = null; this.orig = null;
  },
  init() {
    document.addEventListener("click", e => {
      const s = e.target.closest("[data-see]");
      if (s) { e.preventDefault(); this.open(+s.dataset.see, s); return; }
      if (e.target.closest(".chs-media-close")) this.close();
      if (e.target.closest(".chs-prev")) this.step(-1);
      if (e.target.closest(".chs-next")) this.step(1);
    });
    document.addEventListener("keydown", e => {
      if (!this.cur) return;
      if (e.key === "Escape") this.close();
      if (e.key === "ArrowLeft") this.step(-1);
      if (e.key === "ArrowRight") this.step(1);
    });
  }
};

/* ---------- 30.4 CHAPTER IV : GALLERY ---------- */
function initStoryWork(c, ci) {
  const sec = $(`#chapter-${ci + 1}`), p = Engine.get(sec);
  const view = $(".chw-view", sec), track = $(".chw-track", sec), grid = $(".chw-grid", sec), list = $(".chw-list", sec);
  const items = $$(".chw-item", sec);
  const W = { CW: 1, VH: 1, H: 1, open: -1, off: 0, cur: 0, mode: "grid" };
  const SIZE = { L: 0.5, M: 0.38, S: 0.27, XS: 0.19 };

  const gridLayout = () => {
    if (!isDesk()) {   // phones: one column, in the normal flow
      $$(".chw-tile, .chw-desc, .chw-quote, .chw-img", grid).forEach(el => { el.style.cssText = ""; });
      grid.style.height = ""; return;
    }
    const CW = grid.clientWidth, gap = innerHeight * 0.09, D = CW * 0.36;
    const tileBox = (it, w) => {
      const t = $(".chw-tile", it), im = $(".chw-img img", it);
      const ar = im && im.naturalWidth ? im.naturalHeight / im.naturalWidth : 0.62;
      t.style.width = w + "px"; $(".chw-img", it).style.height = w * ar + "px";
      return { t, w, h: w * ar + $("figcaption", t).offsetHeight };   // target height, not the animating one
    };
    const put = (el, x, y) => { el.style.left = snap(x) + "px"; el.style.top = snap(y) + "px"; };   // paint-only move: text stays sharp
    // rows: a "left" followed by a "right" make one row; quotes and others are single rows
    const g = c.gallery, rows = [];
    for (let i = 0; i < g.length; i++) {
      if (!g[i].quote && g[i].side === "left" && g[i + 1] && !g[i + 1].quote && g[i + 1].side === "right") { rows.push([i, i + 1]); i++; }
      else rows.push([i]);
    }
    let y = 0;
    rows.forEach(r => {
      if (g[r[0]].quote) {
        const q = $(".chw-quote", items[r[0]]); q.style.width = CW * 0.56 + "px";
        put(q, CW * 0.22, y); y += q.offsetHeight + gap; return;
      }
      const boxes = r.map(i => ({ i, ...tileBox(items[i], (SIZE[g[i].size] || SIZE.M) * CW) }));
      const openHere = boxes.find(b => b.i === W.open);
      boxes.forEach(b => { const d = $(".chw-desc", items[b.i]); d.style.width = D + "px"; d.classList.toggle("is-on", b.i === W.open); });
      if (!openHere) {
        if (boxes.length === 2) {
          const [a, b] = boxes, dy = a.h * 0.28;
          put(a.t, 0, y); put(b.t, CW - b.w, y + dy);
          y += Math.max(a.h, dy + b.h) + gap;
        } else {
          const b = boxes[0], side = g[b.i].side;
          put(b.t, side === "right" ? CW - b.w : side === "center" ? (CW - b.w) / 2 : 0, y);
          y += b.h + gap;
        }
        return;
      }
      // description open: it takes the place beside the project; the neighbour moves down, a centred one moves left
      const o = openHere, other = boxes.find(b => b !== o), d = $(".chw-desc", items[o.i]);
      const side = g[o.i].side === "right" ? "right" : "left";
      const ox = side === "right" ? CW - o.w : 0, dx = side === "right" ? 0 : CW - D;
      put(o.t, ox, y); put(d, dx, y);
      let rowH = Math.max(o.h, d.offsetHeight);
      if (other) { y += rowH + gap * 0.6; put(other.t, other === boxes[1] ? CW - other.w : 0, y); rowH = other.h; }
      y += rowH + gap;
    });
    grid.style.height = y + "px";
  };
  const measure = () => {
    if (!isDesk()) { track.style.transform = ""; return; }
    W.VH = view.clientHeight;
    if (W.mode === "grid") gridLayout();
    W.H = (W.mode === "grid" ? grid : list).offsetHeight;
    const steps = Math.max(1, Math.ceil(Math.max(0, W.H - W.VH) / Engine.stepLen()) + 1);
    if (steps !== p.stepsDesk) { p.stepsDesk = steps; Engine.requestLayout(); }
  };
  Engine.layoutHooks.push(measure);
  p.onFrame = (t) => {
    if (!isDesk() || t < -1.2 || t > p.steps + 1.2) return;
    W.off = clamp(t * Engine.stepLen(), 0, Math.max(0, W.H - W.VH + innerHeight * 0.06));
    W.cur = REDUCED ? W.off : lerp(W.cur, W.off, 0.18);
    if (Math.abs(W.cur - W.off) < 0.3) W.cur = W.off;
    track.style.transform = `translate3d(0, ${-snap(W.cur)}px, 0)`;
  };

  // scroll the page so that an element of the gallery is near the top of the view
  const reveal = (el) => {
    if (!isDesk()) { el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); return; }
    const y = (parseFloat(el.style.top) || 0) - innerHeight * 0.04;   // tiles are placed with left/top (see put)
    window.scrollTo({ top: p.top + clamp(y, 0, Math.max(0, W.H - W.VH + innerHeight * 0.06)), behavior: REDUCED ? "auto" : "smooth" });
  };
  const toggleDesc = (i, force) => {
    const open = force === undefined ? W.open !== i : force;
    W.open = open ? i : -1;
    items.forEach((it, k) => { const a = $(".chw-arrow", it); if (a) { a.classList.toggle("is-open", k === W.open); a.setAttribute("aria-expanded", k === W.open); } });
    if (!isDesk()) { items.forEach((it, k) => $(".chw-desc", it)?.classList.toggle("is-on", k === W.open)); return; }
    measure();
  };
  items.forEach((it, i) => { const a = $(".chw-arrow", it); a && a.addEventListener("click", () => toggleDesc(i)); });

  const setMode = (mode) => {
    W.mode = mode; grid.hidden = mode !== "grid"; list.hidden = mode !== "list";
    $$(".stb-tools button").forEach(b => b.classList.toggle("is-on", b.dataset.view === mode));
    Engine.requestLayout();
  };
  $$(".stb-tools button").forEach(b => b.addEventListener("click", () => {
    setMode(b.dataset.view);
    window.scrollTo({ top: Engine.get(sec).top + 2, behavior: "auto" });
  }));
  // list row → open that project in the grid
  $$(".chw-row[data-n]", sec).forEach(r => r.addEventListener("click", () => {
    const it = items.find(x => x.dataset.n === r.dataset.n), i = items.indexOf(it);
    setMode("grid"); toggleDesc(i, true);
    requestAnimationFrame(() => requestAnimationFrame(() => reveal($(".chw-tile", it))));
  }));
  $(".chw-latest", sec).addEventListener("click", () => {
    const last = items.filter(x => x.dataset.n).pop();
    setMode("grid");
    requestAnimationFrame(() => requestAnimationFrame(() => reveal($(".chw-tile", last))));
  });
  ST.chapters[ci] = { sec };
}

/* ---------- 30.5 BEHAVIOUR: chapter bar, jumps, chapter list ---------- */
function initStoryBehaviour() {
  const chapters = STORY.chapters;
  const L = () => Engine.stepLen();

  // jump links (chapter list, chapter bar, "+ Go to Chapter …")
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-goto]");
    if (!g) return;
    const sec = $(`#chapter-${+g.dataset.goto + 1}`);
    if (!sec) return;
    const p = Engine.get(sec);
    const y = p.pinned ? p.top + 0.02 * L() : sec.getBoundingClientRect().top + scrollY - $(".stb").offsetHeight - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64);
    window.scrollTo({ top: y, behavior: REDUCED ? "auto" : "smooth" });
  });

  // chapter list: titles turn navy one after the other
  const list = Engine.get($("#chapters"));
  list.onStep = step => $$(".st-chapters button").forEach((b, i) => b.classList.toggle("is-done", step >= i + 2));

  chapters.forEach((c, ci) => {
    if (c.type === "work") initStoryWork(c, ci);
    else if (c.type !== "today") initStoryChapter(c, ci);
  });
  StMedia.init();

  // chapter bar: visible from Chapter I, current tab, progress line
  const bar = $(".stb"), tabs = $$(".stb-tab", bar), fill = $(".stb-line i", bar);
  const secs = chapters.map((_, i) => $(`#chapter-${i + 1}`));
  const workIdx = chapters.findIndex(c => c.type === "work");
  Engine.frameHooks.push(() => {
    const vh = innerHeight, tops = secs.map(s => s.getBoundingClientRect().top);
    let cur = -1;
    tops.forEach((t, i) => { if (t < vh * 0.5) cur = i; });
    bar.classList.toggle("is-on", cur >= 0);
    tabs.forEach((b, i) => b.classList.toggle("is-current", i === cur));
    bar.classList.toggle("is-work", cur === workIdx);
    const first = Engine.get(secs[0]), last = Engine.get(secs[secs.length - 1]);
    fill.style.transform = `scaleX(${clamp((scrollY - first.top) / Math.max(1, last.top - first.top))})`;
  });
}


/* =====================================================================
   40  PROJECT PAGE  (project.html?id=01)
   ===================================================================== */
function initProject() {
  const id = new URLSearchParams(location.search).get("id") || PROJECTS[0].id;
  const i = Math.max(0, PROJECTS.findIndex(p => p.id === id));
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = `${p.id} | ${p.title} — ${SITE.name}`;
  $("#project").innerHTML = html`
    <header class="pj-hero">
      <p class="pj-num rv" data-reveal>${p.id} / ${String(PROJECTS.length).padStart(2, "0")}</p>
      <h1 class="pj-title">${p.title}</h1>
      <p class="pj-tools rv" data-reveal>${p.tools}</p>
    </header>
    <div class="kp-embed pj-embed rv" data-reveal data-embed="${p.embed || ""}"></div>
    <section class="pj-cols">
      <div class="rv" data-reveal><h2>Challenge</h2><p>${p.challenge}</p></div>
      <div class="rv" data-reveal><h2>Solution</h2><p>${p.solution}</p></div>
    </section>
    <section class="pj-flow">
      <h2 class="rv" data-reveal>Workflow process</h2>
      <div class="pj-steps">${(p.workflow || []).map(s => html`
        <article class="pj-step rv" data-reveal><h3>${s.title}</h3><p>${s.text}</p>${img(s.image)}</article>`).join("")}</div>
    </section>
    <nav class="pj-nav">
      <a href="index.html#key-projects">${ICON.w} Key projects</a>
      <a href="project.html?id=${encodeURIComponent(next.id)}">${next.id} | ${next.title} ${ICON.e}</a>
    </nav>
    <p class="pj-foot">${SITE.copyright}</p>`;
  loadEmbeds($("#project"));

  // KEY PROJECTS waits in the header; the project title starts in the middle
  // of the screen and glides up into its place while the page rises under it
  const sec = $(".pj-intro"), slot = $(".sec-title", sec), h1 = $(".pj-title"), main = $("#project");
  const sides = $$(".pj-num, .pj-tools", main);           // number + tools appear as the title lands
  slot.dataset.docked = "";
  const fly = make(`<div class="pj-fly" aria-hidden="true"><span class="plus">+&nbsp;</span>${p.title}</div>`);
  document.body.appendChild(fly);
  let pin = null, w = 0, h = 0;
  Engine.layoutHooks.push(() => {
    main.style.marginTop = -innerHeight + "px";         // the page arrives exactly when the intro ends
    fly.style.maxWidth = h1.offsetWidth + "px";          // same line breaks as the real title
    w = fly.offsetWidth; h = fly.offsetHeight; pin = Engine.get(sec);
  });
  Engine.frameHooks.push(() => {
    if (!pin) return;
    const e = ease(clamp(pin.t / 0.85)), r = h1.getBoundingClientRect();
    fly.style.transform = `translate(${snap(lerp((innerWidth - w) / 2, r.left, e))}px, ${snap(lerp((innerHeight - h) / 2, r.top, e))}px)`;
    fly.style.color = mix(GRAY, NAVY, e);
    fly.firstChild.style.opacity = 1 - e;
    fly.style.visibility = e >= 1 ? "hidden" : "";       // hand over to the real title
    h1.style.visibility = e >= 1 ? "" : "hidden";
    sides.forEach(el => el.style.color = `rgb(171 171 171 / ${clamp((e - 0.6) / 0.4)})`);   // colour fade keeps the text sharp
  });
}


/* =====================================================================
   99  START
   ===================================================================== */
function start() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  // links such as index.html#contacts: jump once the scenes are measured
  if (location.hash) {
    let done = false;
    Engine.layoutHooks.push(() => {
      if (done) return; done = true;
      requestAnimationFrame(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY + 2);
      });
    });
  }
  if (page === "story") initStory();
  if (page === "project") initProject();
  $$("[data-icon]").forEach(el => el.insertAdjacentHTML("beforeend", ICON[el.dataset.icon]));
  hydrateImages();
  buildMenu();
  Engine.init();
  Flyers.init();
  Cards.init();
  if (page === "main") initMain();
  if (page === "certificates") initCertificates();
  if (page === "story") initStoryBehaviour();
  hydrateImages();
  Engine.requestLayout();
}
start();
})();
