const Z = "[modern-screenshot]", k = typeof window < "u", ge = k && "Worker" in window, H = k ? window.navigator?.userAgent : "", ee = H.includes("Chrome"), L = H.includes("AppleWebKit") && !ee, q = H.includes("Firefox"), he = (e) => e && "__CONTEXT__" in e, pe = (e) => e.constructor.name === "CSSFontFaceRule", we = (e) => e.constructor.name === "CSSImportRule", ye = (e) => e.constructor.name === "CSSLayerBlockRule", S = (e) => e.nodeType === 1, x = (e) => typeof e.className == "object", te = (e) => e.tagName === "image", be = (e) => e.tagName === "use", F = (e) => S(e) && typeof e.style < "u" && !x(e), Ee = (e) => e.nodeType === 8, Se = (e) => e.nodeType === 3, R = (e) => e.tagName === "IMG", M = (e) => e.tagName === "VIDEO", Ce = (e) => e.tagName === "CANVAS", ve = (e) => e.tagName === "TEXTAREA", Ne = (e) => e.tagName === "INPUT", Te = (e) => e.tagName === "STYLE", Ae = (e) => e.tagName === "SCRIPT", ke = (e) => e.tagName === "SELECT", Re = (e) => e.tagName === "SLOT", De = (e) => e.tagName === "IFRAME", Fe = (...e) => console.warn(Z, ...e);
function Ie(e) {
  const t = e?.createElement?.("canvas");
  return t && (t.height = t.width = 1), !!t && "toDataURL" in t && !!t.toDataURL("image/webp").includes("image/webp");
}
const B = (e) => e.startsWith("data:");
function re(e, t) {
  if (e.match(/^[a-z]+:\/\//i))
    return e;
  if (k && e.match(/^\/\//))
    return window.location.protocol + e;
  if (e.match(/^[a-z]+:/i) || !k)
    return e;
  const r = U().implementation.createHTMLDocument(), n = r.createElement("base"), i = r.createElement("a");
  return r.head.appendChild(n), r.body.appendChild(i), t && (n.href = t), i.href = e, i.href;
}
function U(e) {
  return (e && S(e) ? e?.ownerDocument : e) ?? window.document;
}
const W = "http://www.w3.org/2000/svg";
function $e(e, t, r) {
  const n = U(r).createElementNS(W, "svg");
  return n.setAttributeNS(null, "width", e.toString()), n.setAttributeNS(null, "height", t.toString()), n.setAttributeNS(null, "viewBox", `0 0 ${e} ${t}`), n;
}
function xe(e, t) {
  let r = new XMLSerializer().serializeToString(e);
  return t && (r = r.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu, "")), `data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`;
}
function _e(e, t) {
  return new Promise((r, n) => {
    const i = new FileReader();
    i.onload = () => r(i.result), i.onerror = () => n(i.error), i.onabort = () => n(new Error(`Failed read blob to ${t}`)), i.readAsDataURL(e);
  });
}
const Le = (e) => _e(e, "dataUrl");
function A(e, t) {
  const r = U(t).createElement("img");
  return r.decoding = "sync", r.loading = "eager", r.src = e, r;
}
function I(e, t) {
  return new Promise((r) => {
    const { timeout: n, ownerDocument: i, onError: o, onWarn: a } = t ?? {}, s = typeof e == "string" ? A(e, U(i)) : e;
    let f = null, u = null;
    function l() {
      r(s), f && clearTimeout(f), u?.();
    }
    if (n && (f = setTimeout(l, n)), M(s)) {
      const g = s.currentSrc || s.src;
      if (!g)
        return s.poster ? I(s.poster, t).then(r) : l();
      if (s.readyState >= 2)
        return l();
      const d = l, m = (p) => {
        a?.(
          "Failed video load",
          g,
          p
        ), o?.(p), l();
      };
      u = () => {
        s.removeEventListener("loadeddata", d), s.removeEventListener("error", m);
      }, s.addEventListener("loadeddata", d, { once: !0 }), s.addEventListener("error", m, { once: !0 });
    } else {
      const g = te(s) ? s.href.baseVal : s.currentSrc || s.src;
      if (!g)
        return l();
      const d = async () => {
        if (R(s) && "decode" in s)
          try {
            await s.decode();
          } catch (p) {
            a?.(
              "Failed to decode image, trying to render anyway",
              s.dataset.originalSrc || g,
              p
            );
          }
        l();
      }, m = (p) => {
        a?.(
          "Failed image load",
          s.dataset.originalSrc || g,
          p
        ), l();
      };
      if (R(s) && s.complete)
        return d();
      u = () => {
        s.removeEventListener("load", d), s.removeEventListener("error", m);
      }, s.addEventListener("load", d, { once: !0 }), s.addEventListener("error", m, { once: !0 });
    }
  });
}
async function Pe(e, t) {
  F(e) && (R(e) || M(e) ? await I(e, t) : await Promise.all(
    ["img", "video"].flatMap((r) => Array.from(e.querySelectorAll(r)).map((n) => I(n, t)))
  ));
}
const ne = /* @__PURE__ */ (function() {
  let t = 0;
  const r = () => `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4);
  return () => (t += 1, `u${r()}${t}`);
})();
function oe(e) {
  return e?.split(",").map((t) => t.trim().replace(/"|'/g, "").toLowerCase()).filter(Boolean);
}
let z = 0;
function Me(e) {
  const t = `${Z}[#${z}]`;
  return z++, {
    // eslint-disable-next-line no-console
    time: (r) => e && console.time(`${t} ${r}`),
    // eslint-disable-next-line no-console
    timeEnd: (r) => e && console.timeEnd(`${t} ${r}`),
    warn: (...r) => e && Fe(...r)
  };
}
function Ue(e) {
  return {
    cache: e ? "no-cache" : "force-cache"
  };
}
async function se(e, t) {
  return he(e) ? e : We(e, { ...t, autoDestruct: !0 });
}
async function We(e, t) {
  const { scale: r = 1, workerUrl: n, workerNumber: i = 1 } = t || {}, o = !!t?.debug, a = t?.features ?? !0, s = e.ownerDocument ?? (k ? window.document : void 0), f = e.ownerDocument?.defaultView ?? (k ? window : void 0), u = /* @__PURE__ */ new Map(), l = {
    // Options
    width: 0,
    height: 0,
    quality: 1,
    type: "image/png",
    scale: r,
    backgroundColor: null,
    style: null,
    filter: null,
    maximumCanvasSize: 0,
    timeout: 3e4,
    progress: null,
    debug: o,
    fetch: {
      requestInit: Ue(t?.fetch?.bypassingCache),
      placeholderImage: "data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      bypassingCache: !1,
      ...t?.fetch
    },
    fetchFn: null,
    font: {},
    drawImageInterval: 100,
    workerUrl: null,
    workerNumber: i,
    onCloneEachNode: null,
    onCloneNode: null,
    onEmbedNode: null,
    onCreateForeignObjectSvg: null,
    includeStyleProperties: null,
    autoDestruct: !1,
    ...t,
    // InternalContext
    __CONTEXT__: !0,
    log: Me(o),
    node: e,
    ownerDocument: s,
    ownerWindow: f,
    dpi: r === 1 ? null : 96 * r,
    svgStyleElement: ie(s),
    svgDefsElement: s?.createElementNS(W, "defs"),
    svgStyles: /* @__PURE__ */ new Map(),
    defaultComputedStyles: /* @__PURE__ */ new Map(),
    workers: [
      ...Array.from({
        length: ge && n && i ? i : 0
      })
    ].map(() => {
      try {
        const m = new Worker(n);
        return m.onmessage = async (p) => {
          const { url: c, result: h } = p.data;
          h ? u.get(c)?.resolve?.(h) : u.get(c)?.reject?.(new Error(`Error receiving message from worker: ${c}`));
        }, m.onmessageerror = (p) => {
          const { url: c } = p.data;
          u.get(c)?.reject?.(new Error(`Error receiving message from worker: ${c}`));
        }, m;
      } catch (m) {
        return l.log.warn("Failed to new Worker", m), null;
      }
    }).filter(Boolean),
    fontFamilies: /* @__PURE__ */ new Map(),
    fontCssTexts: /* @__PURE__ */ new Map(),
    acceptOfImage: `${[
      Ie(s) && "image/webp",
      "image/svg+xml",
      "image/*",
      "*/*"
    ].filter(Boolean).join(",")};q=0.8`,
    requests: u,
    drawImageCount: 0,
    tasks: [],
    features: a,
    isEnable: (m) => m === "restoreScrollPosition" ? typeof a == "boolean" ? !1 : a[m] ?? !1 : typeof a == "boolean" ? a : a[m] ?? !0,
    shadowRoots: []
  };
  l.log.time("wait until load"), await Pe(e, { timeout: l.timeout, onWarn: l.log.warn }), l.log.timeEnd("wait until load");
  const { width: g, height: d } = Be(e, l);
  return l.width = g, l.height = d, l;
}
function ie(e) {
  if (!e)
    return;
  const t = e.createElement("style"), r = t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);
  return t.appendChild(r), t;
}
function Be(e, t) {
  let { width: r, height: n } = t;
  if (S(e) && (!r || !n)) {
    const i = e.getBoundingClientRect();
    r = r || i.width || Number(e.getAttribute("width")) || 0, n = n || i.height || Number(e.getAttribute("height")) || 0;
  }
  return { width: r, height: n };
}
async function Oe(e, t) {
  const {
    log: r,
    timeout: n,
    drawImageCount: i,
    drawImageInterval: o
  } = t;
  r.time("image to canvas");
  const a = await I(e, { timeout: n, onWarn: t.log.warn }), { canvas: s, context2d: f } = He(e.ownerDocument, t), u = () => {
    try {
      f?.drawImage(a, 0, 0, s.width, s.height);
    } catch (l) {
      t.log.warn("Failed to drawImage", l);
    }
  };
  if (u(), t.isEnable("fixSvgXmlDecode"))
    for (let l = 0; l < i; l++)
      await new Promise((g) => {
        setTimeout(() => {
          f?.clearRect(0, 0, s.width, s.height), u(), g();
        }, l + o);
      });
  return t.drawImageCount = 0, r.timeEnd("image to canvas"), s;
}
function He(e, t) {
  const { width: r, height: n, scale: i, backgroundColor: o, maximumCanvasSize: a } = t, s = e.createElement("canvas");
  s.width = Math.floor(r * i), s.height = Math.floor(n * i), s.style.width = `${r}px`, s.style.height = `${n}px`, a && (s.width > a || s.height > a) && (s.width > a && s.height > a ? s.width > s.height ? (s.height *= a / s.width, s.width = a) : (s.width *= a / s.height, s.height = a) : s.width > a ? (s.height *= a / s.width, s.width = a) : (s.width *= a / s.height, s.height = a));
  const f = s.getContext("2d");
  return f && o && (f.fillStyle = o, f.fillRect(0, 0, s.width, s.height)), { canvas: s, context2d: f };
}
function ae(e, t) {
  if (e.ownerDocument)
    try {
      const o = e.toDataURL();
      if (o !== "data:,")
        return A(o, e.ownerDocument);
    } catch (o) {
      t.log.warn("Failed to clone canvas", o);
    }
  const r = e.cloneNode(!1), n = e.getContext("2d"), i = r.getContext("2d");
  try {
    return n && i && i.putImageData(
      n.getImageData(0, 0, e.width, e.height),
      0,
      0
    ), r;
  } catch (o) {
    t.log.warn("Failed to clone canvas", o);
  }
  return r;
}
function qe(e, t) {
  try {
    if (e?.contentDocument?.documentElement)
      return V(e.contentDocument.documentElement, t);
  } catch (r) {
    t.log.warn("Failed to clone iframe", r);
  }
  return e.cloneNode(!1);
}
function Ve(e) {
  const t = e.cloneNode(!1);
  return e.currentSrc && e.currentSrc !== e.src && (t.src = e.currentSrc, t.srcset = ""), t.loading === "lazy" && (t.loading = "eager"), t;
}
async function je(e, t) {
  if (e.ownerDocument && !e.currentSrc && e.poster)
    return A(e.poster, e.ownerDocument);
  const r = e.cloneNode(!1);
  r.crossOrigin = "anonymous", e.currentSrc && e.currentSrc !== e.src && (r.src = e.currentSrc);
  const n = r.ownerDocument;
  if (n) {
    let i = !0;
    if (await I(r, { onError: () => i = !1, onWarn: t.log.warn }), !i)
      return e.poster ? A(e.poster, e.ownerDocument) : r;
    r.currentTime = e.currentTime, await new Promise((a) => {
      r.addEventListener("seeked", a, { once: !0 });
    });
    const o = n.createElement("canvas");
    o.width = e.offsetWidth, o.height = e.offsetHeight;
    try {
      const a = o.getContext("2d");
      a && a.drawImage(r, 0, 0, o.width, o.height);
    } catch (a) {
      return t.log.warn("Failed to clone video", a), e.poster ? A(e.poster, e.ownerDocument) : r;
    }
    return ae(o, t);
  }
  return r;
}
function ze(e, t) {
  return Ce(e) ? ae(e, t) : De(e) ? qe(e, t) : R(e) ? Ve(e) : M(e) ? je(e, t) : e.cloneNode(!1);
}
function Xe(e) {
  let t = e.sandbox;
  if (!t) {
    const { ownerDocument: r } = e;
    try {
      r && (t = r.createElement("iframe"), t.id = `__SANDBOX__${ne()}`, t.width = "0", t.height = "0", t.style.visibility = "hidden", t.style.position = "fixed", r.body.appendChild(t), t.srcdoc = '<!DOCTYPE html><meta charset="UTF-8"><title></title><body>', e.sandbox = t);
    } catch (n) {
      e.log.warn("Failed to getSandBox", n);
    }
  }
  return t;
}
const Ge = [
  "width",
  "height",
  "-webkit-text-fill-color"
], Ke = [
  "stroke",
  "fill"
];
function le(e, t, r) {
  const { defaultComputedStyles: n } = r, i = e.nodeName.toLowerCase(), o = x(e) && i !== "svg", a = o ? Ke.map((c) => [c, e.getAttribute(c)]).filter(([, c]) => c !== null) : [], s = [
    o && "svg",
    i,
    a.map((c, h) => `${c}=${h}`).join(","),
    t
  ].filter(Boolean).join(":");
  if (n.has(s))
    return n.get(s);
  const u = Xe(r)?.contentWindow;
  if (!u)
    return /* @__PURE__ */ new Map();
  const l = u?.document;
  let g, d;
  o ? (g = l.createElementNS(W, "svg"), d = g.ownerDocument.createElementNS(g.namespaceURI, i), a.forEach(([c, h]) => {
    d.setAttributeNS(null, c, h);
  }), g.appendChild(d)) : g = d = l.createElement(i), d.textContent = " ", l.body.appendChild(g);
  const m = u.getComputedStyle(d, t), p = /* @__PURE__ */ new Map();
  for (let c = m.length, h = 0; h < c; h++) {
    const w = m.item(h);
    Ge.includes(w) || p.set(w, m.getPropertyValue(w));
  }
  return l.body.removeChild(g), n.set(s, p), p;
}
function ce(e, t, r) {
  const n = /* @__PURE__ */ new Map(), i = [], o = /* @__PURE__ */ new Map();
  if (r)
    for (const s of r)
      a(s);
  else
    for (let s = e.length, f = 0; f < s; f++) {
      const u = e.item(f);
      a(u);
    }
  for (let s = i.length, f = 0; f < s; f++)
    o.get(i[f])?.forEach((u, l) => n.set(l, u));
  function a(s) {
    const f = e.getPropertyValue(s), u = e.getPropertyPriority(s), l = s.lastIndexOf("-"), g = l > -1 ? s.substring(0, l) : void 0;
    if (g) {
      let d = o.get(g);
      d || (d = /* @__PURE__ */ new Map(), o.set(g, d)), d.set(s, [f, u]);
    }
    t.get(s) === f && !u || (g ? i.push(g) : n.set(s, [f, u]));
  }
  return n;
}
function Ye(e, t, r, n) {
  const { ownerWindow: i, includeStyleProperties: o, currentParentNodeStyle: a } = n, s = t.style, f = i.getComputedStyle(e), u = le(e, null, n);
  a?.forEach((g, d) => {
    u.delete(d);
  });
  const l = ce(f, u, o);
  l.delete("transition-property"), l.delete("all"), l.delete("d"), l.delete("content"), r && (l.delete("position"), l.delete("margin-top"), l.delete("margin-right"), l.delete("margin-bottom"), l.delete("margin-left"), l.delete("margin-block-start"), l.delete("margin-block-end"), l.delete("margin-inline-start"), l.delete("margin-inline-end"), l.set("box-sizing", ["border-box", ""])), l.get("background-clip")?.[0] === "text" && t.classList.add("______background-clip--text"), ee && (l.has("font-kerning") || l.set("font-kerning", ["normal", ""]), (l.get("overflow-x")?.[0] === "hidden" || l.get("overflow-y")?.[0] === "hidden") && l.get("text-overflow")?.[0] === "ellipsis" && e.scrollWidth === e.clientWidth && l.set("text-overflow", ["clip", ""]));
  for (let g = s.length, d = 0; d < g; d++)
    s.removeProperty(s.item(d));
  return l.forEach(([g, d], m) => {
    s.setProperty(m, g, d);
  }), l;
}
function Qe(e, t) {
  (ve(e) || Ne(e) || ke(e)) && t.setAttribute("value", e.value);
}
const Je = [
  "::before",
  "::after"
  // '::placeholder', TODO
], Ze = [
  "::-webkit-scrollbar",
  "::-webkit-scrollbar-button",
  // '::-webkit-scrollbar:horizontal', TODO
  "::-webkit-scrollbar-thumb",
  "::-webkit-scrollbar-track",
  "::-webkit-scrollbar-track-piece",
  // '::-webkit-scrollbar:vertical', TODO
  "::-webkit-scrollbar-corner",
  "::-webkit-resizer"
];
function et(e, t, r, n, i) {
  const { ownerWindow: o, svgStyleElement: a, svgStyles: s, currentNodeStyle: f } = n;
  if (!a || !o)
    return;
  function u(l) {
    const g = o.getComputedStyle(e, l);
    let d = g.getPropertyValue("content");
    if (!d || d === "none")
      return;
    i?.(d), d = d.replace(/(')|(")|(counter\(.+\))/g, "");
    const m = [ne()], p = le(e, l, n);
    f?.forEach((b, E) => {
      p.delete(E);
    });
    const c = ce(g, p, n.includeStyleProperties);
    c.delete("content"), c.delete("-webkit-locale"), c.get("background-clip")?.[0] === "text" && t.classList.add("______background-clip--text");
    const h = [
      `content: '${d}';`
    ];
    if (c.forEach(([b, E], v) => {
      h.push(`${v}: ${b}${E ? " !important" : ""};`);
    }), h.length === 1)
      return;
    try {
      t.className = [t.className, ...m].join(" ");
    } catch (b) {
      n.log.warn("Failed to copyPseudoClass", b);
      return;
    }
    const w = h.join(`
  `);
    let y = s.get(w);
    y || (y = [], s.set(w, y)), y.push(`.${m[0]}${l}`);
  }
  Je.forEach(u), r && Ze.forEach(u);
}
const X = /* @__PURE__ */ new Set([
  "symbol"
  // test/fixtures/svg.symbol.html
]);
async function G(e, t, r, n, i) {
  if (S(r) && (Te(r) || Ae(r)) || n.filter && !n.filter(r))
    return;
  X.has(t.nodeName) || X.has(r.nodeName) ? n.currentParentNodeStyle = void 0 : n.currentParentNodeStyle = n.currentNodeStyle;
  const o = await V(r, n, !1, i);
  n.isEnable("restoreScrollPosition") && tt(e, o), t.appendChild(o);
}
async function K(e, t, r, n) {
  let i = e.firstChild;
  S(e) && e.shadowRoot && (i = e.shadowRoot?.firstChild, r.shadowRoots.push(e.shadowRoot));
  for (let o = i; o; o = o.nextSibling)
    if (!Ee(o))
      if (S(o) && Re(o) && typeof o.assignedNodes == "function") {
        const a = o.assignedNodes();
        for (let s = 0; s < a.length; s++)
          await G(e, t, a[s], r, n);
      } else
        await G(e, t, o, r, n);
}
function tt(e, t) {
  if (!F(e) || !F(t))
    return;
  const { scrollTop: r, scrollLeft: n } = e;
  if (!r && !n)
    return;
  const { transform: i } = t.style, o = new DOMMatrix(i), { a, b: s, c: f, d: u } = o;
  o.a = 1, o.b = 0, o.c = 0, o.d = 1, o.translateSelf(-n, -r), o.a = a, o.b = s, o.c = f, o.d = u, t.style.transform = o.toString();
}
function rt(e, t) {
  const { backgroundColor: r, width: n, height: i, style: o } = t, a = e.style;
  if (r && a.setProperty("background-color", r, "important"), n && a.setProperty("width", `${n}px`, "important"), i && a.setProperty("height", `${i}px`, "important"), o)
    for (const s in o) a[s] = o[s];
}
const nt = /^[\w-:]+$/;
async function V(e, t, r = !1, n) {
  const { ownerDocument: i, ownerWindow: o, fontFamilies: a, onCloneEachNode: s } = t;
  if (i && Se(e))
    return n && /\S/.test(e.data) && n(e.data), i.createTextNode(e.data);
  if (i && o && S(e) && (F(e) || x(e))) {
    const u = await ze(e, t);
    if (t.isEnable("removeAbnormalAttributes")) {
      const c = u.getAttributeNames();
      for (let h = c.length, w = 0; w < h; w++) {
        const y = c[w];
        nt.test(y) || u.removeAttribute(y);
      }
    }
    const l = t.currentNodeStyle = Ye(e, u, r, t);
    r && rt(u, t);
    let g = !1;
    if (t.isEnable("copyScrollbar")) {
      const c = [
        l.get("overflow-x")?.[0],
        l.get("overflow-y")?.[0]
      ];
      g = c.includes("scroll") || (c.includes("auto") || c.includes("overlay")) && (e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
    }
    const d = l.get("text-transform")?.[0], m = oe(l.get("font-family")?.[0]), p = m ? (c) => {
      d === "uppercase" ? c = c.toUpperCase() : d === "lowercase" ? c = c.toLowerCase() : d === "capitalize" && (c = c[0].toUpperCase() + c.substring(1)), m.forEach((h) => {
        let w = a.get(h);
        w || a.set(h, w = /* @__PURE__ */ new Set()), c.split("").forEach((y) => w.add(y));
      });
    } : void 0;
    return et(
      e,
      u,
      g,
      t,
      p
    ), Qe(e, u), M(e) || await K(
      e,
      u,
      t,
      p
    ), await s?.(u), u;
  }
  const f = e.cloneNode(!1);
  return await K(e, f, t), await s?.(f), f;
}
function ot(e) {
  if (e.ownerDocument = void 0, e.ownerWindow = void 0, e.svgStyleElement = void 0, e.svgDefsElement = void 0, e.svgStyles.clear(), e.defaultComputedStyles.clear(), e.sandbox) {
    try {
      e.sandbox.remove();
    } catch (t) {
      e.log.warn("Failed to destroyContext", t);
    }
    e.sandbox = void 0;
  }
  e.workers = [], e.fontFamilies.clear(), e.fontCssTexts.clear(), e.requests.clear(), e.tasks = [], e.shadowRoots = [];
}
function st(e) {
  const { url: t, timeout: r, responseType: n, ...i } = e, o = new AbortController(), a = r ? setTimeout(() => o.abort(), r) : void 0;
  return fetch(t, { signal: o.signal, ...i }).then((s) => {
    if (!s.ok)
      throw new Error("Failed fetch, not 2xx response", { cause: s });
    switch (n) {
      case "arrayBuffer":
        return s.arrayBuffer();
      case "dataUrl":
        return s.blob().then(Le);
      default:
        return s.text();
    }
  }).finally(() => clearTimeout(a));
}
function $(e, t) {
  const { url: r, requestType: n = "text", responseType: i = "text", imageDom: o } = t;
  let a = r;
  const {
    timeout: s,
    acceptOfImage: f,
    requests: u,
    fetchFn: l,
    fetch: {
      requestInit: g,
      bypassingCache: d,
      placeholderImage: m
    },
    font: p,
    workers: c,
    fontFamilies: h
  } = e;
  n === "image" && (L || q) && e.drawImageCount++;
  let w = u.get(r);
  if (!w) {
    d && d instanceof RegExp && d.test(a) && (a += (/\?/.test(a) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
    const y = n.startsWith("font") && p && p.minify, b = /* @__PURE__ */ new Set();
    y && n.split(";")[1].split(",").forEach((_) => {
      h.has(_) && h.get(_).forEach((j) => b.add(j));
    });
    const E = y && b.size, v = {
      url: a,
      timeout: s,
      responseType: E ? "arrayBuffer" : i,
      headers: n === "image" ? { accept: f } : void 0,
      ...g
    };
    w = {
      type: n,
      resolve: void 0,
      reject: void 0,
      response: null
    }, w.response = (async () => {
      if (l && n === "image") {
        const C = await l(r);
        if (C)
          return C;
      }
      return !L && r.startsWith("http") && c.length ? new Promise((C, _) => {
        c[u.size & c.length - 1].postMessage({ rawUrl: r, ...v }), w.resolve = C, w.reject = _;
      }) : st(v);
    })().catch((C) => {
      if (u.delete(r), n === "image" && m)
        return e.log.warn("Failed to fetch image base64, trying to use placeholder image", a), typeof m == "string" ? m : m(o);
      throw C;
    }), u.set(r, w);
  }
  return w.response;
}
async function ue(e, t, r, n) {
  if (!fe(e))
    return e;
  for (const [i, o] of it(e, t))
    try {
      const a = await $(
        r,
        {
          url: o,
          requestType: n ? "image" : "text",
          responseType: "dataUrl"
        }
      );
      e = e.replace(at(i), `$1${a}$3`);
    } catch (a) {
      r.log.warn("Failed to fetch css data url", i, a);
    }
  return e;
}
function fe(e) {
  return /url\((['"]?)([^'"]+?)\1\)/.test(e);
}
const de = /url\((['"]?)([^'"]+?)\1\)/g;
function it(e, t) {
  const r = [];
  return e.replace(de, (n, i, o) => (r.push([o, re(o, t)]), n)), r.filter(([n]) => !B(n));
}
function at(e) {
  const t = e.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`, "g");
}
const lt = [
  "background-image",
  "border-image-source",
  "-webkit-border-image",
  "-webkit-mask-image",
  "list-style-image"
];
function ct(e, t) {
  return lt.map((r) => {
    const n = e.getPropertyValue(r);
    return !n || n === "none" ? null : ((L || q) && t.drawImageCount++, ue(n, null, t, !0).then((i) => {
      !i || n === i || e.setProperty(
        r,
        i,
        e.getPropertyPriority(r)
      );
    }));
  }).filter(Boolean);
}
function ut(e, t) {
  if (R(e)) {
    const r = e.currentSrc || e.src;
    if (!B(r))
      return [
        $(t, {
          url: r,
          imageDom: e,
          requestType: "image",
          responseType: "dataUrl"
        }).then((n) => {
          n && (e.srcset = "", e.dataset.originalSrc = r, e.src = n || "");
        })
      ];
    (L || q) && t.drawImageCount++;
  } else if (x(e) && !B(e.href.baseVal)) {
    const r = e.href.baseVal;
    return [
      $(t, {
        url: r,
        imageDom: e,
        requestType: "image",
        responseType: "dataUrl"
      }).then((n) => {
        n && (e.dataset.originalSrc = r, e.href.baseVal = n || "");
      })
    ];
  }
  return [];
}
function ft(e, t) {
  const { ownerDocument: r, svgDefsElement: n } = t, i = e.getAttribute("href") ?? e.getAttribute("xlink:href");
  if (!i)
    return [];
  const [o, a] = i.split("#");
  if (a) {
    const s = `#${a}`, f = t.shadowRoots.reduce(
      (u, l) => u ?? l.querySelector(`svg ${s}`),
      r?.querySelector(`svg ${s}`)
    );
    if (o && e.setAttribute("href", s), n?.querySelector(s))
      return [];
    if (f)
      return n?.appendChild(f.cloneNode(!0)), [];
    if (o)
      return [
        $(t, {
          url: o,
          responseType: "text"
        }).then((u) => {
          n?.insertAdjacentHTML("beforeend", u);
        })
      ];
  }
  return [];
}
function me(e, t) {
  const { tasks: r } = t;
  S(e) && ((R(e) || te(e)) && r.push(...ut(e, t)), be(e) && r.push(...ft(e, t))), F(e) && r.push(...ct(e.style, t)), e.childNodes.forEach((n) => {
    me(n, t);
  });
}
async function dt(e, t) {
  const {
    ownerDocument: r,
    svgStyleElement: n,
    fontFamilies: i,
    fontCssTexts: o,
    tasks: a,
    font: s
  } = t;
  if (!(!r || !n || !i.size))
    if (s && s.cssText) {
      const f = Q(s.cssText, t);
      n.appendChild(r.createTextNode(`${f}
`));
    } else {
      const f = Array.from(r.styleSheets).filter((m) => {
        try {
          return "cssRules" in m && !!m.cssRules.length;
        } catch (p) {
          return t.log.warn(`Error while reading CSS rules from ${m.href}`, p), !1;
        }
      }), u = r.implementation.createHTMLDocument(""), l = u.createElement("style");
      u.head.appendChild(l);
      const g = l.sheet;
      await Promise.all(
        f.flatMap((m) => Array.from(m.cssRules).map(async (p) => {
          if (we(p)) {
            const c = p.href;
            let h = "";
            try {
              h = await $(t, {
                url: c,
                requestType: "text",
                responseType: "text"
              });
            } catch (y) {
              t.log.warn(`Error fetch remote css import from ${c}`, y);
            }
            const w = h.replace(
              de,
              (y, b, E) => y.replace(E, re(E, c))
            );
            for (const y of gt(w))
              try {
                g.insertRule(y, g.cssRules.length);
              } catch (b) {
                t.log.warn("Error inserting rule from remote css import", { rule: y, error: b });
              }
          }
        }))
      ), g.cssRules.length && f.push(g);
      const d = [];
      f.forEach((m) => {
        O(m.cssRules, d);
      }), d.filter((m) => pe(m) && fe(m.style.getPropertyValue("src")) && oe(m.style.getPropertyValue("font-family"))?.some((p) => i.has(p))).forEach((m) => {
        const p = m, c = o.get(p.cssText);
        c ? n.appendChild(r.createTextNode(`${c}
`)) : a.push(
          ue(
            p.cssText,
            p.parentStyleSheet ? p.parentStyleSheet.href : null,
            t
          ).then((h) => {
            h = Q(h, t), o.set(p.cssText, h), n.appendChild(r.createTextNode(`${h}
`));
          })
        );
      });
    }
}
const mt = /(\/\*[\s\S]*?\*\/)/g, Y = /((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;
function gt(e) {
  if (e == null)
    return [];
  const t = [];
  let r = e.replace(mt, "");
  for (; ; ) {
    const o = Y.exec(r);
    if (!o)
      break;
    t.push(o[0]);
  }
  r = r.replace(Y, "");
  const n = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, i = new RegExp(
    // eslint-disable-next-line
    "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",
    "gi"
  );
  for (; ; ) {
    let o = n.exec(r);
    if (o)
      i.lastIndex = n.lastIndex;
    else if (o = i.exec(r), o)
      n.lastIndex = i.lastIndex;
    else
      break;
    t.push(o[0]);
  }
  return t;
}
const ht = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, pt = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function Q(e, t) {
  const { font: r } = t, n = r ? r?.preferredFormat : void 0;
  return n ? e.replace(pt, (i) => {
    for (; ; ) {
      const [o, , a] = ht.exec(i) || [];
      if (!a)
        return "";
      if (a === n)
        return `src: ${o};`;
    }
  }) : e;
}
function O(e, t = []) {
  for (const r of Array.from(e))
    ye(r) ? t.push(...O(r.cssRules)) : "cssRules" in r ? O(r.cssRules, t) : t.push(r);
  return t;
}
const wt = /\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;
function yt(e) {
  return wt.test(e.innerHTML);
}
async function bt(e, t) {
  const r = await se(e, t);
  if (S(r.node) && x(r.node) && !yt(r.node))
    return r.node;
  const {
    ownerDocument: n,
    log: i,
    tasks: o,
    svgStyleElement: a,
    svgDefsElement: s,
    svgStyles: f,
    font: u,
    progress: l,
    autoDestruct: g,
    onCloneNode: d,
    onEmbedNode: m,
    onCreateForeignObjectSvg: p
  } = r;
  i.time("clone node");
  const c = await V(r.node, r, !0);
  if (a && n) {
    let E = "";
    f.forEach((v, C) => {
      E += `${v.join(`,
`)} {
  ${C}
}
`;
    }), a.appendChild(n.createTextNode(E));
  }
  i.timeEnd("clone node"), await d?.(c), u !== !1 && S(c) && (i.time("embed web font"), await dt(c, r), i.timeEnd("embed web font")), i.time("embed node"), me(c, r);
  const h = o.length;
  let w = 0;
  const y = async () => {
    for (; ; ) {
      const E = o.pop();
      if (!E)
        break;
      try {
        await E;
      } catch (v) {
        r.log.warn("Failed to run task", v);
      }
      l?.(++w, h);
    }
  };
  l?.(w, h), await Promise.all([...Array.from({ length: 4 })].map(y)), i.timeEnd("embed node"), await m?.(c);
  const b = Et(c, r);
  return s && b.insertBefore(s, b.children[0]), a && b.insertBefore(a, b.children[0]), g && ot(r), await p?.(b), b;
}
function Et(e, t) {
  const { width: r, height: n } = t, i = $e(r, n, e.ownerDocument), o = i.ownerDocument.createElementNS(i.namespaceURI, "foreignObject");
  return o.setAttributeNS(null, "x", "0%"), o.setAttributeNS(null, "y", "0%"), o.setAttributeNS(null, "width", "100%"), o.setAttributeNS(null, "height", "100%"), o.append(e), i.appendChild(o), i;
}
async function St(e, t) {
  const r = await se(e, t), n = await bt(r), i = xe(n, r.isEnable("removeControlCharacter"));
  r.autoDestruct || (r.svgStyleElement = ie(r.ownerDocument), r.svgDefsElement = r.ownerDocument?.createElementNS(W, "defs"), r.svgStyles.clear());
  const o = A(i, n.ownerDocument);
  return await Oe(o, r);
}
const N = 16, J = 300, P = "data-pintell-auto-height", T = "data-pintell-scroll";
function D(e) {
  return Number.parseFloat(e) || 0;
}
function Ct(e) {
  return ["Top", "Bottom"].some((t) => {
    for (let r = e; r; ) {
      const n = getComputedStyle(r);
      if (!/^(?:block|list-item)$/.test(n.display) || n.overflow !== "visible" || D(n[`padding${t}`]) || D(n[`border${t}Width`]))
        return !1;
      if (r = t === "Top" ? r.firstElementChild : r.lastElementChild, r && D(getComputedStyle(r)[`margin${t}`]))
        return !0;
    }
    return !1;
  });
}
function vt(e) {
  if (e.style.height)
    return !1;
  const t = e.getBoundingClientRect().height;
  e.style.height = "auto";
  const r = e.getBoundingClientRect().height;
  return e.style.removeProperty("height"), Math.abs(t - r) < 0.5;
}
function Nt(e) {
  const t = [], r = [...e.querySelectorAll("*")], n = r.filter((o) => !o.hasAttribute("style")), i = r.filter((o) => o instanceof HTMLElement && Ct(o));
  for (const o of i)
    vt(o) && (o.setAttribute(P, ""), t.push(o));
  for (const o of [e, ...r])
    !o.scrollTop && !o.scrollLeft || (o.setAttribute(T, `${o.scrollLeft} ${o.scrollTop}`), t.push(o));
  return () => {
    for (const o of t)
      o.removeAttribute(P), o.removeAttribute(T);
    for (const o of n)
      o.getAttribute("style") === "" && o.removeAttribute("style");
  };
}
function Tt(e) {
  if (!(e instanceof Element))
    return;
  const t = [...e.querySelectorAll(`[${T}]`)];
  for (const r of e.hasAttribute(T) ? [e, ...t] : t) {
    const [n, i] = (r.getAttribute(T) ?? "0 0").split(" ").map(Number);
    r.removeAttribute(T), r.style.overflow = "hidden";
    for (const o of r.children)
      o.style.translate = `${-n}px ${-i}px`;
  }
}
function At(e, t) {
  const r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT);
  let n = 0;
  for (; n <= t && r.nextNode(); )
    n++;
  return n;
}
function kt(e, t) {
  return t.width <= window.innerWidth && t.height <= window.innerHeight && At(e, J) <= J;
}
function Rt(e) {
  let t = null, r = null;
  for (let n = e; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    const i = n.getBoundingClientRect();
    if (!kt(n, i) || t && i.width * i.height > window.innerWidth * window.innerHeight / 2)
      break;
    n instanceof HTMLElement && (r ?? (r = n), /^(?:inline|contents|none|table-row|table-row-group|table-header-group|table-footer-group|table-cell)$/.test(getComputedStyle(n).display) || (t = n));
  }
  return t ?? (t = r), t && t.offsetWidth && t.offsetHeight ? t : null;
}
function Dt(e) {
  for (let t = e; t; t = t.parentElement) {
    const r = getComputedStyle(t).backgroundColor;
    if (r && r !== "transparent" && !/^rgba\(.*, 0\)$/.test(r))
      return r;
  }
  return "#ffffff";
}
function Ft(e) {
  let t = 0;
  for (let r = e; ; t++) {
    const n = getComputedStyle(r), i = [...r.childNodes].find((a) => a.nodeType === Node.ELEMENT_NODE || a.nodeType === Node.TEXT_NODE && /\S/.test(a.nodeValue));
    if (!/^(?:block|list-item)$/.test(n.display) || n.overflow !== "visible" || n.float !== "none" || /^(?:absolute|fixed)$/.test(n.position) || D(n.paddingTop) || D(n.borderTopWidth) || !(i instanceof HTMLElement))
      return t;
    const o = getComputedStyle(i);
    if (!/^(?:block|list-item|table|flex|grid|flow-root)$/.test(o.display) || o.float !== "none" || /^(?:absolute|fixed)$/.test(o.position))
      return t;
    r = i;
  }
}
async function It(e, t, r) {
  const n = Rt(e);
  if (!n)
    return null;
  const i = n.getBoundingClientRect(), o = e.getBoundingClientRect(), a = n.offsetWidth, s = n.offsetHeight, f = a / i.width, u = Math.min(window.devicePixelRatio || 1, 2), l = Dt(n), g = getComputedStyle(n).display, d = Ft(n), m = Nt(n), p = await St(n, {
    onCloneNode: (w) => {
      let y = w;
      for (let b = 0; b < d; b++)
        y = y?.firstElementChild ?? null, y?.style.setProperty("margin-top", "0", "important");
      Tt(w);
    },
    onCloneEachNode: (w) => {
      if (w instanceof Element && w.hasAttribute(P)) {
        const y = w.style;
        y.removeProperty("height"), y.removeProperty("block-size"), w.removeAttribute(P);
      }
    },
    scale: u,
    width: a,
    height: s,
    filter: (w) => w !== t,
    style: {
      display: g === "inline" ? "inline-block" : g === "table-cell" || g.startsWith("table-") ? "block" : g,
      position: "relative",
      inset: "auto",
      float: "none",
      margin: "0",
      transform: "none",
      translate: "none",
      scale: "none",
      rotate: "none",
      boxSizing: "border-box",
      minWidth: "0",
      minHeight: "0",
      maxWidth: "none",
      maxHeight: "none"
    },
    timeout: 2e3
  }).finally(m), c = document.createElement("canvas");
  c.width = Math.round((a + N * 2) * u), c.height = Math.round((s + N * 2) * u);
  const h = c.getContext("2d");
  return h.scale(u, u), h.fillStyle = l, h.fillRect(0, 0, c.width, c.height), h.drawImage(p, N, N, a, s), h.strokeStyle = r, h.lineWidth = 3, h.strokeRect(N + (o.left - i.left) * f - 2, N + (o.top - i.top) * f - 2, o.width * f + 4, o.height * f + 4), { element: c.toDataURL("image/png") };
}
export {
  It as captureShots,
  Rt as pickBlock
};
