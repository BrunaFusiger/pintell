// @__NO_SIDE_EFFECTS__
function Ni(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const fe = {}, en = [], vt = () => {
}, hr = () => !1, Es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ts = (e) => e.startsWith("onUpdate:"), de = Object.assign, Li = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ca = Object.prototype.hasOwnProperty, se = (e, t) => ca.call(e, t), j = Array.isArray, Ht = (e) => dn(e) === "[object Map]", gs = (e) => dn(e) === "[object Set]", yo = (e) => dn(e) === "[object Date]", z = (e) => typeof e == "function", xe = (e) => typeof e == "string", mt = (e) => typeof e == "symbol", ae = (e) => e !== null && typeof e == "object", gr = (e) => (ae(e) || z(e)) && z(e.then) && z(e.catch), vr = Object.prototype.toString, dn = (e) => vr.call(e), ua = (e) => dn(e).slice(8, -1), Ms = (e) => dn(e) === "[object Object]", Ii = (e) => xe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wn = /* @__PURE__ */ Ni(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), fa = 1e4, Os = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > fa && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, da = /-\w/g, $e = /* @__PURE__ */ Os((e) => e.replace(da, (t) => t.slice(1).toUpperCase())), pa = /\B([A-Z])/g, Ge = /* @__PURE__ */ Os(
  (e) => e.replace(pa, "-$1").toLowerCase()
), mr = /* @__PURE__ */ Os((e) => e.charAt(0).toUpperCase() + e.slice(1)), Qs = /* @__PURE__ */ Os((e) => e ? `on${mr(e)}` : ""), gt = (e, t) => !Object.is(e, t), ds = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, xr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Di = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, xi = (e) => {
  const t = xe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let bo;
const Ps = () => bo || (bo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function et(e) {
  if (j(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = xe(s) ? ma(s) : et(s);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (xe(e) || ae(e))
    return e;
}
const ha = /;(?![^(]*\))/g, ga = /:([^]+)/, va = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ma(e) {
  const t = {};
  return e.replace(va, (n) => n.startsWith("/*") ? "" : n).split(ha).forEach((n) => {
    if (n) {
      const s = n.split(ga);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ce(e) {
  let t = "";
  if (xe(e))
    t = e;
  else if (j(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ce(e[n]);
      s && (t += s + " ");
    }
  else if (ae(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const xa = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ya = /* @__PURE__ */ Ni(xa);
function yr(e) {
  return !!e || e === "";
}
function ba(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = Rs(e[i], t[i], n);
  return s;
}
function _o(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const o of e) {
    let r = -1;
    for (let l = 0; l < s.length; l++)
      if (!i[l] && Rs(o, s[l], n)) {
        r = l;
        break;
      }
    if (r < 0) return !1;
    i[r] = 1;
  }
  return !0;
}
function _a(e, t, n) {
  let s = Ht(e), i = Ht(t);
  if (s || i || (s = gs(e), i = gs(t), s || i))
    return s && i ? _o(e, t, n) : !1;
  const o = Object.keys(e).length, r = Object.keys(t).length;
  if (o !== r)
    return !1;
  for (const l in e) {
    const a = se(e, l), p = se(t, l);
    if (a && !p || !a && p || !Rs(e[l], t[l], n))
      return !1;
  }
  return Co(e) === Co(t);
}
function wo(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, o] = n;
  if (i.has(e) || o.has(t))
    return i.get(e) === t && o.get(t) === e;
  i.set(e, t), o.set(t, e);
  const r = s(e, t, n);
  return i.delete(e), o.delete(t), r;
}
function Rs(e, t, n) {
  if (e === t) return !0;
  let s = yo(e), i = yo(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = mt(e), i = mt(t), s || i ? e === t : (s = j(e), i = j(t), s || i ? s && i ? wo(e, t, n, ba) : !1 : (s = ae(e), i = ae(t), s || i ? !s || !i ? !1 : wo(e, t, n, _a) : String(e) === String(t))));
}
function Co(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? dn(e) : String(e);
}
const br = (e) => !!(e && e.__v_isRef === !0), ee = (e) => xe(e) ? e : e == null ? "" : j(e) || ae(e) && (e.toString === vr || !z(e.toString)) ? br(e) ? ee(e.value) : JSON.stringify(e, _r, 2) : String(e), _r = (e, t) => br(t) ? _r(e, t.value) : Ht(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], o) => (n[ei(s, o) + " =>"] = i, n),
    {}
  )
} : gs(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ei(n))
} : mt(t) ? ei(t) : ae(t) && !j(t) && !Ms(t) ? String(t) : t, ei = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    mt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Oe;
class wa {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Oe && (Oe.active ? (this.parent = Oe, this.index = (Oe.scopes || (Oe.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Oe;
      try {
        return Oe = this, t();
      } finally {
        Oe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Oe, Oe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Oe === this)
        Oe = this.prevScope;
      else {
        let t = Oe;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ca() {
  return Oe;
}
let he;
const ti = /* @__PURE__ */ new WeakSet();
class wr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && (Oe.active ? Oe.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ti.has(this) && (ti.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || kr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ko(this), Sr(this);
    const t = he, n = at;
    he = this, at = !0;
    try {
      return this.fn();
    } finally {
      Ar(this), he = t, at = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ji(t);
      this.deps = this.depsTail = void 0, ko(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ti.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    yi(this) && this.run();
  }
  get dirty() {
    return yi(this);
  }
}
let Cr = 0, Cn, kn;
function kr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = kn, kn = e;
    return;
  }
  e.next = Cn, Cn = e;
}
function Fi() {
  Cr++;
}
function Hi() {
  if (--Cr > 0)
    return;
  if (kn) {
    let t = kn;
    for (kn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Cn; ) {
    let t = Cn;
    for (Cn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ar(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), ji(s), ka(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function yi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Er(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Er(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === On) || (e.globalVersion = On, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !yi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = he, s = at;
  he = e, at = !0;
  try {
    Sr(e);
    const i = e.fn(e._value);
    (t.version === 0 || gt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    he = n, at = s, Ar(e), e.flags &= -3;
  }
}
function ji(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      ji(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ka(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let at = !0;
const Tr = [];
function xt() {
  Tr.push(at), at = !1;
}
function yt() {
  const e = Tr.pop();
  at = e === void 0 ? !0 : e;
}
function ko(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = he;
    he = void 0;
    try {
      t();
    } finally {
      he = n;
    }
  }
}
let On = 0;
class Sa {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ki {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!he || !at || he === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== he)
      n = this.activeLink = new Sa(he, this), he.deps ? (n.prevDep = he.depsTail, he.depsTail.nextDep = n, he.depsTail = n) : he.deps = he.depsTail = n, Mr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = he.depsTail, n.nextDep = void 0, he.depsTail.nextDep = n, he.depsTail = n, he.deps === n && (he.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, On++, this.notify(t);
  }
  notify(t) {
    Fi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Hi();
    }
  }
}
function Mr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Mr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const bi = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ Symbol(
  ""
), _i = /* @__PURE__ */ Symbol(
  ""
), Pn = /* @__PURE__ */ Symbol(
  ""
);
function Re(e, t, n) {
  if (at && he) {
    let s = bi.get(e);
    s || bi.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Ki()), i.map = s, i.key = n), i.track();
  }
}
function At(e, t, n, s, i, o) {
  const r = bi.get(e);
  if (!r) {
    On++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (Fi(), t === "clear")
    r.forEach(l);
  else {
    const a = j(e), p = a && Ii(n);
    if (a && n === "length") {
      const f = Number(s);
      r.forEach((v, _) => {
        (_ === "length" || _ === Pn || !mt(_) && _ >= f) && l(v);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && l(r.get(n)), p && l(r.get(Pn)), t) {
        case "add":
          a ? p && l(r.get("length")) : (l(r.get(tn)), Ht(e) && l(r.get(_i)));
          break;
        case "delete":
          a || (l(r.get(tn)), Ht(e) && l(r.get(_i)));
          break;
        case "set":
          Ht(e) && l(r.get(tn));
          break;
      }
  }
  Hi();
}
function on(e) {
  const t = /* @__PURE__ */ re(e);
  return t === e || (Re(t, "iterate", Pn), /* @__PURE__ */ nt(e)) ? t : /* @__PURE__ */ bt(e) ? /* @__PURE__ */ jt(e) ? t.map((n) => Kt(st(n))) : t.map(Kt) : t.map(st);
}
function Ns(e) {
  return Re(e = /* @__PURE__ */ re(e), "iterate", Pn), e;
}
function dt(e, t) {
  return /* @__PURE__ */ bt(e) ? Kt(/* @__PURE__ */ jt(e) ? st(t) : t) : st(t);
}
const Aa = {
  __proto__: null,
  [Symbol.iterator]() {
    return ni(this, Symbol.iterator, (e) => dt(this, e));
  },
  concat(...e) {
    return on(this).concat(
      ...e.map((t) => j(t) ? on(t) : t)
    );
  },
  entries() {
    return ni(this, "entries", (e) => (e[1] = dt(this, e[1]), e));
  },
  every(e, t) {
    return Ct(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ct(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => dt(this, s)),
      arguments
    );
  },
  find(e, t) {
    return Ct(
      this,
      "find",
      e,
      t,
      (n) => dt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Ct(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ct(
      this,
      "findLast",
      e,
      t,
      (n) => dt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Ct(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ct(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return si(this, "includes", e);
  },
  indexOf(...e) {
    return si(this, "indexOf", e);
  },
  join(e) {
    return on(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return si(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ct(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hn(this, "pop");
  },
  push(...e) {
    return hn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ao(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ao(this, "reduceRight", e, t);
  },
  shift() {
    return hn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ct(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hn(this, "splice", e);
  },
  toReversed() {
    return on(this).toReversed();
  },
  toSorted(e) {
    return on(this).toSorted(e);
  },
  toSpliced(...e) {
    return on(this).toSpliced(...e);
  },
  unshift(...e) {
    return hn(this, "unshift", e);
  },
  values() {
    return ni(this, "values", (e) => dt(this, e));
  }
};
function ni(e, t, n) {
  const s = Ns(e), i = s[t], o = i.call(s);
  if (s !== e && !/* @__PURE__ */ nt(e)) {
    if (o[Symbol.toStringTag] === "Array Iterator") {
      const r = Object.create(Object.getPrototypeOf(o));
      return r.next = () => So(o.next(), n), i !== Or[t] && Object.defineProperties(r, {
        return: {
          get() {
            const l = o.return;
            return typeof l == "function" ? l.bind(o) : l;
          }
        },
        throw: {
          get() {
            const l = o.throw;
            return typeof l == "function" ? l.bind(o) : l;
          }
        }
      }), r;
    }
    o._next = o.next, o.next = () => So(o._next(), n);
  }
  return o;
}
function So(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Or = Array.prototype;
function Ct(e, t, n, s, i, o) {
  const r = Ns(e), l = r !== e && !/* @__PURE__ */ nt(e), a = r[t];
  if (a !== Or[t]) {
    const v = a.apply(e, o);
    return l ? st(v) : v;
  }
  let p = n;
  r !== e && (l ? p = function(v, _) {
    return n.call(this, dt(e, v), _, e);
  } : n.length > 2 && (p = function(v, _) {
    return n.call(this, v, _, e);
  }));
  const f = a.call(r, p, s);
  return l && i ? i(f) : f;
}
function Ao(e, t, n, s) {
  const i = Ns(e), o = i !== e && !/* @__PURE__ */ nt(e);
  let r = n, l = !1;
  i !== e && (o ? (l = s.length === 0, r = function(p, f, v) {
    return l && (l = !1, p = dt(e, p)), n.call(this, p, dt(e, f), v, e);
  }) : n.length > 3 && (r = function(p, f, v) {
    return n.call(this, p, f, v, e);
  }));
  const a = i[t](r, ...s);
  return l ? dt(e, a) : a;
}
function si(e, t, n) {
  const s = /* @__PURE__ */ re(e);
  Re(s, "iterate", Pn);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Ui(n[0]) ? (n[0] = /* @__PURE__ */ re(n[0]), s[t](...n)) : i;
}
function hn(e, t, n = []) {
  xt(), Fi();
  const s = (/* @__PURE__ */ re(e))[t].apply(e, n);
  return Hi(), yt(), s;
}
const Ea = /* @__PURE__ */ Ni("__proto__,__v_isRef,__isVue"), Pr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(mt)
);
function Ta(e) {
  mt(e) || (e = String(e));
  const t = /* @__PURE__ */ re(this);
  return Re(t, "has", e), t.hasOwnProperty(e);
}
class Rr {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return s === (i ? o ? Ha : Dr : o ? Ir : Lr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = j(t);
    if (!i) {
      let a;
      if (r && (a = Aa[n]))
        return a;
      if (n === "hasOwnProperty")
        return Ta;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Le(t) ? t : s
    );
    if ((mt(n) ? Pr.has(n) : Ea(n)) || (i || Re(t, "get", n), o))
      return l;
    if (/* @__PURE__ */ Le(l)) {
      const a = r && Ii(n) ? l : l.value;
      return i && ae(a) ? /* @__PURE__ */ Ci(a) : a;
    }
    return ae(l) ? i ? /* @__PURE__ */ Ci(l) : /* @__PURE__ */ Bi(l) : l;
  }
}
class Nr extends Rr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let o = t[n];
    const r = j(t) && Ii(n);
    if (!this._isShallow) {
      const p = /* @__PURE__ */ bt(o);
      if (!/* @__PURE__ */ nt(s) && !/* @__PURE__ */ bt(s) && (o = /* @__PURE__ */ re(o), s = /* @__PURE__ */ re(s)), !r && /* @__PURE__ */ Le(o) && !/* @__PURE__ */ Le(s))
        return p || (o.value = s), !0;
    }
    const l = r ? Number(n) < t.length : se(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Le(t) ? t : i
    );
    return t === /* @__PURE__ */ re(i) && a && (l ? gt(s, o) && At(t, "set", n, s) : At(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = se(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && At(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!mt(n) || !Pr.has(n)) && Re(t, "has", n), s;
  }
  ownKeys(t) {
    return Re(
      t,
      "iterate",
      j(t) ? "length" : tn
    ), Reflect.ownKeys(t);
  }
}
class Ma extends Rr {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Oa = /* @__PURE__ */ new Nr(), Pa = /* @__PURE__ */ new Ma(), Ra = /* @__PURE__ */ new Nr(!0);
const wi = (e) => e, ts = (e) => Reflect.getPrototypeOf(e);
function Na(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, o = /* @__PURE__ */ re(i), r = Ht(o), l = e === "entries" || e === Symbol.iterator && r, a = e === "keys" && r, p = i[e](...s), f = n ? wi : t ? Kt : st;
    return !t && Re(
      o,
      "iterate",
      a ? _i : tn
    ), de(
      // inheriting all iterator properties
      Object.create(p),
      {
        // iterator protocol
        next() {
          const { value: v, done: _ } = p.next();
          return _ ? { value: v, done: _ } : {
            value: l ? [f(v[0]), f(v[1])] : f(v),
            done: _
          };
        }
      }
    );
  };
}
function ns(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function La(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ re(o), l = /* @__PURE__ */ re(i);
      e || (gt(i, l) && Re(r, "get", i), Re(r, "get", l));
      const { has: a } = ts(r), p = t ? wi : e ? Kt : st;
      if (a.call(r, i))
        return p(o.get(i));
      if (a.call(r, l))
        return p(o.get(l));
      o !== r && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Re(/* @__PURE__ */ re(i), "iterate", tn), i.size;
    },
    has(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ re(o), l = /* @__PURE__ */ re(i);
      return e || (gt(i, l) && Re(r, "has", i), Re(r, "has", l)), i === l ? o.has(i) : o.has(i) || o.has(l);
    },
    forEach(i, o) {
      const r = this, l = r.__v_raw, a = /* @__PURE__ */ re(l), p = t ? wi : e ? Kt : st;
      return !e && Re(a, "iterate", tn), l.forEach((f, v) => i.call(o, p(f), p(v), r));
    }
  };
  return de(
    n,
    e ? {
      add: ns("add"),
      set: ns("set"),
      delete: ns("delete"),
      clear: ns("clear")
    } : {
      add(i) {
        const o = /* @__PURE__ */ re(this), r = ts(o), l = /* @__PURE__ */ re(i), a = !t && !/* @__PURE__ */ nt(i) && !/* @__PURE__ */ bt(i) ? l : i;
        return r.has.call(o, a) || gt(i, a) && r.has.call(o, i) || gt(l, a) && r.has.call(o, l) || (o.add(a), At(o, "add", a, a)), this;
      },
      set(i, o) {
        !t && !/* @__PURE__ */ nt(o) && !/* @__PURE__ */ bt(o) && (o = /* @__PURE__ */ re(o));
        const r = /* @__PURE__ */ re(this), { has: l, get: a } = ts(r);
        let p = l.call(r, i);
        p || (i = /* @__PURE__ */ re(i), p = l.call(r, i));
        const f = a.call(r, i);
        return r.set(i, o), p ? gt(o, f) && At(r, "set", i, o) : At(r, "add", i, o), this;
      },
      delete(i) {
        const o = /* @__PURE__ */ re(this), { has: r, get: l } = ts(o);
        let a = r.call(o, i);
        a || (i = /* @__PURE__ */ re(i), a = r.call(o, i)), l && l.call(o, i);
        const p = o.delete(i);
        return a && At(o, "delete", i, void 0), p;
      },
      clear() {
        const i = /* @__PURE__ */ re(this), o = i.size !== 0, r = i.clear();
        return o && At(
          i,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Na(i, e, t);
  }), n;
}
function Wi(e, t) {
  const n = La(e, t);
  return (s, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    se(n, i) && i in s ? n : s,
    i,
    o
  );
}
const Ia = {
  get: /* @__PURE__ */ Wi(!1, !1)
}, Da = {
  get: /* @__PURE__ */ Wi(!1, !0)
}, Fa = {
  get: /* @__PURE__ */ Wi(!0, !1)
};
const Lr = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ new WeakMap(), Ha = /* @__PURE__ */ new WeakMap();
function ja(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Bi(e) {
  return /* @__PURE__ */ bt(e) ? e : $i(
    e,
    !1,
    Oa,
    Ia,
    Lr
  );
}
// @__NO_SIDE_EFFECTS__
function Ka(e) {
  return $i(
    e,
    !1,
    Ra,
    Da,
    Ir
  );
}
// @__NO_SIDE_EFFECTS__
function Ci(e) {
  return $i(
    e,
    !0,
    Pa,
    Fa,
    Dr
  );
}
function $i(e, t, n, s, i) {
  if (!ae(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const r = ja(ua(e));
  if (r === 0)
    return e;
  const l = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function jt(e) {
  return /* @__PURE__ */ bt(e) ? /* @__PURE__ */ jt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function bt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function nt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ui(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function re(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ re(t) : e;
}
function Wa(e) {
  return !se(e, "__v_skip") && Object.isExtensible(e) && xr(e, "__v_skip", !0), e;
}
const st = (e) => ae(e) ? /* @__PURE__ */ Bi(e) : e, Kt = (e) => ae(e) ? /* @__PURE__ */ Ci(e) : e;
// @__NO_SIDE_EFFECTS__
function Le(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return Fr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  return Fr(e, !0);
}
function Fr(e, t) {
  return /* @__PURE__ */ Le(e) ? e : new Ba(e, t);
}
class Ba {
  constructor(t, n) {
    this.dep = new Ki(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ re(t), this._value = n ? t : st(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ nt(t) || /* @__PURE__ */ bt(t);
    t = s ? t : /* @__PURE__ */ re(t), gt(t, n) && (this._rawValue = t, this._value = s ? t : st(t), this.dep.trigger());
  }
}
function It(e) {
  return /* @__PURE__ */ Le(e) ? e.value : e;
}
const $a = {
  get: (e, t, n) => t === "__v_raw" ? e : It(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Le(i) && !/* @__PURE__ */ Le(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Hr(e) {
  return /* @__PURE__ */ jt(e) ? e : new Proxy(e, $a);
}
class Ua {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ki(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = On - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    he !== this)
      return kr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Er(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function za(e, t, n = !1) {
  let s, i;
  return z(e) ? s = e : (s = e.get, i = e.set), new Ua(s, i, n);
}
const is = {}, vs = /* @__PURE__ */ new WeakMap();
let Zt;
function Va(e, t = !1, n = Zt) {
  if (n) {
    let s = vs.get(n);
    s || vs.set(n, s = []), s.push(e);
  }
}
function Ya(e, t, n = fe) {
  const { immediate: s, deep: i, once: o, scheduler: r, augmentJob: l, call: a } = n, p = (L) => i ? L : /* @__PURE__ */ nt(L) || i === !1 || i === 0 ? Et(L, 1) : Et(L);
  let f, v, _, A, F = !1, N = !1;
  if (/* @__PURE__ */ Le(e) ? (v = () => e.value, F = /* @__PURE__ */ nt(e)) : /* @__PURE__ */ jt(e) ? (v = () => p(e), F = !0) : j(e) ? (N = !0, F = e.some((L) => /* @__PURE__ */ jt(L) || /* @__PURE__ */ nt(L)), v = () => e.map((L) => {
    if (/* @__PURE__ */ Le(L))
      return L.value;
    if (/* @__PURE__ */ jt(L))
      return p(L);
    if (z(L))
      return a ? a(L, 2) : L();
  })) : z(e) ? t ? v = a ? () => a(e, 2) : e : v = () => {
    if (_) {
      xt();
      try {
        _();
      } finally {
        yt();
      }
    }
    const L = Zt;
    Zt = f;
    try {
      return a ? a(e, 3, [A]) : e(A);
    } finally {
      Zt = L;
    }
  } : v = vt, t && i) {
    const L = v, Z = i === !0 ? 1 / 0 : i;
    v = () => Et(L(), Z);
  }
  const J = Ca(), D = () => {
    f.stop(), J && J.active && Li(J.effects, f);
  };
  if (o && t) {
    const L = t;
    t = (...Z) => {
      try {
        return L(...Z);
      } finally {
        D();
      }
    };
  }
  let $ = N ? new Array(e.length).fill(is) : is;
  const U = (L) => {
    if (!(!(f.flags & 1) || !f.dirty && !L))
      if (t) {
        const Z = f.run();
        if (L || i || F || (N ? Z.some((te, ie) => gt(te, $[ie])) : gt(Z, $))) {
          const te = Zt;
          xt();
          try {
            _ && _(), Zt = f;
            const ie = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              $ === is ? void 0 : N && $[0] === is ? [] : $,
              A
            ];
            $ = Z, a ? a(t, 3, ie) : (
              // @ts-expect-error
              t(...ie)
            );
          } finally {
            Zt = te, yt();
          }
        }
      } else
        f.run();
  };
  return l && l(U), f = new wr(v), f.scheduler = r ? () => r(U, !1) : U, A = (L) => Va(L, !1, f), _ = f.onStop = () => {
    const L = vs.get(f);
    if (L) {
      if (a)
        a(L, 4);
      else
        for (const Z of L) Z();
      vs.delete(f);
    }
  }, t ? s ? U(!0) : $ = f.run() : r ? r(U.bind(null, !0), !0) : f.run(), D.pause = f.pause.bind(f), D.resume = f.resume.bind(f), D.stop = D, D;
}
function Et(e, t = 1 / 0, n) {
  if (t <= 0 || !ae(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Le(e))
    Et(e.value, t, n);
  else if (j(e))
    for (let s = 0; s < e.length; s++)
      Et(e[s], t, n);
  else if (gs(e) || Ht(e))
    e.forEach((s) => {
      Et(s, t, n);
    });
  else if (Ms(e)) {
    for (const s in e)
      Et(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && Et(e[s], t, n);
  }
  return e;
}
function Wn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    Ls(i, t, n);
  }
}
function it(e, t, n, s) {
  if (z(e)) {
    const i = Wn(e, t, n, s);
    return i && gr(i) && i.catch((o) => {
      Ls(o, t, n, void 0, !0);
    }), i;
  }
  if (j(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++)
      i.push(it(e[o], t, n, s));
    return i;
  }
}
function Ls(e, t, n, s = !0, i = !1) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || fe;
  if (t) {
    let a = t.parent;
    const p = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const v = a.ec;
      if (v && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let _ = 0; _ < v.length; _++)
          if (v[_](e, p, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (r) {
      xt(), Wn(r, null, 10, [
        e,
        p,
        f
      ]), yt();
      return;
    }
  }
  Ga(e, n, o, s, l);
}
function Ga(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const He = [];
let rt = -1;
const pt = [];
let Dt = null, ln = 0;
const jr = /* @__PURE__ */ Promise.resolve();
let ms = null;
function ot(e) {
  const t = ms || jr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Xa(e) {
  let t = rt + 1, n = He.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = He[s], o = Rn(i);
    o < e || o === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Is(e) {
  if (!(e.flags & 1)) {
    const t = Rn(e), n = He[He.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Rn(n) ? He.push(e) : He.splice(Xa(t), 0, e), e.flags |= 1, Kr();
  }
}
function Kr() {
  ms || (ms = jr.then($r));
}
function qa(e) {
  if (!j(e))
    Dt && e.id === -1 ? Dt.splice(ln + 1, 0, e) : e.flags & 1 || (pt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      pt.push(e[t]);
  Kr();
}
function Wr(e, t, n, s = rt + 1) {
  for (; s < He.length; s++) {
    const i = He[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      He.splice(s, 1), s = e ? s - 1 : rt, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Br(e, t, n = 0) {
  if (pt.length) {
    let s = pt, i = 0;
    if (t) {
      s = [];
      for (let r = 0; r < pt.length; r++) {
        const l = pt[r];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? pt[i++] = l : s.push(l);
      }
    }
    const o = [...new Set(s)].sort((r, l) => Rn(r) - Rn(l));
    if (pt.length = i, Dt) {
      for (let r = 0; r < o.length; r++)
        Dt.push(o[r]);
      return;
    }
    for (Dt = o, ln = 0; ln < Dt.length; ln++) {
      const r = Dt[ln];
      r.flags & 4 && (r.flags &= -2), r.flags & 8 || r(), r.flags &= -2;
    }
    Dt = null, ln = 0;
  }
}
let ii = !1;
function Ja(e, t) {
  if (ii) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(pt);
  e(), ii = !0;
  try {
    Wr(void 0, t), Br(void 0, n, t);
  } finally {
    ii = !1;
  }
}
const Rn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function $r(e) {
  try {
    for (rt = 0; rt < He.length; rt++) {
      const t = He[rt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Wn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; rt < He.length; rt++) {
      const t = He[rt];
      t && (t.flags &= -2);
    }
    rt = -1, He.length = 0, Br(), ms = null, (He.length || pt.length) && $r();
  }
}
let tt = null, Ur = null;
function xs(e) {
  const t = tt;
  return tt = e, Ur = e && e.type.__scopeId || null, t;
}
function Ie(e, t = tt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Cs(-1);
    const o = xs(t), r = nn.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let a = nn.length; a > r; a--) xl();
      xs(o), s._d && Cs(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Za(e, t) {
  if (tt === null)
    return e;
  const n = Ks(tt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, r, l, a = fe] = t[i];
    o && (z(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && Et(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function Xt(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (s === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (i = l, l._mount = void 0);
  }
  const o = i.dirs, r = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    let a = o[l];
    r ? a.oldValue = r[l].value : s === "mounted" && a.oldValue !== void 0 && (a = de({}, a, { oldValue: void 0 }));
    let p = a.dir[s];
    p && (xt(), it(p, n, 8, [
      e.el,
      a,
      i,
      t
    ]), yt());
  }
}
function Qa(e, t) {
  if (je) {
    let n = je.provides;
    const s = je.parent && je.parent.provides;
    s === n && (n = je.provides = Object.create(s)), n[e] = t;
  }
}
function ps(e, t, n = !1) {
  const s = Xi();
  if (s || cn) {
    let i = cn ? cn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && z(t) ? t.call(s && s.proxy) : t;
  }
}
const ec = /* @__PURE__ */ Symbol.for("v-scx"), tc = () => ps(ec);
function lt(e, t, n) {
  return zr(e, t, n);
}
function zr(e, t, n = fe) {
  const { immediate: s, deep: i, flush: o, once: r } = n, l = de({}, n), a = t && s || !t && o !== "post";
  let p;
  if (jn) {
    if (o === "sync") {
      const A = tc();
      p = A.__watcherHandles || (A.__watcherHandles = []);
    } else if (!a) {
      const A = () => {
      };
      return A.stop = vt, A.resume = vt, A.pause = vt, A;
    }
  }
  const f = je;
  l.call = (A, F, N) => it(A, f, F, N);
  let v = !1;
  o === "post" ? l.scheduler = (A) => {
    A.i = f, Fe(A, f && f.suspense);
  } : o !== "sync" && (v = !0, l.scheduler = (A, F) => {
    F ? A() : Is(A);
  }), l.augmentJob = (A) => {
    t && (A.flags |= 4), v && (A.flags |= 2, f && (A.id = f.uid, A.i = f));
  };
  const _ = Ya(e, t, l);
  return jn && (p ? p.push(_) : a && _()), _;
}
function nc(e, t, n) {
  const s = this.proxy, i = xe(e) ? e.includes(".") ? Vr(s, e) : () => s[e] : e.bind(s, s);
  let o;
  z(t) ? o = t : (o = t.handler, n = t);
  const r = Bn(this), l = zr(i, o.bind(s), n);
  return r(), l;
}
function Vr(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const sc = /* @__PURE__ */ Symbol("_vte"), Ds = (e) => e.__isTeleport, Ye = /* @__PURE__ */ Symbol("_leaveCb"), gn = /* @__PURE__ */ Symbol("_enterCb");
function Yr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Vi(() => {
    e.isMounted = !0;
  }), _s(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ze = [Function, Array], Gr = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ze,
  onEnter: Ze,
  onAfterEnter: Ze,
  onEnterCancelled: Ze,
  // leave
  onBeforeLeave: Ze,
  onLeave: Ze,
  onAfterLeave: Ze,
  onLeaveCancelled: Ze,
  // appear
  onBeforeAppear: Ze,
  onAppear: Ze,
  onAfterAppear: Ze,
  onAppearCancelled: Ze
}, ic = {
  name: "BaseTransition",
  props: Gr,
  setup(e, { slots: t }) {
    const n = Xi(), s = Yr();
    return () => {
      const i = t.default && zi(t.default(), !0), o = i && i.length ? Xr(i) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ve() : void 0
      );
      if (!o)
        return;
      const r = /* @__PURE__ */ re(e), { mode: l } = r;
      if (s.isLeaving)
        return oi(o);
      const a = ys(o);
      if (!a)
        return oi(o);
      const p = Nn(
        a,
        r,
        s,
        n
      );
      a.type !== Ne && Tt(a, p);
      let f = n.subTree && ys(n.subTree);
      if (f && f.type !== Ne && !Qt(f, a) && Ln(n.subTree)) {
        let v = Nn(
          f,
          r,
          s,
          n
        );
        if (Tt(f, v), l === "out-in" && a.type !== Ne)
          return s.isLeaving = !0, v.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const _ = () => {
                  n.job.flags & 8 || n.update();
                };
                _.i = n, Is(_);
              } else
                n.update();
            delete v.afterLeave, f = void 0;
          }, oi(o);
        l === "in-out" && a.type !== Ne ? v.delayLeave = (_, A, F) => {
          const N = qr(
            s,
            f
          );
          N[String(f.key)] = f, _[Ye] = () => {
            A(), _[Ye] = void 0, delete p.delayedLeave, f = void 0;
          }, p.delayedLeave = () => {
            F(), delete p.delayedLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return o;
    };
  }
};
function Xr(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ne) {
        t = n;
        break;
      }
  }
  return t;
}
const oc = ic;
function qr(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Nn(e, t, n, s) {
  const {
    appear: i,
    mode: o,
    persisted: r = !1,
    onBeforeEnter: l,
    onEnter: a,
    onAfterEnter: p,
    onEnterCancelled: f,
    onBeforeLeave: v,
    onLeave: _,
    onAfterLeave: A,
    onLeaveCancelled: F,
    onBeforeAppear: N,
    onAppear: J,
    onAfterAppear: D,
    onAppearCancelled: $
  } = t, U = String(e.key), L = qr(n, e), Z = (P, V) => {
    P && it(
      P,
      s,
      9,
      V
    );
  }, te = (P, V) => {
    const O = V[1];
    Z(P, V), j(P) ? P.every((ne) => ne.length <= 1) && O() : P.length <= 1 && O();
  }, ie = {
    mode: o,
    persisted: r,
    beforeEnter(P) {
      let V = l;
      if (!n.isMounted)
        if (i)
          V = N || l;
        else
          return;
      P[Ye] && P[Ye](
        !0
        /* cancelled */
      );
      const O = L[U];
      if (O && Qt(e, O)) {
        let ne = O.el[Ye];
        if (!ne) {
          const M = Ln(O);
          ne = M && M.el[Ye];
        }
        ne && ne();
      }
      Z(V, [P]);
    },
    enter(P) {
      if (P[Ye]) {
        ie.delayedLeave && ie.delayedLeave();
        return;
      }
      let V = a, O = p, ne = f;
      if (!n.isMounted)
        if (i)
          V = J || a, O = D || p, ne = $ || f;
        else
          return;
      let M = !1;
      P[gn] = (ye) => {
        M || (M = !0, ye ? Z(ne, [P]) : Z(O, [P]), ie.delayedLeave && ie.delayedLeave(), P[gn] = void 0);
      };
      const le = P[gn].bind(null, !1);
      V ? te(V, [P, le]) : le();
    },
    leave(P, V) {
      const O = String(e.key);
      if (P[gn] && P[gn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return V();
      Z(v, [P]);
      let ne = !1;
      P[Ye] = (le) => {
        ne || (ne = !0, V(), le ? Z(F, [P]) : Z(A, [P]), P[Ye] = void 0, L[O] === e && delete L[O]);
      };
      const M = P[Ye].bind(null, !1);
      L[O] = e, _ ? te(_, [P, M]) : M();
    },
    clone(P) {
      const V = Nn(P, t, n, s);
      return V.afterLeave = () => {
        ie.afterLeave && ie.afterLeave();
      }, V.delayLeave = (O, ne, M) => {
        ie.delayLeave ? ie.delayLeave(O, ne, M) : M();
      }, V.delayedLeave = () => {
        ie.delayedLeave && ie.delayedLeave();
      }, V;
    }
  };
  return ie;
}
function oi(e) {
  if (Fs(e))
    return e = Wt(e), e.children = null, e;
}
function ys(e) {
  if (!Fs(e))
    return Ds(e.type) && e.children ? Xr(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && z(n.default))
      return n.default();
  }
}
function Tt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Tt(
      Ds(n.type) && ys(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Tt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Ee && j(e.children)) {
    const n = ol(e.children, !1);
    n && Tt(n, t);
  }
}
function zi(e, t = !1, n) {
  let s = [], i = 0;
  for (let o = 0; o < e.length; o++) {
    let r = e[o];
    const l = n == null ? r.key : String(n) + String(r.key != null ? r.key : o);
    r.type === Ee ? (r.patchFlag & 128 && i++, s = s.concat(
      zi(r.children, t, l)
    )) : (t || r.type !== Ne) && s.push(l != null ? Wt(r, { key: l }) : r);
  }
  if (i > 1)
    for (let o = 0; o < s.length; o++)
      s[o].patchFlag = -2;
  return s;
}
function Ln(e) {
  if (e.component)
    return Ln(e.component.subTree);
  if (e.type === Ee) {
    const t = j(e.children) && ol(e.children, !1);
    return t ? Ln(t) : void 0;
  }
  if (e.type !== Ne)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Jr(e, t) {
  return z(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    de({ name: e.name }, t, { setup: e })
  ) : e;
}
function Zr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Eo(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const bs = /* @__PURE__ */ new WeakMap();
function Sn(e, t, n, s, i = !1) {
  if (j(e)) {
    e.forEach(
      (N, J) => Sn(
        N,
        t && (j(t) ? t[J] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (An(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Sn(e, t, n, s.component.subTree);
    return;
  }
  const o = s.shapeFlag & 4 ? Ks(s.component) : s.el, r = i ? null : o, { i: l, r: a } = e, p = t && t.r, f = l.refs === fe ? l.refs = {} : l.refs, v = l.setupState, _ = /* @__PURE__ */ re(v), A = v === fe ? hr : (N) => Eo(f, N) ? !1 : se(_, N), F = (N, J) => !(J && Eo(f, J));
  if (p != null && p !== a) {
    if (To(t), xe(p))
      f[p] = null, A(p) && (v[p] = null);
    else if (/* @__PURE__ */ Le(p)) {
      const N = t;
      F(p, N.k) && (p.value = null), N.k && (f[N.k] = null);
    }
  }
  if (z(a))
    Wn(a, l, 12, [r, f]);
  else {
    const N = xe(a), J = /* @__PURE__ */ Le(a);
    if (N || J) {
      const D = () => {
        if (e.f) {
          const $ = N ? A(a) ? v[a] : f[a] : F() || !e.k ? a.value : f[e.k];
          if (i)
            j($) && Li($, o);
          else if (j($))
            $.includes(o) || $.push(o);
          else if (N)
            f[a] = [o], A(a) && (v[a] = f[a]);
          else {
            const U = [o];
            F(a, e.k) && (a.value = U), e.k && (f[e.k] = U);
          }
        } else N ? (f[a] = r, A(a) && (v[a] = r)) : J && (F(a, e.k) && (a.value = r), e.k && (f[e.k] = r));
      };
      if (r) {
        const $ = () => {
          D(), bs.delete(e);
        };
        $.id = -1, bs.set(e, $), Fe($, n);
      } else
        To(e), D();
    }
  }
}
function To(e) {
  const t = bs.get(e);
  t && (t.flags |= 8, bs.delete(e));
}
Ps().requestIdleCallback;
Ps().cancelIdleCallback;
const An = (e) => !!e.type.__asyncLoader, Fs = (e) => e.type.__isKeepAlive;
function rc(e, t) {
  Qr(e, "a", t);
}
function lc(e, t) {
  Qr(e, "da", t);
}
function Qr(e, t, n = je) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (In(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Fs(i.parent.vnode) && ac(s, t, n, i), i = i.parent;
  }
}
function ac(e, t, n, s) {
  const i = In(
    t,
    e,
    s,
    !0
    /* prepend */
  ), o = In(
    "um",
    () => Li(s[t], i),
    n
  );
  o.flags = 16;
}
function In(e, t, n = je, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...r) => {
      xt();
      const l = Bn(n), a = it(t, n, e, r);
      return l(), yt(), a;
    });
    return s ? i.unshift(o) : i.push(o), o;
  }
}
const Mt = (e) => (t, n = je) => {
  (!jn || e === "sp") && In(e, (...s) => t(...s), n);
}, cc = Mt("bm"), Vi = Mt("m"), uc = Mt(
  "bu"
), el = Mt("u"), _s = Mt(
  "bum"
), fc = Mt("um"), dc = Mt(
  "sp"
), pc = Mt("rtg"), hc = Mt("rtc");
function gc(e, t = je) {
  In("ec", e, t);
}
const vc = /* @__PURE__ */ Symbol.for("v-ndc");
function vn(e, t, n, s) {
  let i;
  const o = n, r = j(e);
  if (r || xe(e)) {
    const l = r && /* @__PURE__ */ jt(e);
    let a = !1, p = !1;
    l && (a = !/* @__PURE__ */ nt(e), p = /* @__PURE__ */ bt(e), e = Ns(e)), i = new Array(e.length);
    for (let f = 0, v = e.length; f < v; f++)
      i[f] = t(
        a ? p ? Kt(st(e[f])) : st(e[f]) : e[f],
        f,
        void 0,
        o
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let l = 0; l < e; l++)
        i[l] = t(l + 1, l, void 0, o);
    }
  else if (ae(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, a) => t(l, a, void 0, o)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let a = 0, p = l.length; a < p; a++) {
        const f = l[a];
        i[a] = t(e[f], f, a, o);
      }
    }
  else
    i = [];
  return i;
}
const ki = (e) => e ? Cl(e) ? Ks(e) : ki(e.parent) : null, En = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ de(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ki(e.parent),
    $root: (e) => ki(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => nl(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Is(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ot.bind(e.proxy)),
    $watch: (e) => nc.bind(e)
  })
), ri = (e, t) => e !== fe && !e.__isScriptSetup && se(e, t), mc = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: o, accessCache: r, type: l, appContext: a } = e;
    if (t[0] !== "$") {
      const _ = r[t];
      if (_ !== void 0)
        switch (_) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (ri(s, t))
          return r[t] = 1, s[t];
        if (i !== fe && se(i, t))
          return r[t] = 2, i[t];
        if (se(o, t))
          return r[t] = 3, o[t];
        if (n !== fe && se(n, t))
          return r[t] = 4, n[t];
        Si && (r[t] = 0);
      }
    }
    const p = En[t];
    let f, v;
    if (p)
      return t === "$attrs" && Re(e.attrs, "get", ""), p(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== fe && se(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      v = a.config.globalProperties, se(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: o } = e;
    return ri(i, t) ? (i[t] = n, !0) : s !== fe && se(s, t) ? (s[t] = n, !0) : se(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: o, type: r }
  }, l) {
    let a;
    return !!(n[l] || e !== fe && l[0] !== "$" && se(e, l) || ri(t, l) || se(o, l) || se(s, l) || se(En, l) || se(i.config.globalProperties, l) || (a = r.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : se(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Mo(e) {
  return j(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Si = !0;
function xc(e) {
  const t = nl(e), n = e.proxy, s = e.ctx;
  Si = !1, t.beforeCreate && Oo(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: o,
    methods: r,
    watch: l,
    provide: a,
    inject: p,
    // lifecycle
    created: f,
    beforeMount: v,
    mounted: _,
    beforeUpdate: A,
    updated: F,
    activated: N,
    deactivated: J,
    beforeDestroy: D,
    beforeUnmount: $,
    destroyed: U,
    unmounted: L,
    render: Z,
    renderTracked: te,
    renderTriggered: ie,
    errorCaptured: P,
    serverPrefetch: V,
    // public API
    expose: O,
    inheritAttrs: ne,
    // assets
    components: M,
    directives: le,
    filters: ye
  } = t;
  if (p && yc(p, s, null), r)
    for (const X in r) {
      const K = r[X];
      z(K) && (s[X] = K.bind(n));
    }
  if (i) {
    const X = i.call(n, n);
    ae(X) && (e.data = /* @__PURE__ */ Bi(X));
  }
  if (Si = !0, o)
    for (const X in o) {
      const K = o[X], _t = z(K) ? K.bind(n, n) : z(K.get) ? K.get.bind(n, n) : vt, pe = !z(K) && z(K.set) ? K.set.bind(n) : vt, _e = ke({
        get: _t,
        set: pe
      });
      Object.defineProperty(s, X, {
        enumerable: !0,
        configurable: !0,
        get: () => _e.value,
        set: (be) => _e.value = be
      });
    }
  if (l)
    for (const X in l)
      tl(l[X], s, n, X);
  if (a) {
    const X = z(a) ? a.call(n) : a;
    Reflect.ownKeys(X).forEach((K) => {
      Qa(K, X[K]);
    });
  }
  f && Oo(f, e, "c");
  function ge(X, K) {
    j(K) ? K.forEach((_t) => X(_t.bind(n))) : K && X(K.bind(n));
  }
  if (ge(cc, v), ge(Vi, _), ge(uc, A), ge(el, F), ge(rc, N), ge(lc, J), ge(gc, P), ge(hc, te), ge(pc, ie), ge(_s, $), ge(fc, L), ge(dc, V), j(O))
    if (O.length) {
      const X = e.exposed || (e.exposed = {});
      O.forEach((K) => {
        Object.defineProperty(X, K, {
          get: () => n[K],
          set: (_t) => n[K] = _t,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Z && e.render === vt && (e.render = Z), ne != null && (e.inheritAttrs = ne), M && (e.components = M), le && (e.directives = le), V && Zr(e);
}
function yc(e, t, n = vt) {
  j(e) && (e = Ai(e));
  for (const s in e) {
    const i = e[s];
    let o;
    ae(i) ? "default" in i ? o = ps(
      i.from || s,
      i.default,
      !0
    ) : o = ps(i.from || s) : o = ps(i), /* @__PURE__ */ Le(o) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (r) => o.value = r
    }) : t[s] = o;
  }
}
function Oo(e, t, n) {
  it(
    j(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function tl(e, t, n, s) {
  let i = s.includes(".") ? Vr(n, s) : () => n[s];
  if (xe(e)) {
    const o = t[e];
    z(o) && lt(i, o);
  } else if (z(e))
    lt(i, e.bind(n));
  else if (ae(e))
    if (j(e))
      e.forEach((o) => tl(o, t, n, s));
    else {
      const o = z(e.handler) ? e.handler.bind(n) : t[e.handler];
      z(o) && lt(i, o, e);
    }
}
function nl(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: o,
    config: { optionMergeStrategies: r }
  } = e.appContext, l = o.get(t);
  let a;
  return l ? a = l : !i.length && !n && !s ? a = t : (a = {}, i.length && i.forEach(
    (p) => ws(a, p, r, !0)
  ), ws(a, t, r)), ae(t) && o.set(t, a), a;
}
function ws(e, t, n, s = !1) {
  const { mixins: i, extends: o } = t;
  o && ws(e, o, n, !0), i && i.forEach(
    (r) => ws(e, r, n, !0)
  );
  for (const r in t)
    if (!(s && r === "expose")) {
      const l = bc[r] || n && n[r];
      e[r] = l ? l(e[r], t[r]) : t[r];
    }
  return e;
}
const bc = {
  data: Po,
  props: Ro,
  emits: Ro,
  // objects
  methods: bn,
  computed: bn,
  // lifecycle
  beforeCreate: De,
  created: De,
  beforeMount: De,
  mounted: De,
  beforeUpdate: De,
  updated: De,
  beforeDestroy: De,
  beforeUnmount: De,
  destroyed: De,
  unmounted: De,
  activated: De,
  deactivated: De,
  errorCaptured: De,
  serverPrefetch: De,
  // assets
  components: bn,
  directives: bn,
  // watch
  watch: wc,
  // provide / inject
  provide: Po,
  inject: _c
};
function Po(e, t) {
  return t ? e ? function() {
    return de(
      z(e) ? e.call(this, this) : e,
      z(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function _c(e, t) {
  return bn(Ai(e), Ai(t));
}
function Ai(e) {
  if (j(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function De(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function bn(e, t) {
  return e ? de(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ro(e, t) {
  return e ? j(e) && j(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : de(
    /* @__PURE__ */ Object.create(null),
    Mo(e),
    Mo(t ?? {})
  ) : t;
}
function wc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = de(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = De(e[s], t[s]);
  return n;
}
function sl() {
  return {
    app: null,
    config: {
      isNativeTag: hr,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Cc = 0;
function kc(e, t) {
  return function(s, i = null) {
    z(s) || (s = de({}, s)), i != null && !ae(i) && (i = null);
    const o = sl(), r = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const p = o.app = {
      _uid: Cc++,
      _component: s,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: nu,
      get config() {
        return o.config;
      },
      set config(f) {
      },
      use(f, ...v) {
        return r.has(f) || (f && z(f.install) ? (r.add(f), f.install(p, ...v)) : z(f) && (r.add(f), f(p, ...v))), p;
      },
      mixin(f) {
        return o.mixins.includes(f) || o.mixins.push(f), p;
      },
      component(f, v) {
        return v ? (o.components[f] = v, p) : o.components[f];
      },
      directive(f, v) {
        return v ? (o.directives[f] = v, p) : o.directives[f];
      },
      mount(f, v, _) {
        if (!a) {
          const A = p._ceVNode || ue(s, i);
          return A.appContext = o, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(A, f, _), a = !0, p._container = f, f.__vue_app__ = p, Ks(A.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        a && (it(
          l,
          p._instance,
          16
        ), e(null, p._container), delete p._container.__vue_app__);
      },
      provide(f, v) {
        return o.provides[f] = v, p;
      },
      runWithContext(f) {
        const v = cn;
        cn = p;
        try {
          return f();
        } finally {
          cn = v;
        }
      }
    };
    return p;
  };
}
let cn = null;
const Sc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${$e(t)}Modifiers`] || e[`${Ge(t)}Modifiers`];
function Ac(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || fe;
  let i = n;
  const o = t.startsWith("update:"), r = o && Sc(s, t.slice(7));
  r && (r.trim && (i = n.map((f) => xe(f) ? f.trim() : f)), r.number && (i = i.map(Di)));
  let l, a = s[l = Qs(t)] || // also try camelCase event handler (#2249)
  s[l = Qs($e(t))];
  !a && o && (a = s[l = Qs(Ge(t))]), a && it(
    a,
    e,
    6,
    i
  );
  const p = s[l + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, it(
      p,
      e,
      6,
      i
    );
  }
}
const Ec = /* @__PURE__ */ new WeakMap();
function il(e, t, n = !1) {
  const s = n ? Ec : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let r = {}, l = !1;
  if (!z(e)) {
    const a = (p) => {
      const f = il(p, t, !0);
      f && (l = !0, de(r, f));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !o && !l ? (ae(e) && s.set(e, null), null) : (j(o) ? o.forEach((a) => r[a] = null) : de(r, o), ae(e) && s.set(e, r), r);
}
function Hs(e, t) {
  return !e || !Es(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), se(e, t[0].toLowerCase() + t.slice(1)) || se(e, Ge(t)) || se(e, t));
}
function No(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [o],
    slots: r,
    attrs: l,
    emit: a,
    render: p,
    renderCache: f,
    props: v,
    data: _,
    setupState: A,
    ctx: F,
    inheritAttrs: N
  } = e, J = xs(e);
  let D, $;
  try {
    if (n.shapeFlag & 4) {
      const L = i || s, Z = L;
      D = ht(
        p.call(
          Z,
          L,
          f,
          v,
          A,
          _,
          F
        )
      ), $ = l;
    } else {
      const L = t;
      D = ht(
        L.length > 1 ? L(
          v,
          { attrs: l, slots: r, emit: a }
        ) : L(
          v,
          null
        )
      ), $ = t.props ? l : Tc(l);
    }
  } catch (L) {
    nn.length = 0, Ls(L, e, 1), D = ue(Ne);
  }
  let U = D;
  if ($ && N !== !1) {
    const L = Object.keys($), { shapeFlag: Z } = U;
    L.length && Z & 7 && (o && L.some(Ts) && ($ = Mc(
      $,
      o
    )), U = Wt(U, $, !1, !0));
  }
  if (n.dirs && (U = Wt(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const L = Ds(U.type) && ys(U) || U;
    Tt(L, n.transition);
  }
  return D = U, xs(J), D;
}
function ol(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (Fn(i)) {
      if (i.type !== Ne || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const Tc = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Es(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Mc = (e, t) => {
  const n = {};
  for (const s in e)
    (!Ts(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Oc(e, t, n) {
  const { props: s, children: i, component: o } = e, { props: r, children: l, patchFlag: a } = t, p = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Lo(s, r, p) : !!r;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let v = 0; v < f.length; v++) {
        const _ = f[v];
        if (rl(r, s, _) && !Hs(p, _))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === r ? !1 : s ? r ? Lo(s, r, p) : !0 : !!r;
  return !1;
}
function Lo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const o = s[i];
    if (!se(e, o) || rl(t, e, o) && !Hs(n, o))
      return !0;
  }
  return !1;
}
function rl(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ae(s) && ae(i) ? !Rs(s, i) : s !== i;
}
function Pc({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const ll = {}, al = () => Object.create(ll), cl = (e) => Object.getPrototypeOf(e) === ll;
function Rc(e, t, n, s = !1) {
  const i = {}, o = al();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ul(e, t, i, o);
  for (const r in e.propsOptions[0])
    r in i || (i[r] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Ka(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function Nc(e, t, n, s) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: r }
  } = e, l = /* @__PURE__ */ re(i), [a] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const f = e.vnode.dynamicProps;
      for (let v = 0; v < f.length; v++) {
        let _ = f[v];
        if (Hs(e.emitsOptions, _))
          continue;
        const A = t[_];
        if (a)
          if (se(o, _))
            A !== o[_] && (o[_] = A, p = !0);
          else {
            const F = $e(_);
            i[F] = Ei(
              a,
              l,
              F,
              A,
              e,
              !1
            );
          }
        else
          A !== o[_] && (o[_] = A, p = !0);
      }
    }
  } else {
    ul(e, t, i, o) && (p = !0);
    let f;
    for (const v in l)
      (!t || // for camelCase
      !se(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ge(v)) === v || !se(t, f))) && (a ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[v] = Ei(
        a,
        l,
        v,
        void 0,
        e,
        !0
      )) : delete i[v]);
    if (o !== l)
      for (const v in o)
        (!t || !se(t, v)) && (delete o[v], p = !0);
  }
  p && At(e.attrs, "set", "");
}
function ul(e, t, n, s) {
  const [i, o] = e.propsOptions;
  let r = !1, l;
  if (t)
    for (let a in t) {
      if (wn(a))
        continue;
      const p = t[a];
      let f;
      i && se(i, f = $e(a)) ? !o || !o.includes(f) ? n[f] = p : (l || (l = {}))[f] = p : Hs(e.emitsOptions, a) || (!(a in s) || p !== s[a]) && (s[a] = p, r = !0);
    }
  if (o) {
    const a = /* @__PURE__ */ re(n), p = l || fe;
    for (let f = 0; f < o.length; f++) {
      const v = o[f];
      n[v] = Ei(
        i,
        a,
        v,
        p[v],
        e,
        !se(p, v)
      );
    }
  }
  return r;
}
function Ei(e, t, n, s, i, o) {
  const r = e[n];
  if (r != null) {
    const l = se(r, "default");
    if (l && s === void 0) {
      const a = r.default;
      if (r.type !== Function && !r.skipFactory && z(a)) {
        const { propsDefaults: p } = i;
        if (n in p)
          s = p[n];
        else {
          const f = Bn(i);
          s = p[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    r[
      0
      /* shouldCast */
    ] && (o && !l ? s = !1 : r[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ge(n)) && (s = !0));
  }
  return s;
}
const Lc = /* @__PURE__ */ new WeakMap();
function fl(e, t, n = !1) {
  const s = n ? Lc : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const o = e.props, r = {}, l = [];
  let a = !1;
  if (!z(e)) {
    const f = (v) => {
      a = !0;
      const [_, A] = fl(v, t, !0);
      de(r, _), A && l.push(...A);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!o && !a)
    return ae(e) && s.set(e, en), en;
  if (j(o))
    for (let f = 0; f < o.length; f++) {
      const v = $e(o[f]);
      Io(v) && (r[v] = fe);
    }
  else if (o)
    for (const f in o) {
      const v = $e(f);
      if (Io(v)) {
        const _ = o[f], A = r[v] = j(_) || z(_) ? { type: _ } : de({}, _), F = A.type;
        let N = !1, J = !0;
        if (j(F))
          for (let D = 0; D < F.length; ++D) {
            const $ = F[D], U = z($) && $.name;
            if (U === "Boolean") {
              N = !0;
              break;
            } else U === "String" && (J = !1);
          }
        else
          N = z(F) && F.name === "Boolean";
        A[
          0
          /* shouldCast */
        ] = N, A[
          1
          /* shouldCastTrue */
        ] = J, (N || se(A, "default")) && l.push(v);
      }
    }
  const p = [r, l];
  return ae(e) && s.set(e, p), p;
}
function Io(e) {
  return e[0] !== "$" && !wn(e);
}
const Yi = (e) => e === "_" || e === "_ctx" || e === "$stable", Gi = (e) => j(e) ? e.map(ht) : [ht(e)], Ic = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ie((...i) => Gi(t(...i)), n);
  return s._c = !1, s;
}, dl = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Yi(i)) continue;
    const o = e[i];
    if (z(o))
      t[i] = Ic(i, o, s);
    else if (o != null) {
      const r = Gi(o);
      t[i] = () => r;
    }
  }
}, pl = (e, t) => {
  const n = Gi(t);
  e.slots.default = () => n;
}, hl = (e, t, n) => {
  for (const s in t)
    (n || !Yi(s)) && (e[s] = t[s]);
}, Dc = (e, t, n) => {
  const s = e.slots = al();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (hl(s, t, n), n && xr(s, "_", i, !0)) : dl(t, s);
  } else t && pl(e, t);
}, Fc = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let o = !0, r = fe;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? o = !1 : hl(i, t, n) : (o = !t.$stable, dl(t, i)), r = t;
  } else t && (pl(e, t), r = { default: 1 });
  if (o)
    for (const l in i)
      !Yi(l) && r[l] == null && delete i[l];
}, Fe = $c;
function Hc(e) {
  return jc(e);
}
function jc(e, t) {
  const n = Ps();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: o,
    createElement: r,
    createText: l,
    createComment: a,
    setText: p,
    setElementText: f,
    parentNode: v,
    nextSibling: _,
    setScopeId: A = vt,
    insertStaticContent: F
  } = e, N = (u, d, g, C = null, x = null, b = null, E = void 0, k = null, w = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !Qt(u, d) && (C = Ke(u), be(u, x, b, !0), u = null), d.patchFlag === -2 && (w = !1, d.dynamicChildren = null), d.dynamicChildren && u && u.dynamicChildren && u.dynamicChildren.hasOnce && (d.dynamicChildren === en && (d.dynamicChildren = []), d.dynamicChildren.hasOnce = !0);
    const { type: y, ref: I, shapeFlag: T } = d;
    switch (y) {
      case js:
        J(u, d, g, C);
        break;
      case Ne:
        D(u, d, g, C);
        break;
      case ai:
        u == null && $(d, g, C, E);
        break;
      case Ee:
        M(
          u,
          d,
          g,
          C,
          x,
          b,
          E,
          k,
          w
        );
        break;
      default:
        T & 1 ? Z(
          u,
          d,
          g,
          C,
          x,
          b,
          E,
          k,
          w
        ) : T & 6 ? le(
          u,
          d,
          g,
          C,
          x,
          b,
          E,
          k,
          w
        ) : (T & 64 || T & 128) && y.process(
          u,
          d,
          g,
          C,
          x,
          b,
          E,
          k,
          w,
          wt
        );
    }
    I != null && x ? Sn(I, u && u.ref, b, d || u, !d) : I == null && u && u.ref != null && Sn(u.ref, null, b, u, !0);
  }, J = (u, d, g, C) => {
    if (u == null)
      s(
        d.el = l(d.children),
        g,
        C
      );
    else {
      const x = d.el = u.el;
      d.children !== u.children && p(x, d.children);
    }
  }, D = (u, d, g, C) => {
    u == null ? s(
      d.el = a(d.children || ""),
      g,
      C
    ) : d.el = u.el;
  }, $ = (u, d, g, C) => {
    [u.el, u.anchor] = F(
      u.children,
      d,
      g,
      C,
      u.el,
      u.anchor
    );
  }, U = ({ el: u, anchor: d }, g, C) => {
    let x;
    for (; u && u !== d; )
      x = _(u), s(u, g, C), u = x;
    s(d, g, C);
  }, L = ({ el: u, anchor: d }) => {
    let g;
    for (; u && u !== d; )
      g = _(u), i(u), u = g;
    i(d);
  }, Z = (u, d, g, C, x, b, E, k, w) => {
    if (d.type === "svg" ? E = "svg" : d.type === "math" && (E = "mathml"), u == null)
      te(
        d,
        g,
        C,
        x,
        b,
        E,
        k,
        w
      );
    else {
      const y = u.el && u.el._isVueCE ? u.el : null;
      try {
        y && y._beginPatch(), V(
          u,
          d,
          x,
          b,
          E,
          k,
          w
        );
      } finally {
        y && y._endPatch();
      }
    }
  }, te = (u, d, g, C, x, b, E, k) => {
    let w, y;
    const { props: I, shapeFlag: T, transition: R, dirs: W } = u;
    if (w = u.el = r(
      u.type,
      b,
      I && I.is,
      I
    ), T & 8 ? f(w, u.children) : T & 16 && P(
      u.children,
      w,
      null,
      C,
      x,
      li(u, b),
      E,
      k
    ), W && Xt(u, null, C, "created"), ie(w, u, u.scopeId, E, C), I) {
      for (const oe in I)
        oe !== "value" && !wn(oe) && o(w, oe, null, I[oe], b, C);
      "value" in I && o(w, "value", null, I.value, b), (y = I.onVnodeBeforeMount) && ut(y, C, u);
    }
    W && Xt(u, null, C, "beforeMount");
    const Y = Kc(x, R);
    Y ? R.beforeEnter(w) : R && !R.persisted && (w[Bc] = !0), s(w, d, g), ((y = I && I.onVnodeMounted) || Y || W) && Fe(() => {
      y && ut(y, C, u), Y && R.enter(w), W && Xt(u, null, C, "mounted");
    }, x);
  }, ie = (u, d, g, C, x) => {
    if (g && A(u, g), C)
      for (let b = 0; b < C.length; b++)
        A(u, C[b]);
    if (x) {
      let b = x.subTree;
      if (d === b || ml(b.type) && (b.ssContent === d || b.ssFallback === d)) {
        const E = x.vnode;
        ie(
          u,
          E,
          E.scopeId,
          E.slotScopeIds,
          x.parent
        );
      }
    }
  }, P = (u, d, g, C, x, b, E, k, w = 0) => {
    for (let y = w; y < u.length; y++) {
      const I = u[y] = k ? St(u[y]) : ht(u[y]);
      N(
        null,
        I,
        d,
        g,
        C,
        x,
        b,
        E,
        k
      );
    }
  }, V = (u, d, g, C, x, b, E) => {
    const k = d.el = u.el;
    let { patchFlag: w, dynamicChildren: y, dirs: I } = d;
    w |= u.patchFlag & 16;
    const T = u.props || fe, R = d.props || fe;
    let W;
    if (g && qt(g, !1), (W = R.onVnodeBeforeUpdate) && ut(W, g, d, u), I && Xt(d, u, g, "beforeUpdate"), g && qt(g, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    y && (!u.dynamicChildren || u.dynamicChildren.length !== y.length) && (w = 0, E = !1, y = null), (T.innerHTML && R.innerHTML == null || T.textContent && R.textContent == null) && f(k, ""), y ? O(
      u.dynamicChildren,
      y,
      k,
      g,
      C,
      li(d, x),
      b
    ) : E || K(
      u,
      d,
      k,
      null,
      g,
      C,
      li(d, x),
      b,
      !1
    ), w > 0) {
      if (w & 16)
        ne(k, T, R, g, x);
      else if (w & 2 && T.class !== R.class && o(k, "class", null, R.class, x), w & 4 && o(k, "style", T.style, R.style, x), w & 8) {
        const Y = d.dynamicProps;
        for (let oe = 0; oe < Y.length; oe++) {
          const Q = Y[oe], me = T[Q], we = R[Q];
          (we !== me || Q === "value") && o(k, Q, me, we, x, g);
        }
      }
      w & 1 && u.children !== d.children && f(k, d.children);
    } else !E && y == null && ne(k, T, R, g, x);
    ((W = R.onVnodeUpdated) || I) && Fe(() => {
      W && ut(W, g, d, u), I && Xt(d, u, g, "updated");
    }, C);
  }, O = (u, d, g, C, x, b, E) => {
    for (let k = 0; k < d.length; k++) {
      const w = u[k], y = d[k], I = w.el || Tn(w), T = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        I && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (w.type === Ee || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Qt(w, y) || // - In the case of a component, it could contain anything.
        w.shapeFlag & 198) ? v(I) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      N(
        w,
        y,
        T,
        null,
        C,
        x,
        b,
        E,
        !0
      );
    }
  }, ne = (u, d, g, C, x) => {
    if (d !== g) {
      if (d !== fe)
        for (const b in d)
          !wn(b) && !(b in g) && o(
            u,
            b,
            d[b],
            null,
            x,
            C
          );
      for (const b in g) {
        if (wn(b)) continue;
        const E = g[b], k = d[b];
        E !== k && b !== "value" && o(u, b, k, E, x, C);
      }
      "value" in g && o(u, "value", d.value, g.value, x);
    }
  }, M = (u, d, g, C, x, b, E, k, w) => {
    const y = d.el = u ? u.el : l(""), I = d.anchor = u ? u.anchor : l("");
    let { patchFlag: T, dynamicChildren: R, slotScopeIds: W } = d;
    W && (k = k ? k.concat(W) : W), u == null ? (s(y, g, C), s(I, g, C), P(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      g,
      I,
      x,
      b,
      E,
      k,
      w
    )) : T > 0 && T & 64 && R && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === R.length ? (O(
      u.dynamicChildren,
      R,
      g,
      x,
      b,
      E,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || x && d === x.subTree) && gl(
      u,
      d,
      !0
      /* shallow */
    )) : K(
      u,
      d,
      g,
      I,
      x,
      b,
      E,
      k,
      w
    );
  }, le = (u, d, g, C, x, b, E, k, w) => {
    d.slotScopeIds = k, u == null ? d.shapeFlag & 512 ? x.ctx.activate(
      d,
      g,
      C,
      E,
      w
    ) : ye(
      d,
      g,
      C,
      x,
      b,
      E,
      w
    ) : Pe(u, d, w);
  }, ye = (u, d, g, C, x, b, E) => {
    const k = u.component = Xc(
      u,
      C,
      x
    );
    if (Fs(u) && (k.ctx.renderer = wt), qc(k, !1, E), k.asyncDep) {
      if (x && x.registerDep(
        k,
        ge,
        E,
        b
      ), !u.el) {
        const w = k.subTree = ue(Ne);
        D(null, w, d, g), u.placeholder = w.el;
      }
    } else
      ge(
        k,
        u,
        d,
        g,
        x,
        b,
        E
      );
  }, Pe = (u, d, g) => {
    const C = d.component = u.component;
    if (Oc(u, d, g))
      if (C.asyncDep && !C.asyncResolved) {
        d.el = u.el, d.placeholder = u.placeholder, X(C, d, g);
        return;
      } else
        C.next = d, C.update();
    else
      d.el = u.el, d.placeholder = u.placeholder, C.vnode = d;
  }, ge = (u, d, g, C, x, b, E) => {
    const k = () => {
      if (u.isMounted) {
        let { next: T, bu: R, u: W, parent: Y, vnode: oe } = u;
        {
          const We = vl(u);
          if (We) {
            T && (T.el = oe.el, X(u, T, E)), We.asyncDep.then(() => {
              const ze = () => {
                u.job.flags & 8 || (x && x.pendingBranch ? Fe(ze, x) : y());
              };
              ze.flags = 48, Fe(ze, x);
            });
            return;
          }
        }
        let Q = T, me;
        qt(u, !1), T ? (T.el = oe.el, X(u, T, E)) : T = oe, R && ds(R), (me = T.props && T.props.onVnodeBeforeUpdate) && ut(me, Y, T, oe), qt(u, !0);
        const we = No(u), Te = u.subTree;
        u.subTree = we, N(
          Te,
          we,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          v(
            Te.el || Tn(Te)
          ),
          // anchor may have changed if it's in a fragment
          Ke(Te),
          u,
          x,
          b
        ), T.el = we.el, Q === null && Pc(u, we.el), W && Fe(W, x), (me = T.props && T.props.onVnodeUpdated) && Fe(
          () => ut(me, Y, T, oe),
          x
        );
      } else {
        let T;
        const { el: R, props: W } = d, { bm: Y, m: oe, parent: Q, root: me, type: we } = u, Te = An(d);
        qt(u, !1), Y && ds(Y), !Te && (T = W && W.onVnodeBeforeMount) && ut(T, Q, d), qt(u, !0);
        {
          me.ce && me.ce._hasShadowRoot() && me.ce._injectChildStyle(
            we,
            u.parent ? u.parent.type : void 0
          );
          const We = u.subTree = No(u);
          N(
            null,
            We,
            g,
            C,
            u,
            x,
            b
          ), d.el = We.el;
        }
        if (oe && Fe(oe, x), !Te && (T = W && W.onVnodeMounted)) {
          const We = d;
          Fe(
            () => ut(T, Q, We),
            x
          );
        }
        (d.shapeFlag & 256 || Q && An(Q.vnode) && Q.vnode.shapeFlag & 256) && u.a && Fe(u.a, x), u.isMounted = !0, d = g = C = null;
      }
    };
    u.scope.on();
    const w = u.effect = new wr(k);
    u.scope.off();
    const y = u.update = w.run.bind(w), I = u.job = w.runIfDirty.bind(w);
    I.i = u, I.id = u.uid, w.scheduler = () => Is(I), qt(u, !0), y();
  }, X = (u, d, g) => {
    d.component = u;
    const C = u.vnode.props;
    u.vnode = d, u.next = null, Nc(u, d.props, C, g), Fc(u, d.children, g), xt(), Wr(u), yt();
  }, K = (u, d, g, C, x, b, E, k, w = !1) => {
    const y = u && u.children, I = u ? u.shapeFlag : 0, T = d.children, { patchFlag: R, shapeFlag: W } = d;
    if (R > 0) {
      if (R & 128) {
        pe(
          y,
          T,
          g,
          C,
          x,
          b,
          E,
          k,
          w
        );
        return;
      } else if (R & 256) {
        _t(
          y,
          T,
          g,
          C,
          x,
          b,
          E,
          k,
          w
        );
        return;
      }
    }
    W & 8 ? (I & 16 && ct(y, x, b), T !== y && f(g, T)) : I & 16 ? W & 16 ? pe(
      y,
      T,
      g,
      C,
      x,
      b,
      E,
      k,
      w
    ) : ct(y, x, b, !0) : (I & 8 && f(g, ""), W & 16 && P(
      T,
      g,
      C,
      x,
      b,
      E,
      k,
      w
    ));
  }, _t = (u, d, g, C, x, b, E, k, w) => {
    u = u || en, d = d || en;
    const y = u.length, I = d.length, T = Math.min(y, I);
    let R;
    for (R = 0; R < T; R++) {
      const W = d[R] = w ? St(d[R]) : ht(d[R]);
      N(
        u[R],
        W,
        g,
        null,
        x,
        b,
        E,
        k,
        w
      );
    }
    y > I ? ct(
      u,
      x,
      b,
      !0,
      !1,
      T
    ) : P(
      d,
      g,
      C,
      x,
      b,
      E,
      k,
      w,
      T
    );
  }, pe = (u, d, g, C, x, b, E, k, w) => {
    let y = 0;
    const I = d.length;
    let T = u.length - 1, R = I - 1;
    for (; y <= T && y <= R; ) {
      const W = u[y], Y = d[y] = w ? St(d[y]) : ht(d[y]);
      if (Qt(W, Y))
        N(
          W,
          Y,
          g,
          null,
          x,
          b,
          E,
          k,
          w
        );
      else
        break;
      y++;
    }
    for (; y <= T && y <= R; ) {
      const W = u[T], Y = d[R] = w ? St(d[R]) : ht(d[R]);
      if (Qt(W, Y))
        N(
          W,
          Y,
          g,
          null,
          x,
          b,
          E,
          k,
          w
        );
      else
        break;
      T--, R--;
    }
    if (y > T) {
      if (y <= R) {
        const W = R + 1, Y = W < I ? d[W].el : C;
        for (; y <= R; )
          N(
            null,
            d[y] = w ? St(d[y]) : ht(d[y]),
            g,
            Y,
            x,
            b,
            E,
            k,
            w
          ), y++;
      }
    } else if (y > R)
      for (; y <= T; )
        be(u[y], x, b, !0), y++;
    else {
      const W = y, Y = y, oe = /* @__PURE__ */ new Map();
      for (y = Y; y <= R; y++) {
        const Se = d[y] = w ? St(d[y]) : ht(d[y]);
        Se.key != null && oe.set(Se.key, y);
      }
      let Q, me = 0;
      const we = R - Y + 1;
      let Te = !1, We = 0;
      const ze = new Array(we);
      for (y = 0; y < we; y++) ze[y] = 0;
      for (y = W; y <= T; y++) {
        const Se = u[y];
        if (me >= we) {
          be(Se, x, b, !0);
          continue;
        }
        let Ve;
        if (Se.key != null)
          Ve = oe.get(Se.key);
        else
          for (Q = Y; Q <= R; Q++)
            if (ze[Q - Y] === 0 && Qt(Se, d[Q])) {
              Ve = Q;
              break;
            }
        Ve === void 0 ? be(Se, x, b, !0) : (ze[Ve - Y] = y + 1, Ve >= We ? We = Ve : Te = !0, N(
          Se,
          d[Ve],
          g,
          null,
          x,
          b,
          E,
          k,
          w
        ), me++);
      }
      const qe = Te ? Wc(ze) : en;
      for (Q = qe.length - 1, y = we - 1; y >= 0; y--) {
        const Se = Y + y, Ve = d[Se], Ot = d[Se + 1], Un = Se + 1 < I ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Ot.el || Tn(Ot)
        ) : C;
        ze[y] === 0 ? N(
          null,
          Ve,
          g,
          Un,
          x,
          b,
          E,
          k,
          w
        ) : Te && (Q < 0 || y !== qe[Q] ? _e(Ve, g, Un, 2) : Q--);
      }
    }
  }, _e = (u, d, g, C, x = null) => {
    const { el: b, type: E, transition: k, children: w, shapeFlag: y } = u;
    if (y & 6) {
      _e(u.component.subTree, d, g, C);
      return;
    }
    if (y & 128) {
      u.suspense.move(d, g, C);
      return;
    }
    if (y & 64) {
      E.move(u, d, g, wt);
      return;
    }
    if (E === Ee) {
      s(b, d, g);
      for (let T = 0; T < w.length; T++)
        _e(w[T], d, g, C);
      s(u.anchor, d, g);
      return;
    }
    if (E === ai) {
      U(u, d, g);
      return;
    }
    if (C !== 2 && y & 1 && k)
      if (C === 0)
        k.persisted && !b[Ye] ? s(b, d, g) : (k.beforeEnter(b), s(b, d, g), Fe(() => k.enter(b), x));
      else {
        const { leave: T, delayLeave: R, afterLeave: W } = k, Y = () => {
          u.ctx.isUnmounted ? i(b) : s(b, d, g);
        }, oe = () => {
          const Q = b._isLeaving || !!b[Ye];
          b._isLeaving && b[Ye](
            !0
            /* cancelled */
          ), k.persisted && !Q ? Y() : T(b, () => {
            Y(), W && W();
          });
        };
        R ? R(b, Y, oe) : oe();
      }
    else
      s(b, d, g);
  }, be = (u, d, g, C = !1, x = !1) => {
    const {
      type: b,
      props: E,
      ref: k,
      children: w,
      dynamicChildren: y,
      shapeFlag: I,
      patchFlag: T,
      dirs: R,
      cacheIndex: W,
      memo: Y
    } = u;
    if ((T === -2 || y && y.hasOnce) && (x = !1), k != null && (xt(), Sn(k, null, g, u, !0), yt()), W != null && (!u.ctx || u.ctx === d) && (d.renderCache[W] = void 0), I & 256 && d.ctx.deactivate(u))
      return;
    const oe = I & 1 && R, Q = !An(u);
    let me;
    if (Q && (me = E && E.onVnodeBeforeUnmount) && ut(me, d, u), I & 6)
      $t(u.component, g, C);
    else {
      if (I & 128) {
        u.suspense.unmount(g, C);
        return;
      }
      oe && Xt(u, null, d, "beforeUnmount"), I & 64 ? u.type.remove(
        u,
        d,
        g,
        wt,
        C
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== Ee || T > 0 && T & 64) ? ct(
        y,
        d,
        g,
        !1,
        !0
      ) : (b === Ee && T & 384 || !x && I & 16) && ct(w, d, g), C && Ue(u);
    }
    const we = Y != null && W == null;
    (Q && (me = E && E.onVnodeUnmounted) || oe || we) && Fe(() => {
      me && ut(me, d, u), oe && Xt(u, null, d, "unmounted"), we && (u.el = null);
    }, g);
  }, Ue = (u) => {
    const { type: d, el: g, anchor: C, transition: x } = u, b = d === Ee;
    if (b && !x) {
      Bt(g, C);
      return;
    }
    if (d === ai) {
      L(u), x && !x.persisted && x.afterLeave && x.afterLeave();
      return;
    }
    const E = b ? Ln(u) : u, k = () => {
      b ? v(g) && Bt(g, C) : i(g), x && !x.persisted && x.afterLeave && x.afterLeave();
    };
    if (E && E.shapeFlag & 1 && x && !x.persisted) {
      const { leave: w, delayLeave: y } = x, I = E.el, T = () => w(I, k);
      y ? y(I, k, T) : T();
    } else
      k();
  }, Bt = (u, d) => {
    let g;
    for (; u !== d; )
      g = _(u), i(u), u = g;
    i(d);
  }, $t = (u, d, g) => {
    const { bum: C, scope: x, job: b, subTree: E, um: k, m: w, a: y } = u;
    Do(w), Do(y), C && ds(C), x.stop(), b ? (b.flags |= 8, be(E, u, d, g)) : E && (E.transition = u.vnode.transition, be(E, u, d, g)), k && Fe(k, d);
    const I = () => {
      u.isUnmounted = !0;
    };
    I.flags = 16, Fe(I, d);
  }, ct = (u, d, g, C = !1, x = !1, b = 0) => {
    for (let E = b; E < u.length; E++)
      be(u[E], d, g, C, x);
  }, Ke = (u) => {
    if (u.shapeFlag & 6)
      return Ke(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = _(u.anchor || u.el), g = d && d[sc];
    return g ? _(g) : d;
  }, $n = (u, d, g) => {
    const C = u && d._vnode ? void 0 : u && u.component ? u.component.uid : Gc();
    Ja(() => {
      u == null ? d._vnode && be(d._vnode, null, null, !0) : N(
        d._vnode || null,
        u,
        d,
        null,
        null,
        null,
        g
      ), d._vnode = u;
    }, C);
  }, wt = {
    p: N,
    um: be,
    m: _e,
    r: Ue,
    mt: ye,
    mc: P,
    pc: K,
    pbc: O,
    n: Ke,
    o: e
  };
  return {
    render: $n,
    hydrate: void 0,
    createApp: kc($n)
  };
}
function li({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function qt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Kc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function gl(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (j(s) && j(i))
    for (let o = 0; o < s.length; o++) {
      const r = s[o];
      let l = i[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[o] = St(i[o]), l.el = r.el), !n && l.patchFlag !== -2 && gl(r, l)), l.type === js && (l.patchFlag === -1 && (l = i[o] = St(l)), l.el = r.el), l.type === Ne && !l.el && (l.el = r.el);
    }
}
function Wc(e) {
  const t = e.slice(), n = [0];
  let s, i, o, r, l;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const p = e[s];
    if (p !== 0) {
      if (i = n[n.length - 1], e[i] < p) {
        t[s] = i, n.push(s);
        continue;
      }
      for (o = 0, r = n.length - 1; o < r; )
        l = o + r >> 1, e[n[l]] < p ? o = l + 1 : r = l;
      p < e[n[o]] && (o > 0 && (t[s] = n[o - 1]), n[o] = s);
    }
  }
  for (o = n.length, r = n[o - 1]; o-- > 0; )
    n[o] = r, r = t[r];
  return n;
}
function vl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vl(t);
}
function Do(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Tn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Tn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Tn(n.activeBranch) : null;
}
const ml = (e) => e.__isSuspense, Bc = /* @__PURE__ */ Symbol("_deferredEnter");
function $c(e, t) {
  t && t.pendingBranch ? j(e) ? t.effects.push(...e) : t.effects.push(e) : qa(e);
}
const Ee = /* @__PURE__ */ Symbol.for("v-fgt"), js = /* @__PURE__ */ Symbol.for("v-txt"), Ne = /* @__PURE__ */ Symbol.for("v-cmt"), ai = /* @__PURE__ */ Symbol.for("v-stc"), nn = [];
let Xe = null;
function H(e = !1) {
  nn.push(Xe = e ? null : []);
}
function xl() {
  nn.pop(), Xe = nn[nn.length - 1] || null;
}
let Dn = 1;
function Cs(e, t = !1) {
  Dn += e, e < 0 && Xe && t && (Xe.hasOnce = !0);
}
function yl(e) {
  return e.dynamicChildren = Dn > 0 ? Xe || en : null, xl(), Dn > 0 && Xe && Xe.push(e), e;
}
function B(e, t, n, s, i, o) {
  return yl(
    S(
      e,
      t,
      n,
      s,
      i,
      o,
      !0
    )
  );
}
function bl(e, t, n, s, i) {
  return yl(
    ue(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Fn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Qt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const _l = ({ key: e }) => e ?? null, hs = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? xe(e) || /* @__PURE__ */ Le(e) || z(e) ? { i: tt, r: e, k: t, f: !!n } : e : null);
function S(e, t = null, n = null, s = 0, i = null, o = e === Ee ? 0 : 1, r = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && _l(t),
    ref: t && hs(t),
    scopeId: Ur,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: tt
  };
  return l ? (ks(a, n), o & 128 && e.normalize(a)) : n && (a.shapeFlag |= xe(n) ? 8 : 16), Dn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Xe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Xe.push(a), a;
}
const ue = Uc;
function Uc(e, t = null, n = null, s = 0, i = null, o = !1) {
  if ((!e || e === vc) && (e = Ne), Fn(e)) {
    const l = Wt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ks(l, n), Dn > 0 && !o && Xe && (l.shapeFlag & 6 ? Xe[Xe.indexOf(e)] = l : Xe.push(l)), l.patchFlag = -2, l;
  }
  if (eu(e) && (e = e.__vccOpts), t) {
    t = zc(t);
    let { class: l, style: a } = t;
    l && !xe(l) && (t.class = Ce(l)), ae(a) && (/* @__PURE__ */ Ui(a) && !j(a) && (a = de({}, a)), t.style = et(a));
  }
  const r = xe(e) ? 1 : ml(e) ? 128 : Ds(e) ? 64 : ae(e) ? 4 : z(e) ? 2 : 0;
  return S(
    e,
    t,
    n,
    s,
    i,
    r,
    o,
    !0
  );
}
function zc(e) {
  return e ? /* @__PURE__ */ Ui(e) ? de({}, e) : cl(e) ? de({}, e[Sl] || e) : e : null;
}
function Wt(e, t, n = !1, s = !1) {
  const { props: i, ref: o, patchFlag: r, children: l, transition: a } = e, p = t ? Vc(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && _l(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? j(o) ? o.concat(hs(t)) : [o, hs(t)] : hs(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Ee ? r === -1 ? 16 : r | 16 : r,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Wt(e.ssContent),
    ssFallback: e.ssFallback && Wt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && Tt(
    f,
    a.clone(f)
  ), f;
}
function Nt(e = " ", t = 0) {
  return ue(js, null, e, t);
}
function ve(e = "", t = !1) {
  return t ? (H(), bl(Ne, null, e)) : ue(Ne, null, e);
}
function ht(e) {
  return e == null || typeof e == "boolean" ? ue(Ne) : j(e) ? ue(
    Ee,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fn(e) ? St(e) : ue(js, null, String(e));
}
function St(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Wt(e);
}
function ks(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (j(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), ks(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !cl(t) ? t._ctx = tt : i === 3 && tt && (tt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (z(t)) {
    if (s & 65) {
      ks(e, { default: t });
      return;
    }
    t = { default: t, _ctx: tt }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Nt(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Vc(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Ce([t.class, s.class]));
      else if (i === "style")
        t.style = et([t.style, s.style]);
      else if (Es(i)) {
        const o = t[i], r = s[i];
        r && o !== r && !(j(o) && o.includes(r)) ? t[i] = o ? [].concat(o, r) : r : r == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ts(i) && (t[i] = r);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function ut(e, t, n, s = null) {
  it(e, t, 7, [
    n,
    s
  ]);
}
const Yc = /* @__PURE__ */ sl();
let wl = 0;
function Gc() {
  return wl;
}
function Xc(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Yc, o = {
    uid: wl++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new wa(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: fl(s, i),
    emitsOptions: il(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Ac.bind(null, o), e.ce && e.ce(o), o;
}
let je = null;
const Xi = () => je || tt;
let Ss, Hn;
{
  const e = Ps(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (o) => {
      i.length > 1 ? i.forEach((r) => r(o)) : i[0](o);
    };
  };
  Ss = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => je = n
  ), Hn = t(
    "__VUE_SSR_SETTERS__",
    (n) => jn = n
  );
}
const Bn = (e) => {
  const t = je;
  return Ss(e), e.scope.on(), () => {
    e.scope.off(), Ss(t);
  };
}, Fo = () => {
  je && je.scope.off(), Ss(null);
};
function Cl(e) {
  return e.vnode.shapeFlag & 4;
}
let jn = !1;
function qc(e, t = !1, n = !1) {
  t && Hn(t);
  const { props: s, children: i } = e.vnode, o = Cl(e);
  Rc(e, s, o, t), Dc(e, i, n || t);
  const r = o ? Jc(e, t) : void 0;
  return t && Hn(!1), r;
}
function Jc(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, mc);
  const { setup: s } = n;
  if (s) {
    xt();
    const i = e.setupContext = s.length > 1 ? Qc(e) : null, o = Bn(e), r = Wn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = gr(r);
    if (yt(), o(), (l || e.sp) && !An(e) && Zr(e), l) {
      if (r.then(Fo, Fo), t)
        return r.then((a) => {
          Hn(!0);
          try {
            Ho(e, a, t);
          } finally {
            Hn(!1);
          }
        }).catch((a) => {
          Ls(a, e, 0, void 0, !0), e.ssrRender = (p, f) => f("<!---->");
        });
      e.asyncDep = r;
    } else
      Ho(e, r);
  } else
    kl(e);
}
function Ho(e, t, n) {
  z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ae(t) && (e.setupState = Hr(t)), kl(e);
}
function kl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || vt);
  {
    const i = Bn(e);
    xt();
    try {
      xc(e);
    } finally {
      yt(), i();
    }
  }
}
const Sl = /* @__PURE__ */ Symbol(), Zc = {
  get(e, t) {
    return Re(e, "get", ""), t === Sl ? e : e[t];
  }
};
function Qc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Zc),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ks(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Hr(Wa(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in En)
        return En[n](e);
    },
    has(t, n) {
      return n in t || n in En;
    }
  })) : e.proxy;
}
function eu(e) {
  return z(e) && "__vccOpts" in e;
}
const ke = (e, t) => /* @__PURE__ */ za(e, t, jn);
function tu(e, t, n) {
  try {
    Cs(-1);
    const s = arguments.length;
    return s === 2 ? ae(t) && !j(t) ? Fn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Fn(n) && (n = [n]), ue(e, t, n));
  } finally {
    Cs(1);
  }
}
const nu = "3.5.46";
let Ti;
const jo = typeof window < "u" && window.trustedTypes;
if (jo)
  try {
    Ti = /* @__PURE__ */ jo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Al = Ti ? (e) => Ti.createHTML(e) : (e) => e, su = "http://www.w3.org/2000/svg", iu = "http://www.w3.org/1998/Math/MathML", kt = typeof document < "u" ? document : null, Ko = kt && /* @__PURE__ */ kt.createElement("template"), ou = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? kt.createElementNS(su, e) : t === "mathml" ? kt.createElementNS(iu, e) : n ? kt.createElement(e, { is: n }) : kt.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => kt.createTextNode(e),
  createComment: (e) => kt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => kt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, o) {
    const r = n ? n.previousSibling : t.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      Ko.innerHTML = Al(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Ko.content;
      if (s === "svg" || s === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Rt = "transition", mn = "animation", fn = /* @__PURE__ */ Symbol("_vtc"), El = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Tl = /* @__PURE__ */ de(
  {},
  Gr,
  El
), ru = (e) => (e.displayName = "Transition", e.props = Tl, e), Qe = /* @__PURE__ */ ru(
  (e, { slots: t }) => tu(oc, Ml(e), t)
), Jt = (e, t = []) => {
  j(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Wo = (e) => e ? j(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Ml(e) {
  const t = {};
  for (const M in e)
    M in El || (t[M] = e[M]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: i,
    enterFromClass: o = `${n}-enter-from`,
    enterActiveClass: r = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: a = o,
    appearActiveClass: p = r,
    appearToClass: f = l,
    leaveFromClass: v = `${n}-leave-from`,
    leaveActiveClass: _ = `${n}-leave-active`,
    leaveToClass: A = `${n}-leave-to`
  } = e, F = lu(i), N = F && F[0], J = F && F[1], {
    onBeforeEnter: D,
    onEnter: $,
    onEnterCancelled: U,
    onLeave: L,
    onLeaveCancelled: Z,
    onBeforeAppear: te = D,
    onAppear: ie = $,
    onAppearCancelled: P = U
  } = t, V = (M, le, ye, Pe) => {
    M._enterResolve = void 0, M._enterCancelled = Pe, Lt(M, le ? f : l), Lt(M, le ? p : r), ye && ye();
  }, O = (M, le) => {
    M._leaveResolve = void 0, M._isLeaving = !1, Lt(M, v), Lt(M, A), Lt(M, _), le && le();
  }, ne = (M) => (le, ye) => {
    const Pe = M ? ie : $, ge = () => {
      le._enterResolve === ge && V(le, M, ye);
    };
    le._enterResolve = ge, Jt(Pe, [le, ge]), Bo(() => {
      Lt(le, M ? a : o), le._enterResolve === ge && (ft(le, M ? f : l), Wo(Pe) || $o(le, s, N, ge));
    });
  };
  return de(t, {
    onBeforeEnter(M) {
      Jt(D, [M]), ft(M, o), ft(M, r);
    },
    onBeforeAppear(M) {
      Jt(te, [M]), ft(M, a), ft(M, p);
    },
    onEnter: ne(!1),
    onAppear: ne(!0),
    onLeave(M, le) {
      M._isLeaving = !0;
      const ye = () => {
        M._leaveResolve === ye && O(M, le);
      };
      M._leaveResolve = ye, ft(M, v), M._enterCancelled ? (ft(M, _), Mi(M)) : (Mi(M), ft(M, _)), Bo(() => {
        M._leaveResolve === ye && (Lt(M, v), ft(M, A), Wo(L) || $o(M, s, J, ye));
      }), Jt(L, [M, ye]);
    },
    onEnterCancelled(M) {
      V(M, !1, void 0, !0), Jt(U, [M]);
    },
    onAppearCancelled(M) {
      V(M, !0, void 0, !0), Jt(P, [M]);
    },
    onLeaveCancelled(M) {
      O(M), Jt(Z, [M]);
    }
  });
}
function lu(e) {
  if (e == null)
    return null;
  if (ae(e))
    return [ci(e.enter), ci(e.leave)];
  {
    const t = ci(e);
    return [t, t];
  }
}
function ci(e) {
  return xi(e);
}
function ft(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[fn] || (e[fn] = /* @__PURE__ */ new Set())).add(t);
}
function Lt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[fn];
  n && (n.delete(t), n.size || (e[fn] = void 0));
}
function Bo(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let au = 0;
function $o(e, t, n, s) {
  const i = e._endId = ++au, o = () => {
    i === e._endId && s();
  };
  if (n != null)
    return setTimeout(o, n);
  const { type: r, timeout: l, propCount: a } = Ol(e, t);
  if (!r)
    return s();
  const p = r + "end";
  let f = 0;
  const v = () => {
    e.removeEventListener(p, _), o();
  }, _ = (A) => {
    A.target === e && ++f >= a && v();
  };
  setTimeout(() => {
    f < a && v();
  }, l + 1), e.addEventListener(p, _);
}
function Ol(e, t) {
  const n = window.getComputedStyle(e), s = (F) => (n[F] || "").split(", "), i = s(`${Rt}Delay`), o = s(`${Rt}Duration`), r = Uo(i, o), l = s(`${mn}Delay`), a = s(`${mn}Duration`), p = Uo(l, a);
  let f = null, v = 0, _ = 0;
  t === Rt ? r > 0 && (f = Rt, v = r, _ = o.length) : t === mn ? p > 0 && (f = mn, v = p, _ = a.length) : (v = Math.max(r, p), f = v > 0 ? r > p ? Rt : mn : null, _ = f ? f === Rt ? o.length : a.length : 0);
  const A = f === Rt && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Rt}Property`).toString()
  );
  return {
    type: f,
    timeout: v,
    propCount: _,
    hasTransform: A
  };
}
function Uo(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => zo(n) + zo(e[s])));
}
function zo(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Mi(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function cu(e, t, n) {
  const s = e[fn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Vo = /* @__PURE__ */ Symbol("_vod"), Pl = /* @__PURE__ */ Symbol("_vsh"), uu = /* @__PURE__ */ Symbol(""), fu = /(?:^|;)\s*display\s*:/;
function du(e, t, n) {
  const s = e.style, i = xe(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (xe(t))
        for (const r of t.split(";")) {
          const l = r.slice(0, r.indexOf(":")).trim();
          n[l] == null && _n(s, l, "");
        }
      else
        for (const r in t)
          n[r] == null && _n(s, r, "");
    for (const r in n) {
      r === "display" && (o = !0);
      const l = n[r];
      l != null ? hu(
        e,
        r,
        !xe(t) && t ? t[r] : void 0,
        l
      ) || _n(s, r, l) : _n(s, r, "");
    }
  } else if (i) {
    if (t !== n) {
      const r = s[uu];
      r && (n += ";" + r), s.cssText = n, o = fu.test(n);
    }
  } else t && e.removeAttribute("style");
  Vo in e && ((!i || t !== n) && (e[Vo] = o ? s.display : ""), e[Pl] && (s.display = "none"));
}
const os = /\s*!important$/;
function _n(e, t, n) {
  if (j(n))
    n.forEach((s) => _n(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    os.test(n) ? e.setProperty(t, n.replace(os, ""), "important") : e.setProperty(t, n);
  else {
    const s = pu(e, t);
    os.test(n) ? e.setProperty(
      Ge(s),
      n.replace(os, ""),
      "important"
    ) : e[s] = n;
  }
}
const Yo = ["Webkit", "Moz", "ms"], ui = {};
function pu(e, t) {
  const n = ui[t];
  if (n)
    return n;
  let s = $e(t);
  if (s !== "filter" && s in e)
    return ui[t] = s;
  s = mr(s);
  for (let i = 0; i < Yo.length; i++) {
    const o = Yo[i] + s;
    if (o in e)
      return ui[t] = o;
  }
  return t;
}
function hu(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && xe(s) && n === s;
}
const Go = "http://www.w3.org/1999/xlink";
function Xo(e, t, n, s, i, o = ya(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Go, t.slice(6, t.length)) : e.setAttributeNS(Go, t, n) : n == null || o && !yr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : mt(n) ? String(n) : n
  );
}
function qo(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Al(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = yr(n) : n == null && l === "string" ? (n = "", r = !0) : l === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(i || t);
}
function an(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function gu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Jo = /* @__PURE__ */ Symbol("_vei");
function vu(e, t, n, s, i = null) {
  const o = e[Jo] || (e[Jo] = {}), r = o[t];
  if (s && r)
    r.value = s;
  else {
    const [l, a] = yu(t);
    if (s) {
      const p = o[t] = wu(
        s,
        i
      );
      an(e, l, p, a);
    } else r && (gu(e, l, r, a), o[t] = void 0);
  }
}
const mu = /(Once|Passive|Capture)$/, xu = /^on:?(?:Once|Passive|Capture)$/;
function yu(e) {
  let t, n;
  for (; (n = e.match(mu)) && !xu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ge(e.slice(2)), t];
}
let fi = 0;
const bu = /* @__PURE__ */ Promise.resolve(), _u = () => fi || (bu.then(() => fi = 0), fi = Date.now());
function wu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (j(i)) {
      const o = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        o.call(s), s._stopped = !0;
      };
      const r = i.slice(), l = [s];
      for (let a = 0; a < r.length && !s._stopped; a++) {
        const p = r[a];
        p && it(
          p,
          t,
          5,
          l
        );
      }
    } else
      it(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = _u(), n;
}
const Zo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Cu = (e, t, n, s, i, o) => {
  const r = i === "svg";
  t === "class" ? cu(e, s, r) : t === "style" ? du(e, n, s) : Es(t) ? Ts(t) || vu(e, t, n, s, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ku(e, t, s, r)) ? (qo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Xo(e, t, s, r, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Su(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !xe(s))) ? qo(e, $e(t), s, o, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Xo(e, t, s, r));
};
function ku(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Zo(t) && z(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Zo(t) && xe(n) ? !1 : t in e;
}
function Su(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = $e(t);
  return Array.isArray(n) ? n.some((i) => $e(i) === s) : Object.keys(n).some((i) => $e(i) === s);
}
const Qo = {};
// @__NO_SIDE_EFFECTS__
function Au(e, t, n) {
  let s = /* @__PURE__ */ Jr(e, t);
  Ms(s) && (s = de({}, s, t));
  class i extends qi {
    constructor(r) {
      super(s, r, n);
    }
  }
  return i.def = s, i;
}
const Eu = typeof HTMLElement < "u" ? HTMLElement : class {
};
class qi extends Eu {
  constructor(t, n = {}, s = rr) {
    super(), this._def = t, this._props = n, this._createApp = s, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && s !== rr ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
      de({}, t.shadowRootOptions, {
        mode: "open"
      })
    ), this._root = this.shadowRoot) : this._root = this;
  }
  connectedCallback() {
    if (!this.isConnected) return;
    !this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
    let t = this;
    for (; t = t && // #12479 should check assignedSlot first to get correct parent
    (t.assignedSlot || t.parentNode || t.host); )
      if (t instanceof qi) {
        this._parent = t;
        break;
      }
    this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
      if (this._pendingResolve = void 0, this.isConnected)
        return this._resolveDef();
    }) : this._resolveDef());
  }
  _setParent(t = this._parent) {
    t && (this._instance.parent = t._instance, this._inheritParentContext(t));
  }
  _inheritParentContext(t = this._parent) {
    t && this._app && Object.setPrototypeOf(
      this._app._context.provides,
      t._instance.provides
    );
  }
  disconnectedCallback() {
    this._connected = !1, ot(() => {
      this._connected || (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
    });
  }
  _processMutations(t) {
    for (const n of t)
      this._setAttr(n.attributeName);
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    if (this._pendingResolve)
      return this._pendingResolve;
    for (let s = 0; s < this.attributes.length; s++)
      this._setAttr(this.attributes[s].name);
    this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
    const t = (s, i = !1) => {
      this._resolved = !0, this._pendingResolve = void 0;
      const { props: o, styles: r } = s;
      let l;
      if (o && !j(o))
        for (const a in o) {
          const p = o[a];
          (p === Number || p && p.type === Number) && (a in this._props && (this._props[a] = xi(this._props[a])), (l || (l = /* @__PURE__ */ Object.create(null)))[$e(a)] = !0);
        }
      this._numberProps = l, this._resolveProps(s), this.shadowRoot && this._applyStyles(r), this._connected && this._mount(s);
    }, n = this._def.__asyncLoader;
    if (n)
      return this._pendingResolve = n().then((s) => {
        s.configureApp = this._def.configureApp, t(this._def = s, !0);
      }), this._pendingResolve;
    t(this._def);
  }
  _mount(t) {
    this._app = this._createApp(t), this._inheritParentContext(), t.configureApp && t.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
    const n = this._instance && this._instance.exposed;
    if (n)
      for (const s in n)
        se(this, s) || Object.defineProperty(this, s, {
          // unwrap ref to be consistent with public instance behavior
          get: () => It(n[s])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, s = j(n) ? n : Object.keys(n || {});
    for (const i of Object.keys(this))
      i[0] !== "_" && s.includes(i) && this._setProp(i, this[i]);
    for (const i of s.map($e))
      Object.defineProperty(this, i, {
        get() {
          return this._getProp(i);
        },
        set(o) {
          this._setProp(i, o, !0, !this._patching);
        }
      });
  }
  _setAttr(t) {
    if (t.startsWith("data-v-")) return;
    const n = this.hasAttribute(t);
    let s = n ? this.getAttribute(t) : Qo;
    const i = $e(t);
    n && this._numberProps && this._numberProps[i] && (s = xi(s)), this._setProp(i, s, !1, !0);
  }
  /**
   * @internal
   */
  _getProp(t) {
    return this._props[t];
  }
  /**
   * @internal
   */
  _setProp(t, n, s = !0, i = !1) {
    if (n !== this._props[t] && (this._dirty = !0, n === Qo ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), i && this._instance && this._update(), s)) {
      const o = this._ob;
      o && (this._processMutations(o.takeRecords()), o.disconnect()), n === !0 ? this.setAttribute(Ge(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(Ge(t), n + "") : n || this.removeAttribute(Ge(t)), o && o.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), $u(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = ue(this._def, de(t, this._props));
    return this._instance || (n.ce = (s) => {
      this._instance = s, s.ce = this, s.isCE = !0;
      const i = (o, r) => {
        this.dispatchEvent(
          new CustomEvent(
            o,
            Ms(r[0]) ? de({ detail: r }, r[0]) : { detail: r }
          )
        );
      };
      s.emit = (o, ...r) => {
        i(o, r), Ge(o) !== o && i(Ge(o), r);
      }, this._setParent();
    }), n;
  }
  _applyStyles(t, n, s) {
    if (!t) return;
    if (n) {
      if (n === this._def || this._styleChildren.has(n))
        return;
      this._styleChildren.add(n);
    }
    const i = this._nonce, o = this.shadowRoot, r = s ? this._getStyleAnchor(s) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(o);
    let l = null;
    for (let a = t.length - 1; a >= 0; a--) {
      const p = document.createElement("style");
      i && p.setAttribute("nonce", i), p.textContent = t[a], o.insertBefore(p, l || r), l = p, a === 0 && (s || this._styleAnchors.set(this._def, p), n && this._styleAnchors.set(n, p));
    }
  }
  _getStyleAnchor(t) {
    if (!t)
      return null;
    const n = this._styleAnchors.get(t);
    return n && n.parentNode === this.shadowRoot ? n : (n && this._styleAnchors.delete(t), null);
  }
  _getRootStyleInsertionAnchor(t) {
    for (let n = 0; n < t.childNodes.length; n++) {
      const s = t.childNodes[n];
      if (!(s instanceof HTMLStyleElement))
        return s;
    }
    return null;
  }
  /**
   * Only called when shadowRoot is false
   */
  _parseSlots() {
    const t = this._slots = {};
    let n;
    for (; n = this.firstChild; ) {
      const s = n.nodeType === 1 && n.getAttribute("slot") || "default";
      (t[s] || (t[s] = [])).push(n), this.removeChild(n);
    }
  }
  /**
   * Only called when shadowRoot is false
   */
  _renderSlots() {
    const t = this._getSlots(), n = this._instance.type.__scopeId;
    for (let s = 0; s < t.length; s++) {
      const i = t[s], o = i.getAttribute("name") || "default", r = this._slots[o], l = i.parentNode;
      if (r)
        for (const a of r) {
          if (n && a.nodeType === 1) {
            const p = n + "-s", f = document.createTreeWalker(a, 1);
            a.setAttribute(p, "");
            let v;
            for (; v = f.nextNode(); )
              v.setAttribute(p, "");
          }
          l.insertBefore(a, i);
        }
      else
        for (; i.firstChild; ) l.insertBefore(i.firstChild, i);
      l.removeChild(i);
    }
  }
  /**
   * @internal
   */
  _getSlots() {
    const t = [this];
    this._teleportTargets && t.push(...this._teleportTargets);
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      const i = s.querySelectorAll("slot");
      for (let o = 0; o < i.length; o++)
        n.add(i[o]);
    }
    return Array.from(n);
  }
  /**
   * @internal
   */
  _injectChildStyle(t, n) {
    this._applyStyles(t.styles, t, n);
  }
  /**
   * @internal
   */
  _beginPatch() {
    this._patching = !0, this._dirty = !1;
  }
  /**
   * @internal
   */
  _endPatch() {
    this._patching = !1, this._dirty && this._instance && this._update();
  }
  /**
   * @internal
   */
  _hasShadowRoot() {
    return this._def.shadowRoot !== !1;
  }
  /**
   * @internal
   */
  _removeChildStyle(t) {
  }
}
const Rl = /* @__PURE__ */ new WeakMap(), Nl = /* @__PURE__ */ new WeakMap(), As = /* @__PURE__ */ Symbol("_moveCb"), er = /* @__PURE__ */ Symbol("_enterCb"), Oi = /* @__PURE__ */ new WeakMap(), Tu = (e) => (delete e.props.mode, e), Mu = /* @__PURE__ */ Tu({
  name: "TransitionGroup",
  props: /* @__PURE__ */ de({}, Tl, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Xi(), s = Yr();
    let i, o, r, l;
    const a = () => (l === void 0 && (l = i.length > 0 && Du(
      i[0].el,
      n.vnode.el,
      nr(e)
    )), l);
    return el(() => {
      if (Oi.delete(n), !a()) {
        i = [], r = void 0;
        return;
      }
      const p = nr(e);
      i.forEach(Ou);
      const f = r && Iu(r, n.vnode.el);
      r = void 0, i.forEach((_) => Pu(_, f));
      const v = i.filter(Ru);
      Mi(n.vnode.el), v.forEach((_) => {
        const A = _.el, F = A.style;
        ft(A, p), F.transform = F.webkitTransform = F.transitionDuration = "";
        const N = A[As] = (J) => {
          J && J.target !== A || (!J || J.propertyName.endsWith("transform")) && (A.removeEventListener("transitionend", N), A[As] = null, Lt(A, p));
        };
        A.addEventListener("transitionend", N);
      }), i = [];
    }), () => {
      const p = /* @__PURE__ */ re(e), f = Ml(p);
      let v = p.tag || Ee;
      if (i = [], l = void 0, o)
        for (let _ = 0; _ < o.length; _++) {
          const A = o[_];
          A.el && A.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !A.el[Pl] && (i.push(A), Tt(
            A,
            Nn(
              A,
              f,
              s,
              n
            )
          ), Rl.set(A, Ws(A.el)));
        }
      o = t.default ? zi(t.default()) : [];
      for (let _ = 0; _ < o.length; _++) {
        const A = o[_];
        A.key != null && Tt(
          A,
          Nn(A, f, s, n)
        );
      }
      return i.length && (r = Nu(n), Oi.set(n, a)), ue(v, null, o);
    };
  }
}), tr = Mu;
function Ou(e) {
  const t = e.el;
  t[As] && t[As](), t[er] && t[er]();
}
function nr(e) {
  return e.moveClass || `${e.name || "v"}-move`;
}
function Pu(e, t) {
  Nl.set(e, Ws(e.el, t));
}
function Ru(e) {
  const t = Rl.get(e), n = Nl.get(e), s = t.left - n.left, i = t.top - n.top;
  if (s || i) {
    const o = e.el, r = o.style, l = o.getBoundingClientRect();
    let a = 1, p = 1;
    return o.offsetWidth && (a = l.width / o.offsetWidth), o.offsetHeight && (p = l.height / o.offsetHeight), (!Number.isFinite(a) || a === 0) && (a = 1), (!Number.isFinite(p) || p === 0) && (p = 1), Math.abs(a - 1) < 0.01 && (a = 1), Math.abs(p - 1) < 0.01 && (p = 1), r.transform = r.webkitTransform = `translate(${s / a}px,${i / p}px)`, r.transitionDuration = "0s", e;
  }
}
function Ws(e, t) {
  const n = e.getBoundingClientRect();
  return {
    left: n.left - (t ? t.left : 0),
    top: n.top - (t ? t.top : 0)
  };
}
function Nu(e) {
  let t;
  for (let n = e.parent; n; n = n.parent) {
    const s = Oi.get(n);
    if (s) {
      const i = Lu(n.vnode.el, e.vnode.el);
      i && (t || (t = [])).push(
        de(Ws(i), { item: i, willMove: s })
      );
    }
  }
  return t;
}
function Lu(e, t) {
  const n = e.nodeType === 1 ? e : e.parentNode;
  for (; t && t.parentNode !== n; )
    t = t.parentNode;
  if (t && t.nodeType === 1)
    return t;
}
function Iu(e, t) {
  const n = e.find((s) => s.willMove() && s.item.contains(t));
  return n && Ws(n.item, n);
}
function Du(e, t, n) {
  const s = e.cloneNode(), i = e[fn];
  i && i.forEach((l) => {
    l.split(/\s+/).forEach((a) => a && s.classList.remove(a));
  }), n.split(/\s+/).forEach((l) => l && s.classList.add(l)), s.style.display = "none";
  const o = t.nodeType === 1 ? t : t.parentNode;
  o.appendChild(s);
  const { hasTransform: r } = Ol(s);
  return o.removeChild(s), r;
}
const sr = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return j(t) ? (n) => ds(t, n) : t;
};
function Fu(e) {
  e.target.composing = !0;
}
function ir(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const rs = /* @__PURE__ */ Symbol("_assign"), ls = /* @__PURE__ */ Symbol("_initialValue");
function di(e, t, n) {
  return t && (e = e.trim()), n && (e = Di(e)), e;
}
const Hu = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[ls] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ls] = e.defaultValue.replace(/\r\n?/g, `
`))), e[rs] = sr(i);
    const o = s || i.props && i.props.type === "number";
    an(e, t ? "change" : "input", (r) => {
      r.target.composing || e[rs](di(e.value, n, o));
    }), (n || o) && an(e, "change", () => {
      e.value = di(e.value, n, o);
    }), t || (an(e, "compositionstart", Fu), an(e, "compositionend", ir), an(e, "change", ir));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", o = e[ls];
    delete e[ls], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[rs](di(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: o } }, r) {
    if (e[rs] = sr(r), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? Di(e.value) : e.value, a = t ?? "";
    if (l === a)
      return;
    const p = e.getRootNode();
    (p instanceof Document || p instanceof ShadowRoot) && p.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, ju = ["ctrl", "shift", "alt", "meta"], Ku = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => ju.some((n) => e[`${n}Key`] && !t.includes(n))
}, rn = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...o) => {
    for (let r = 0; r < t.length; r++) {
      const l = Ku[t[r]];
      if (l && l(i, t)) return;
    }
    return e(i, ...o);
  }));
}, Wu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, as = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = ((i) => {
    if (!("key" in i))
      return;
    const o = Ge(i.key);
    if (t.some(
      (r) => r === o || Wu[r] === o
    ))
      return e(i);
  }));
}, Bu = /* @__PURE__ */ de({ patchProp: Cu }, ou);
let or;
function Ll() {
  return or || (or = Hc(Bu));
}
const $u = ((...e) => {
  Ll().render(...e);
}), rr = ((...e) => {
  const t = Ll().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = zu(s);
    if (!i) return;
    const o = t._component;
    !z(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const r = n(i, !1, Uu(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), r;
  }, t;
});
function Uu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function zu(e) {
  return xe(e) ? document.querySelector(e) : e;
}
const Il = 4747, Vu = "#E5372F", Yu = "#FFFFFF", Mn = "data-pintell-src", pi = "data:image/webp;base64,UklGRp4TAABXRUJQVlA4WAoAAAAQAAAARQAApwAAQUxQSEYHAAAR8DABkCFp27avKCu6T9u2bV62bdu2bdvGadvn7mnbtu2qyMrIiK5E7VRFBAO3jRRl4WaWbhYPngCVLgyl3nK7vu0Lf9z/uLnTjv3rN96x89LCngCzcyEAjDt//YQ7kC2Xbjnws9sHgCHMUNro2+dHZsI4uZQwxYiZmZ849l1LT3bNRgqw7V8fZs4xonBZOsQUM/FVn1phEmaRusYfI+eYhNWGRCTMSEh807sChIUGCO+7mzGiMlgGEi4XbUogPnLzBTY5wNqHco6656RKaKeGNPEDHy4DvoBl9ZJbuUj28JlldZ8S8n+me9a38dlE0Rj8TAVXklZh5DPXgaH2lj9hUUKNvpSN2hnRGJnir5qaqAt/52jchHRdA7TJOfL1W9RkBvh1CUSka9ULamgjX7uh7wf42iRL08zWXK+zVeY508L3wmsooVpWBmZ2xdIX4j4OATa8hZOSDBONCJ1WLRf5szCYYTySY+mkBj2EGRUCIT28AwSLb/GTKJG2op9vLDpn5UaeXxyCDts8THqnyjUgyCTvIrGMFqCVpDlQFSKJMWQzAPmGleVlgJdzUuYqxdppBp4zDEr8A0GAMMex4O9SPf66gousxw9sVPwAr+NkGm1BlhEVnhSE/G2ZfRwnNXpuj6UViGRjVlfZK5Wz7GnJPtazjZ6f6qvwid9eTtzfcLQh8oZUNe4iLZMcMWUsfRUbkm5Zt41Ot9xIgXzPegDPESvTRgkWJApVkyO/F+Abdsv2PUyIKrB84r0ATuDk4HqrmFE9eyBfNC59K6NVFk2PNcGrRVnxwCbbP0EWRgvaEruOu6EyWf55r2f0rKpasFq1emmHnPi9X+FYc4Baa9Sp7fbK4sd76ZIVXfdMIMteMu0hwd9PY6ztGWkz0bDF3CsiXa0U5AOvmMCMbrBnGNF5kljWkeoQ8pE3FISW0S/sTIF7+Ju9TXzg7RPmgvRRva3BsmBi70tKssQYdw+rZzW3Ufxxzizid5iyxKhRzzemhoTB7jkubbapsYoM3iuOEmWXOVhONedw0IFIoXaegTVnygrMeq785WKOWzkFtniMtHUG1g1NfKOIVD+Rzw+LXmEVtO5TMaZkeQNlS+K/A/zDPAZcyN6Qztr1eD3AWzgRaRktiKxOe3aQYxny3esArHEnSwvN90Xn/NE9JrsKGiTeH0KAvRilQdaCNPspL84R7SnIr4FhgFcx1m4Gux+mHe6S5UuWLlGY55SzKoTmwe/jBFQk/jAM4rWW0d4OtUiNcsGcOuTLypdI0Y4uDTvbq2rs9Pwo1OZL/C75whNgt6j2WM1qsCbACoZYwkmj8Wr7e47OW0XdTUWaGUQaPbozBM3Kcvt5yOqO5JEp8hdhAOPynCcRhUnoNIlVexitjMiHBufz43Mcc4WrOIu8jiW+dj33A+Svehvn6qjCqET37QYDOIz/5UhUefXmwQj5iRfBAOD6fXQmibyCOYLe+izyY6+BEcD3S+/PiBV7Ryz5mpGNfPfz6z57Ayz6k4y6edQdrtqzmDHylTvAUP0F/vYHxNuyUPSwaRBR3ysiH746DAv4G7DDuYwR5dUYfHeOMfEDnx6NUFdqiS/cJwUlod9qSsTHbWX936gutdFeJAT/a8L413LDh0crLKAUvPSExDlFHez/PsyXfdL677PQxPC0/z3ETJgSWnmJmJ884fVLFGkmTgzThp887k5mzigDMfM981/bdoBg1JpNAYA1nv3pf9zDKJ8Mv/zkc9YOYqBn6mRXA7yKsISrVoUARvmZJ4zicytH/iWMg5qGJgKMp3PKSZ2kDQnzIvpCc06aothBNMdIqYNoXvC5TpRPw9gWOEExNOY40dCn2yuC97ZWwqkTyO9orpwoeHvzIkcL3tScKZmQ3whjB/sX+fXNq50qeF1rhtMZEfk17U8BEb0KhuZFkJBf2nzPSF7UfrWLT8jn9xBlbA+cyAk7IMz1wXCa4Hk97JkumJ+inJ/d/owVPKuHJxhmfFoXCsXdIDSudqpg19aMZ04KPbZtByTkR7dqzlmcpmj71ix6buHhbZpzfkl+YPPWLH7hBN+9fnMuKty3YftIsF4f3LNO+2p9ROM5jJnv70Ap3NdcGYVyx8rNOb1w+wp9FLlluebJlzDmDljisinqhpuW7kO5Yck+ousXb84lhasW7YMrxj64aJJ6OJHOhT44vz2XiKgTzpnoYZ2e1Z5LC6d3wlwXSuJjIXQQJT66C5APac8lJdqrE/7TnMUv4pT4H53wpy6UyL/uICr8GIYOTqTI3+6EL3TCJ2Hsgg+05/zS0Lu6iBK/qTlLXsEofpJ0cVK/pjmLTsnIL23OeA6njM9qz1kc8xM7QWhMOI0jPbB5e07iyHeuOtHYHzpx09KtGeAf/CRfNkltGeFrEydBawZ478RfIDTnRRT5szBC6yKbPIb8ehias/Rl/OTORWnf1E3Lt2eEH/OxAB1UfD3/YMppr2zBb4OxA5a7qpTswH10eZiBA1ZQOCAyDAAA0C4AnQEqRgCoAD49GotDIiGhFhw1xCADxLUAavYhgu/efym9lSuP4f7+fkz0P5U+0D+Z9yvwR/2Hsn8wT9Sv89/WetZ5kf2D/Z73a/8J/pfZ/6AH9M/vPrP+qh+u3sJfyb+3emX+y3wY/tZ/5f8z8CH8x/rH/a6wDgJe07/EeCvjp9pyAW+XCvfX4ATsu0CgIJQn6A8ZLzr2AP5t/TP9t9yvyi/8/3O+1D6s/73+g+AX+a/2H/d+uj7Lv3H9lj9hiMsgPGTi2gD4+nX/4jLdSkoVn2O22OL17/iOFA7227GNEk3lihBIjbVrwmk3d3JAj1HhdBoPLF7BxneuHjuh9eu75gd834yT6aXQdOrxlu/2Cj++c+fks9R9QnoZ5xOohvRHBAXhwKGxKo2HD1mpJ9Pvxu/mKX9K7eVsPCXCON99UN/mWFouBUCUYxM/mOfNxEs3N0HzptfWOJvF8gB3jYzA6Uj05IG3a3LGHnxjR1Ko5/o3SadiFiX4sRCyg4AA/v0/twJ/v1v4ZFuEagOBEl2GV90hb9Yvmq7mJwUDV+/4Z0Zxuvc/v9WeoFpxz+WUYyzbnpn2WJgaDLxSfGZQNno2CzCOvqeptDR2V/6RoeiM/ATrEDrsMUsxg2nmK9aiMTOioZynNTAVvxq9sCg1bs3tGTldJOpuks3QkY+w8sr5N4g/5QxlFDPHyBBT57RuVj1yv8dZyu5DXKj8ZIroVr/hWtZn4jxm/ppOietncnFpJg55Lw4iCV7/EjipKSuPdOTv22oMLi6PpI6FUwyxwxj9NOE86IU8xWwgVuKNzcmeXZtRvEKnLUciHoxe7qZltG881b06SmxCHFsWCQL0jC/r50dz2GQ2KTNuZ6MK6+yOHa7+e410N9r4orfbYLALTGkLdEuFFvA+D6PpNl70jXEJmQL4jDmFKsRJKgB/QpEqcXGZZ98mbguign1f8gqBsOiPAql3/MeSxUuKcvQFLgnWaTmsx6mRllkyW6tr7/PGajHubeUIJtvnj0fh5E+5nHIxRwV5Rx4XEYwE7TmKXOLLt/MbtIjFvPgwHr1IodCG/ZUxAk57LQrOerlIciGa1W9UBuIpUJCKSv7tgn9Yp9mtWZ8wAMRcCpuudGlUf+ZKEqt4EZlLp/XsapTlFiN3WzzR7/sY2rQLeFeJnUYpR4vz/TD3//7Awx7sL0bjomGzaObYHD6oDwYLK6ab/A38xX86x/Epp5RwH6di/GOA4g62y7lu2EzlBtFoLEN4563uAQxiAWXMchAb5WC9OWQJyLn1604YDBXUxnt/PoGOUUhM0WZiKbDPVeuOyvHKEP7K81qFEE9ipgzfF6auqrxw0CrUSnugoXDKVSe3uwqSgs0cAkXXAQrKgCRLy6Bs404oROzy819KjunF1TWs0qx2qSgnCqKviW/A70vcLaf4irv9i/K8K3XBa9geYtq969fONrRHYBVBaED9lXC63aUKNVuRcQdw+BS2eHFZx7rV94nyny605ui5HZ2PWWoZuUhV2W2Wvc3C/iH3NIsdeS3UhYAtzI1cerm3FvrZmJb/jiFEFwxOOmzpRJzVTY+vkhqbqmnIx+u5n7LMlymrDQmowUfdQiFexdnt4HtgMwubkd+43hLCjIVQF9buB5HzDEpaPgo+pRzwbTFfm+uRz+Tr8u8EeUp0jlx1E2fy1yH6G96Dpen4+2XKCxkzvSNe1sHnZ6Je+4m/WAc94sCvEIMkyH2O4YjvEpzbxSvxOY//D1H4qskPu3P0VRtmAMx3hzcyovqDRUm5flVzGfaVEYuf6Bj1+Pf7tkpDj8WgA7T+oAwYzee+7N/ROih1+Edx2K+VP/HKV/F1LMzXA8cb+xH4ZDMhr9+cun9/85KDSZ+uCkFurBZTtdgtMMB1tRRWYcxFW9GdRLSco3ibDaUuugir4dAg9su07mUTBb7C1vkqtAO4YL85LEYGbXg4WBta8VciZ2n7Eyu9lWqwxBAW7apd33SrmK238UrNGN4heg4Nb3RpwLLQ5VDQDfHa84WvlY5l7UhwiDNNpKkHG0V/skQxptZD/obf3uecOeysHvssWHfD5RlCcxR1Yt3ByiBrybu1AkP5O0nnd0lCNyNMh08kbPlovW65WNih89HbjeCneoo94yruShc1yR8HfZvo1+pnkRdj4IzrZgVcJs6q/OMVJ5/KlbbzkMgp5g7kXiTMyN6aCGLi6mEpUMs3W40wxUzemIs4G/kIICWUqltvMp+M9eDgNelTHqKfXJEOMfr3EaqO/HA6knAdspOwHn00g/pP+60gOGyzmSjz9zjmECLMDtxUdcAg/igTfhprjvgVkrv/WYNsK7LGg3V1bSVg4+qzh3hO+OS+R96M8QMFipzFI3GDlDP+ZfEKC7bNUyFJD5rjZmqK0el/JnLJ5gBvl106tHRHGpq29b9M8EmrLFElwzthZruiiW1yMCA8jB8hY42ARPsi5bvj+8Z6l/2U7cWEmeCzO2fk/+w5nih69/vCYVhkQnTB2zzP+KCfNb3G4H4CfJZW+vP2wZW8BIO08GKINnBKKAxHJQLjrlj49xncJl3UevEHHu1uQpUSlz8JDPx+YjAv8Rc1wXxqOsVBKuTkj4U1r96lAOdLTWRlcbM6OcenJC1M0yalybzvVNRpIQU+HVvJUkKbHnK1EGwv/gQOJ7NHpevwuJQAVhQNXBigMi5kSGXcsP+vKLFnnE4+wv9fxa9wUOee0i4WoAMixSBj3hvqhJzZmjtc4ZstcaFmwffDXiDxevy8jU4b0NjdtloMUEBkr9WEptRXcvu1CRb0FlXrqPwmtVZwWKFax0AVj3CyZi6lXSkOlr+RUCzvmBhK2Icv0haemE69O2Y/j1kSYIh/dU6MjWoAWNeM+xvf31lZPiVuiQ15M09oEHwuIND5EQGVpH0BUXsFfND8v3p/hS7LifX/G8//7Yf/+1Kv/+1f27KUj9JPf/6WK77g32/hFYh7ZSlvr3Lum6+DSj44k+q6CX5GcwF1n7MdHnxnWz4lbCqOOs5UoXpGHxfkWdJ5LpmWG0IWS+cYGurMz5qeQjvzbvA+bLsMKKN2VHVCtg+lVGZkgIGB/FhOM69jPRCpbyoY63P1CvCEzHrvZO+RPgqcXesSPA4VfG/tQF/p5ihX4vON+VGxMUeVCKFawgPN+UUZqA11erPm1vKOX3Peu1DOvF2fEeLYnOE7SijLEqfRqbd/iOUydzauV/+WDNdVh/MztilZuiHUC5Y1SF4TfrKGRQG01YoSJZOLea/rDBAzplhiZ+X6iB+Wzd7lUNh8SgPyepClUO7HoPHcau6OqStb4AI1vip3yqs8A4OsN90PXmwNEpBNgG35FA7LGvYKSmuvGEvCsJlSyanJZuq+DWyDxKfVubRU+4ZqxfD//u/8u7CP4iCbNgWUG79qBoqlYXA0hss/02cyNlxq/kNQAzsHYk6Hgkk9mFlF8z7hIFKq1R2ZPymf5BfH0TIJ1KOgoCDDs5TZ9a3i8jOGj+/OahhSEebWoKoMAZemOjg0nPgSKWcaFEWzGsxLrtV8nnz7j5WFExApHFRPSmVcfa7AlibCAAAF9QHd6/cxLKF1E51QfLATgM53khwdQuWiFEjPLqk9ZYb9h+gjdgVLhJ9HMLvPWYc9L8sqRRJvP22GS42o3u6MaE5F++sPE8uhz3fh+jvvPSJK3UZ0cTf7POkVdJBhWO+foCdqBju8V8LsWX4LZaoHt9esmkHfRH7T2JnMowEFx/wKCz+GJGA0Nhn/4cv5ws21MOcl9DKDJ0xlAtIRGGlNZG8Oe5ol+skOO4rAJ9FOHsp/m12FuYrXHnLQTLitue113FBhhS4swwv3FoLzgYt7cppTUh6vxVHbIjuljNwbhDeRESb1ENVgE+2SqLjm0SQqtNWMBpPek5vz98djOb7kWCjL/Np+w74R/5UIiLeC98GI5ozwAu7b2kK8DPzErG0b+xrGABpMmlnTYPNGJLOQH9W8GRqO88MgL3TT70CT6D1uZQMOuw3mM1kRrDK/6EGN+3o5cc2CNlqTyNyVvIx8cwF+55oCPEc4eDyP7Q930mm61d81Jz025x1aO9c3inbws9mOYOo7+qS1YzNyEQ5z/h+YJVPTP5/0M4QiqMyOo0ZLVPkRCO6y0KK3jJwPekSU4XdldnXwqFuAAAA=", Gu = 6, Xu = 8, qu = 40, Ju = 500, Zu = 'header, nav, main, aside, footer, dialog, [role="dialog"]';
function Pi(e) {
  return { x: Math.round(e.x), y: Math.round(e.y), width: Math.round(e.width), height: Math.round(e.height) };
}
function Ri(e) {
  const t = e.id ? `#${e.id}` : e.classList[0] ? `.${e.classList[0]}` : "";
  return `${e.tagName.toLowerCase()}${t}`.slice(0, 80);
}
function lr(e) {
  const t = e.parentElement, n = t?.childElementCount ?? 1;
  return !t || n < 2 || n > Ju ? null : `${Array.prototype.indexOf.call(t.children, e) + 1}/${n}`;
}
function ar(e) {
  const t = getComputedStyle(e), n = [t.display], s = (i, o, ...r) => {
    o && !r.includes(o) && n.push(`${i} ${o}`);
  };
  return t.display.includes("flex") && (s("direction", t.flexDirection), s("wrap", t.flexWrap, "nowrap")), t.display.includes("grid") && s("columns", t.gridTemplateColumns, "none"), /flex|grid/.test(t.display) && (s("gap", t.gap, "normal", "0px"), s("align-items", t.alignItems, "normal"), s("justify-content", t.justifyContent, "normal")), s("padding", t.padding, "0px"), s("margin", t.margin, "0px"), s("position", t.position, "static"), n.join("; ").slice(0, 300);
}
function cr(e, t, n) {
  let s = e[n];
  for (let i = 0; s && i < 5; i++, s = s[n]) {
    const o = s.getBoundingClientRect();
    if (!o.width || !o.height || s.tagName === "PINTELL-WIDGET")
      continue;
    const l = [
      { side: "left", distance: t.left - o.right },
      { side: "right", distance: o.left - t.right },
      { side: "above", distance: t.top - o.bottom },
      { side: "below", distance: o.top - t.bottom }
    ].reduce((p, f) => f.distance > p.distance ? f : p), a = l.distance > -1;
    return { name: Ri(s), ...Pi(o), side: a ? l.side : "overlaps", distance: a ? Math.round(l.distance) : 0 };
  }
  return null;
}
function Qu(e) {
  const t = e.getBoundingClientRect(), n = document.documentElement, s = [];
  for (let r = e.parentElement; r && r !== n && s.length < Gu; r = r.parentElement)
    s.unshift({ name: Ri(r), ...Pi(r.getBoundingClientRect()), nth: lr(r), style: ar(r) });
  const i = [], o = document.querySelectorAll(Zu);
  for (let r = 0; r < o.length && r < qu && i.length < Xu; r++) {
    const l = o[r].getBoundingClientRect();
    l.width && l.height && l.bottom > 0 && l.right > 0 && l.top < window.innerHeight && l.left < window.innerWidth && i.push({ name: Ri(o[r]), ...Pi(l) });
  }
  return {
    scroll: { x: Math.round(window.scrollX), y: Math.round(window.scrollY) },
    page: { width: n.scrollWidth, height: n.scrollHeight },
    nth: lr(e),
    style: ar(e),
    ancestors: s,
    previous: cr(e, t, "previousElementSibling"),
    next: cr(e, t, "nextElementSibling"),
    landmarks: i
  };
}
const Dl = /^(?:Transition|TransitionGroup|Teleport|KeepAlive|Suspense|RouterView|RouterLink|NuxtLayout|NuxtPage|NuxtRoot|NuxtErrorBoundary|ClientOnly|RouteProvider|Fragment|StrictMode|Provider|Consumer|Context|ErrorBoundary|Router|Routes|Route|Outlet|InnerLayoutRouter|OuterLayoutRouter|ScrollAndFocusHandler|RenderFromTemplateContext|LoadingBoundary|HotReload|AppRouter|Head|nuxt-root|NuxtRoot)$/i;
function ef(e) {
  const t = [];
  let n = e;
  for (; n && n !== document.documentElement; ) {
    if (n.id && !/^\d|[:.]/.test(n.id)) {
      t.unshift(`#${CSS.escape(n.id)}`);
      break;
    }
    const s = n.getAttribute("data-testid");
    if (s) {
      t.unshift(`[data-testid="${CSS.escape(s)}"]`);
      break;
    }
    const i = n.tagName.toLowerCase(), o = n.parentElement, r = o ? [...o.children].filter((l) => l.tagName === n.tagName) : [];
    t.unshift(r.length > 1 ? `${i}:nth-of-type(${r.indexOf(n) + 1})` : i), n = o;
  }
  return t.join(" > ");
}
function tf(e) {
  const t = [];
  let n = e;
  for (; n && n.nodeType === 1; ) {
    const s = n.tagName.toLowerCase(), i = n.parentElement, o = i ? [...i.children].filter((r) => r.tagName === n.tagName).indexOf(n) + 1 : 1;
    t.unshift(`${s}[${o}]`), n = i;
  }
  return `/${t.join("/")}`;
}
function Fl(e, t) {
  return t && e.startsWith(t) ? e.slice(t.length).replace(/^\/+/, "") : e;
}
function Hl(e, t) {
  const n = [];
  let s = null, i = e;
  for (; i && !i.__vueParentComponent; )
    i = i.parentElement;
  let o = i?.__vueParentComponent;
  for (; o && n.length < 8; ) {
    const r = o.type ?? {}, l = r.__name ?? r.name ?? (r.__file ? String(r.__file).split("/").pop()?.replace(/\.vue$/, "") : void 0);
    l && !Dl.test(l) && !n.includes(l) && (n.push(l), !s && r.__file && (s = Fl(r.__file, t))), o = o.parent;
  }
  return { names: n, source: s };
}
function jl(e, t) {
  const n = [];
  let s = null;
  const i = Object.keys(e).find((r) => r.startsWith("__reactFiber$"));
  let o = i ? e[i] : null;
  for (; o && n.length < 8; ) {
    const r = o.type;
    if (r && typeof r != "string") {
      const l = r.render ?? r.type ?? r, a = r.displayName ?? l?.displayName ?? l?.name;
      a && !Dl.test(a) && !n.includes(a) && n.push(a);
    }
    !s && o._debugSource?.fileName && (s = `${Fl(o._debugSource.fileName, t)}:${o._debugSource.lineNumber}`), o = o.return;
  }
  return { names: n, source: s };
}
function nf(e) {
  const t = e.closest(`[${Mn}]`)?.getAttribute(Mn), n = Hl(e).names, i = (n.length ? n : jl(e).names)[0], o = e.tagName.toLowerCase();
  return { label: i ? `${i} › ${o}` : o, source: t ?? null };
}
function sf(e, t, n, s) {
  const i = e.getBoundingClientRect(), o = Hl(e, s), r = o.names.length ? { names: [], source: null } : jl(e, s), l = e.closest(`[${Mn}]`)?.getAttribute(Mn) ?? null, a = e.outerHTML.replace(new RegExp(`\\s${Mn}="[^"]*"`, "g"), "");
  return {
    selector: ef(e),
    xpath: tf(e),
    tag: e.tagName.toLowerCase(),
    text: (e.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 300),
    html: a.length > 1500 ? `${a.slice(0, 1500)}…` : a,
    components: o.names.length ? o.names : r.names,
    source: l ?? r.source ?? o.source,
    rect: { x: Math.round(i.x), y: Math.round(i.y), width: Math.round(i.width), height: Math.round(i.height) },
    offsetX: i.width ? (t - i.left) / i.width : 0.5,
    offsetY: i.height ? (n - i.top) / i.height : 0.5,
    layout: Qu(e)
  };
}
function xn(e) {
  try {
    const t = document.querySelector(e.selector);
    if (t)
      return t;
  } catch {
  }
  try {
    return document.evaluate(e.xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  } catch {
    return null;
  }
}
const un = 24, Ft = 16, Ae = 48, cs = 12, ur = 52, of = 100, rf = 52, Kn = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function hi(e, t, n) {
  const s = Math.max(0, (n.width - t.width) / 2 - Ft), i = Math.max(0, n.height - un - t.height - Ft);
  return { x: Kn(e.x, -s, s), y: Kn(e.y, -i, 0) };
}
function fr(e, t, n, s) {
  if (s && (s.x <= cs || s.y <= cs || s.x >= n.width - cs || s.y >= n.height - cs))
    return !0;
  const i = (n.width - t.width) / 2 + e.x, o = n.height - un - t.height + e.y, r = Math.min(i + t.width, n.width) - Math.max(i, 0), l = Math.min(o + t.height, n.height) - Math.max(o, 0);
  return r <= t.width / 2 || l <= t.height / 2;
}
function dr(e, t) {
  const n = { left: e.x, right: t.width - e.x, top: e.y, bottom: t.height - e.y }, s = Object.keys(n).reduce((r, l) => n[l] < n[r] ? l : r), i = s === "left" || s === "right", o = Math.max(1, (i ? t.height : t.width) - Ae);
  return { edge: s, along: Kn(((i ? e.y : e.x) - Ae / 2) / o, 0, 1) };
}
function lf(e, t) {
  const n = Math.max(0, t.width - Ae - Ft), s = Math.max(0, t.height - Ae - Ft), i = Kn(e.along * (t.width - Ae), Ft + ur, n - of), o = Kn(e.along * (t.height - Ae), Ft + ur, s - rf);
  switch (e.edge) {
    case "left":
      return { x: Ft, y: o };
    case "right":
      return { x: n, y: o };
    case "top":
      return { x: i, y: Ft };
    default:
      return { x: i, y: s };
  }
}
function af(e, t, n) {
  return { x: e.x - n.width / 2, y: e.y + t.height / 2 - n.height + un };
}
const Ji = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), pr = Ji ? ["⌘", "C", "F"] : ["Ctrl", "C", "F"], cf = Ji ? ["⌥", "click"] : ["Alt", "click"], uf = 900;
function ff(e, t) {
  let n = 0;
  const s = (i) => {
    if (i.key === "Escape") {
      t.escape();
      return;
    }
    if (e.toggle === !1 || i.repeat)
      return;
    const o = Ji ? i.metaKey : i.ctrlKey;
    if (i.code === "KeyC" && o && !i.altKey && !i.shiftKey) {
      n = Date.now();
      return;
    }
    if (i.code === "KeyF" && n && Date.now() - n < uf && !i.altKey && !i.shiftKey) {
      if (!o && df(i.composedPath()[0] ?? i.target))
        return;
      n = 0, i.preventDefault(), i.stopPropagation(), t.toggle();
      return;
    }
    ["Meta", "Control", "Shift", "Alt"].includes(i.key) || (n = 0);
  };
  return window.addEventListener("keydown", s, !0), () => window.removeEventListener("keydown", s, !0);
}
function df(e) {
  const t = e;
  return t?.tagName ? t.isContentEditable || /^(?:INPUT|TEXTAREA|SELECT)$/.test(t.tagName) : !1;
}
function pf(e) {
  let t = null, n = !1, s = 500, i;
  const o = [], r = () => {
    n || (t = new WebSocket(`ws://127.0.0.1:${e.port ?? Il}/ws?token=${encodeURIComponent(e.token)}`), t.onopen = () => {
      s = 500, e.onStatus(!0), t.send(JSON.stringify({ type: "hello", role: "browser", root: e.root }));
      const l = e.onOpen?.();
      for (l && t.send(JSON.stringify(l)); o.length; )
        t.send(JSON.stringify(o.shift()));
    }, t.onmessage = (l) => e.onMessage(JSON.parse(l.data)), t.onclose = () => {
      e.onStatus(!1), t = null, n || (i = setTimeout(r, s), s = Math.min(s * 2, 8e3));
    });
  };
  return r(), {
    send(l) {
      t?.readyState === WebSocket.OPEN ? t.send(JSON.stringify(l)) : o.push(l);
    },
    close() {
      n = !0, clearTimeout(i), t?.close();
    }
  };
}
const hf = { class: "pt-faint" }, gf = ["title", "onClick"], vf = ["src"], mf = { class: "pt-pin-number" }, xf = ["disabled", "title", "aria-label"], yf = {
  key: 0,
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "currentColor"
}, bf = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, _f = ["aria-label"], wf = ["src"], Cf = {
  key: 0,
  class: "pt-icon-badge"
}, kf = ["disabled", "aria-label"], Sf = { class: "pt-draft-target" }, Af = { class: "pt-draft-where" }, Ef = ["title"], Tf = ["title"], Mf = ["onKeydown"], Of = {
  key: 0,
  class: "pt-draft-notice",
  role: "alert"
}, Pf = { class: "pt-draft-footer" }, Rf = ["disabled"], Nf = ["inert"], Lf = {
  key: 0,
  class: "pt-reopen-replies"
}, If = {
  key: "list",
  class: "pt-list-card pt-wide",
  "data-panel": "list"
}, Df = { class: "pt-list-header" }, Ff = { class: "pt-faint" }, Hf = { class: "pt-list-actions" }, jf = ["disabled", "title"], Kf = {
  key: 0,
  class: "pt-add-dot"
}, Wf = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round"
}, Bf = {
  key: 2,
  class: "pt-add-label"
}, $f = { key: 3 }, Uf = ["data-comment", "onClick"], zf = ["onClick"], Vf = ["role", "tabindex", "title", "onKeydown"], Yf = { class: "pt-item-text" }, Gf = { class: "pt-item-meta" }, Xf = {
  key: 0,
  class: "pt-item-edit"
}, qf = { class: "pt-truncate" }, Jf = {
  key: 0,
  class: "pt-reply"
}, Zf = ["src", "onClick"], Qf = ["onClick"], ed = {
  key: "menu",
  class: "pt-menu pt-wide",
  "data-panel": "menu"
}, td = ["onClick"], nd = { class: "pt-menu-item-title" }, sd = { class: "pt-truncate" }, id = {
  key: 0,
  class: "pt-badge"
}, od = { class: "pt-faint pt-truncate" }, rd = {
  key: 0,
  class: "pt-menu-check",
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, ld = {
  key: 0,
  class: "pt-faint pt-menu-empty"
}, ad = {
  key: "settings",
  class: "pt-menu pt-wide",
  "data-panel": "settings"
}, cd = { class: "pt-setting" }, ud = ["checked"], fd = { class: "pt-setting" }, dd = ["checked"], pd = { class: "pt-start" }, hd = { class: "pt-start-title" }, gd = { class: "pt-start-text" }, vd = { class: "pt-command-copy" }, md = { class: "pt-shortcuts" }, xd = {
  key: 0,
  class: "pt-notice"
}, yd = ["src"], bd = ["disabled", "title", "aria-label"], _d = {
  key: 0,
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "currentColor"
}, wd = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Cd = { class: "pt-copy" }, kd = ["title"], Sd = { class: "pt-sub" }, Ad = {
  key: "session",
  class: "pt-sub-line"
}, Ed = { class: "pt-truncate" }, Td = { key: "none" }, Md = ["disabled"], Od = ["disabled"], Pd = ["title"], gi = 160, us = 40, vi = "claude --dangerously-load-development-channels plugin:pintell@pintell", yn = "pintell:draft", Rd = /* @__PURE__ */ Jr({
  __name: "Widget.ce",
  props: {
    config: { type: Object }
  },
  setup(e) {
    const t = e, n = {
      draft: "Not sent yet",
      sent: "Sent",
      seen: "Claude is on it",
      done: "Done"
    }, s = /* @__PURE__ */ ss(null), i = /* @__PURE__ */ ce(), o = /* @__PURE__ */ ce(), r = /* @__PURE__ */ ce(), l = /* @__PURE__ */ ce(!1), a = /* @__PURE__ */ ce({ x: 0, y: 0, side: "right" }), p = /* @__PURE__ */ ce(), f = ke(() => t.config.accent ?? Vu), v = ke(() => t.config.background ?? Yu), _ = ke(() => t.config.port ?? Il), A = ke(() => `pintell:${t.config.root ?? location.host}`), F = /* @__PURE__ */ ce(sessionStorage.getItem("pintell:visible") === "1"), N = /* @__PURE__ */ ce(!1), J = /* @__PURE__ */ ce([]), D = /* @__PURE__ */ ce(null), $ = /* @__PURE__ */ ce(!1), U = /* @__PURE__ */ ce(!1), L = /* @__PURE__ */ ce(!1), Z = /* @__PURE__ */ ce(!0), te = /* @__PURE__ */ ce([]), ie = /* @__PURE__ */ ce({ deleteOnSessionEnd: !0, wakeOnSend: !0, screenshots: !0 }), P = /* @__PURE__ */ ce(!1), V = /* @__PURE__ */ ss(null), O = /* @__PURE__ */ ss(null), ne = /* @__PURE__ */ ce(""), M = /* @__PURE__ */ ce(!1), le = /* @__PURE__ */ ss([]), ye = /* @__PURE__ */ ce(null), Pe = /* @__PURE__ */ ce(null), ge = /* @__PURE__ */ ce(!1), X = _t(), K = { active: !1, moved: !1, startX: 0, startY: 0, fromX: 0, fromY: 0 };
    function _t() {
      try {
        const c = JSON.parse(localStorage.getItem("pintell:dock") ?? "");
        if (typeof c.x == "number" && typeof c.y == "number")
          return { x: c.x, y: c.y };
      } catch {
      }
      return { x: 0, y: 0 };
    }
    const pe = /* @__PURE__ */ ce({ width: window.innerWidth, height: window.innerHeight }), _e = /* @__PURE__ */ ce($n()), be = ke(() => !!_e.value), Ue = /* @__PURE__ */ ce(null), Bt = /* @__PURE__ */ ce(!1);
    let $t = !1, ct = null;
    const Ke = ke(() => Ue.value ?? (_e.value ? lf(_e.value, pe.value) : { x: 0, y: 0 }));
    function $n() {
      try {
        const c = JSON.parse(localStorage.getItem("pintell:icon") ?? "null");
        if (c && ["left", "right", "top", "bottom"].includes(c.edge) && typeof c.along == "number")
          return { edge: c.edge, along: c.along };
      } catch {
      }
      return null;
    }
    function wt() {
      localStorage.setItem("pintell:dock", JSON.stringify(X)), _e.value && !$t ? localStorage.setItem("pintell:icon", JSON.stringify(_e.value)) : localStorage.removeItem("pintell:icon");
    }
    function Ut() {
      const c = o.value?.querySelector(".pt-dock");
      return { width: c?.offsetWidth ?? 560, height: c?.offsetHeight ?? 80 };
    }
    function u() {
      return { width: o.value?.offsetWidth ?? 560, height: o.value?.offsetHeight ?? 80 };
    }
    function d() {
      return K.moved ? { x: X.x, y: X.y } : hi(X, u(), pe.value);
    }
    function g() {
      const c = o.value;
      if (!c)
        return;
      const h = d();
      if (c.style.transform = `translate(calc(-50% + ${h.x}px), ${h.y}px)`, be.value) {
        const m = u(), G = 0.24, q = pe.value.width / 2 + m.width / 2 + G * (h.x - m.width / 2), Me = pe.value.height - un - m.height / 2 + G * h.y;
        c.style.setProperty("--fly-x", `${Ke.value.x + Ae / 2 - q}px`), c.style.setProperty("--fly-y", `${Ke.value.y + Ae / 2 - Me}px`), c.style.setProperty("--fly-origin", "50% 50%");
      }
    }
    function C(c) {
      const h = Ut(), m = { x: pe.value.width / 2 + X.x, y: pe.value.height - un + X.y - h.height / 2 };
      _e.value = dr(m, pe.value), $t = c, $.value = !1, U.value = !1, l.value = !1, g();
    }
    function x() {
      if (!_e.value)
        return;
      const c = { x: Ke.value.x + Ae / 2, y: Ke.value.y + Ae / 2 };
      Object.assign(X, hi(af(c, Ut(), pe.value), Ut(), pe.value)), _e.value = null, $t = !1, wt(), g(), ot(po);
    }
    function b() {
      if (!o.value || K.active)
        return;
      const c = fr(X, Ut(), pe.value);
      !be.value && c ? C(!0) : be.value && $t && !c && (_e.value = null), g();
    }
    function E() {
      pe.value = { width: window.innerWidth, height: window.innerHeight }, b(), Yt();
    }
    lt(o, (c) => {
      ct?.disconnect(), c && (ct = new ResizeObserver(g), ct.observe(c), b());
    }, { flush: "post" });
    const k = ke(() => J.value.find((c) => c.id === D.value) ?? null), w = ke(() => te.value.filter((c) => c.status === "draft")), y = ke(() => [...te.value].reverse()), I = ke(() => new Map(te.value.map((c, h) => [c.id, h + 1]))), T = /* @__PURE__ */ ce(), R = /* @__PURE__ */ ce(null), W = /* @__PURE__ */ ce(!1);
    let Y = null;
    function oe() {
      const c = T.value?.querySelector(`[data-panel="${Q.value}"]`);
      if (!c)
        return;
      const h = () => {
        R.value = { w: c.offsetWidth, h: c.offsetHeight };
      };
      h(), Y?.disconnect(), Y = new ResizeObserver(h), Y.observe(c), W.value || requestAnimationFrame(() => W.value = !0);
    }
    const Q = ke(() => $.value ? "menu" : U.value ? "settings" : te.value.length ? Z.value ? "list" : "reopen" : null), me = ke(() => te.value.filter((c) => c.reply).length), we = ke(() => te.value.filter((c) => c.status === "sent" || c.status === "seen")), Te = ke(() => O.value ? "writing" : P.value ? "picking" : w.value.length ? "ready" : ge.value || te.value.some((c) => c.status === "seen") ? "working" : we.value.length ? "waiting" : "idle"), We = ke(() => {
      if (!N.value)
        return "Pintell is not connected";
      if (!k.value)
        return "Start Claude Code to begin";
      switch (Te.value) {
        case "picking":
          return te.value.length ? "Select another element" : "Select an element to talk to Claude";
        case "writing":
          return O.value?.editing ? "Edit your comment" : "Tell Claude what to change";
        case "ready":
          return w.value.length === 1 ? "1 comment ready" : `${w.value.length} comments ready`;
        case "working":
          return "Claude is working on it";
        case "waiting":
          return "Waiting for Claude";
        default:
          return "Selection paused";
      }
    }), ze = ke(() => N.value ? k.value ? Te.value === "writing" ? O.value?.editing ? "Claude gets it when you press Send" : "Be specific, Claude also sees a screenshot" : null : "Pintell sends your comments to a Claude Code session" : "Open a Claude Code session with the Pintell plugin");
    let qe = null, Se = null;
    function Ve(c) {
      return new Date(c).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
    function Ot(c) {
      return c.title || `Session started at ${Ve(c.startedAt)}`;
    }
    function Un(c) {
      return c.split("/").filter(Boolean).pop() ?? c;
    }
    function Kl(c) {
      const h = Math.max(0, (Date.now() - new Date(c).getTime()) / 1e3);
      return h < 60 ? "just now" : h < 3600 ? `${Math.floor(h / 60)} min ago` : h < 86400 ? `${Math.floor(h / 3600)} h ago` : `${Math.floor(h / 86400)} d ago`;
    }
    function Bs(c) {
      return c.components[0] ? `${c.components[0]} · ${c.tag}` : c.tag;
    }
    function zn(c, h) {
      const m = c.screenshots[h];
      return m ? `http://127.0.0.1:${_.value}/shots/${c.sessionId}/${m}?token=${encodeURIComponent(t.config.token)}` : null;
    }
    function Wl(c) {
      const h = zn(c, "viewport") ?? zn(c, "element");
      h && window.open(h, "_blank", "noopener");
    }
    function Bl(c) {
      if (Se && c.some((Be) => Be.id === Se))
        return Se;
      const h = localStorage.getItem(`${A.value}:session`);
      if (h && c.some((Be) => Be.id === h))
        return h;
      const m = t.config.root, G = (Be, Gt) => Be === Gt || Be.startsWith(`${Gt.replace(/\/+$/, "")}/`), q = m ? c.filter((Be) => G(m, Be.cwd) || G(Be.cwd, m)) : [];
      return [...q.length ? q : c].sort((Be, Gt) => Gt.lastActive.localeCompare(Be.lastActive))[0]?.id ?? null;
    }
    function $l() {
      U.value = !1, $.value = !$.value;
    }
    function Ul() {
      $.value = !1, U.value = !U.value;
    }
    async function zl() {
      try {
        await navigator.clipboard.writeText(vi), L.value = !0, setTimeout(() => L.value = !1, 1600);
      } catch {
        zt(vi);
      }
    }
    function Zi(c) {
      if ($.value = !1, c === D.value)
        return;
      const h = D.value;
      h && w.value.length && qe?.send({ type: "move", from: h, to: c }), D.value = c, localStorage.setItem(`${A.value}:session`, c);
    }
    lt(D, (c) => {
      te.value = [], c && qe?.send({ type: "subscribe", sessionId: c });
    });
    function Vl(c) {
      if (c.type === "sessions") {
        const h = J.value.find((m) => m.id === D.value);
        if (J.value = c.sessions, !D.value || !c.sessions.some((m) => m.id === D.value)) {
          D.value = Bl(c.sessions);
          const m = J.value.find((G) => G.id === D.value);
          h && m ? zt(`"${Ot(h)}" closed. Your unsent comments now go to "${Ot(m)}".`) : h && zt(`"${Ot(h)}" closed. Your unsent comments are kept until you open Claude Code again.`);
        }
      } else if (c.type === "comments" && c.sessionId === D.value) {
        te.value = c.comments, ie.value = c.settings;
        const h = O.value?.editing;
        h && !te.value.some((m) => m.id === h.id && m.status === "draft") && (Jn(), zt("That comment was sent or deleted, so it can no longer be edited.")), we.value.length || (ge.value = !1), ot(Yt), ro || (ro = !0, Ys());
      } else c.type === "open" ? (Se = c.sessionId, c.sessionId && J.value.some((h) => h.id === c.sessionId) && Zi(c.sessionId), Vn()) : c.type === "woken" && c.sessionId === D.value ? ge.value = c.via !== "none" : c.type === "error" && zt(c.message);
    }
    let Qi;
    function zt(c) {
      Pe.value = c, clearTimeout(Qi), Qi = setTimeout(() => Pe.value = null, 4200);
    }
    function Vn() {
      F.value = !0, O.value || Vt();
    }
    function Yn() {
      pn(), Pt(), O.value = null, $.value = !1, U.value = !1, F.value = !1;
    }
    function eo() {
      O.value || (F.value ? !P.value && !O.value ? Vt() : Yn() : Vn());
    }
    lt(F, (c) => sessionStorage.setItem("pintell:visible", c ? "1" : "0"));
    function Gn(c) {
      return !!s.value && c.composedPath().includes(s.value);
    }
    function $s(c, h) {
      const m = document.elementFromPoint(c, h);
      return m && m !== s.value ? m : null;
    }
    function to(c) {
      if (Gn(c)) {
        V.value = null;
        return;
      }
      const h = $s(c.clientX, c.clientY);
      V.value = h ? { rect: h.getBoundingClientRect(), label: nf(h).label.replace(" › ", " · ") } : null;
    }
    function Xn(c) {
      Gn(c) || (c.preventDefault(), c.stopPropagation());
    }
    function no(c) {
      if (Gn(c))
        return;
      Xn(c);
      const h = $s(c.clientX, c.clientY);
      Pt(), h && zs(h, c.clientX, c.clientY);
    }
    const so = ["pointerdown", "mousedown", "pointerup", "mouseup", "dblclick", "contextmenu"];
    function Vt() {
      P.value || (O.value = null, $.value = !1, P.value = !0, N.value && D.value && ie.value.screenshots && io().catch(() => {
      }), document.documentElement.style.setProperty("cursor", "crosshair", "important"), window.addEventListener("pointermove", to, !0), window.addEventListener("click", no, !0), so.forEach((c) => window.addEventListener(c, Xn, !0)));
    }
    function Pt() {
      P.value = !1, V.value = null, document.documentElement.style.removeProperty("cursor"), window.removeEventListener("pointermove", to, !0), window.removeEventListener("click", no, !0), so.forEach((c) => window.removeEventListener(c, Xn, !0));
    }
    let Us = null;
    function io() {
      return Us ?? (Us = import("./capture.js").catch((c) => {
        throw Us = null, c;
      })), Us;
    }
    function oo(c, h) {
      const q = Math.min(Math.max(16, c - 160), window.innerWidth - 320 - 16), Me = h + 16 + 200 < window.innerHeight - 120, Be = Me ? h + 16 : Math.max(16, h - 16 - 200);
      return { x: q, y: Be, originX: c - q, originY: Me ? 0 : 200 };
    }
    function zs(c, h, m) {
      F.value = !0, O.value = {
        ...oo(h, m),
        element: sf(c, h, m, t.config.root),
        shots: ie.value.screenshots && s.value ? io().then((G) => G.captureShots(c, s.value, f.value)).catch((G) => (console.warn("[pintell] screenshot failed", G), null)) : Promise.resolve(null),
        editing: null
      }, ne.value = "", ot(() => p.value?.focus());
    }
    function Yl(c) {
      const h = xn(c.element), m = () => {
        const q = h.getBoundingClientRect();
        return { x: q.left + q.width * c.element.offsetX, y: q.top + q.height * c.element.offsetY };
      };
      if (!h)
        return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      let G = m();
      return (G.x < 0 || G.y < 0 || G.x > window.innerWidth || G.y > window.innerHeight) && (h.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" }), G = m(), Yt()), { x: Math.min(Math.max(0, G.x), window.innerWidth), y: Math.min(Math.max(0, G.y), window.innerHeight) };
    }
    function Gl() {
      return !!O.value && ne.value.trim() !== (O.value.editing?.text ?? "");
    }
    function Vs() {
      return Gl() ? (zt("Save or cancel the comment you are writing first."), p.value?.focus(), !0) : !1;
    }
    function qn(c, h = c.text) {
      if (c.status !== "draft")
        return;
      if (O.value?.editing?.id === c.id) {
        p.value?.focus();
        return;
      }
      if (Vs())
        return;
      if (ye.value = c.id, c.path !== location.pathname) {
        sessionStorage.setItem(yn, JSON.stringify({ path: c.path, element: c.element, text: h, editing: c.id })), location.href = c.url;
        return;
      }
      const m = P.value || !!O.value?.editing?.resumePicking;
      Pt();
      const G = Yl(c);
      O.value = {
        ...oo(G.x, G.y),
        element: c.element,
        shots: Promise.resolve(null),
        editing: { id: c.id, text: c.text, resumePicking: m }
      }, ne.value = h, ot(() => {
        const q = p.value;
        q?.focus(), q?.setSelectionRange(h.length, h.length);
      });
    }
    function Xl(c, h) {
      c.target.closest("button, img") || qn(h);
    }
    function Jn() {
      const c = O.value?.editing?.resumePicking;
      O.value = null, c && Vt();
    }
    function ql(c) {
      const h = ne.value.trim();
      h !== c.text && D.value && (qe?.send({ type: "update", sessionId: D.value, id: c.id, text: h }), te.value = te.value.map((m) => m.id === c.id ? { ...m, text: h } : m)), Z.value = !0, Jn();
    }
    let ro = !1;
    lt([O, ne], ([c, h]) => {
      c ? sessionStorage.setItem(yn, JSON.stringify({ path: location.pathname, element: c.element, text: h, editing: c.editing?.id })) : sessionStorage.removeItem(yn);
    });
    function Ys(c = 0) {
      let h = null;
      try {
        h = JSON.parse(sessionStorage.getItem(yn) ?? "null");
      } catch {
      }
      if (!h || h.path !== location.pathname || O.value)
        return;
      if (h.editing) {
        const q = te.value.find((Me) => Me.id === h.editing && Me.status === "draft");
        if (!q) {
          sessionStorage.removeItem(yn);
          return;
        }
        !xn(q.element) && c < 10 ? setTimeout(() => Ys(c + 1), 300) : qn(q, h.text);
        return;
      }
      const m = xn(h.element);
      if (!m) {
        c < 10 && setTimeout(() => Ys(c + 1), 300);
        return;
      }
      m.scrollIntoView({ block: "center" });
      const G = m.getBoundingClientRect();
      Pt(), zs(m, G.left + G.width * h.element.offsetX, G.top + G.height * h.element.offsetY), ne.value = h.text;
    }
    function lo() {
      if (O.value?.editing) {
        Jn();
        return;
      }
      O.value = null, Vt();
    }
    async function Gs() {
      const c = O.value;
      if (!(!c || !ne.value.trim() || !D.value || M.value)) {
        if (c.editing) {
          ql(c.editing);
          return;
        }
        M.value = !0;
        try {
          const h = await c.shots;
          qe?.send({
            type: "add",
            sessionId: D.value,
            shots: h ?? void 0,
            comment: {
              url: location.href,
              path: location.pathname,
              pageTitle: document.title,
              viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1 },
              colorScheme: document.documentElement.classList.contains("dark") || matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
              element: c.element,
              text: ne.value.trim()
            }
          }), O.value = null, Z.value = !0, Vt();
        } finally {
          M.value = !1;
        }
      }
    }
    function Jl(c) {
      O.value?.editing?.id === c.id && Jn(), D.value && qe?.send({ type: "delete", sessionId: D.value, id: c.id });
    }
    function ao() {
      !D.value || !w.value.length || (be.value && zt(w.value.length === 1 ? "Sent 1 comment to Claude." : `Sent ${w.value.length} comments to Claude.`), Pt(), Z.value = !1, qe?.send({ type: "send", sessionId: D.value, wake: !0 }), te.value = te.value.map((c) => c.status === "draft" ? { ...c, status: "sent" } : c));
    }
    function Xs() {
      P.value ? Pt() : Vs() || Vt();
    }
    const Zn = ke(() => P.value ? "Pause selecting (Esc)" : "Select elements"), Zl = ke(() => {
      const c = Ke.value, h = pe.value, m = _e.value?.edge;
      return m === "left" || m === "right" ? {
        [m]: `${(m === "left" ? c.x : h.width - c.x - Ae) + Ae + 12}px`,
        top: `${c.y + 6}px`
      } : { left: `${Math.min(Math.max(16, c.x + Ae / 2 - 160), Math.max(16, h.width - 336))}px`, width: "min(320px, calc(100vw - 32px))", textAlign: "center", ...m === "top" ? { top: `${c.y + Ae + 12}px` } : { bottom: `${h.height - c.y + 12}px` } };
    });
    function co(c, h) {
      ie.value = { ...ie.value, [c]: h }, D.value && qe?.send({ type: "settings", sessionId: D.value, settings: { [c]: h } });
    }
    function Ql(c) {
      if (ye.value = c.id, c.path !== location.pathname) {
        location.href = c.url;
        return;
      }
      xn(c.element)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    let Qn = 0, qs = "";
    function ea() {
      if (Qn = 0, !F.value) {
        le.value.length && (le.value = []), qs = "";
        return;
      }
      const c = te.value.filter((m) => m.path === location.pathname).flatMap((m) => {
        const G = xn(m.element);
        if (!G)
          return [];
        const q = G.getBoundingClientRect();
        return !q.width && !q.height ? [] : [{
          comment: m,
          number: I.value.get(m.id) ?? 0,
          x: Math.round(q.left + q.width * m.element.offsetX),
          y: Math.round(q.top + q.height * m.element.offsetY)
        }];
      }), h = c.map((m) => `${m.comment.id}:${m.comment.status}:${m.number}:${m.x}:${m.y}`).join("|");
      h !== qs && (qs = h, le.value = c);
    }
    function Yt() {
      Qn || (Qn = requestAnimationFrame(ea));
    }
    function ta(c) {
      ye.value = c.comment.id, x(), Z.value = !0, ot(() => s.value?.shadowRoot?.querySelector(`[data-comment="${c.comment.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
    function uo(c) {
      if (t.config.shortcuts?.altClick === !1 || !c.altKey || P.value || Gn(c))
        return;
      Xn(c);
      const h = $s(c.clientX, c.clientY);
      h && !Vs() && zs(h, c.clientX, c.clientY);
    }
    function na(c) {
      if (c.target.closest("button, a, input, textarea"))
        return;
      c.preventDefault(), K.active = !0, K.moved = !1, K.startX = c.clientX, K.startY = c.clientY;
      const h = d();
      K.fromX = h.x, K.fromY = h.y, c.currentTarget.setPointerCapture(c.pointerId), document.documentElement.style.setProperty("user-select", "none"), document.documentElement.style.setProperty("-webkit-user-select", "none");
    }
    function sa(c) {
      if (!K.active)
        return;
      if (!c.buttons) {
        Js();
        return;
      }
      const h = c.clientX - K.startX, m = c.clientY - K.startY;
      !K.moved && Math.hypot(h, m) < 4 || (K.moved || o.value?.classList.add("pt-stack-dragging"), K.moved = !0, X.x = K.fromX + h, X.y = K.fromY + m, Bt.value = fr(X, Ut(), pe.value, { x: c.clientX, y: c.clientY }), g());
    }
    function fo() {
      K.active = !1;
      const c = K.moved;
      return K.moved = !1, Bt.value = !1, o.value?.classList.remove("pt-stack-dragging"), document.documentElement.style.removeProperty("user-select"), document.documentElement.style.removeProperty("-webkit-user-select"), c;
    }
    function ia() {
      if (!K.active)
        return;
      const c = Bt.value;
      fo() && (c && C(!1), Object.assign(X, hi(X, Ut(), pe.value)), wt(), g());
    }
    function Js() {
      K.active && (fo() && Object.assign(X, { x: K.fromX, y: K.fromY }), g());
    }
    function pn() {
      const c = K.active || Je.active;
      return Js(), Je.active = !1, Ue.value = null, c;
    }
    const Je = { active: !1, moved: !1, startX: 0, startY: 0, fromX: 0, fromY: 0 };
    function oa(c) {
      c.button === 0 && (Object.assign(Je, { active: !0, moved: !1, startX: c.clientX, startY: c.clientY, fromX: Ke.value.x, fromY: Ke.value.y }), c.currentTarget.setPointerCapture(c.pointerId));
    }
    function ra(c) {
      if (!Je.active)
        return;
      if (!c.buttons) {
        pn();
        return;
      }
      const h = c.clientX - Je.startX, m = c.clientY - Je.startY;
      !Je.moved && Math.hypot(h, m) < 4 || (Je.moved = !0, Ue.value = {
        x: Math.min(Math.max(0, Je.fromX + h), pe.value.width - Ae),
        y: Math.min(Math.max(0, Je.fromY + m), pe.value.height - Ae)
      });
    }
    function la() {
      Je.active = !1, Ue.value && (_e.value = dr({ x: Ue.value.x + Ae / 2, y: Ue.value.y + Ae / 2 }, pe.value), Ue.value = null, $t = !1, wt(), g());
    }
    function aa(c) {
      c.detail && Je.moved || x();
    }
    function Zs(c, h) {
      return c.left < h.right && c.right > h.left && c.top < h.bottom && c.bottom > h.top;
    }
    function po() {
      const c = O.value;
      if (!c || be.value || !r.value || !o.value)
        return;
      const h = 8, m = new DOMRect(c.x - h, c.y - h, r.value.offsetWidth + h * 2, r.value.offsetHeight + h * 2), G = d(), q = u(), Me = new DOMRect((pe.value.width - q.width) / 2 + G.x, pe.value.height - un - q.height + G.y, q.width, q.height);
      if (![...o.value.children].map((sn) => new DOMRect(Me.x + sn.offsetLeft, Me.y + sn.offsetTop, sn.offsetWidth, sn.offsetHeight)).some((sn) => Zs(m, sn)))
        return;
      $.value = !1, U.value = !1;
      const Gt = Math.min(Me.bottom - us, pe.value.height - us - 16), vo = new DOMRect(Me.right - gi, Gt, gi, us), mo = new DOMRect(Me.left, Gt, gi, us), es = !Zs(m, vo) || Zs(m, mo) ? "right" : "left", xo = es === "right" ? vo : mo;
      a.value = { x: es === "right" ? pe.value.width - Me.right : Me.left, y: xo.y, side: es }, o.value.style.setProperty("--fly-x", "0px"), o.value.style.setProperty("--fly-y", `${xo.bottom - Me.bottom}px`), o.value.style.setProperty("--fly-origin", es === "right" ? "100% 100%" : "0% 100%"), l.value = !0;
    }
    lt(O, (c) => {
      c ? ot(po) : l.value = !1;
    });
    let ho, go;
    return Vi(() => {
      const c = i.value?.getRootNode();
      s.value = c instanceof ShadowRoot ? c.host : null, qe = pf({
        port: t.config.port,
        token: t.config.token,
        root: t.config.root,
        onMessage: Vl,
        onStatus: (h) => N.value = h,
        onOpen: () => D.value ? { type: "subscribe", sessionId: D.value } : null
      }), ho = ff(t.config.shortcuts ?? {}, {
        toggle: eo,
        escape: () => {
          pn() || ($.value || U.value ? ($.value = !1, U.value = !1) : O.value ? lo() : P.value ? Pt() : F.value && Yn());
        }
      }), window.addEventListener("click", uo, !0), window.addEventListener("scroll", Yt, { passive: !0, capture: !0 }), window.addEventListener("resize", E), go = setInterval(Yt, 500), window.pintell = { open: Vn, close: Yn, toggle: eo }, t.config.open && Vn();
    }), _s(() => {
      pn(), Pt(), ho?.(), qe?.close(), clearInterval(go), cancelAnimationFrame(Qn), window.removeEventListener("click", uo, !0), window.removeEventListener("scroll", Yt, { capture: !0 }), window.removeEventListener("resize", E), ct?.disconnect(), delete window.pintell;
    }), lt([F, te], () => ot(Yt)), lt(Q, (c) => ot(() => {
      c ? oe() : (Y?.disconnect(), R.value = null, W.value = !1);
    }), { flush: "post" }), lt(T, (c) => c && ot(oe)), _s(() => Y?.disconnect()), (c, h) => (H(), B("div", {
      ref_key: "rootEl",
      ref: i,
      class: "pt",
      style: et({ "--accent": f.value, "--paper": v.value })
    }, [
      ue(Qe, { name: "pt-fade" }, {
        default: Ie(() => [
          P.value && V.value ? (H(), B("div", {
            key: 0,
            class: "pt-outline",
            style: et({ left: `${V.value.rect.left}px`, top: `${V.value.rect.top}px`, width: `${V.value.rect.width}px`, height: `${V.value.rect.height}px` })
          }, [
            S("span", {
              class: Ce(["pt-outline-label", { "pt-outline-label-inside": V.value.rect.top < 40 }])
            }, [
              Nt(ee(V.value.label), 1),
              S("span", hf, ee(Math.round(V.value.rect.width)) + " × " + ee(Math.round(V.value.rect.height)), 1)
            ], 2)
          ], 4)) : ve("", !0)
        ]),
        _: 1
      }),
      F.value ? (H(), bl(tr, {
        key: 0,
        name: "pt-pop"
      }, {
        default: Ie(() => [
          (H(!0), B(Ee, null, vn(le.value, (m) => (H(), B("button", {
            key: m.comment.id,
            type: "button",
            class: Ce(["pt-pin", { "pt-pin-done": m.comment.status === "done", "pt-pin-active": ye.value === m.comment.id }]),
            style: et({ left: `${m.x}px`, top: `${m.y}px` }),
            title: m.comment.text,
            onClick: (G) => ta(m)
          }, [
            S("img", {
              src: It(pi),
              alt: "",
              class: "pt-pin-image",
              draggable: "false"
            }, null, 8, vf),
            S("span", mf, ee(m.number), 1)
          ], 14, gf))), 128))
        ]),
        _: 1
      })) : ve("", !0),
      ue(Qe, { name: "pt-icon" }, {
        default: Ie(() => [
          F.value && be.value ? (H(), B("div", {
            key: 0,
            class: Ce(["pt-fold", [`pt-fold-${_e.value?.edge}`, { "pt-icon-dragging": Ue.value }]]),
            style: et({ left: `${Ke.value.x}px`, top: `${Ke.value.y}px` })
          }, [
            !O.value && !Ue.value ? (H(), B("button", {
              key: 0,
              type: "button",
              class: Ce(["pt-toggle pt-fold-toggle", { "pt-toggle-on": P.value }]),
              disabled: !k.value && !P.value,
              title: Zn.value,
              "aria-label": Zn.value,
              onClick: Xs
            }, [
              P.value ? (H(), B("svg", yf, [...h[7] || (h[7] = [
                S("rect", {
                  x: "6",
                  y: "5",
                  width: "4",
                  height: "14",
                  rx: "1"
                }, null, -1),
                S("rect", {
                  x: "14",
                  y: "5",
                  width: "4",
                  height: "14",
                  rx: "1"
                }, null, -1)
              ])])) : (H(), B("svg", bf, [...h[8] || (h[8] = [
                S("path", { d: "m5 5 5.5 14 2.2-6.3L19 10.5z" }, null, -1)
              ])]))
            ], 10, xf)) : ve("", !0),
            S("button", {
              type: "button",
              class: "pt-icon",
              "aria-label": w.value.length ? `Open Pintell, ${w.value.length} not sent` : "Open Pintell",
              title: "Click to open Pintell, drag to move",
              onPointerdown: oa,
              onPointermove: ra,
              onPointerup: la,
              onPointercancel: pn,
              onClick: aa
            }, [
              S("img", {
                src: It(pi),
                alt: "",
                class: Ce(["pt-mark", `pt-mark-${N.value && k.value ? Te.value : "off"}`]),
                draggable: "false"
              }, null, 10, wf),
              w.value.length ? (H(), B("span", Cf, ee(w.value.length), 1)) : ve("", !0)
            ], 40, _f),
            !O.value && w.value.length && !Ue.value ? (H(), B("button", {
              key: 1,
              type: "button",
              class: "pt-fold-send",
              disabled: !k.value || !N.value,
              "aria-label": `Send ${w.value.length} to Claude`,
              title: "Send to Claude",
              onClick: ao
            }, [...h[9] || (h[9] = [
              S("svg", {
                viewBox: "0 0 24 24",
                width: "16",
                height: "16",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, [
                S("path", { d: "M12 19V5M6 11l6-6 6 6" })
              ], -1),
              S("span", { class: "pt-fold-send-label" }, "Send", -1)
            ])], 8, kf)) : ve("", !0)
          ], 6)) : ve("", !0)
        ]),
        _: 1
      }),
      ue(Qe, { name: "pt-fade" }, {
        default: Ie(() => [
          F.value && be.value && Pe.value ? (H(), B("p", {
            key: 0,
            class: "pt-notice pt-icon-notice",
            role: "status",
            style: et(Zl.value)
          }, ee(Pe.value), 5)) : ve("", !0)
        ]),
        _: 1
      }),
      ue(Qe, { name: "pt-pop-in" }, {
        default: Ie(() => [
          O.value ? (H(), B("form", {
            key: 0,
            ref_key: "draftEl",
            ref: r,
            class: "pt-draft",
            style: et({ left: `${O.value.x}px`, top: `${O.value.y}px`, transformOrigin: `${O.value.originX}px ${O.value.originY}px` }),
            onSubmit: rn(Gs, ["prevent"])
          }, [
            S("div", Sf, [
              h[10] || (h[10] = S("span", { class: "pt-dot" }, null, -1)),
              S("span", Af, [
                S("span", {
                  class: "pt-draft-name pt-truncate",
                  title: Bs(O.value.element)
                }, ee(Bs(O.value.element)), 9, Ef),
                O.value.element.source ? (H(), B("span", {
                  key: 0,
                  class: "pt-draft-path",
                  title: O.value.element.source
                }, ee(O.value.element.source), 9, Tf)) : ve("", !0)
              ])
            ]),
            Za(S("textarea", {
              ref_key: "draftInput",
              ref: p,
              "onUpdate:modelValue": h[0] || (h[0] = (m) => ne.value = m),
              rows: "3",
              placeholder: "What should Claude change here?",
              onKeydown: [
                as(rn(Gs, ["meta", "prevent"]), ["enter"]),
                as(rn(Gs, ["ctrl", "prevent"]), ["enter"]),
                h[1] || (h[1] = rn(() => {
                }, ["stop"]))
              ]
            }, null, 40, Mf), [
              [Hu, ne.value]
            ]),
            Pe.value && l.value ? (H(), B("p", Of, ee(Pe.value), 1)) : ve("", !0),
            S("div", Pf, [
              S("button", {
                type: "button",
                class: "pt-link",
                onClick: lo
              }, " Cancel "),
              S("button", {
                type: "submit",
                class: "pt-button pt-button-ink",
                disabled: !ne.value.trim() || !D.value || M.value
              }, [
                Nt(ee(O.value.editing ? "Save" : "Add comment") + " ", 1),
                h[11] || (h[11] = S("span", { class: "pt-button-keys" }, "⌘↵", -1))
              ], 8, Rf)
            ])
          ], 36)) : ve("", !0)
        ]),
        _: 1
      }),
      ue(Qe, { name: "pt-mini" }, {
        default: Ie(() => [
          F.value && l.value && !be.value ? (H(), B("button", {
            key: 0,
            type: "button",
            class: Ce(["pt-mini", `pt-mini-${a.value.side}`]),
            style: et({ [a.value.side]: `${a.value.x}px`, top: `${a.value.y}px` }),
            title: "Show Pintell",
            onClick: h[2] || (h[2] = (m) => l.value = !1)
          }, [
            h[12] || (h[12] = S("strong", null, "Pintell", -1)),
            S("span", null, ee(w.value.length ? `${w.value.length} ready` : "writing"), 1)
          ], 6)) : ve("", !0)
        ]),
        _: 1
      }),
      ue(Qe, { name: "pt-rise" }, {
        default: Ie(() => [
          F.value ? (H(), B("div", {
            key: 0,
            ref_key: "stackEl",
            ref: o,
            class: Ce(["pt-stack", { "pt-stack-hidden": l.value || be.value, "pt-stack-folding": Bt.value }]),
            inert: be.value
          }, [
            ue(Qe, { name: "pt-rise" }, {
              default: Ie(() => [
                Q.value ? (H(), B("div", {
                  key: 0,
                  ref_key: "slotEl",
                  ref: T,
                  class: Ce(["pt-slot", { "pt-slot-pill": Q.value === "reopen", "pt-slot-ready": W.value }]),
                  style: et(R.value ? { width: `${R.value.w}px`, height: `${R.value.h}px` } : void 0)
                }, [
                  ue(Qe, {
                    name: "pt-morph",
                    onAfterEnter: oe,
                    onEnter: oe
                  }, {
                    default: Ie(() => [
                      Q.value === "reopen" ? (H(), B("button", {
                        key: "reopen",
                        type: "button",
                        class: "pt-reopen",
                        "data-panel": "reopen",
                        title: "Show comments",
                        onClick: h[3] || (h[3] = (m) => Z.value = !0)
                      }, [
                        S("span", null, ee(te.value.length) + " " + ee(te.value.length === 1 ? "comment" : "comments"), 1),
                        me.value ? (H(), B("span", Lf, ee(me.value) + " " + ee(me.value === 1 ? "reply" : "replies"), 1)) : ve("", !0)
                      ])) : Q.value === "list" ? (H(), B("section", If, [
                        S("header", Df, [
                          S("span", null, [
                            h[13] || (h[13] = Nt("Comments ", -1)),
                            S("span", Ff, ee(te.value.length), 1)
                          ]),
                          S("span", Hf, [
                            S("button", {
                              type: "button",
                              class: Ce(["pt-add", { "pt-add-on": P.value }]),
                              disabled: !k.value,
                              title: P.value ? "Pause selecting" : "Add a comment",
                              onClick: Xs
                            }, [
                              P.value ? (H(), B("span", Kf)) : (H(), B("svg", Wf, [...h[14] || (h[14] = [
                                S("path", { d: "M12 5v14M5 12h14" }, null, -1)
                              ])])),
                              P.value ? (H(), B("span", Bf, [...h[15] || (h[15] = [
                                S("span", { class: "pt-add-idle" }, "Selecting", -1),
                                S("span", { class: "pt-add-hover" }, "Pause", -1)
                              ])])) : (H(), B("span", $f, "Add"))
                            ], 10, jf),
                            S("button", {
                              type: "button",
                              class: "pt-link",
                              onClick: h[4] || (h[4] = (m) => Z.value = !1)
                            }, " Hide ")
                          ])
                        ]),
                        ue(tr, {
                          tag: "ol",
                          name: "pt-item",
                          class: "pt-list"
                        }, {
                          default: Ie(() => [
                            (H(!0), B(Ee, null, vn(y.value, (m, G) => (H(), B("li", {
                              key: m.id,
                              "data-comment": m.id,
                              class: Ce(["pt-item", { "pt-item-active": ye.value === m.id, "pt-item-done": m.status === "done", "pt-item-draft": m.status === "draft" }]),
                              style: et({ "--i": G }),
                              onClick: (q) => Xl(q, m)
                            }, [
                              S("button", {
                                type: "button",
                                class: "pt-number",
                                title: "Show on page",
                                onClick: (q) => Ql(m)
                              }, ee(I.value.get(m.id)), 9, zf),
                              S("div", {
                                class: "pt-item-body",
                                role: m.status === "draft" ? "button" : void 0,
                                tabindex: m.status === "draft" ? 0 : void 0,
                                title: m.status === "draft" ? "Edit comment" : void 0,
                                onKeydown: [
                                  as(rn((q) => qn(m), ["self", "prevent"]), ["enter"]),
                                  as(rn((q) => qn(m), ["self", "prevent"]), ["space"])
                                ]
                              }, [
                                S("p", Yf, ee(m.text), 1),
                                S("p", Gf, [
                                  S("span", {
                                    class: Ce(["pt-status", `pt-status-${m.status}`])
                                  }, ee(n[m.status]), 3),
                                  m.status === "draft" ? (H(), B("span", Xf, "Edit")) : ve("", !0),
                                  S("span", qf, ee(m.element.source ?? Bs(m.element)), 1)
                                ]),
                                m.reply ? (H(), B("p", Jf, ee(m.reply), 1)) : ve("", !0)
                              ], 40, Vf),
                              zn(m, "element") ? (H(), B("img", {
                                key: 0,
                                src: zn(m, "element"),
                                class: "pt-thumb",
                                alt: "",
                                title: "Open the screenshot",
                                onClick: (q) => Wl(m)
                              }, null, 8, Zf)) : ve("", !0),
                              S("button", {
                                type: "button",
                                class: "pt-remove",
                                title: "Delete comment and screenshots",
                                onClick: (q) => Jl(m)
                              }, [...h[16] || (h[16] = [
                                S("svg", {
                                  viewBox: "0 0 24 24",
                                  width: "14",
                                  height: "14",
                                  fill: "none",
                                  stroke: "currentColor",
                                  "stroke-width": "2",
                                  "stroke-linecap": "round"
                                }, [
                                  S("path", { d: "M6 6l12 12M18 6 6 18" })
                                ], -1)
                              ])], 8, Qf)
                            ], 14, Uf))), 128))
                          ]),
                          _: 1
                        })
                      ])) : Q.value === "menu" ? (H(), B("section", ed, [
                        h[18] || (h[18] = S("p", { class: "pt-menu-title" }, " Send comments to ", -1)),
                        (H(!0), B(Ee, null, vn(J.value, (m) => (H(), B("button", {
                          key: m.id,
                          type: "button",
                          class: Ce(["pt-menu-item", { "pt-menu-item-on": m.id === D.value }]),
                          onClick: (G) => Zi(m.id)
                        }, [
                          S("span", nd, [
                            S("span", sd, ee(Ot(m)), 1),
                            m.channel ? (H(), B("span", id, "Starts right away")) : ve("", !0)
                          ]),
                          S("span", od, ee(Un(m.cwd)) + " · started " + ee(Ve(m.startedAt)) + " · active " + ee(Kl(m.lastActive)) + " · " + ee(m.id.slice(0, 8)), 1),
                          m.id === D.value ? (H(), B("svg", rd, [...h[17] || (h[17] = [
                            S("path", { d: "m5 12 5 5L20 7" }, null, -1)
                          ])])) : ve("", !0)
                        ], 10, td))), 128)),
                        J.value.length ? ve("", !0) : (H(), B("p", ld, " No Claude Code session with the Pintell plugin is running. "))
                      ])) : Q.value === "settings" ? (H(), B("section", ad, [
                        h[23] || (h[23] = S("p", { class: "pt-menu-title" }, " Settings ", -1)),
                        S("label", cd, [
                          h[19] || (h[19] = S("span", null, "Delete comments when the session ends", -1)),
                          S("input", {
                            type: "checkbox",
                            class: "pt-switch",
                            checked: ie.value.deleteOnSessionEnd,
                            onChange: h[5] || (h[5] = (m) => co("deleteOnSessionEnd", m.target.checked))
                          }, null, 40, ud)
                        ]),
                        S("label", fd, [
                          h[20] || (h[20] = S("span", null, "Take screenshots", -1)),
                          S("input", {
                            type: "checkbox",
                            class: "pt-switch",
                            checked: ie.value.screenshots,
                            onChange: h[6] || (h[6] = (m) => co("screenshots", m.target.checked))
                          }, null, 40, dd)
                        ]),
                        S("div", pd, [
                          S("p", hd, [
                            S("span", {
                              class: Ce(["pt-start-dot", { "pt-start-dot-on": k.value?.channel }])
                            }, null, 2),
                            Nt(" " + ee(k.value?.channel ? "Claude starts right away" : "Claude may ask before starting"), 1)
                          ]),
                          S("p", gd, ee(k.value?.channel ? "This session uses the Pintell channel, so your comments never need approval in the terminal." : "If this session bypasses permissions, Claude Code asks you to approve each message. Start Claude with the Pintell channel to skip that."), 1),
                          k.value?.channel ? ve("", !0) : (H(), B("button", {
                            key: 0,
                            type: "button",
                            class: "pt-command",
                            title: "Copy command",
                            onClick: zl
                          }, [
                            S("code", { class: "pt-truncate" }, ee(vi)),
                            S("span", vd, ee(L.value ? "Copied" : "Copy"), 1)
                          ]))
                        ]),
                        S("p", md, [
                          S("span", null, [
                            (H(!0), B(Ee, null, vn(It(pr), (m) => (H(), B("kbd", { key: m }, ee(m), 1))), 128)),
                            h[21] || (h[21] = Nt(" show or hide", -1))
                          ]),
                          S("span", null, [
                            (H(!0), B(Ee, null, vn(It(cf), (m) => (H(), B("kbd", { key: m }, ee(m), 1))), 128)),
                            h[22] || (h[22] = Nt(" comment right away", -1))
                          ])
                        ])
                      ])) : ve("", !0)
                    ]),
                    _: 1
                  })
                ], 6)) : ve("", !0)
              ]),
              _: 1
            }),
            ue(Qe, { name: "pt-rise" }, {
              default: Ie(() => [
                Pe.value ? (H(), B("p", xd, ee(Pe.value), 1)) : ve("", !0)
              ]),
              _: 1
            }),
            S("section", {
              class: "pt-dock",
              onPointerdown: na,
              onPointermove: sa,
              onPointerup: ia,
              onPointercancel: Js
            }, [
              h[30] || (h[30] = S("span", {
                class: "pt-grip",
                title: "Drag to move",
                "aria-hidden": "true"
              }, [
                S("svg", {
                  viewBox: "0 0 8 14",
                  width: "8",
                  height: "14",
                  fill: "currentColor"
                }, [
                  S("circle", {
                    cx: "2",
                    cy: "2",
                    r: "1.25"
                  }),
                  S("circle", {
                    cx: "6",
                    cy: "2",
                    r: "1.25"
                  }),
                  S("circle", {
                    cx: "2",
                    cy: "7",
                    r: "1.25"
                  }),
                  S("circle", {
                    cx: "6",
                    cy: "7",
                    r: "1.25"
                  }),
                  S("circle", {
                    cx: "2",
                    cy: "12",
                    r: "1.25"
                  }),
                  S("circle", {
                    cx: "6",
                    cy: "12",
                    r: "1.25"
                  })
                ])
              ], -1)),
              S("img", {
                src: It(pi),
                alt: "",
                class: Ce(["pt-mark", `pt-mark-${N.value && k.value ? Te.value : "off"}`]),
                draggable: "false"
              }, null, 10, yd),
              O.value ? ve("", !0) : (H(), B("button", {
                key: 0,
                type: "button",
                class: Ce(["pt-toggle pt-dock-toggle", { "pt-toggle-on": P.value }]),
                disabled: !k.value && !P.value,
                title: Zn.value,
                "aria-label": Zn.value,
                onClick: Xs
              }, [
                P.value ? (H(), B("svg", _d, [...h[24] || (h[24] = [
                  S("rect", {
                    x: "6",
                    y: "5",
                    width: "4",
                    height: "14",
                    rx: "1"
                  }, null, -1),
                  S("rect", {
                    x: "14",
                    y: "5",
                    width: "4",
                    height: "14",
                    rx: "1"
                  }, null, -1)
                ])])) : (H(), B("svg", wd, [...h[25] || (h[25] = [
                  S("path", { d: "m5 5 5.5 14 2.2-6.3L19 10.5z" }, null, -1)
                ])]))
              ], 10, bd)),
              S("div", Cd, [
                ue(Qe, {
                  name: "pt-swap",
                  mode: "out-in"
                }, {
                  default: Ie(() => [
                    (H(), B("p", {
                      key: We.value,
                      class: "pt-title",
                      title: Te.value === "waiting" ? "Sent. Claude reads your comments with your next message in the terminal." : We.value
                    }, ee(We.value), 9, kd))
                  ]),
                  _: 1
                }),
                S("div", Sd, [
                  ue(Qe, {
                    name: "pt-swap",
                    mode: "out-in"
                  }, {
                    default: Ie(() => [
                      ze.value ? (H(), B("span", {
                        key: ze.value,
                        class: "pt-truncate"
                      }, ee(ze.value), 1)) : (H(), B("span", Ad, [
                        S("button", {
                          type: "button",
                          class: Ce(["pt-select", { "pt-select-on": $.value }]),
                          title: "Choose the Claude Code session",
                          onClick: $l
                        }, [
                          S("span", Ed, ee(Ot(k.value)), 1),
                          h[26] || (h[26] = S("svg", {
                            viewBox: "0 0 24 24",
                            width: "12",
                            height: "12",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2.25",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          }, [
                            S("path", { d: "m7 10 5 5 5-5" })
                          ], -1))
                        ], 2)
                      ]))
                    ]),
                    _: 1
                  })
                ])
              ]),
              ue(Qe, {
                name: "pt-swap",
                mode: "out-in"
              }, {
                default: Ie(() => [
                  O.value || P.value && !w.value.length ? (H(), B("span", Td)) : w.value.length ? (H(), B("button", {
                    key: "send",
                    type: "button",
                    class: "pt-button pt-button-ink pt-cta",
                    disabled: !k.value,
                    onClick: ao
                  }, [...h[27] || (h[27] = [
                    S("span", null, [
                      Nt("Send"),
                      S("span", { class: "pt-cta-more" }, " to Claude")
                    ], -1)
                  ])], 8, Md)) : (H(), B("button", {
                    key: "select",
                    type: "button",
                    class: "pt-button pt-button-quiet pt-cta",
                    disabled: !k.value,
                    onClick: Vt
                  }, " Select element ", 8, Od))
                ]),
                _: 1
              }),
              S("button", {
                type: "button",
                class: Ce(["pt-close", { "pt-close-on": U.value }]),
                title: "Settings",
                onClick: Ul
              }, [...h[28] || (h[28] = [
                S("svg", {
                  viewBox: "0 0 24 24",
                  width: "16",
                  height: "16",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.75",
                  "stroke-linecap": "round"
                }, [
                  S("path", { d: "M4 7h9M17 7h3M4 17h3M11 17h9" }),
                  S("circle", {
                    cx: "15",
                    cy: "7",
                    r: "2"
                  }),
                  S("circle", {
                    cx: "9",
                    cy: "17",
                    r: "2"
                  })
                ], -1)
              ])], 2),
              S("button", {
                type: "button",
                class: "pt-close",
                title: `Close · ${It(pr).join(" ")}`,
                onClick: Yn
              }, [...h[29] || (h[29] = [
                S("svg", {
                  viewBox: "0 0 24 24",
                  width: "14",
                  height: "14",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round"
                }, [
                  S("path", { d: "M6 6l12 12M18 6 6 18" })
                ], -1)
              ])], 8, Pd)
            ], 32)
          ], 10, Nf)) : ve("", !0)
        ]),
        _: 1
      })
    ], 4));
  }
}), Nd = ':host{all:initial;position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:14px;line-height:20px;color:#1a1a1a;-webkit-font-smoothing:antialiased;font-feature-settings:"tnum" 1}*{box-sizing:border-box}p{margin:0}button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}button:disabled{cursor:default;opacity:.4}kbd{display:inline-grid;place-items:center;min-width:20px;height:20px;margin-right:2px;padding:0 4px;border:1px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink);font:500 11px/1 Helvetica Neue,Helvetica,Arial,sans-serif}.pt{--ink: #1a1a1a;--muted: #6e6e6e;--faint: #a3a3a3;--subtle: #f5f5f5;--line: #efebe4;--tint: color-mix(in srgb, var(--accent) 8%, transparent);--ease: cubic-bezier(.16, 1, .3, 1);--spring: cubic-bezier(.34, 1.56, .64, 1);--float: 0 1px 2px rgba(26, 26, 26, .04), 0 16px 48px -16px rgba(26, 26, 26, .24)}.pt-faint{color:var(--faint)}.pt-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.pt-truncate{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pt-outline{position:fixed;border:1.5px solid var(--accent);border-radius:6px;background:var(--tint);transition:left .16s var(--ease),top .16s var(--ease),width .16s var(--ease),height .16s var(--ease)}.pt-outline-label{position:absolute;left:-1.5px;bottom:calc(100% + 8px);display:inline-flex;gap:8px;padding:4px 8px;border:1px solid var(--line);border-radius:999px;background:var(--paper);color:var(--ink);font-size:12px;line-height:16px;white-space:nowrap;box-shadow:var(--float)}.pt-outline-label-inside{bottom:auto;top:8px;left:8px}.pt-pin{user-select:none;-webkit-user-select:none;position:fixed;pointer-events:auto;width:24px;height:56px;translate:-48% -100%;transform-origin:48% 100%;transition:scale .28s var(--spring),filter .24s var(--ease),opacity .24s var(--ease)}.pt-pin-image{display:block;width:100%;height:100%;filter:drop-shadow(0 6px 4px rgba(26,26,26,.22));user-select:none}.pt-pin-number{position:absolute;top:0;left:0;display:grid;place-items:center;width:24px;height:24px;color:#fff;font-size:11px;font-weight:700;text-shadow:0 1px 2px rgba(120,10,0,.6)}.pt-pin:hover,.pt-pin-active{scale:1.14}.pt-pin-done{filter:grayscale(1);opacity:.56}.pt-draft,.pt-dock,.pt-slot,.pt-notice{pointer-events:auto;border:1px solid var(--line);background:var(--paper);box-shadow:var(--float)}.pt-draft{position:fixed;display:flex;flex-direction:column;gap:8px;width:320px;padding:16px;border-radius:20px}.pt-draft-target{display:flex;align-items:flex-start;gap:8px;min-width:0;color:var(--muted);font-size:12px}.pt-draft-target .pt-dot{margin-top:6px}.pt-draft-where{display:flex;flex-direction:column;gap:2px;min-width:0}.pt-draft-name{color:var(--ink);font-size:13px;font-weight:500;line-height:18px}.pt-draft-path{display:-webkit-box;overflow:hidden;color:var(--faint);font:11px/16px ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2}.pt-dot{flex:none;width:6px;height:6px;border-radius:999px;background:var(--accent)}textarea{width:100%;min-height:72px;resize:none;padding:8px 0;border:0;outline:none;background:transparent;color:var(--ink);font:16px/24px Helvetica Neue,Helvetica,Arial,sans-serif}textarea::placeholder{color:var(--faint)}.pt-draft-notice{color:var(--accent);font-size:12px}.pt-draft-footer{display:flex;align-items:center;justify-content:space-between;gap:16px}.pt-button-keys{margin-left:8px;color:#ffffff8f;font-size:12px}.pt-hint{display:inline-flex;align-items:center;gap:4px;color:var(--faint);font-size:12px;white-space:nowrap}.pt-button{display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 16px;border-radius:999px;font-weight:500;white-space:nowrap;transition:background .2s var(--ease),scale .2s var(--ease),box-shadow .2s var(--ease)}.pt-button:active:not(:disabled){scale:.96}.pt-button-ink{background:var(--ink);color:#fff}.pt-button-ink:hover:not(:disabled){box-shadow:0 6px 16px -6px #1a1a1a80}.pt-button-quiet{background:var(--subtle);color:var(--ink)}.pt-button-quiet:hover:not(:disabled){background:#ededed}.pt-stack{position:fixed;left:50%;bottom:24px;display:flex;flex-direction:column;gap:8px;width:560px;max-width:calc(100vw - 32px)}.pt-dock{display:flex;align-items:center;gap:16px;padding:16px 16px 16px 24px;border-radius:24px;cursor:grab;touch-action:none}.pt-stack{transition:transform .42s var(--ease),opacity .36s var(--ease),translate .52s var(--ease),scale .52s var(--ease),filter .36s var(--ease);user-select:none;-webkit-user-select:none}.pt-stack-hidden{opacity:0;translate:var(--fly-x, 0) var(--fly-y, 24px);scale:.24;filter:blur(6px);transform-origin:var(--fly-origin, 100% 100%);pointer-events:none!important}.pt-mini{position:fixed;pointer-events:auto;display:flex;align-items:center;gap:8px;height:40px;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:var(--paper);box-shadow:var(--float);color:var(--muted);font-size:13px;user-select:none;-webkit-user-select:none}.pt-mini strong{color:var(--ink);font-weight:500}.pt-mini-enter-active{transition:opacity .24s var(--ease) .16s,scale .52s var(--spring) .16s}.pt-mini-leave-active{transition:opacity .16s var(--ease),scale .2s var(--ease)}.pt-mini-right{transform-origin:100% 50%}.pt-mini-left{transform-origin:0% 50%}.pt-mini-enter-from,.pt-mini-leave-to{opacity:0;scale:.6}.pt-stack-hidden>*{pointer-events:none!important}.pt-stack-dragging,.pt-stack-dragging .pt-dock{cursor:grabbing}.pt-stack-dragging{transition:opacity .2s var(--ease)}.pt-stack-folding{opacity:.56}.pt-fold{position:fixed;width:48px;height:48px;transition:left .42s var(--ease),top .42s var(--ease)}.pt-icon{pointer-events:auto;position:relative;display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--line);border-radius:16px;background:var(--paper);box-shadow:var(--float);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.pt-icon-dragging .pt-icon{cursor:grabbing}.pt-toggle{pointer-events:auto;display:grid;flex:none;place-items:center;width:36px;height:36px;border:1px solid var(--line);border-radius:999px;background:var(--paper);color:var(--muted);transition:background .2s var(--ease),color .2s var(--ease)}.pt-toggle:hover:not(:disabled){background:var(--subtle);color:var(--ink)}.pt-toggle-on{border-color:transparent;background:var(--tint);color:var(--accent)}.pt-toggle-on:hover:not(:disabled){background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent)}.pt-toggle:focus-visible,.pt-fold-send:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.pt-fold-toggle{position:absolute;top:6px;right:calc(100% + 16px);background:var(--paper);box-shadow:var(--float)}.pt-fold-toggle.pt-toggle-on,.pt-fold-toggle.pt-toggle-on:hover{background:color-mix(in srgb,var(--accent) 8%,var(--paper))}.pt-fold-send{pointer-events:auto;position:absolute;top:6px;left:calc(100% + 16px);display:flex;align-items:center;justify-content:center;gap:4px;width:84px;height:36px;border-radius:999px;background:var(--ink);color:#fff;font-size:13px;font-weight:500;box-shadow:var(--float)}.pt-fold-send:hover:not(:disabled){background:#000}.pt-fold-left .pt-fold-toggle,.pt-fold-right .pt-fold-toggle{top:auto;right:6px;bottom:calc(100% + 16px)}.pt-fold-left .pt-fold-send,.pt-fold-right .pt-fold-send{top:calc(100% + 16px);left:6px;width:36px}.pt-fold-left .pt-fold-send-label,.pt-fold-right .pt-fold-send-label{display:none}.pt-icon:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.pt-icon-dragging{cursor:grabbing;transition:none}.pt-icon-badge{position:absolute;top:-6px;right:-6px;min-width:20px;padding:0 4px;border-radius:999px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;line-height:20px;text-align:center}.pt-icon-notice{position:fixed;max-width:min(320px,calc(100vw - 88px))}.pt-icon-enter-active{transition:opacity .24s var(--ease) .12s,scale .52s var(--spring) .12s}.pt-icon-leave-active{transition:opacity .16s var(--ease),scale .2s var(--ease)}.pt-icon-enter-from,.pt-icon-leave-to{opacity:0;scale:.6}.pt-grip{display:grid;flex:none;place-items:center;width:16px;height:32px;margin:0 -8px 0 -12px;border-radius:8px;color:var(--faint);transition:color .2s var(--ease),background .2s var(--ease)}.pt-dock:hover .pt-grip{color:var(--muted);background:var(--subtle)}.pt-reopen{pointer-events:auto;display:flex;align-items:center;gap:8px;height:40px;padding:0 16px;font-weight:500;white-space:nowrap;user-select:none;-webkit-user-select:none}.pt-reopen:hover{background:var(--subtle)}.pt-reopen-replies{padding:0 8px;border-radius:999px;background:var(--tint);color:var(--accent);font-size:12px;line-height:20px}.pt-mark{flex:none;width:14px;height:34px;transform-origin:48% 100%;filter:drop-shadow(0 3px 2px rgba(26,26,26,.18));transition:filter .24s var(--ease),opacity .24s var(--ease);user-select:none}.pt-mark-picking,.pt-mark-working{animation:pt-sway 2.4s var(--ease) infinite}.pt-mark-off{filter:grayscale(1);opacity:.4}.pt-copy{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0}.pt-title{overflow:hidden;font-size:15px;font-weight:700;line-height:20px;letter-spacing:-.01em;text-overflow:ellipsis;white-space:nowrap}.pt-sub{display:flex;align-items:center;gap:4px;min-width:0;color:var(--muted);font-size:13px;white-space:nowrap}.pt-sub-line{display:flex;gap:16px;min-width:0}.pt-select{display:inline-flex;align-items:center;gap:4px;min-width:0;height:24px;margin-left:-8px;padding:0 8px;border-radius:8px;color:var(--muted);font-size:13px;transition:background .2s var(--ease),color .2s var(--ease)}.pt-select svg{flex:none;transition:rotate .24s var(--ease)}.pt-select:hover,.pt-select-on{background:var(--subtle);color:var(--ink)}.pt-select-on svg{rotate:180deg}.pt-cta{flex:none}.pt-close,.pt-remove{display:grid;flex:none;place-items:center;width:32px;height:32px;border-radius:999px;color:var(--faint);transition:background .2s var(--ease),color .2s var(--ease)}.pt-close:hover,.pt-close-on,.pt-remove:hover{background:var(--subtle);color:var(--ink)}.pt-slot{position:relative;align-self:flex-end;border-radius:24px;overflow:hidden}.pt-slot-ready{transition:width .46s var(--ease),height .46s var(--ease),border-radius .46s var(--ease),opacity .36s var(--ease),translate .52s var(--ease),scale .52s var(--ease),filter .36s var(--ease)}.pt-slot-pill{border-radius:20px}.pt-wide{width:min(560px,calc(100vw - 32px))}.pt-list-card{display:flex;flex-direction:column;max-height:min(50vh,440px)}.pt-morph-enter-active{transition:opacity .26s var(--ease) .12s,filter .26s var(--ease) .12s}.pt-morph-leave-active{position:absolute;top:0;right:0;transition:opacity .16s var(--ease),filter .16s var(--ease)}.pt-morph-enter-from,.pt-morph-leave-to{opacity:0;filter:blur(4px)}.pt-list-header{display:flex;align-items:center;justify-content:space-between;padding:16px 24px 8px;font-weight:700}.pt-list-actions{display:flex;align-items:center;gap:16px}.pt-add{display:inline-flex;align-items:center;gap:4px;height:28px;margin-right:-8px;padding:0 12px 0 8px;border-radius:999px;background:var(--subtle);color:var(--ink);font-size:13px;font-weight:500;transition:background .2s var(--ease)}.pt-add:hover:not(:disabled){background:#ededed}.pt-add-on,.pt-add-on:hover:not(:disabled){background:var(--tint);color:var(--accent)}.pt-add-dot{width:6px;height:6px;margin:0 4px;border-radius:999px;background:currentColor;animation:pt-pulse 1.4s var(--ease) infinite}.pt-add-label{display:inline-grid}.pt-add-idle,.pt-add-hover{grid-area:1 / 1;transition:opacity .16s var(--ease)}.pt-add-hover,.pt-add-on:hover .pt-add-idle{opacity:0}.pt-add-on:hover .pt-add-hover{opacity:1}.pt-link{color:var(--muted);font-size:13px;font-weight:400}.pt-link:hover{color:var(--ink)}.pt-list{position:relative;display:flex;flex-direction:column;gap:4px;margin:0;padding:0 8px 8px;overflow-y:auto;list-style:none;scrollbar-width:thin}.pt-item{display:flex;align-items:flex-start;gap:16px;padding:16px;border-radius:16px;transition:background .2s var(--ease)}.pt-item:hover,.pt-item-active{background:var(--subtle)}.pt-item-done{opacity:.56}.pt-item .pt-remove{opacity:0;margin:-4px -8px 0}.pt-item:hover .pt-remove{opacity:1}.pt-number{display:grid;flex:none;place-items:center;width:24px;height:24px;border-radius:999px;background:var(--accent);color:#fff;font-size:12px;font-weight:700}.pt-item-done .pt-number{background:var(--subtle);color:var(--muted)}.pt-item-body{display:flex;flex:1;flex-direction:column;gap:4px;min-width:0}.pt-item-draft{cursor:pointer}.pt-item-body:focus-visible{border-radius:8px;outline:2px solid var(--accent);outline-offset:4px}.pt-item-edit{display:none;flex:none;color:var(--ink);font-weight:500}.pt-item:hover .pt-item-edit,.pt-item-body:focus-visible .pt-item-edit{display:inline}.pt-item-text{white-space:pre-wrap;word-break:break-word}.pt-item-meta{display:flex;gap:8px;min-width:0;color:var(--faint);font-size:12px;line-height:16px}.pt-status{display:inline-flex;flex:none;align-items:center;gap:4px;color:var(--muted)}.pt-status:before{content:"";width:6px;height:6px;border-radius:999px;background:var(--faint)}.pt-status-sent:before,.pt-status-seen:before{background:var(--accent)}.pt-status-seen:before{animation:pt-pulse 1.4s var(--ease) infinite}.pt-status-done:before{background:var(--ink)}.pt-reply{margin-top:4px;padding:8px 12px;border-radius:12px;background:var(--paper);border:1px solid var(--line);color:var(--ink);font-size:13px;line-height:18px}.pt-reply:before{content:"Claude  ";color:var(--accent);font-weight:700;white-space:pre}.pt-thumb{flex:none;width:56px;height:40px;object-fit:contain;border:1px solid var(--line);border-radius:8px;background:#fff;cursor:zoom-in}.pt-menu{display:flex;flex-direction:column;gap:4px;padding:16px 8px 8px}.pt-menu-title{padding:0 16px 8px;font-weight:700}.pt-menu-item{display:flex;flex-direction:column;padding:8px 16px;border-radius:16px;text-align:left;transition:background .2s var(--ease)}.pt-menu-item-title{display:flex;align-items:center;gap:8px;min-width:0}.pt-badge{flex:none;padding:0 8px;border-radius:999px;background:var(--tint);color:var(--accent);font-size:12px;line-height:20px}.pt-menu-item:hover,.pt-menu-item-on{background:var(--subtle)}.pt-menu-item{position:relative;padding-right:40px}.pt-menu-check{position:absolute;top:50%;right:16px;translate:0 -50%;color:var(--ink)}.pt-menu-empty{padding:8px 16px}.pt-setting{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:4px;padding:8px 16px;border-radius:16px;color:var(--muted);cursor:pointer}.pt-setting:hover{background:var(--subtle)}.pt-switch{appearance:none;position:relative;flex:none;width:32px;height:20px;margin:0;border-radius:999px;background:#e4e4e4;cursor:pointer;transition:background .24s var(--ease)}.pt-switch:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:999px;background:#fff;box-shadow:0 1px 2px #1a1a1a33;transition:translate .28s var(--spring)}.pt-switch:checked{background:var(--ink)}.pt-switch:checked:after{translate:12px 0}.pt-start{display:flex;flex-direction:column;gap:8px;margin:8px 8px 0;padding:16px;border:1px solid var(--line);border-radius:16px}.pt-start-title{display:flex;align-items:center;gap:8px;font-weight:700}.pt-start-dot{width:6px;height:6px;border-radius:999px;background:var(--faint)}.pt-start-dot-on{background:var(--accent)}.pt-start-text{color:var(--muted);font-size:13px;line-height:18px}.pt-command{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 12px;border-radius:12px;background:var(--subtle);text-align:left;transition:background .2s var(--ease)}.pt-command:hover{background:#ededed}.pt-command code{flex:1;font:12px/16px ui-monospace,SFMono-Regular,Menlo,monospace}.pt-command-copy{flex:none;padding:4px 8px;border-radius:999px;background:var(--paper);color:var(--ink);font-size:12px;font-weight:500}.pt-shortcuts{display:flex;flex-wrap:wrap;gap:16px;padding:8px 16px;color:var(--faint);font-size:12px}.pt-notice{padding:8px 16px;border-radius:16px;color:var(--muted);font-size:13px}@keyframes pt-sway{0%,to{rotate:0deg}30%{rotate:-8deg}60%{rotate:5deg}}@keyframes pt-pulse{50%{opacity:.3}}.pt-fade-enter-active,.pt-fade-leave-active{transition:opacity .16s var(--ease)}.pt-fade-enter-from,.pt-fade-leave-to{opacity:0}.pt-rise-enter-active{transition:opacity .42s var(--ease),translate .52s var(--ease),scale .52s var(--ease),filter .42s var(--ease)}.pt-rise-leave-active{transition:opacity .2s var(--ease),translate .24s var(--ease),scale .24s var(--ease),filter .2s var(--ease)}.pt-rise-enter-from,.pt-rise-leave-to{opacity:0;translate:0 16px;scale:.96;filter:blur(8px)}.pt-pop-in-enter-active{transition:opacity .24s var(--ease),scale .42s var(--spring),filter .24s var(--ease)}.pt-pop-in-leave-active{transition:opacity .16s var(--ease),scale .16s var(--ease),filter .16s var(--ease)}.pt-pop-in-enter-from,.pt-pop-in-leave-to{opacity:0;scale:.9;filter:blur(6px)}.pt-pop-enter-active{animation:pt-stick .56s var(--ease) both}.pt-pop-leave-active{transition:opacity .2s var(--ease),scale .2s var(--ease),translate .2s var(--ease)}.pt-pop-leave-to{opacity:0;scale:.6}@keyframes pt-stick{0%{opacity:0;transform:translateY(-24px) rotate(-14deg)}55%{opacity:1;transform:translateY(2px) rotate(3deg)}78%{transform:translateY(-1px) rotate(-1deg)}to{transform:none}}.pt-swap-enter-active,.pt-swap-leave-active{transition:opacity .2s var(--ease),translate .28s var(--ease),filter .2s var(--ease)}.pt-swap-enter-from{opacity:0;translate:0 6px;filter:blur(4px)}.pt-swap-leave-to{opacity:0;translate:0 -6px;filter:blur(4px)}.pt-item-enter-active{transition:opacity .36s var(--ease),translate .48s var(--ease),filter .36s var(--ease);transition-delay:calc(var(--i, 0) * 40ms)}.pt-item-leave-active{position:absolute;left:8px;right:8px;transition:opacity .2s var(--ease),scale .2s var(--ease)}.pt-item-move{transition:transform .42s var(--ease)}.pt-item-enter-from{opacity:0;translate:0 12px;filter:blur(6px)}.pt-item-leave-to{opacity:0;scale:.96}@media(max-width:520px){.pt-dock{flex-wrap:wrap;gap:8px;padding:12px 16px 12px 20px}.pt-copy{flex:1 0 calc(100% - 64px)}.pt-dock-toggle{margin-right:auto}.pt-dock>:not(.pt-grip,.pt-mark,.pt-copy){order:1}.pt-cta-more{display:none}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition-duration:1ms!important;transition-delay:0ms!important}}', Ld = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Id = /* @__PURE__ */ Ld(Rd, [["styles", [Nd]]]), mi = "pintell-widget";
let fs = null;
function Dd(e) {
  if (typeof window > "u" || !e?.token)
    return () => {
    };
  customElements.get(mi) || customElements.define(mi, /* @__PURE__ */ Au(Id)), fs?.remove();
  const t = document.createElement(mi);
  return t.config = e, document.body.appendChild(t), fs = t, () => {
    t.remove(), fs === t && (fs = null);
  };
}
export {
  Dd as mount
};
