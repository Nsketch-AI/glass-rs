"use client";
import { C as e, a as t, d as n, i as r, l as i, p as a, r as o, s, t as c, u as l, v as u } from "./rubber-band-C0HyEUaB.js";
import { Children as d, cloneElement as f, createContext as p, createElement as m, isValidElement as h, useCallback as g, useContext as _, useEffect as v, useId as y, useInsertionEffect as b, useLayoutEffect as x, useMemo as S, useRef as C, useState as w } from "react";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
import { createPortal as O } from "react-dom";
//#region vendor/moerat/src/react/hooks.ts
var k = p(null), A = p(null), j = p(null), M = p(null), N = /* @__PURE__ */ new WeakMap(), P = typeof window < "u" ? x : v;
function ee(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
var F = 500;
function I() {
	let e = C(-Infinity);
	return S(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < F;
			return e.current = -Infinity, t;
		}
	}), []);
}
var L, te = () => typeof matchMedia == "function" ? (L === void 0 && (L = matchMedia("(prefers-reduced-motion: reduce)") ?? null), L?.matches ?? !1) : !1, R = () => _(k) !== null, z = () => _(k)?.scene ?? null, ne = () => _(k)?.engine ?? null, re = () => _(j);
function B() {
	let e = z(), [t, n] = w(null);
	return v(() => e?.telemetry.subscribe(n), [e]), t;
}
function ie(e) {
	let t = _(k), n = t?.scene ?? null, r = t?.fallback ?? null, i = _(M), [a, o] = w(null), [s, c] = w(null), l = C(e);
	P(() => {
		l.current = e;
	});
	let u = C(null);
	P(() => {
		if (!a || !i && !n) return;
		let e = i ? i.join(a, l.current) : n.addSurface(a, l.current);
		return u.current = i ? null : {
			handle: e,
			options: l.current
		}, c(e), () => {
			e.remove(), c(null);
		};
	}, [
		n,
		a,
		i
	]);
	let { radius: d, smoothing: f, material: p, tint: m, labelsInGlass: h, bleed: v, body: y, overhang: b, lensHeight: x, floating: S, shadowLift: T, appearance: E, adaptive: D, specular: O, steady: A } = e;
	return P(() => {
		if (!(!r || !a || y === !1)) return a.setAttribute("data-lg-fallback", ""), a.setAttribute("data-lg-appearance", E ?? r), () => {
			a.removeAttribute("data-lg-fallback"), a.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		a,
		E,
		y
	]), P(() => {
		if (!s) return;
		let e = u.current;
		u.current = null, !(e?.handle === s && U(e.options, l.current)) && s.update(l.current);
	}, [
		s,
		V(d),
		f,
		p,
		m,
		h,
		v,
		y,
		b,
		x,
		S,
		T,
		E,
		D,
		O,
		A
	]), {
		ref: g((e) => o(e), []),
		element: a,
		surface: s
	};
}
var V = (e) => Array.isArray(e) ? e.join(",") : e, H = [
	"smoothing",
	"material",
	"tint",
	"labelsInGlass",
	"bleed",
	"body",
	"overhang",
	"lensHeight",
	"floating",
	"shadowLift",
	"appearance",
	"adaptive",
	"specular",
	"steady"
];
function U(e, t) {
	if (V(e.radius) !== V(t.radius)) return !1;
	for (let n of H) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function W(e) {
	let t = _(j), n = e === void 0 ? t : e, [r, i] = w(n?.tone ?? null);
	return v(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function G(...e) {
	return g(K(...e), e);
}
function K(...e) {
	return (t) => {
		let n = [];
		for (let r of e) if (typeof r == "function") {
			let e = r(t);
			n.push(typeof e == "function" ? e : () => r(null));
		} else r && (r.current = t, n.push(() => {
			r.current = null;
		}));
		return () => {
			for (let e of n) e();
		};
	};
}
function ae(e, t, n) {
	let [r, i] = w(t), a = e !== void 0, o = a ? e : r, s = C(o), c = C(n);
	return P(() => {
		s.current = o, c.current = n;
	}), [o, g((e) => {
		Object.is(e, s.current) || (s.current = e, a || i(e), c.current?.(e));
	}, [a])];
}
function q(e, t, n, r, i) {
	let a = [], o = !1, s = null, c = null, l = null;
	return {
		frame(u, d) {
			let f = n();
			if (o) {
				if (f === s && e.size === c && e.radii === l && !i?.(u)) return !1;
				o = !1;
			}
			let p = f(u, d, e);
			return r(p.shapes, a) || (a = p.shapes, e.setShapes(p.shapes, t)), i && !p.moving && (o = !0, s = f, c = e.size, l = e.radii), p.moving;
		},
		wake() {
			o = !1;
		}
	};
}
function J(e, t, n, r, i) {
	let a = _(k), o = a?.scene ?? null, s = a?.engine ?? null, c = i?.movesLayout ?? !1, l = i?.anchor, u = C(n);
	P(() => {
		u.current = n;
	});
	let d = C(null);
	return P(() => {
		if (!o || !s || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = l ? N.get(l) : void 0, r = i !== t;
			return i = t, r || o.layoutChanged || ce(e, n);
		} : r === "still" ? () => !1 : null, f = q(e, t, () => u.current, s.sameShapes, a);
		d.current = f;
		let p = o.animate(f.frame, { movesLayout: c });
		return () => {
			p(), d.current = null, e.setShapes([], t);
		};
	}, [
		o,
		s,
		e,
		t,
		r,
		c,
		l
	]), g(() => {
		d.current?.wake(), o?.requestFrame();
	}, [o]);
}
var Y = null, oe = NaN, se = !1;
function ce(e, t) {
	return (e !== oe || t !== Y) && (oe = e, Y = t, se = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running")), se;
}
var X = /* @__PURE__ */ new Map(), Z = () => {
	for (let [e, t] of X) e.style.inset !== t && (e.style.inset = t);
	X.clear();
};
function le(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	X.size === 0 && queueMicrotask(Z), X.set(e, i);
}
function ue(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function de(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function Q(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function fe(e, t, n, r = !0) {
	let i = C(n);
	P(() => {
		i.current = n;
	});
	let [a, o] = w(!1);
	return P(() => {
		if (!e || !t || !r) return;
		let n = e.createDragPad(t, {
			down: (e) => i.current.down(e),
			move: (e) => i.current.move(e),
			up: (e) => i.current.up(e)
		});
		if (n) return t.setAttribute("data-lg-padded", ""), o(!0), () => {
			n.destroy(), t.removeAttribute("data-lg-padded"), o(!1);
		};
	}, [
		e,
		t,
		r
	]), a;
}
function pe(e, t, n = !1) {
	if (e && !e.error) {
		let r = e.animate((e) => {
			let n = t(e);
			return n || r(), n;
		}, { movesLayout: n });
		return r;
	}
	let r = requestAnimationFrame(i);
	function i(e) {
		t(e) && (r = requestAnimationFrame(i));
	}
	return () => cancelAnimationFrame(r);
}
//#endregion
//#region vendor/moerat/src/react/scene.tsx
var me = null, he = null, ge = () => me ??= Promise.all([
	import("./engine-D93_PNHW.js"),
	import("./client-B1CK-VPp.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-BeJddvGL.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), he = e), (e) => {
	throw me = null, e;
}), _e = () => {
	typeof window > "u" || (he ? import("./client-B1CK-VPp.js").then((e) => e.warmRenderWorker()) : ge()).catch(() => {});
};
function ve(e, t) {
	return Object.is(e.preset, t.preset) && Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.clearStyle, t.clearStyle) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.specular, t.specular);
}
function ye({ captureRoot: t, captureClosest: n, preset: r = "moerat", material: i = "regular", appearance: a = r === "ios-dark" ? "dark" : r === "ios-light" ? "light" : "auto", tintAmount: o = "default", clearStyle: s = "transparent", backdrop: c, telemetry: l = !1, adaptive: d = r === "moerat", specular: f = !1, children: p, ref: m, ...h }) {
	let [g, _] = w(null), [v, y] = w(null), x = G(_, m), T = {
		preset: r,
		material: i,
		appearance: a,
		tintAmount: o,
		clearStyle: s,
		backdrop: c,
		telemetry: l,
		adaptive: d,
		specular: f
	}, D = C(T);
	P(() => {
		D.current = T;
	});
	let O = C(null);
	b(() => u(), []), P(() => {
		if (!g) return;
		let r = null, i = !0, a = (e) => {
			let i = n ? g.closest(n) : null, a = D.current;
			r = e.createGlassScene({
				root: t ?? i ?? g,
				...a
			}), O.current = {
				scene: r,
				options: a
			}, y({
				scene: r,
				engine: e
			});
		};
		return e(), he ? a(he) : ge().then((e) => {
			i && a(e);
		}, (e) => {
			i && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			i = !1, r?.destroy(), y(null);
		};
	}, [
		g,
		t,
		n
	]);
	let A = v?.scene ?? null;
	P(() => {
		if (!A) return;
		let e = O.current;
		O.current = null;
		let t = {
			preset: r,
			material: i,
			appearance: a,
			tintAmount: o,
			clearStyle: s,
			backdrop: c,
			telemetry: l,
			adaptive: d,
			specular: f
		};
		e?.scene === A && ve(e.options, t) || A.configure(t);
	}, [
		A,
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		d,
		f
	]);
	let j = A ? null : a === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : a, M = S(() => ({
		scene: A,
		engine: v?.engine ?? null,
		fallback: j,
		preset: r,
		tintAmount: o,
		root: g
	}), [
		A,
		v,
		j,
		r,
		o,
		g
	]);
	return /* @__PURE__ */ E("div", {
		...h,
		ref: x,
		"data-lg-scene": "",
		"data-lg-preset": r,
		children: /* @__PURE__ */ E(k, {
			value: M,
			children: p
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/button.tsx
function $(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function be({ specular: e, material: t, tint: n, radius: r, labelsInGlass: i, bleed: a, appearance: o, adaptive: s, pressScale: c, ref: l, type: u = "button", children: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: v, onKeyUp: y, onBlur: b, ...x }) {
	let w = ne(), T = _(M), { ref: O, surface: k, element: A } = ie({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		labelsInGlass: i,
		bleed: a,
		appearance: o,
		adaptive: s,
		overhang: w ? w.press.measuredSize * (w.press.scale - 1) / 2 + w.press.pullLimit * (w.press.drift + .5) + 3 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), F = G(O, l), I = S(() => w?.createPressMachine({
		scale: c,
		reducedMotion: te
	}), [w, c]), L = C(null), R = C(null), z = C(null), re = J(k, "press", (e, t, n) => {
		if (!I || !w) return {
			shapes: [],
			moving: !1
		};
		I.size(n.size.width, n.size.height);
		let r = I.advance(t), a = $(r.body, n.size.width, n.size.height);
		return a ? N.set(n.element, r.body) : N.delete(n.element), R.current && (R.current.style.transform = i && !T ? "" : a), z.current && (z.current.style.transform = a), {
			shapes: !r.moving && !I.pressed && r.light === 0 && r.scale === 1 ? [] : w.pressShapes(r, n.radii),
			moving: r.moving
		};
	}, "still");
	P(() => {
		!x.disabled || !I?.pressed || (L.current = null, I.release(), re());
	}, [
		x.disabled,
		I,
		re
	]);
	let B = () => {
		x.disabled || !I || (I.press(), re());
	}, V = () => {
		L.current = null, I?.release(), re();
	};
	return /* @__PURE__ */ E("button", {
		...x,
		type: u,
		ref: F,
		"data-lg-button": "",
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || L.current !== null || (L.current = e.pointerId, ee(e.currentTarget, e.pointerId), B());
		}, f),
		onPointerMove: Q((e) => {
			e.pointerId !== L.current || !A || !I || (I.move(de(e, A)), re());
		}, p),
		onPointerUp: Q((e) => {
			e.pointerId === L.current && V();
		}, m),
		onPointerCancel: Q((e) => {
			e.pointerId === L.current && V();
		}, h),
		onLostPointerCapture: Q((e) => {
			e.pointerId === L.current && V();
		}, g),
		onKeyDown: Q((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && B();
		}, v),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && V();
		}, y),
		onBlur: Q(() => {
			I?.pressed && V();
		}, b),
		children: /* @__PURE__ */ D(j, {
			value: k,
			children: [/* @__PURE__ */ E("span", {
				ref: R,
				"data-lg-button-face": "",
				children: d
			}), "data-lg-select-trigger" in x && /* @__PURE__ */ E("span", {
				ref: z,
				"data-lg-select-ring": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function xe({ onPointerDown: e, disabled: t, ...n }) {
	let r = Se(t);
	return /* @__PURE__ */ E("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function Se(e = !1, t = "action") {
	let n = z(), r = ne(), i = C(null), a = C(null), o = C(null);
	return P(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), P(() => {
		e && o.current?.();
	}, [e]), (s) => {
		if (s.defaultPrevented || s.button !== 0 || e || o.current || !n || !r || te()) return;
		let { currentTarget: c, pointerId: l } = s;
		if (c.matches(":disabled,[aria-disabled=true]")) return;
		if (t === "surface" && s.target instanceof Element) {
			let e = s.target.closest("button,a,input,select,textarea,[role=button],[data-lg-segmented],[data-lg-slider]");
			if (e && e !== c && c.contains(e)) return;
		}
		let u = i.current ??= r.createPressMachine({
			scale: t === "surface" ? void 0 : t === "row" ? .98 : .945,
			pullLimit: t === "surface" ? r.press.pullLimit : r.press.actionLimit,
			reducedMotion: te
		}), d = c.ownerDocument.defaultView;
		if (!d) return;
		a.current?.();
		let f = c.getBoundingClientRect(), p = c.offsetWidth, m = c.offsetHeight;
		if (!f.width || !f.height) return;
		let h = (e) => {
			e.pointerId === l && (u.move({
				x: (e.clientX - f.left) * p / f.width,
				y: (e.clientY - f.top) * m / f.height
			}), n.requestFrame());
		}, g = (e) => {
			e.pointerId === l && _();
		}, _ = () => {
			d.removeEventListener("pointermove", h, !0), d.removeEventListener("pointerup", g, !0), d.removeEventListener("pointercancel", g, !0), d.removeEventListener("blur", _), o.current = null, u.release(), n.requestFrame();
		};
		o.current = _, d.addEventListener("pointermove", h, !0), d.addEventListener("pointerup", g, !0), d.addEventListener("pointercancel", g, !0), d.addEventListener("blur", _), u.size(p, m), u.press();
		let v = n.animate((e, t) => {
			let n = u.advance(t), r = $(n.body, p, m);
			return r && c.style.getPropertyValue("--_lg-action-transform") !== r ? c.style.setProperty("--_lg-action-transform", r) : r || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !n.moving && a.current?.(), n.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			v(), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
//#endregion
//#region vendor/moerat/src/react/surface.tsx
function Ce(e, t) {
	let n = { ...e };
	for (let r of Object.keys(t)) {
		let i = e[r], a = t[r];
		a !== void 0 && (n[r] = a, r === "className" && typeof i == "string" && typeof a == "string" ? n[r] = `${i} ${a}` : r === "style" && i && a ? n[r] = {
			...i,
			...a
		} : /^on[A-Z]/.test(r) && typeof i == "function" && typeof a == "function" && (n[r] = (...e) => {
			Reflect.apply(i, void 0, e), Reflect.apply(a, void 0, e);
		}));
	}
	return n;
}
function we(e) {
	let t = _(M), { enter: n, material: r, tint: i, radius: a, smoothing: o, labelsInGlass: s, bleed: c, floating: l, appearance: u, adaptive: d, specular: p, render: g, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ie({
		radius: a,
		smoothing: o,
		material: r,
		tint: i,
		labelsInGlass: s,
		bleed: c,
		floating: l,
		appearance: u,
		adaptive: d,
		specular: p,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), w = g && h(g) ? g : null, T = w?.type ?? v, D = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick, O = Se(!D || !!w?.props.disabled || !!x.disabled, "surface");
	if (D) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), O(t);
		}, x["data-lg-flex"] = "";
	}
	n && !t && (x["data-lg-enter"] = "");
	let k = G(S, b, w?.props.ref), A = /* @__PURE__ */ E(j, {
		value: C,
		children: y
	});
	return w ? f(w, {
		...Ce(w.props, x),
		ref: k
	}, A) : m(v ?? "div", {
		...x,
		ref: k
	}, A);
}
//#endregion
//#region vendor/moerat/src/react/group.tsx
var Te = 24 / 7.33, Ee = /* @__PURE__ */ new WeakMap();
function De(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var Oe = 0;
function ke({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: a = !1, liftable: o, adaptive: s, ref: c, children: l, ...u }) {
	let d = _(k)?.engine ?? null, f = C(/* @__PURE__ */ new Map()), p = C({
		surface: null,
		element: null
	}), m = C(0), h = () => {
		let e = 0, t = 0;
		for (let n of f.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, m.current),
			lensHeight: t
		};
	}, v = () => {
		let r = (e) => {
			for (let t of f.current.values()) if (t.options[e] !== void 0 && t.options[e] !== null) return t.options[e];
		};
		return {
			material: e ?? r("material"),
			tint: t ?? r("tint") ?? null,
			appearance: n ?? r("appearance"),
			specular: r("specular")
		};
	}, { ref: y, surface: b, element: x } = ie({
		body: !1,
		...v(),
		floating: r,
		liftable: o,
		adaptive: s,
		labelsInGlass: a,
		...h(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	p.current = {
		surface: b,
		element: x
	};
	let w = G(y, c), T = g((e) => {
		let t = De(e);
		if (!d) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= d.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return (!e.radii || e.radiiKey !== r) && (e.radiiKey = r, e.radii = d.computedRadii(n, t.width, t.height)), e.radii;
	}, [d]), D = g(() => {
		let e = p.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * Te * (Ee.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
		for (let i of f.current.values()) {
			if (!i.element.isConnected || i.element.hasAttribute("data-lg-hidden")) continue;
			let a = ue(i.element, e), o = r ? a.width / (i.element.offsetWidth || 1) : 1;
			if (o <= .001) continue;
			let s = [...i.layers.values()].flat(), c = !i.element.hasAttribute("data-lg-group-shaped");
			(i.options.body ?? !0) && c && !s.some((e) => e.role === "body") && s.unshift({
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: a.width / o,
					height: a.height / o
				},
				radii: T(i),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			});
			for (let e of s) n.push({
				...e,
				stretchLabels: !1,
				taperMerge: r && c && e.role === "body",
				rect: {
					x: e.rect.x * o + a.x,
					y: e.rect.y * o + a.y,
					width: e.rect.width * o,
					height: e.rect.height * o
				},
				radii: o === 1 ? e.radii : [
					e.radii[0] * o,
					e.radii[1] * o,
					e.radii[2] * o,
					e.radii[3] * o
				],
				merge: e.role === "body" && c ? t : e.merge
			});
		}
		let a = 0, o = e.offsetWidth, s = e.offsetHeight;
		for (let t of f.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = ue(t.element, e), r = Math.max(n.width, n.height) / 3;
			a = Math.max(a, -n.x + r, -n.y + r, n.x + n.width - o + r, n.y + n.height - s + r);
		}
		for (let e of n) a = Math.max(a, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - o, e.rect.y + e.rect.height - s);
		let c = Math.ceil((a + 4) / 32) * 32;
		return c > m.current && (m.current = c, p.current.surface?.update(h())), n;
	}, [T, i]), O = J(b, "members", () => ({
		shapes: D(),
		moving: !1
	}), "layout"), A = g(() => {
		p.current.surface?.setShapes(D(), "members"), O();
	}, [D, O]), N = S(() => ({ join(e, t) {
		let n = {
			id: Oe += 1,
			element: e,
			options: t,
			layers: /* @__PURE__ */ new Map(),
			size: {
				width: 0,
				height: 0
			},
			style: null,
			radiiKey: "",
			radii: null
		};
		return f.current.set(n.id, n), {
			id: -n.id,
			element: e,
			get size() {
				return De(n);
			},
			get radii() {
				return T(n);
			},
			get smoothing() {
				return p.current.surface?.smoothing ?? 1;
			},
			get tone() {
				return p.current.surface?.tone ?? t.appearance ?? "light";
			},
			onTone(e) {
				return p.current.surface?.onTone(e) ?? (() => {});
			},
			setShapes(e, t = "default") {
				n.layers.set(t, e), A();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, p.current.surface?.update({
					...h(),
					...v()
				}), A();
			},
			remove() {
				f.current.delete(n.id), A();
			}
		};
	} }), [A, T]);
	return /* @__PURE__ */ E("div", {
		"data-lg-group": "",
		...u,
		ref: w,
		children: /* @__PURE__ */ E(j, {
			value: b,
			children: /* @__PURE__ */ E(M, {
				value: N,
				children: l
			})
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/transition.ts
function Ae(e, t, r, { enabled: o = !0, onRest: s, openResponse: c = .38, openDamping: u = .82, closeResponse: d = .28 } = {}) {
	let f = z(), p = C(i(Number(t))), m = C(r), h = C(s);
	return P(() => {
		m.current = r, h.current = s;
	}), P(() => {
		let t = p.current, r = Number(e);
		if (!o) {
			l(t, r);
			return;
		}
		if (te() || !t.active && t.value === r) {
			l(t, r), m.current(r), h.current?.();
			return;
		}
		n(t, r, {
			dampingRatio: e ? u : .94,
			response: e ? c : d
		}), m.current(t.value);
		let i = performance.now();
		return pe(f, (e) => {
			let n = a(t, Math.max(0, e - i) / 1e3);
			return i = Math.max(i, e), m.current(t.value), n || h.current?.(), n;
		}, !0);
	}, [
		o,
		e,
		f,
		c,
		u,
		d
	]), p;
}
//#endregion
//#region vendor/moerat/src/react/morph.tsx
function je({ expanded: e, gap: t = 16, orientation: n = "horizontal", spacing: r = 12, style: i, children: a, ref: o, ...s }) {
	let c = C(null), l = G(c, o), u = z(), f = C([]), p = (e) => {
		let t = c.current;
		if (!t) return;
		let n = 1 - Math.min(1, Math.max(0, e)), r = 1 - n * n, i = Math.max(0, Math.min(1, (e - .25) * 2));
		Ee.set(t, r);
		for (let [t, { piece: n, x: a, y: o }] of f.current.entries()) n.style.transform = `translate(${a * (1 - e)}px,${o * (1 - e)}px) scale(${t === 0 ? 1 : r})`, n.style.opacity = t === 0 ? "1" : String(i * i * (3 - 2 * i));
	}, m = Ae(e, e, p, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return P(() => {
		let e = c.current;
		if (!e) return;
		let t = e.querySelectorAll(":scope > [data-lg-piece]"), n = () => {
			let n = e.clientWidth / 2, r = e.clientHeight / 2;
			f.current = Array.from(t, (e) => ({
				piece: e,
				x: n - e.offsetLeft - e.offsetWidth / 2,
				y: r - e.offsetTop - e.offsetHeight / 2
			})), p(m.current.value), u?.requestFrame();
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of t) r.observe(e);
		return () => r.disconnect();
	}, [
		a,
		t,
		n,
		u,
		m
	]), /* @__PURE__ */ E(ke, {
		...s,
		ref: l,
		spacing: r,
		"data-lg-morph": "",
		"data-expanded": e,
		style: {
			gap: t,
			flexDirection: n === "horizontal" ? "row" : "column",
			...i
		},
		children: d.toArray(a).map((t, n) => /* @__PURE__ */ E("div", {
			"data-lg-piece": "",
			inert: !e && n > 0,
			children: t
		}, typeof t == "object" && "key" in t ? t.key : n))
	});
}
//#endregion
//#region vendor/moerat/src/react/page-control.tsx
var Me = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function Ne({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 7, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: f, ...p }) {
	let [m, h] = ae(t, n, r), g = C(null), _ = Math.max(0, Me(e)), v = Math.min(_, Math.max(3, Me(i))), y = (e) => Math.max(0, Math.min(_ - 1, Me(e))), b = y(m), x = Math.min(_ - v, Math.max(0, b - Math.floor(v / 2)));
	if (!_ || _ === 1 && a) return null;
	let S = (e) => {
		let t = g.current;
		if (!t || o || e.pointerId !== t.id) return;
		let n = (e.clientX - t.start) * (t.rtl ? -1 : 1), r = Math.round(n / t.pitch), i = e.type === "pointerdown" ? Math.min(v - 1, Math.max(0, r)) : r;
		h(y(t.first + i));
	}, w = (e) => {
		g.current?.id === e.pointerId && (g.current = null);
	};
	return /* @__PURE__ */ E(we, {
		...p,
		radius: "capsule",
		floating: !0,
		role: "slider",
		"aria-label": p["aria-label"] ?? "Page",
		"aria-valuemin": 1,
		"aria-valuemax": _,
		"aria-valuenow": b + 1,
		"aria-valuetext": p["aria-valuetext"] ?? `${b + 1} of ${_}`,
		"aria-disabled": o || void 0,
		tabIndex: o ? -1 : p.tabIndex ?? 0,
		"data-lg-pages": "",
		onPointerDown: (e) => {
			if (s?.(e), o || e.defaultPrevented || e.button !== 0 || g.current) return;
			let t = e.currentTarget, n = t.querySelector("[data-lg-dots]").getBoundingClientRect(), r = getComputedStyle(t).direction === "rtl", i = n.width / v || 16;
			g.current = {
				id: e.pointerId,
				start: r ? n.right - i / 2 : n.left + i / 2,
				first: x,
				pitch: i,
				rtl: r
			}, ee(t, e.pointerId), S(e);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || S(e);
		},
		onPointerUp: (e) => {
			l?.(e), w(e);
		},
		onPointerCancel: (e) => {
			u?.(e), w(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), w(e);
		},
		onKeyDown: Q((e) => {
			if (o || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, n = {
				ArrowLeft: b - t,
				ArrowRight: b + t,
				ArrowUp: b + 1,
				ArrowDown: b - 1,
				Home: 0,
				End: _ - 1,
				PageUp: b + v,
				PageDown: b - v
			};
			Object.hasOwn(n, e.key) && (e.preventDefault(), h(y(n[e.key])));
		}, f),
		children: /* @__PURE__ */ E("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: v }, (e, t) => {
				let n = x + t;
				return /* @__PURE__ */ E("span", {
					"data-lg-dot": "",
					"data-edge": t === 0 && x > 0 || t === v - 1 && x + v < _ || void 0,
					"data-selected": b === n || void 0
				}, n);
			})
		})
	});
}
//#endregion
//#region vendor/moerat/src/motion/menu.ts
var Pe = {
	dampingRatio: .74,
	response: .36
}, Fe = {
	dampingRatio: .86,
	response: .435
}, Ie = {
	dampingRatio: 1,
	response: .2
}, Le = {
	dampingRatio: .74,
	response: .33
}, Re = {
	dampingRatio: .64,
	response: .41
}, ze = {
	dampingRatio: .75,
	response: .41
}, Be = {
	dampingRatio: .92,
	response: .4
}, Ve = {
	dampingRatio: .76,
	response: .54
}, He = 1.24;
function Ue() {
	return {
		open: i(0),
		travel: i(0),
		kick: i(0),
		scale: i(He),
		round: i(1),
		label: i(0),
		trigger: i(1)
	};
}
function We(e, t, r) {
	let i = +!!t;
	n(e.open, i, t ? Pe : Fe), n(e.travel, i, t ? Ie : Le);
	let a = Math.abs(e.open.value - i) >= .999 && Math.abs(e.kick.velocity) < .01;
	if (n(e.kick, 0, t ? Re : ze, a ? t ? 6.6 : 5.6 : void 0), n(e.scale, t ? 1 : .86, Ve), n(e.round, 1 - i, Be), n(e.label, i, {
		dampingRatio: 1,
		response: t ? .28 : .114
	}), n(e.trigger, 1 - i, t ? {
		dampingRatio: .78,
		response: .165
	} : {
		dampingRatio: .66,
		response: .235
	}), r) for (let t of Object.values(e)) l(t, t.target);
}
function Ge(e, t) {
	let n = e.open.value, r = a(e.open, t);
	for (let n of [
		e.travel,
		e.kick,
		e.scale,
		e.label
	]) r = a(n, t) || r;
	let i = e.open.value, o = (e) => n === i ? t : t * qe((i - e) / (i - n));
	return (!e.open.target || i > .78) && (r = a(e.round, !e.open.target || n >= .78 ? t : o(.78)) || r), (e.open.target || i < .44) && (r = a(e.trigger, e.open.target || n <= .44 ? t : o(.44)) || r), r;
}
var Ke = (e, t, n) => e + (t - e) * n, qe = (e) => Math.min(1, Math.max(0, e));
function Je(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.side === "top" || t.side === "bottom", o = r.x + r.width / 2, s = r.y + r.height / 2, c = n.x + n.width / 2 - o, l = n.y + n.height / 2 - s, u = Math.max(0, e.open.value), d = i ? 0 : 18 / 56 * Math.min(r.width, r.height), f = Ke(d, n.width, u), p = f * Ke(1, n.height / Math.max(1, n.width), u), m = i ? 0 : .25 * e.travel.value, h = qe(u / .25), g = i ? 0 : e.kick.value * (1 - qe(-e.open.velocity) * (1 - h * h * (3 - 2 * h))), _ = o + c * (u + m * (1 - u) + (a ? 0 : g)) - f / 2, v = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, y = n.y + v * n.height, b = Ke(s + (v - .5) * d + l * m, y, u) + l * g - v * p, x = t.pressed, S = Math.max(0, e.trigger.value), C = S * (x && r.width ? x.width / r.width : 1), w = S * (x && r.height ? x.height / r.height : 1), T = r.width * C, E = r.height * w, D = Math.max(0, Math.min(f, p) / 2), O = c * m + (x ? x.x + (x.width - r.width) / 2 : 0) * S, k = l * m + (x ? x.y + (x.height - r.height) / 2 : 0) * S;
	if (!i && C > 0) {
		let t = _ + f / 2, n = b + D + (p - 2 * D) * v, r = t - o - O, i = n - s - k, a = qe(1 - .86 * (D + Math.min(T, E) / 2) / Math.max(1, Math.hypot(r, i))) * qe(Math.abs(e.open.velocity) / 3);
		O += r * a, k += i * a;
	}
	let A = t.listbox ? qe((u - .62) / .32) : 0, j = 1 - A * A * (3 - 2 * A);
	return {
		panel: {
			x: _,
			y: b,
			width: f,
			height: p
		},
		corner: Ke(Math.min(D, t.radius), D, qe(e.round.value)),
		button: {
			x: o + O - T / 2,
			y: s + k - E / 2,
			width: T,
			height: E
		},
		buttonScale: C,
		buttonScaleY: w,
		tx: O,
		ty: k,
		merge: i ? 0 : Math.min(r.width, r.height) * .43 * qe(u / .125),
		grown: u,
		iconAlpha: i ? 1 - qe(u) : qe(e.trigger.value),
		contentAlpha: qe(e.label.value),
		contentScale: Ke(1, e.scale.value, j),
		blur: 3.4 * (1 - qe(e.label.value)),
		shift: {
			x: (_ + f / 2 - n.x - n.width / 2) * j,
			y: (b + v * p - y) * j
		},
		anchorRest: `50% ${v * 100}%`
	};
}
function Ye(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function Xe(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
//#endregion
//#region vendor/moerat/src/react/panel-morph.ts
var Ze = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function Qe(e, t, n, r = 1, i = null) {
	let a = Math.min(t, e.width / 2, e.height / 2);
	return {
		role: "body",
		rect: e,
		radii: [
			a,
			a,
			a,
			a
		],
		lift: 0,
		magnify: 1,
		alpha: r,
		merge: n,
		tint: i,
		light: 0
	};
}
function $e(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function et(e, t, n) {
	if (!e) return;
	let r = getComputedStyle(n);
	e.style.left = `${t.x}px`, e.style.top = `${t.y}px`, e.style.minWidth = e.style.minHeight = "0", e.style.width = `${t.width}px`, e.style.height = `${t.height}px`, e.style.padding = r.padding, e.style.borderRadius = r.borderRadius, e.style.color = r.color, e.style.font = r.font, e.style.letterSpacing = r.letterSpacing, e.style.justifyContent = r.justifyContent, e.style.gap = r.gap, e.style.textAlign = r.textAlign;
	for (let t of [
		"data-lg-select-trigger",
		"data-placeholder",
		"data-invalid"
	]) n.hasAttribute(t) ? e.setAttribute(t, "") : e.removeAttribute(t);
	let i = n.getAttribute("data-size");
	i === null ? e.removeAttribute("data-size") : e.setAttribute("data-size", i);
}
function tt({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, listbox: d = !1, popupTint: f, immediate: p = !1, onClosed: m }) {
	let h = p || te() || !!s?.error;
	We(e, t, h);
	let g = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && g) {
		let e = _.button, t = _.panel, n = N.get(r), i = n ? Math.max(-n.x, -n.y, n.x + n.width - e.width, n.y + n.height - e.height) : 0;
		c.update({ overhang: Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - t.width, e.y + e.height - t.height) + Math.min(e.width, e.height) * .43 + Math.max(8, i)) }), r.setAttribute("data-lg-hidden", "");
	}
	g && et(o.current, _.button, r);
	let v = () => {
		let s = n.current;
		if (!s) return;
		let p = Je(e, {
			...s,
			pressed: g ? N.get(r) : void 0,
			seedless: !g,
			listbox: d,
			radius: l
		}), m = p.panel, h = !f?.current && r.hasAttribute("data-invalid") ? Ze : null, _ = [Qe(m, p.corner, p.merge, g ? 1 : Math.min(1, p.grown / .35))];
		g && p.buttonScale > .01 && _.push(Qe(p.button, Infinity, p.merge, 1, h)), c?.setShapes(_, "morph");
		let { width: v, height: y } = s.panel;
		i.style.clipPath = p.grown >= .998 && t ? "" : `inset(${m.y}px ${v - m.x - m.width}px ${y - m.y - m.height}px ${m.x}px round ${p.corner}px)`;
		let b = Math.abs(p.contentScale - 1) < 5e-4 && Math.abs(p.shift.x) < .05 && Math.abs(p.shift.y) < .05;
		if (a.style.transformOrigin = b ? "" : p.anchorRest, a.style.transform = b ? "" : `translate3d(${p.shift.x}px,${p.shift.y}px,0) scale(${p.contentScale})`, a.style.opacity = p.contentAlpha >= .999 ? "" : String(p.contentAlpha), Xe(a, t ? Ye(p.blur, p.contentAlpha) : ""), !u) return;
		let x = g && p.buttonScale > .01 ? `translate3d(${p.tx}px,${p.ty}px,0) scale(${p.buttonScale},${p.buttonScaleY})` : "", S = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), C = o.current;
		if (C && g) {
			if (C.style.opacity = p.buttonScale > .01 ? S : "0", C.style.transform = x || "scale(0)", C.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				C.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		x && r.style.setProperty("--lg-menu-icon-transform", x), r.style.setProperty("--lg-menu-icon", S);
	}, y = () => {
		if (t) {
			c?.setShapes([], "morph");
			return;
		}
		$e(r), m();
	};
	if (v(), h) {
		y();
		return;
	}
	let b = performance.now();
	return pe(s, (n) => {
		let r = Math.max(0, (n - b) / 1e3);
		b = Math.max(n, b);
		let i = Ge(e, r);
		return v(), !i || !t && e.open.value <= .006 && (!g || Math.abs(1 - e.trigger.value) < .012) ? (y(), !1) : !0;
	}, !i.hasAttribute("data-lg-ignore"));
}
//#endregion
//#region vendor/moerat/src/react/callout.tsx
var nt = 10;
function rt(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - nt / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: nt,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: nt,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: nt
	} : {
		x: -11,
		y: l,
		width: 12,
		height: nt
	};
}
function it({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = at({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ E("div", {
		...c,
		ref: l,
		children: /* @__PURE__ */ E(j, {
			value: u,
			children: s
		})
	});
}
function at({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o }) {
	let { ref: s, element: c, surface: l } = ie({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), u = G(s, o), d = z();
	return P(() => d?.requestFrame(), [d, e]), J(e ? l : null, "callout", (n, r, i) => {
		let { width: a, height: o } = i.size, s = {
			role: "body",
			rect: {
				x: 0,
				y: 0,
				width: a,
				height: o
			},
			radii: i.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 18,
			tint: null,
			light: 0
		};
		if (!e?.isConnected || !c) return {
			shapes: [s],
			moving: !1
		};
		let l = ue(e, c), u = N.get(e), d = rt(i.size, t, u ? {
			...u,
			x: l.x + u.x,
			y: l.y + u.y
		} : l);
		return d ? {
			shapes: [s, {
				...s,
				rect: d,
				radii: [
					5,
					5,
					5,
					5
				]
			}],
			moving: !1
		} : {
			shapes: [s],
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: u,
		surface: l
	};
}
//#endregion
//#region vendor/moerat/src/react/dialog.tsx
var ot = {
	dampingRatio: .72,
	response: .34
}, st = {
	dampingRatio: .96,
	response: .19
}, ct = {
	dampingRatio: .82,
	response: .32
}, lt = {
	dampingRatio: .96,
	response: .19
}, ut = {
	dampingRatio: 1,
	response: .16
}, dt = {
	dampingRatio: 1,
	response: .135
}, ft = {
	dampingRatio: 1,
	response: .22
}, pt = {
	dampingRatio: 1,
	response: .15
}, mt = .88, ht = .91, gt = 8, _t = 4;
function vt(e = gt) {
	return {
		scale: i(mt),
		shift: i(e),
		alpha: i(0),
		scrim: i(0)
	};
}
function yt(e, t, r, i = _t) {
	n(e.scale, t ? 1 : ht, t ? ot : st), n(e.shift, t ? 0 : i, t ? ct : lt), n(e.alpha, +!!t, t ? ut : dt), n(e.scrim, +!!t, t ? ft : pt), r && (l(e.scale, e.scale.target), l(e.shift, e.shift.target), l(e.alpha, e.alpha.target), l(e.scrim, e.scrim.target));
}
function bt(e, t) {
	let n = a(e.scale, t);
	return n = a(e.shift, t) || n, n = a(e.alpha, t) || n, n = a(e.scrim, t) || n, n;
}
var xt = (e) => Math.min(1, Math.max(0, e));
function St(e, t, n) {
	let r = Math.min(t, e.width / 2, e.height / 2);
	return {
		role: "body",
		rect: e,
		radii: [
			r,
			r,
			r,
			r
		],
		lift: 0,
		magnify: 1,
		alpha: n,
		merge: 0,
		tint: null,
		light: 0
	};
}
var Ct = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function wt(e) {
	return [...e.querySelectorAll(Ct)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var Tt = (e) => e.props, Et = (e) => e && h(e) ? Tt(e).ref : void 0, Dt = (e) => e, Ot = p(null), kt = (e) => {
	let t = _(Ot);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function At({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: a }) {
	let [o, s] = ae(e, t, n), c = y(), l = C(null), [u, d] = w(null), [f, p] = w(0), [m, h] = w(0), _ = g(() => (p((e) => e + 1), () => p((e) => Math.max(0, e - 1))), []), v = g(() => (h((e) => e + 1), () => h((e) => Math.max(0, e - 1))), []);
	return /* @__PURE__ */ E(Ot, {
		value: S(() => ({
			open: o,
			setOpen: s,
			role: r,
			dismissible: i,
			popupId: `${c}-dialog`,
			titleId: `${c}-title`,
			descriptionId: `${c}-desc`,
			hasTitle: f > 0,
			hasDescription: m > 0,
			registerTitle: _,
			registerDescription: v,
			trigger: l,
			faceHost: u,
			setFaceHost: d
		}), [
			o,
			s,
			r,
			i,
			c,
			f,
			m,
			_,
			v,
			u
		]),
		children: a
	});
}
function jt({ render: e, ref: t, onClick: n, ...r }) {
	let i = kt("GlassDialogTrigger"), a = G(i.trigger, t, Et(e)), o = {
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || i.setOpen(!i.open);
		}, n)
	};
	if (e && h(e)) {
		let { children: t, ...n } = r;
		return f(Dt(e), {
			...Ce(Tt(e), {
				...n,
				...o
			}),
			ref: a
		}, t ?? Tt(e).children);
	}
	return /* @__PURE__ */ D(be, {
		...r,
		...o,
		ref: a,
		specular: !1,
		"data-lg-face-proxied": i.faceHost ? "" : void 0,
		children: [r.children, i.faceHost && O(r.children, i.faceHost)]
	});
}
function Mt({ container: e, ...t }) {
	let n = _(k), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? O(/* @__PURE__ */ E(M, {
		value: null,
		children: /* @__PURE__ */ E(Nt, { ...t })
	}), r) : null;
}
function Nt({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: s = !0, contained: c = !1, autoFocus: l = !0, style: u, children: d, onKeyDown: f, ref: p, ...m }) {
	let h = kt("GlassDialogPopup"), g = z(), [_, y] = w(h.open), b = C(null), x = C(null), S = C(null), T = C(null), O = C(null), k = C(!1);
	h.open && !_ && y(!0);
	let { ref: A, surface: M } = ie({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		appearance: n,
		adaptive: r,
		radius: i,
		overhang: 28,
		labelsInGlass: !1
	}), N = G(b, A, p);
	if (P(() => {
		if (!_) return;
		let e = b.current, t = x.current;
		if (!e || !t) return;
		let n = h.open, r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = T.current ??= vt(o), c = te(), l = !!(M && g && !g.error);
		yt(s, n, c, o);
		let u = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = xt(s.alpha.value), u = xt(s.scrim.value), d = n ? 3.2 * (1 - c) : 0;
			S.current && (S.current.style.opacity = String(u));
			let f = n && Math.abs(a - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) M?.setShapes([], "dialog");
				else {
					let t = M?.size.width || e.offsetWidth, n = M?.size.height || e.offsetHeight, r = t * a, s = n * a, l = (t - r) / 2, u = (n - s) / 2 + o;
					M?.setShapes([St({
						x: l,
						y: u,
						width: r,
						height: s
					}, i * a, c)], "dialog");
				}
				e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, t.style.opacity = c >= .998 ? "" : String(c), Xe(t, Ye(d, c));
			} else e.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, e.style.opacity = c >= .998 ? "" : String(c), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), Xe(t, Ye(d, c));
		}, d = () => {
			if (n) {
				l && M?.setShapes([], "dialog"), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), S.current && (S.current.style.opacity = "1");
				return;
			}
			T.current = null, y(!1);
		};
		if (u(), c) {
			d();
			return;
		}
		let f = performance.now();
		return pe(g, (e) => {
			let t = Math.max(0, (e - f) / 1e3);
			f = Math.max(e, f);
			let r = bt(s, t);
			return u(), !r || !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (d(), !1) : !0;
		}, r);
	}, [
		h.open,
		_,
		g,
		M,
		i,
		a
	]), v(() => {
		if (h.open && !k.current) {
			k.current = !0;
			let e = document.activeElement;
			if (O.current = e instanceof HTMLElement ? e : null, l && b.current) {
				let e = b.current;
				(e.querySelector("[autofocus]") ?? wt(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!h.open && k.current) {
			k.current = !1;
			let e = b.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((h.trigger.current?.isConnected ? h.trigger.current : null) ?? (O.current?.isConnected ? O.current : null))?.focus({ preventScroll: !0 }), O.current = null;
		}
	}, [
		h.open,
		h.trigger,
		l
	]), v(() => {
		if (!h.open || !h.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), h.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [h]), !_) return null;
	let ee = (e) => {
		let t = b.current;
		if (!(e.defaultPrevented || !t) && e.key === "Tab") {
			let n = wt(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? (document.activeElement === r || !t.contains(document.activeElement)) && (e.preventDefault(), i.focus({ preventScroll: !0 })) : (document.activeElement === i || !t.contains(document.activeElement)) && (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ D("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": c ? "" : void 0,
		style: { pointerEvents: h.open ? void 0 : "none" },
		children: [/* @__PURE__ */ E("div", {
			ref: S,
			"data-lg-dialog-backdrop": "",
			"data-dim": s ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				h.open && h.dismissible && e.target === e.currentTarget && h.setOpen(!1);
			}
		}), /* @__PURE__ */ E("div", {
			...m,
			ref: N,
			id: h.popupId,
			role: h.role,
			"aria-modal": "true",
			"aria-labelledby": m["aria-label"] ? void 0 : m["aria-labelledby"] ?? (h.hasTitle ? h.titleId : void 0),
			"aria-describedby": m["aria-describedby"] ?? (h.hasDescription ? h.descriptionId : void 0),
			inert: !h.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: o,
				borderRadius: i,
				"--lg-dialog-radius": `${i}px`,
				...u
			},
			onKeyDown: Q(ee, f),
			children: /* @__PURE__ */ E(j, {
				value: M,
				children: /* @__PURE__ */ E("div", {
					ref: x,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: d
				})
			})
		})]
	});
}
function Pt({ id: e, children: t, ...n }) {
	let r = kt("GlassDialogTitle"), i = r.registerTitle;
	return P(() => i(), [i]), /* @__PURE__ */ E("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function Ft({ id: e, ...t }) {
	let n = kt("GlassDialogDescription"), r = n.registerDescription;
	return P(() => r(), [r]), /* @__PURE__ */ E("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function It({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ E("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function Lt({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = kt("GlassDialogAction");
	return /* @__PURE__ */ E(xe, {
		...o,
		type: r,
		"data-lg-dialog-action": e,
		style: n ? {
			"--lg-dialog-action-bg": n,
			...a
		} : a,
		onClick: (e) => {
			i?.(e), t && !e.defaultPrevented && s.setOpen(!1);
		}
	});
}
function Rt({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ E(Lt, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
//#endregion
//#region vendor/moerat/src/react/menu.tsx
var zt = {
	dampingRatio: .75,
	response: .35
}, Bt = {
	dampingRatio: .8,
	response: .49
}, Vt = .4, Ht = p(null), Ut = p(null), Wt = (e) => {
	let t = _(Ht);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function Gt({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, a] = ae(e, t, n), o = C(null), [s, c] = w(null), [l, u] = w(null), d = C(null), f = y(), p = g((e, t, n) => {
		e ? (d.current = t === "trigger" ? null : t ?? "panel", c(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && o.current?.focus({ preventScroll: !0 }), a(e);
	}, [a]);
	return /* @__PURE__ */ E(Ht, {
		value: S(() => ({
			open: i,
			setOpen: p,
			closeAll: () => p(!1, "trigger"),
			sub: !1,
			rootId: f,
			instant: !1,
			triggerId: `${f}-trigger`,
			popupId: `${f}-popup`,
			trigger: o,
			point: s,
			focusOnOpen: d,
			faceHost: l,
			setFaceHost: u
		}), [
			i,
			p,
			f,
			s,
			l
		]),
		children: r
	});
}
var Kt = Gt;
function qt({ ref: e, onClick: t, onKeyDown: n, render: r, ...i }) {
	let a = Wt("GlassMenuTrigger"), o = G(a.trigger, e, Qt(r)), s = {
		id: a.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": a.open,
		"aria-controls": a.open ? a.popupId : void 0,
		"data-lg-menu-open": a.open ? "" : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || a.setOpen(!a.open, e.detail === 0 ? "first" : "panel");
		}, t),
		onKeyDown: Q((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), a.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, n)
	};
	if (r && h(r)) {
		let { children: e, ...t } = i;
		return f($t(r), {
			...Ce(Zt(r), {
				...t,
				...s
			}),
			ref: o
		}, e ?? Zt(r).children);
	}
	let c = /* @__PURE__ */ E("span", {
		"data-lg-menu-face": "",
		children: i.children
	});
	return /* @__PURE__ */ D(be, {
		...i,
		...s,
		ref: o,
		specular: !1,
		"data-lg-face-proxied": a.faceHost ? "" : void 0,
		children: [c, a.faceHost && O(c, a.faceHost)]
	});
}
var Jt = 500, Yt = 10;
function Xt({ render: e, disabled: t = !1, ignore: n, ref: r, children: i, onContextMenu: a, onKeyDown: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, ...d }) {
	let p = Wt("GlassContextMenuTrigger"), m = G(p.trigger, r, Qt(e)), g = C(null), _ = () => {
		g.current && window.clearTimeout(g.current.timer), g.current = null;
	};
	v(() => () => {
		g.current && window.clearTimeout(g.current.timer);
	}, []);
	let y = (e, t, n) => p.setOpen(!0, n, {
		x: e,
		y: t
	}), b = (e) => {
		let r = e.target instanceof Element ? e.target : null;
		return !t && !e.defaultPrevented && !!r && e.currentTarget.contains(r) && !(n && r.closest(n)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, x = {
		id: p.triggerId,
		tabIndex: d.tabIndex ?? (t ? void 0 : 0),
		"aria-haspopup": t ? void 0 : "menu",
		"aria-controls": p.open ? p.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": p.open ? "" : void 0,
		onContextMenu: Q((e) => {
			b(e) && (e.preventDefault(), _(), y(e.clientX, e.clientY, "panel"));
		}, a),
		onKeyDown: Q((e) => {
			if (!t && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				y(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, o),
		onPointerDown: Q((e) => {
			if (e.pointerType !== "touch" || !b(e)) return;
			_();
			let { clientX: t, clientY: n } = e;
			g.current = {
				x: t,
				y: n,
				timer: window.setTimeout(() => y(t, n, "panel"), Jt)
			};
		}, s),
		onPointerMove: Q((e) => {
			let t = g.current;
			t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Yt && _();
		}, c),
		onPointerUp: Q(_, l),
		onPointerCancel: Q(_, u)
	};
	return e && h(e) ? f($t(e), {
		...Ce(Zt(e), {
			...d,
			...x
		}),
		ref: m
	}, i ?? Zt(e).children) : /* @__PURE__ */ E("div", {
		...d,
		...x,
		ref: m,
		children: i
	});
}
var Zt = (e) => e.props, Qt = (e) => e && h(e) ? Zt(e).ref : void 0, $t = (e) => e, en = "[data-lg-menu-item]:not([aria-disabled=true])", tn = 150, nn = 600, rn = 8, an = () => document.documentElement.clientHeight || window.innerHeight;
function on(e, t, n) {
	let r = n.left >= e.x - 4 ? n.left : n.right <= e.x + 4 ? n.right : null;
	if (r === null || (r > e.x ? t.x - e.x : e.x - t.x) <= 0) return !1;
	let i = {
		x: r,
		y: n.top - 8
	}, a = {
		x: r,
		y: n.bottom + 8
	}, o = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), s = o(e, i, t), c = o(i, a, t), l = o(a, e, t);
	return !((s < 0 || c < 0 || l < 0) && (s > 0 || c > 0 || l > 0));
}
var sn = 6;
function cn(e, t, n, r, i, a, o) {
	let s = document.documentElement.clientWidth || window.innerWidth, c = an(), l = rn, u = n === "top" || n === "bottom", d = u ? e.y : e.x, f = u ? e.height : e.width, p = u ? c : s, m = u ? t.height : t.width, h = o === "over" ? d + i : d + f + i, g = o === "over" ? d + f - i : d - i, _ = p - l - h, v = g - l, y = n === "bottom" || n === "right", b = y;
	y && m > _ && v > _ && (b = !1), !y && m > v && _ > v && (b = !0);
	let x = Math.max(0, Math.min(m, p - 2 * l)), S = b ? h : g - x;
	S = Math.min(Math.max(S, l), p - l - x);
	let C = u ? e.x : e.y, w = u ? e.width : e.height, T = u ? s : c, E = u ? t.width : Math.min(t.height, T - 2 * l), D = r === "start" ? C + a : r === "end" ? C + w - E - a : C + (w - E) / 2;
	D = Math.min(Math.max(D, l), T - l - E);
	let O = u ? b ? "bottom" : "top" : b ? "right" : "left";
	return u ? {
		left: D,
		top: S,
		side: O,
		maxHeight: x
	} : {
		left: S,
		top: D,
		side: O,
		maxHeight: E
	};
}
function ln(e) {
	return /* @__PURE__ */ E(un, { ...e });
}
function un(e) {
	let t = Wt("GlassMenuPopup"), n = _(k);
	if (t.sub && !t.stacked) return /* @__PURE__ */ E(dn, { ...e });
	let { container: r, ...i } = e, a = r ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return a ? O(/* @__PURE__ */ E(M, {
		value: null,
		children: /* @__PURE__ */ E(dn, { ...i })
	}), a) : null;
}
function dn({ side: e = "bottom", align: t = "start", offset: r = 0, alignOffset: o = 0, material: s, tint: c, appearance: u, radius: d = 32, maxHeight: f = 532, width: p, style: m, children: h, onKeyDown: y, onPointerMove: b, onPointerLeave: x, ref: O, role: k = "menu", alignItem: M = !1, keepTrigger: N = !1, ...ee }) {
	let F = Wt("GlassMenuPopup"), I = z(), L = C(null), [R, ne] = w(F.open), [re, B] = w(null), V = C(F.open);
	P(() => {
		V.current = F.open;
	}, [F.open]);
	let H = C(null), U = C(null), W = C(void 0), K = C({
		text: "",
		at: 0
	});
	v(() => () => clearTimeout(W.current), []);
	let [ae, q] = w({
		open: null,
		swapped: !1,
		stacked: !1
	}), J = ae.open, Y = g((e, t = !1) => q((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), oe = S(() => ({
		openSub: F.open ? J : null,
		swapped: ae.swapped,
		closing: !F.open,
		setOpenSub: Y
	}), [
		J,
		ae.swapped,
		Y,
		F.open
	]), se = (e) => [...e.querySelectorAll(en)].filter((t) => t.closest("[data-lg-menu-popup]") === e), ce = C(i());
	F.open && !R && ne(!0);
	let X = C(null), Z = C(null), le = C(null), [ue, de] = w({
		up: !1,
		down: !1
	}), fe = g(() => {
		let e = X.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		de((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), me = F.setFaceHost, he = g((e) => {
		le.current = e, me(e);
	}, [me]), ge = C(null), _e = C(null), ve = C(null), ye = C(!1), { ref: $, surface: be } = ie({
		body: !0,
		floating: !0,
		liftable: !F.sub,
		shadowLift: 1,
		material: s,
		tint: c,
		appearance: u,
		specular: !1,
		radius: d,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), xe = G(L, $, O), Se = g(() => {
		let n = L.current, i = X.current;
		if (!n || !i) return;
		let a = F.trigger.current, s = F.sub ? null : F.point, c = null;
		if (s) c = {
			x: s.x,
			y: s.y,
			width: 0,
			height: 0
		};
		else if (a) {
			let e = a.getBoundingClientRect();
			c = {
				x: e.left,
				y: e.top,
				width: e.width,
				height: e.height
			};
		}
		if (!c) return;
		let l = F.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (l && a) {
			let e = a.closest("[data-lg-menu-content]"), t = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: t - 10
			}, n.style.width = `${c.width}px`;
		}
		n.style.setProperty("--lg-anchor-width", `${c.width}px`);
		let u = {
			width: n.offsetWidth,
			height: Math.min(f, i.scrollHeight)
		}, d = getComputedStyle(n).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = cn(c, u, l ? "bottom" : e, s || l ? "start" : d, s || l ? 0 : r, l ? 0 : F.sub ? o - sn : o, F.sub && !l || N ? "beside" : "over");
		F.sub && (n.style.transformOrigin = p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), h = p.top;
		if (l) h = Math.min(Math.max(rn, c.y), an() - rn - p.maxHeight);
		else if (M && !F.sub && !s && !N) {
			let e = i.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? i.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ye.current && i.scrollHeight > p.maxHeight && (ye.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t;
				h = Math.min(Math.max(rn, n), an() - rn - p.maxHeight);
			}
		}
		let g = Math.round(h);
		n.style.left = `${m}px`, n.style.top = `${g}px`, n.style.maxHeight = `${Math.floor(p.maxHeight)}px`, n.dataset.side = p.side;
		let _ = {
			x: 0,
			y: 0,
			width: u.width,
			height: Math.floor(p.maxHeight)
		}, v = {
			...c,
			x: c.x - m,
			y: c.y - g
		};
		if (N) {
			let e = Math.min(_.width, Math.max(0, v.x + v.width / 2)), t = Math.min(_.height, Math.max(0, v.y + v.height / 2));
			v = p.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : p.side === "top" ? {
				x: e,
				y: _.height,
				width: 0,
				height: 0
			} : p.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: _.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		ge.current = {
			panel: _,
			button: v,
			side: p.side
		}, !F.sub && !s && !N && a && et(le.current, ge.current.button, a), fe();
	}, [
		F.sub,
		F.stacked,
		F.trigger,
		F.point,
		e,
		t,
		r,
		o,
		f,
		M,
		N,
		fe
	]), Ce = _(A);
	P(() => {
		let e = L.current;
		if (!(!R || !Ce || !e || F.point)) return Ce.add(e), () => {
			Ce.delete(e);
		};
	}, [
		R,
		Ce,
		F.point
	]), P(() => {
		if (!R) return;
		Se();
		let e = 0, t = (t) => {
			t?.target === X.current || e || (e = requestAnimationFrame(() => {
				e = 0, Se();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (X.current && n.observe(X.current), F.trigger.current && n.observe(F.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		R,
		Se,
		F.trigger
	]);
	let we = C(c);
	P(() => {
		we.current = c;
	}, [c]), P(() => {
		if (F.sub || !R) return;
		let e = L.current, t = Z.current, n = X.current, r = F.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = F.open, a = F.point;
		return i && a !== ve.current && (_e.current = null, B(null), Y(null)), ve.current = a, tt({
			state: _e.current ??= Ue(),
			opening: i,
			geometry: ge,
			trigger: r,
			mask: t,
			inner: n,
			proxy: le,
			scene: I,
			surface: be,
			radius: d,
			replace: !a && !N,
			listbox: k === "listbox",
			popupTint: we,
			onClosed() {
				_e.current = null, ne(!1);
			}
		});
	}, [
		F.open,
		F.sub,
		F.trigger,
		F.point,
		R,
		I,
		d,
		be,
		Se,
		k,
		Y,
		N
	]), P(() => {
		if (F.sub) return;
		let e = F.trigger.current;
		return () => {
			e && $e(e);
		};
	}, [
		F.sub,
		F.trigger,
		R
	]), P(() => {
		if (!F.sub || !R) return;
		let e = L.current;
		if (!e) return;
		let t = +!!F.open, r = F.stacked ? {
			dampingRatio: .86,
			response: F.open ? .4 : .25
		} : F.open ? zt : Bt, i = ce.current, o = F.stacked ? F.trigger.current?.closest("[data-lg-menu-popup]") : null, s = o?.querySelector(":scope > [data-lg-menu-clip]");
		if (F.dismissing && o && s && !te() && !I?.error) {
			let t = Math.max(0, Math.min(1, i.value)), n = e.animate([{
				opacity: Math.min(1, t * 4),
				transform: "scale(1)",
				transformOrigin: "50% 30%"
			}, {
				opacity: 0,
				transform: "translateY(-10px) scale(.84)",
				transformOrigin: "50% 30%"
			}], {
				duration: 84,
				easing: "cubic-bezier(.22,.62,.34,1)",
				fill: "forwards"
			}), r = s.animate([{ opacity: 1 - t * .5 }, { opacity: 0 }], {
				duration: 84,
				fill: "forwards"
			}), a = o.animate([{ scale: String(1 - t * .03125) }, { scale: "1" }], { duration: 84 });
			return n.onfinish = () => {
				l(i, 0), ne(!1);
			}, () => {
				n.cancel(), r.cancel(), a.cancel();
			};
		}
		let c = () => {
			o && (o.style.scale = ""), s && (s.style.opacity = "");
		}, u = performance.now(), f = () => {
			let t = i.value, n = ge.current;
			if (F.stacked && n && Z.current) {
				o && (o.style.scale = String(1 - .03125 * t)), s && (s.style.opacity = String(1 - .5 * t));
				let { width: r, height: i } = n.panel, a = Math.min(64, i), c = a + (i - a) * t, l = (1 - t) * sn, u = {
					x: l,
					y: 0,
					width: r - 2 * l,
					height: c
				};
				be?.setShapes([Qe(u, d, 0, Math.min(1, t * 2.5))], "stack"), Z.current.style.clipPath = t >= 1 ? "" : `inset(0 ${l}px ${i - c}px round ${d}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let r = Vt + (1 - Vt) * t;
			e.style.scale = Math.abs(r - 1) < .001 ? "" : `${r}`, e.style.opacity = t >= 1 ? "" : `${Math.min(1, Math.max(0, t * 2.2))}`, e.style.setProperty("--lg-menu-content", `${Math.min(1, Math.max(0, (t - .45) / .45))}`);
		};
		if (te() || F.instant || I?.error) {
			l(i, t), f(), c(), F.open && F.stacked && be?.setShapes([], "stack"), F.open || ne(!1);
			return;
		}
		n(i, t, r);
		let p = (e) => {
			let t = a(i, Math.max(0, (e - u) / 1e3));
			return u = Math.max(u, e), f(), t ? !0 : (c(), F.open && F.stacked && be?.setShapes([], "stack"), F.open || ne(!1), !1);
		};
		f();
		let m = pe(I, p, !0);
		return () => {
			m(), c();
		};
	}, [
		F.open,
		F.instant,
		F.dismissing,
		F.sub,
		F.stacked,
		F.trigger,
		R,
		I,
		be,
		d
	]);
	let Te = F.open && ae.stacked, Ee = g((e) => {
		if (!e) return;
		L.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = X.current;
		if (t) {
			let n = e.offsetTop - sn, r = e.offsetTop + e.offsetHeight + sn;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		B(e);
	}, []);
	if (v(() => {
		if (!F.open) return;
		let e = L.current;
		if (!e) return;
		let t = () => se(e), n = F.focusOnOpen.current;
		if (F.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? Ee(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		F.open,
		F.focusOnOpen,
		Ee
	]), v(() => {
		if (!F.open || F.sub && !F.stacked) return;
		let e = L.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			if (r?.dataset.lgMenuTree === F.rootId) {
				F.stacked && r.contains(F.trigger.current) && F.setOpen(!1, "trigger");
				return;
			}
			F.sub || F.point === null && F.trigger.current?.contains(n) || F.setOpen(!1);
		}, n = () => {
			!F.sub && !document.hasFocus() && F.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [F]), v(() => {
		F.open || (ye.current = !1, clearTimeout(W.current), W.current = void 0, H.current = null, U.current = null, K.current = {
			text: "",
			at: 0
		}, B(null), Y(null));
	}, [F.open, Y]), !R) return null;
	let De = (e) => {
		let t = L.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = se(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			Ee(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
			return;
		}
		switch (e.key) {
			case "ArrowDown":
				i = r < 0 ? 0 : r + 1;
				break;
			case "ArrowUp":
				i = r < 0 ? n.length - 1 : r - 1;
				break;
			case "Home":
				i = 0;
				break;
			case "End":
				i = n.length - 1;
				break;
			case "Escape":
				e.preventDefault(), e.stopPropagation(), F.setOpen(!1, "trigger");
				return;
			case "ArrowLeft":
			case "ArrowRight":
				if (!F.sub || e.key === "ArrowRight" !== a) return;
				e.preventDefault(), F.setOpen(!1, "trigger");
				return;
			case "Tab":
				F.closeAll();
				return;
			default: {
				if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
				let t = performance.now(), i = K.current, a = e.key.toLocaleLowerCase();
				if (i.text = t - i.at > nn || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
				let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
				c && (e.preventDefault(), Ee(c));
				return;
			}
		}
		e.preventDefault(), Ee(n[(i + n.length) % n.length]);
	};
	return /* @__PURE__ */ E("div", {
		...ee,
		ref: xe,
		id: F.popupId,
		role: k,
		"aria-labelledby": ee["aria-label"] ? void 0 : ee["aria-labelledby"] ?? F.triggerId,
		inert: !F.open,
		"data-lg-menu-tree": F.rootId,
		"data-lg-menu-covered": Te ? "" : void 0,
		"data-lg-menu-stacked": F.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": e,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: F.open ? void 0 : "none",
			transformOrigin: F.sub ? void 0 : t === "end" ? "100% 0%" : t === "center" ? "50% 0%" : "0% 0%",
			width: p,
			borderRadius: d,
			"--lg-menu-radius": `${d}px`,
			...m
		},
		onKeyDown: Q(De, y),
		onPointerMove: Q((e) => {
			if (!F.open || Te || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = U.current;
			U.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(W.current), W.current = void 0, H.current = null;
				return;
			}
			let i = r?.closest(en) ?? null;
			if (!i && !J && B(null), !i || i === re) {
				i === re && (clearTimeout(W.current), W.current = void 0, H.current = null);
				return;
			}
			if (H.current === i) return;
			let a = () => {
				if (W.current = void 0, H.current = null, !V.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), B(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== J && Y(e);
			};
			clearTimeout(W.current), W.current = void 0, H.current = null;
			let o = J !== null && i.dataset.lgSubmenu !== J ? L.current?.querySelector(`[data-lg-menu-submenu]:has(> [data-lg-submenu="${J}"]) > [data-lg-menu-popup]`) : null;
			o && n && on(n, t, o.getBoundingClientRect()) ? (H.current = i, W.current = window.setTimeout(a, tn)) : a();
		}, b),
		onPointerLeave: Q(() => {
			clearTimeout(W.current), W.current = void 0, H.current = null, !(J !== null || !F.open || L.current?.matches(":focus-within") === !1) && (B(null), L.current?.focus({ preventScroll: !0 }));
		}, x),
		children: /* @__PURE__ */ E(j, {
			value: be,
			children: /* @__PURE__ */ D(Ut, {
				value: oe,
				children: [!F.sub && !F.point && !N && !!(I && !I.error) && /* @__PURE__ */ E("div", {
					ref: he,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ D("div", {
					ref: Z,
					inert: Te,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						ue.up && /* @__PURE__ */ E("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ E("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ E("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ D("div", {
							ref: X,
							"data-lg-menu-content": "",
							"data-scroll-top": ue.up ? "" : void 0,
							"data-scroll-bottom": ue.down ? "" : void 0,
							onScroll: fe,
							children: [
								/* @__PURE__ */ E(fn, { target: Te || !F.open ? null : re }),
								F.stacked && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => F.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), F.setOpen(!1, "trigger"));
									},
									children: [F.back, /* @__PURE__ */ E("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ E("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ E(gn, {})] }),
								h
							]
						}),
						ue.down && /* @__PURE__ */ E("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ E("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ E("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function fn({ target: e }) {
	return P(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function pn({ onSelect: e, closeOnSelect: t = !0, disabled: n = !1, icon: r, subtitle: i, destructive: a, detail: o, role: s = "menuitem", checked: c, current: l, tint: u, label: d, render: p, children: m, onClick: g, onKeyDown: _, ref: v, ...y }) {
	let b = Wt("GlassMenuItem"), x = Se(n, "row"), S = C(null), w = G(S, v, Qt(p)), O = () => {
		if (n) return;
		let r = new Event("select", { cancelable: !0 });
		e?.(r), t && !r.defaultPrevented && b.closeAll();
	}, k = {
		role: s,
		tabIndex: -1,
		"aria-checked": s === "menuitem" ? void 0 : c ?? !1,
		"aria-disabled": n || void 0,
		"aria-current": l ? "page" : void 0,
		"data-lg-menu-item": "",
		onPointerDown: (e) => {
			y.onPointerDown?.(e), x(e);
		},
		"data-lg-menu-destructive": a ? "" : void 0,
		"data-lg-menu-current": l ? "" : void 0,
		"data-lg-tint": u ?? void 0,
		"data-lg-label": d ?? (typeof m == "string" ? m : void 0),
		onClick: Q((e) => {
			if (n) {
				e.preventDefault();
				return;
			}
			e.defaultPrevented || O();
		}, n ? void 0 : g),
		onKeyDown: Q((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), S.current?.click());
		}, n ? void 0 : _)
	}, A = /* @__PURE__ */ D(T, { children: [
		r !== void 0 && /* @__PURE__ */ E("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: r
		}),
		/* @__PURE__ */ D("span", {
			"data-lg-menu-label": "",
			children: [m, i != null && /* @__PURE__ */ E("span", {
				"data-lg-menu-subtitle": "",
				children: i
			})]
		}),
		o !== void 0 && /* @__PURE__ */ E("span", {
			"data-lg-menu-detail": "",
			children: o
		}),
		s !== "menuitem" && /* @__PURE__ */ E("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: c && /* @__PURE__ */ E("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (p && h(p)) {
		let e = Ce(Zt(p), {
			...y,
			...k
		});
		return n && (e.onClick = k.onClick, e.onKeyDown = k.onKeyDown), f($t(p), {
			...e,
			ref: w
		}, A);
	}
	return /* @__PURE__ */ E("div", {
		...y,
		...k,
		ref: w,
		children: A
	});
}
function mn(e) {
	return /* @__PURE__ */ E("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function hn(e) {
	return /* @__PURE__ */ E("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function gn(e) {
	return /* @__PURE__ */ E("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function _n({ onOpenChange: e, presentation: t = "stack", children: n, ...r }) {
	let i = Wt("GlassMenuSubmenu"), a = _(Ut), o = y(), s = C(e);
	P(() => {
		s.current = e;
	}, [e]);
	let c = C(null), l = C(null), u = a?.openSub === o, f = t === "stack", p = d.toArray(n).find((e) => h(e) && e.type === vn)?.props, m = C(!1);
	P(() => {
		!u && m.current && (m.current = !1, c.current?.focus({ preventScroll: !0 }));
	}, [u]);
	let b = C(u);
	v(() => {
		b.current !== u && (b.current = u, s.current?.(u));
	}, [u]);
	let x = g((e, t) => {
		e && (l.current = t === "trigger" ? null : t ?? "none"), m.current = !e && t === "trigger", a?.setOpenSub(e ? o : null, e && f);
	}, [
		a,
		o,
		f
	]), w = S(() => ({
		open: u,
		setOpen: x,
		closeAll: i.closeAll,
		sub: !0,
		rootId: i.rootId,
		stacked: f,
		dismissing: a?.closing,
		back: /* @__PURE__ */ D(T, { children: [p?.icon && /* @__PURE__ */ E("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: p.icon
		}), /* @__PURE__ */ E("span", {
			"data-lg-menu-label": "",
			children: p?.children ?? "Back"
		})] }),
		instant: (a?.swapped ?? !1) || (a?.closing ?? !1),
		triggerId: `${o}-trigger`,
		popupId: `${o}-popup`,
		trigger: c,
		point: null,
		focusOnOpen: l,
		faceHost: null,
		setFaceHost: () => {}
	}), [
		u,
		x,
		i.rootId,
		i.closeAll,
		a?.swapped,
		a?.closing,
		o,
		p,
		f
	]);
	return /* @__PURE__ */ E("div", {
		"data-lg-menu-submenu": "",
		...r,
		children: /* @__PURE__ */ E(Ht, {
			value: w,
			children: n
		})
	});
}
function vn({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = Wt("GlassMenuSubmenuTrigger"), m = Se(i, "row"), h = G(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ D("div", {
		role: "menuitem",
		tabIndex: -1,
		"aria-haspopup": "menu",
		"aria-expanded": p.open,
		"aria-controls": p.open ? p.popupId : void 0,
		"aria-disabled": i || void 0,
		id: p.triggerId,
		"data-lg-menu-item": "",
		"data-lg-menu-subtrigger": "",
		"data-lg-menu-destructive": n ? "" : void 0,
		"data-lg-menu-stack": p.stacked ? "" : void 0,
		"data-lg-submenu": g,
		"data-lg-menu-open": p.open ? "" : void 0,
		"data-lg-menu-current": s ? "" : void 0,
		"data-lg-tint": a ?? void 0,
		"data-lg-label": o,
		...f,
		ref: h,
		onPointerDown: (e) => {
			f.onPointerDown?.(e), m(e);
		},
		onClick: Q((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: Q((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ E("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ D("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ E("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ E("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ E("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ E("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function yn({ side: e = "right", offset: t = 10, ...n }) {
	return /* @__PURE__ */ E(ln, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
//#endregion
//#region vendor/moerat/src/react/popover.tsx
var bn = At, xn = jt, Sn = Rt, Cn = Pt;
function wn({ container: e, ...t }) {
	let n = _(k), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? O(/* @__PURE__ */ E(M, {
		value: null,
		children: /* @__PURE__ */ E(Tn, { ...t })
	}), r) : null;
}
function Tn({ side: e = "auto", align: t = "center", offset: r, arrow: o = !0, replaceTrigger: s = !1, radius: c = 24, material: u, tint: d, appearance: f, adaptive: p, width: m = 300, maxHeight: h = Infinity, autoFocus: g = !0, ref: y, style: b, children: x, onPointerDownCapture: S, onFocusCapture: T, onKeyDown: O, ...M }) {
	let N = kt("GlassPopoverPopup"), ee = _(k)?.scene ?? null, { open: F, trigger: I, dismissible: L, setOpen: R } = N, [z, ne] = w(F), [re, B] = w(null), ie = C(null), V = C(null), H = C(null), U = s && !!ee && !ee.error, W = C(null), K = C(null), ae = C(null), q = G(ae, N.setFaceHost), { merged: J, surface: Y } = at({
		pointAt: o && !s ? re : null,
		radius: c,
		material: u,
		tint: d,
		appearance: f,
		adaptive: p,
		ref: G(ie, y)
	}), oe = C({
		x: .16,
		y: .16,
		dx: 0,
		dy: 0
	}), [se] = w(() => /* @__PURE__ */ new Set()), [ce] = w(() => ({
		x: i(),
		y: i()
	})), X = C(/* @__PURE__ */ new WeakSet()), Z = C(!1);
	return F && !z && ne(!0), P(() => {
		if (!z) return;
		let i = I.current, c = ie.current, u = H.current, d = u?.firstElementChild;
		if (!i || !c || !u || !(d instanceof HTMLElement)) return;
		B(i), s && (i.setAttribute("data-lg-hidden", ""), i.setAttribute("data-lg-popover-source", ""));
		let { x: f, y: p } = ce, m = f.value, g = p.value, _ = () => {
			let e = f.value - m, t = p.value - g;
			if (!(!e && !t && c.style.left !== "")) {
				m = f.value, g = p.value, c.style.left = f.value + "px", c.style.top = p.value + "px";
				for (let n of se) n.style.left = parseFloat(n.style.left) + e + "px", n.style.top = parseFloat(n.style.top) + t + "px";
			}
		}, v = !0, y = () => {
			let a = i.getBoundingClientRect();
			if (a.bottom < 0 || a.right < 0 || a.top > window.innerHeight || a.left > window.innerWidth) {
				c.style.visibility = "hidden";
				return;
			}
			c.style.visibility = "";
			let m = document.documentElement.clientHeight || window.innerHeight, g = e === "auto" ? a.top > m - a.bottom ? "top" : "bottom" : e, y = getComputedStyle(c).direction === "rtl" && (g === "top" || g === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, b = r ?? (s ? 0 : o ? 12 : 6), x = Math.min(h, d.offsetHeight), S = {
				width: c.offsetWidth,
				height: x
			}, C = s ? "over" : "beside", w = cn(a, S, g, y, b, 0, C);
			if (!s && (w.side === "left" || w.side === "right") && (w.side === "left" ? a.left : window.innerWidth - a.right) - b - 8 < S.width && (w = cn(a, S, "bottom", y, b, 0, C)), !s && (w.side === "top" || w.side === "bottom")) {
				let e = (w.side === "top" ? a.top : m - a.bottom) - b - 8;
				e < x && (w = cn(a, {
					...S,
					height: Math.max(0, e)
				}, w.side, y, b, 0, C));
			}
			let T = Math.round(w.left), E = Math.round(w.top), D = a.left + a.width / 2 - T, O = a.top + a.height / 2 - E, k = a.width / (S.width || 1), A = a.height / (w.maxHeight || 1);
			oe.current = s ? {
				x: k,
				y: A,
				dx: (D - S.width / 2) * k,
				dy: (O - w.maxHeight / 2) * A
			} : {
				x: .16,
				y: .16,
				dx: 0,
				dy: 0
			}, W.current = {
				panel: {
					x: 0,
					y: 0,
					width: S.width,
					height: w.maxHeight
				},
				button: {
					x: a.left - T,
					y: a.top - E,
					width: a.width,
					height: a.height
				},
				side: w.side
			}, c.style.transformOrigin = `${D}px ${O}px`;
			let j = v && c.style.left !== "" && !te();
			for (let [e, t] of [[f, T], [p, E]]) j ? e.target !== t && n(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !v && e.active ? (e.value += t - e.target, e.target = t) : l(e, t);
			v = !1, _(), c.dataset.side !== w.side && (c.dataset.side = w.side), u.style.maxHeight = w.maxHeight + "px";
		};
		y();
		let b = performance.now(), x = f.active || p.active ? pe(ee, (e) => {
			let t = Math.max(0, e - b) / 1e3;
			return b = Math.max(b, e), a(f, t), a(p, t), _(), f.active || p.active;
		}, !0) : void 0, S = ee?.animate(() => (ee.layoutChanged && y(), !1), { movesLayout: !1 }), C = typeof ResizeObserver > "u" ? null : new ResizeObserver(y);
		return C?.observe(i), C?.observe(c), C?.observe(d), window.addEventListener("scroll", y, !0), window.addEventListener("resize", y), () => {
			x?.(), S?.(), C?.disconnect(), window.removeEventListener("scroll", y, !0), window.removeEventListener("resize", y), s && ($e(i), i.removeAttribute("data-lg-popover-source"), i.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		ee,
		z,
		I,
		t,
		e,
		r,
		o,
		s,
		h,
		m,
		ce,
		se
	]), P(() => {
		let e = ie.current, t = V.current, n = H.current, r = I.current;
		if (!z || !e || !t || !n || !r) return;
		if (!U) {
			K.current && (Y?.setShapes([], "morph"), K.current = null, t.style.clipPath = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = F && Z.current && !K.current;
		return e.style.transform = "", e.style.opacity = "", tt({
			state: K.current ??= Ue(),
			opening: F,
			geometry: W,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ae,
			scene: ee,
			surface: Y,
			radius: c,
			replace: !0,
			immediate: i,
			onClosed() {
				K.current = null, ne(!1);
			}
		});
	}, [
		F,
		z,
		I,
		U,
		ee,
		Y,
		c
	]), Ae(F, !1, (e) => {
		let t = ie.current;
		if (!t) return;
		let n = (t) => Math.max(.01, t + (1 - t) * e);
		t.style.transform = e === 1 ? "" : `translate(${oe.current.dx * (1 - e)}px,${oe.current.dy * (1 - e)}px) scale(${n(oe.current.x)},${n(oe.current.y)})`, H.current && (H.current.style.opacity = String(Math.max(0, Math.min(1, (e - .3) * 2))));
		let r = Math.min(1, Math.max(0, e * (s ? 5 : 2)));
		t.style.opacity = String(r);
		let i = I.current;
		s && i && (i.toggleAttribute("data-lg-hidden", r === 1), i.style.setProperty("--_lg-source-opacity", String(1 - r)));
	}, {
		enabled: !U,
		onRest: () => {
			F || ne(!1);
		}
	}), P(() => {
		let e = ie.current;
		F && !Z.current && g && e && (wt(e)[0] ?? e).focus({ preventScroll: !0 }), !F && Z.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && I.current?.focus({ preventScroll: !0 }), Z.current = F;
	}, [
		F,
		g,
		I
	]), v(() => {
		if (!F || !L) return;
		let e = (e) => {
			!(e.target instanceof Node) || X.current.has(e) || I.current?.contains(e.target) || ie.current?.contains(e.target) || R(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), R(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		F,
		L,
		R,
		I
	]), z ? /* @__PURE__ */ E("div", {
		...M,
		ref: J,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": M["aria-labelledby"] ?? (!M["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !F,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: c,
			...b
		},
		onKeyDown: (e) => {
			O?.(e), F && L && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), R(!1));
		},
		onPointerDownCapture: (e) => {
			X.current.add(e.nativeEvent), S?.(e);
		},
		onFocusCapture: (e) => {
			X.current.add(e.nativeEvent), T?.(e);
		},
		children: /* @__PURE__ */ D(j, {
			value: Y,
			children: [U && /* @__PURE__ */ E("div", {
				ref: q,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ E(A, {
				value: se,
				children: /* @__PURE__ */ E("div", {
					"data-lg-popover-clip": "",
					ref: V,
					children: /* @__PURE__ */ E("div", {
						"data-lg-popover-scroll": "",
						ref: H,
						children: /* @__PURE__ */ E("div", {
							"data-lg-popover-content": "",
							children: x
						})
					})
				})
			})]
		})
	}) : null;
}
//#endregion
//#region vendor/moerat/src/react/action-sheet.tsx
var En = At, Dn = jt, On = Pt, kn = Ft;
function An({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ E(Mt, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function jn({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ E(Lt, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
//#endregion
//#region vendor/moerat/src/react/search-ring.ts
function Mn(e, t) {
	let n = Math.min(e, t) / 2;
	if (n <= 0) return "";
	let r = Math.min(.8125, e / (2 * n) - 1), i = r * Math.PI / 4, a = n * (1 + r), o = n * (1 - Math.sin(i)), s = n * (1 - Math.cos(i)), c = n * (1 - Math.tan(i / 2)), l = (a + 2 * c) / 3, u = `A${n} ${n} 0 0 1`;
	return [
		`M${a} 0 H${e - a}`,
		`C${e - l} 0 ${e - c} 0 ${e - o} ${s}`,
		`${u} ${e} ${n} V${t - n} ${u} ${e - o} ${t - s}`,
		`C${e - c} ${t} ${e - l} ${t} ${e - a} ${t}`,
		`H${a} C${l} ${t} ${c} ${t} ${o} ${t - s}`,
		`${u} 0 ${t - n} V${n} ${u} ${o} ${s}`,
		`C${c} 0 ${l} 0 ${a} 0 Z`
	].join(" ");
}
function Nn(e, t, n) {
	let r = Mn(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
//#endregion
//#region vendor/moerat/src/react/fields.tsx
function Pn({ path: e }) {
	return /* @__PURE__ */ E("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ E("path", { d: e })
	});
}
var Fn = "M6 6l12 12M6 18 18 6";
function In({ open: e, ring: t }) {
	let r = z(), o = re(), s = C(null), c = C(i(Number(e))), u = J(o, "search", (t, i, o) => {
		let u = Number(e), d = c.current;
		r?.reducedMotion ? l(d, u) : d.target !== u && n(d, u, {
			dampingRatio: .82,
			response: .32
		});
		let f = a(d, i), p = o.size.width || o.element.offsetWidth, m = o.size.height || o.element.offsetHeight;
		if (!m || !p) return {
			shapes: [],
			moving: !1
		};
		let h = m / 2, g = m + (p - m) * Math.max(0, d.value);
		return s.current && Nn(s.current, g, m), e && !f ? {
			shapes: [],
			moving: !1
		} : {
			moving: f,
			shapes: [{
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: g,
					height: m
				},
				radii: [
					h,
					h,
					h,
					h
				],
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			}]
		};
	}, "still");
	return P(() => {
		(c.current.target !== Number(e) || t && !s.current?.style.clipPath) && u();
	}, [
		u,
		e,
		t
	]), t ? /* @__PURE__ */ D("svg", {
		ref: s,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ E("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ E("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ E("path", { strokeWidth: "3" })
		]
	}) : null;
}
function Ln({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, focusRing: u = !0, ...d }) {
	let [f, p] = ae(n, r, i), m = C(null), h = G(m, o), g = C(null), [_, v] = w(!1), y = !l || _ || !!f, b = () => {
		p(""), v(!1), g.current?.focus();
	}, x = /* @__PURE__ */ E(Pn, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), S = () => {
		p(""), m.current?.focus();
	}, T = () => {
		!a && s && f.trim() && (s(f.trim()), S());
	};
	return /* @__PURE__ */ D(we, {
		...d,
		radius: "capsule",
		"data-lg-expand": l ? String(y) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || u) && /* @__PURE__ */ E(In, {
				open: y,
				ring: u
			}),
			l ? /* @__PURE__ */ E(xe, {
				type: "button",
				ref: g,
				disabled: a,
				"aria-label": y ? "Close search" : e,
				"aria-expanded": y,
				onClick: () => {
					y ? b() : (v(!0), m.current?.focus());
				},
				children: x
			}) : !s && x,
			/* @__PURE__ */ E("input", {
				tabIndex: y ? void 0 : -1,
				"aria-hidden": !y || void 0,
				ref: h,
				type: s ? "text" : "search",
				enterKeyHint: s ? "send" : "search",
				"aria-label": e,
				placeholder: t ?? e,
				disabled: a,
				value: f,
				onChange: (e) => p(e.currentTarget.value),
				onKeyDown: (e) => {
					e.nativeEvent.isComposing || (s && e.key === "Enter" && (e.preventDefault(), T()), !s && (f || l) && e.key === "Escape" && (e.preventDefault(), f ? S() : b()));
				}
			}),
			s ? /* @__PURE__ */ E(xe, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !f.trim(),
				onClick: T,
				children: /* @__PURE__ */ E(Pn, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : f && /* @__PURE__ */ E(xe, {
				type: "button",
				"aria-label": "Clear search",
				disabled: a,
				onClick: S,
				children: /* @__PURE__ */ E(Pn, { path: Fn })
			})
		]
	});
}
function Rn(e) {
	return /* @__PURE__ */ E(Ln, {
		label: "Search",
		...e
	});
}
function zn(e) {
	return /* @__PURE__ */ E(Ln, {
		label: "Message",
		...e
	});
}
function Bn({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ D(we, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ E("output", { children: e }),
			t && /* @__PURE__ */ E(xe, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ E(xe, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ E(Pn, { path: Fn })
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/highlight.tsx
function Vn({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ne(), a = re(), o = S(() => i?.createHighlightMachine({ reducedMotion: te }), [i]), s = S(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), c = S(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		Array.isArray(t) ? t.join(",") : t,
		e,
		i
	]), l = J(a, `highlight${y()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? ue(e, a.element) : null, e);
		let l = o.advance(r);
		return {
			shapes: i.highlightShapes(l, c, s, n ? a : null),
			moving: l.moving
		};
	}, "layout");
	return v(() => {
		l();
	}, [
		l,
		e,
		c,
		n,
		s
	]), null;
}
//#endregion
//#region vendor/moerat/src/react/segmented.tsx
var Hn = [
	.925,
	.925,
	.97,
	.3
], Un = [
	1,
	1,
	1,
	1
], Wn = p(null), Gn = "[data-lg-segment]", Kn = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function qn({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", scrollable: i = !1, disabled: a = !1, specular: o, material: c, tint: l, radius: u = "capsule", segmentRadius: d, labelsInGlass: f, bleed: p, floating: m = !1, track: h = "picker", selectionStyle: v, appearance: y, name: b, ref: x, children: O, onPointerDown: A, onPointerMove: M, onPointerLeave: N, onPointerUp: F, onPointerCancel: L, onLostPointerCapture: R, onKeyDown: re, fold: B, ...V }) {
	let H = z(), U = "data-lg-tabbar" in V, W = _(k), K = W?.preset, q = (K === "ios-dark" || K === "ios-light") && !U, Y = (y ?? (K === "ios-light" ? "light" : "dark")) === "light", oe = C(null), se = f ?? !(q && i), ce = q && (c ?? H?.material) === "regular" && typeof CSS < "u" && (!l || CSS.supports("color", "color-mix(in srgb, red, blue)")) && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")), X = ne(), [Z, le] = ae(e, t, (e) => {
		e !== null && n?.(e);
	}), [pe, me] = w(0), [he, ge] = w(0), _e = m && (c ?? H?.material) === "regular", { ref: ve, surface: ye, element: $ } = ie({
		specular: o,
		radius: u,
		material: c,
		tint: l,
		labelsInGlass: se,
		bleed: p,
		lensHeight: pe,
		overhang: he,
		body: !0,
		floating: m && !_e,
		shadowLift: _e && !q ? 1 : 0,
		appearance: y,
		steady: !!B
	}), be = G(ve, x), xe = C(void 0), Se = q ? "ios" : m ? "tabBar" : "segmented", Ce = C(Se), we = C(null), Te = C(null), Ee = C([]), De = C(null), Oe = C(null), ke = I(), Ae = C(Z);
	P(() => {
		Ae.current = Z;
	}, [Z]);
	let je = J(ye, "lens", (e, t) => {
		let n = we.current, r = Te.current?.layout;
		if (!n || !r || !X) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = X.lensShapes(i, {
			bar: u,
			segment: d ?? null,
			restBar: r.bar,
			selectionColor: xe.current,
			pillTint: (v ? v === "neutral" : q) ? (y ?? H?.appearance) === "light" ? Un : Hn : void 0,
			nativeTrack: ce,
			tabBar: U
		}), o = B?.current?.(a, r.bar, Ee.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still");
	P(() => je(), [
		je,
		q,
		Y,
		ce,
		v
	]);
	let Me = g(() => {
		if (!$) return null;
		let e = [...$.querySelectorAll(Gn)].filter((e) => e.closest("[data-lg-segmented]") === $), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: $.offsetWidth,
					height: $.offsetHeight
				},
				segments: e.map((e) => ue(e, $)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return Te.current = t, t;
	}, [$]), Ne = g(() => {
		let e = Me();
		if (!e || !X || !$) return null;
		let t = Math.max(0, e.values.indexOf(Ae.current ?? ""));
		xe.current = X.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0;
		let n = U ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout;
		Ee.current = n.segments, !we.current || Ce.current !== Se ? (Ce.current = Se, we.current = X.createLensMachine(n, t, {
			reducedMotion: te,
			profile: Se
		})) : (we.current.layout(n), Ae.current !== null && t !== we.current.selected && we.current.select(t, !B?.current));
		let r = X.lensRoom(n, Se);
		return me(r.lensHeight), ge(r.overhang), je(), we.current;
	}, [
		$,
		Me,
		je,
		X,
		Se,
		B,
		U
	]);
	P(() => {
		if (!$) return;
		Ne();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => Ne()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe($);
				for (let t of $.querySelectorAll(Gn)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), Ne();
		});
		n.observe($, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			X && (xe.current = X.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0, je());
		});
		return r.observe($, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone",
				"data-lg-appearance",
				"data-lg-selection"
			]
		}), () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		$,
		Ne,
		X,
		je
	]), P(() => {
		let e = oe.current, t = e?.querySelector("[data-lg-segment][data-selected]");
		if (!e || !t) return;
		let n = ue(t, e);
		e.scrollTo({
			left: e.scrollLeft + n.x + (n.width - e.clientWidth) / 2,
			behavior: te() ? "instant" : "smooth"
		});
	}, [i, Z]), P(() => {
		let e = we.current, t = Te.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(Z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), je());
	}, [Z, je]);
	let Pe = (e) => {
		let t = Te.current?.values[e];
		t !== void 0 && le(t);
	}, Fe = (e) => {
		let t = Te.current?.layout;
		return t ? t.segments.findIndex((n) => Kn({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, Ie = (e) => {
		let t = Te.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = Fe(e);
		if (n < 0) {
			let r = Infinity;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, Le = (e) => {
		if (a) return !1;
		let t = Ne(), n = Ie(e);
		return !t || n === null ? !1 : (t.press(n, e), je(), !0);
	}, Re = (e) => {
		Oe.current !== e && (Oe.current = e, we.current?.hover(e), je());
	}, ze = (e) => {
		we.current?.move(e), je();
	}, Be = (e) => {
		let t = we.current;
		if (!t) return;
		let n = t.release(e);
		e && (Pe(n), ke.mark()), je();
	};
	P(() => {
		let e = we.current;
		!a || !e?.touching || (De.current = null, e.release(!1), je());
	}, [a, je]);
	let Ve = fe(H, $, {
		down: Le,
		move: ze,
		up: Be
	}, !a && !i), He = g((e) => le(e), [le]), Ue = S(() => ({
		value: Z,
		kind: r,
		disabled: a,
		select: He,
		consumeClick: ke.consume
	}), [
		Z,
		r,
		a,
		He,
		ke
	]);
	P(() => {
		if (!$) return;
		let e = [...$.querySelectorAll(Gn)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let We = (e) => {
		if (e.defaultPrevented || !$) return;
		let t = [...$.querySelectorAll(Gn)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === $), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle($).direction === "rtl", i;
		switch (e.key) {
			case "ArrowRight":
				i = n + (r ? -1 : 1);
				break;
			case "ArrowLeft":
				i = n + (r ? 1 : -1);
				break;
			case "ArrowDown":
				i = n + 1;
				break;
			case "ArrowUp":
				i = n - 1;
				break;
			case "Home":
				i = 0;
				break;
			case "End":
				i = t.length - 1;
				break;
			default: return;
		}
		e.preventDefault();
		let a = t[(i + t.length) % t.length];
		if (!a) return;
		a.focus();
		let o = a.dataset.value;
		o !== void 0 && le(o);
	};
	return /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("div", {
		...V,
		style: ce ? {
			...s(Y, m, W?.tintAmount, l, h),
			...V.style
		} : V.style,
		ref: be,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": a || void 0,
		"data-lg-segmented": "",
		"data-lg-selection": v,
		"data-lg-ios": q ? Y ? "light" : "dark" : void 0,
		"data-lg-backdrop": ce || void 0,
		"data-lg-track": ce && m ? h : void 0,
		"data-lg-scrollable": i || void 0,
		"data-lg-native-labels": !se || void 0,
		onKeyDown: Q(We, re),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || De.current !== null || !$ || Ve && e.pointerType === "touch" || (Re(null), Le(de(e, $)) && (De.current = e.pointerId, ee($, e.pointerId)));
		}, A),
		onPointerMove: Q((e) => {
			if ($) {
				if (e.pointerId === De.current) ze(de(e, $));
				else if (!m && e.pointerType === "mouse" && De.current === null && !a) {
					let t = Fe(de(e, $));
					Re(t < 0 ? null : t);
				}
			}
		}, M),
		onPointerLeave: Q(() => Re(null), N),
		onPointerUp: Q((e) => {
			e.pointerId === De.current && (De.current = null, Be(!0));
		}, F),
		onPointerCancel: Q((e) => {
			e.pointerId === De.current && (De.current = null, Be(!1));
		}, L),
		onLostPointerCapture: Q((e) => {
			e.pointerId === De.current && (De.current = null, Be(!1));
		}, R),
		children: /* @__PURE__ */ E(j, {
			value: ye,
			children: /* @__PURE__ */ E(Wn, {
				value: Ue,
				children: i ? /* @__PURE__ */ E("div", {
					"data-lg-strip": "",
					ref: oe,
					onScroll: Ne,
					children: O
				}) : O
			})
		})
	}), r === "radio" && b !== void 0 && /* @__PURE__ */ E("input", {
		type: "hidden",
		name: b,
		value: Z ?? ""
	})] });
}
function Jn({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = _(Wn);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let o = a.value === e, s = t || a.disabled;
	return /* @__PURE__ */ E("button", {
		...i,
		type: "button",
		role: a.kind === "radio" ? "radio" : "tab",
		"aria-selected": a.kind === "tabs" ? o : void 0,
		"aria-checked": a.kind === "radio" ? o : void 0,
		tabIndex: o ? 0 : -1,
		disabled: s,
		"data-lg-segment": "",
		"data-value": e,
		"data-selected": o || void 0,
		onClick: Q((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
//#endregion
//#region vendor/moerat/src/react/switch.tsx
function Yn({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, onKeyUp: v, onBlur: y, ...b }) {
	let x = z(), O = ne(), [k, A] = ae(e, t, n), [j, M] = w(null), N = G(M, u), [F, L] = w({
		width: 32,
		height: 20
	}), { ref: R, surface: re, element: B } = ie({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: O ? Math.ceil(F.height * (1 + 2 * O.thumb.growY)) : void 0,
		overhang: O ? Math.ceil(F.height * O.thumb.growX + (F.height * O.thumb.growX + F.width / 2) * O.thumb.stretchMax) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), V = C(null), H = S(() => O?.createSwitchMachine(k, { reducedMotion: te }) ?? null, [O]), U = C(null), W = I(), K = C({
		offset: NaN,
		face: NaN,
		on: k
	}), q = J(re, "thumb", (e, t, n) => {
		if (!H || !O) return {
			shapes: [],
			moving: !1
		};
		let r = H.advance(t, e);
		B && r.offset !== K.current.offset && (K.current.offset = r.offset, B.style.translate = `${r.offset}px 0`);
		let i = 1 - r.progress;
		V.current && i !== K.current.face && (K.current.face = i, V.current.style.opacity = String(i)), j && r.on !== K.current.on && (K.current.on = r.on, j.toggleAttribute("data-lg-on", r.on)), (n.size.width !== F.width || n.size.height !== F.height) && L(n.size);
		let a = O.thumbShapes(n.size, r);
		return le(V.current, n.size, a), {
			shapes: a,
			moving: r.moving
		};
	}, "still", { movesLayout: !0 }), Y = () => {
		if (!j || !B) return null;
		let e = getComputedStyle(j), t = getComputedStyle(B), n = Number.parseFloat(e.width) || j.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || B.offsetWidth;
		return {
			width: n,
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, oe = () => {
		let e = Y();
		!e || !B || H?.layout(e);
	};
	P(() => {
		if (!j || !B || (oe(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			oe(), q();
		});
		return e.observe(j), e.observe(B), () => e.disconnect();
	}, [
		j,
		B,
		q,
		H
	]), P(() => {
		if (H || !B) return;
		let e = Y(), t = k && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		B.style.translate = t ? `${t}px 0` : "";
	}, [
		H,
		B,
		j,
		k
	]), P(() => {
		H && (H.setChecked(k), q());
	}, [
		k,
		H,
		q
	]);
	let se = (e) => l || !H || H.pressed ? !1 : (oe(), H.press(e, performance.now()), q(), !0), ce = (e) => {
		H?.drag(e), q();
	}, X = (t) => {
		if (!H?.pressed) return;
		let n = H.release(t, performance.now());
		n !== null && (A(n), e !== void 0 && H.setChecked(e)), W.mark(), q();
	};
	P(() => {
		!l || !H?.pressed || (U.current = null, H.release(!1, performance.now()), q());
	}, [
		l,
		H,
		q
	]);
	let Z = fe(x, j, {
		down: (e) => se(e.x),
		move: (e) => ce(e.x),
		up: X
	}, !l);
	return /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D("button", {
		...b,
		ref: N,
		type: "button",
		role: "switch",
		"aria-checked": k,
		disabled: l,
		style: i ? {
			...b.style,
			"--lg-switch-on": i
		} : b.style,
		"data-lg-switch": "",
		"data-lg-on": k || void 0,
		onClick: Q((e) => {
			W.consume() || e.defaultPrevented || A(!k);
		}, d),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || U.current !== null || !j || Z && e.pointerType === "touch" || se(de(e, j).x) && (U.current = e.pointerId, ee(j, e.pointerId));
		}, f),
		onPointerMove: Q((e) => {
			e.pointerId === U.current && j && ce(de(e, j).x);
		}, p),
		onPointerUp: Q((e) => {
			e.pointerId === U.current && (U.current = null, X(!0));
		}, m),
		onPointerCancel: Q((e) => {
			e.pointerId === U.current && (U.current = null, X(!1));
		}, h),
		onLostPointerCapture: Q((e) => {
			e.pointerId === U.current && (U.current = null, X(!1));
		}, g),
		onKeyDown: Q((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && !l && H && (oe(), H.press(0, performance.now()), q());
		}, _),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && H?.pressed && U.current === null && (H.release(!1, performance.now()), q());
		}, v),
		onBlur: Q(() => {
			H?.pressed && U.current === null && (H.release(!1, performance.now()), q());
		}, y),
		children: [/* @__PURE__ */ E("span", {
			"data-lg-switch-track": "",
			"aria-hidden": "true"
		}), /* @__PURE__ */ E("span", {
			ref: R,
			"data-lg-switch-thumb": "",
			children: /* @__PURE__ */ E("span", {
				ref: V,
				"data-lg-thumb-face": "",
				"data-lg-ignore": ""
			})
		})]
	}), s !== void 0 && k && /* @__PURE__ */ E("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
//#endregion
//#region vendor/moerat/src/react/slider.tsx
function Xn({ value: e, defaultValue: n, onValueChange: i, onValueCommit: a, min: s = 0, max: c = 100, step: l = 1, ticks: u = !1, disabled: d = !1, name: f, getValueText: p, material: m = "clear", tint: h, appearance: g, specular: _, ref: v, style: y, "aria-label": b, "aria-labelledby": x, "aria-describedby": T, onPointerDown: O, onPointerMove: k, onPointerUp: A, onPointerCancel: j, onLostPointerCapture: M, ...N }) {
	let F = z(), I = ne(), L = S(() => ({
		min: s,
		max: c,
		step: l
	}), [
		s,
		c,
		l
	]), [R, re] = ae(e, o(n ?? s, L), i), B = o(R, L), V = t(B, L), [H, U] = w(null), W = G(U, v), K = C(null), q = C(null), [Y, oe] = w({
		width: 37,
		height: 24
	}), { ref: se, surface: ce, element: X } = ie({
		radius: "capsule",
		material: m,
		tint: null,
		appearance: g,
		specular: _,
		body: !1,
		lensHeight: I ? Math.ceil(Y.height * (1 + 2 * I.slider.growY)) : void 0,
		overhang: I ? Math.ceil(Y.width * I.slider.growX + Y.width * (.5 + I.slider.growX) * I.slider.deform.widest + I.slider.deform.maxOffset) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), Z = S(() => I?.createSliderMachine({ reducedMotion: te }), [I]), Q = C(null), pe = C(null), me = C(0), he = C(B);
	P(() => {
		he.current = B;
	}, [he, B]);
	let ge = C({
		face: NaN,
		position: null,
		pull: 0
	}), _e = C(0), ve = J(ce, "thumb", (e, n, r) => {
		if (!Z || !I) return {
			shapes: [],
			moving: !1
		};
		let i = _e.current, a = t(he.current, L) * i, o = Z.advance(n, e, a, me.current), s = i > 0 && (Z.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / i)) : null;
		if (H && ge.current.position !== s && (ge.current.position = s, s === null ? H.style.removeProperty("--_lg-position") : H.style.setProperty("--_lg-position", String(s))), H && ge.current.pull !== o.pull) {
			ge.current.pull = o.pull, H.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / I.slider.pullLimit;
			H.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		q.current && c !== ge.current.face && (ge.current.face = c, q.current.style.opacity = String(c)), (r.size.height !== Y.height || r.size.width !== Y.width) && oe(r.size);
		let l = I.thumbShapes(r.size, o, !1, "slider");
		return le(q.current, r.size, l), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !0 });
	P(() => {
		let e = K.current;
		if (!e || (_e.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== _e.current && (_e.current = e.offsetWidth, ve());
		});
		return t.observe(e), () => t.disconnect();
	}, [ve]);
	let ye = (e) => {
		he.current = e, re(e);
	}, $ = (e) => {
		if (d || !H || !K.current || !X || pe.current) return !1;
		let t = ue(K.current, H);
		if (t.width <= 0) return !1;
		let n = getComputedStyle(H).direction === "rtl", i = ue(q.current ?? X, H), a = Math.abs(e - i.x - i.width / 2) <= Math.max(22, i.width / 2), o = n ? t.x + t.width - e : e - t.x, s = a ? ge.current.position ?? V : o / t.width, c = t.width;
		return pe.current = {
			x: e,
			fraction: s,
			width: n ? -c : c
		}, X.focus({
			preventScroll: !0,
			focusVisible: !1
		}), Z?.press(performance.now(), n), a || ye(r(o, t.width, L)), ve(), !0;
	}, be = (e) => {
		let t = pe.current;
		if (!t || d) return;
		let n = t.fraction + (e - t.x) / t.width;
		me.current = (n - Math.max(0, Math.min(1, n))) * Math.abs(t.width), ye(r(n, 1, L)), ve();
	}, xe = (e) => {
		pe.current && (Q.current = null, pe.current = null, me.current = 0, Z?.release(performance.now()), e && a?.(he.current), ve());
	};
	P(() => {
		d && xe(!1);
	}, [d]);
	let Se = fe(F, H, {
		down: (e) => $(e.x),
		move: (e) => be(e.x),
		up: xe
	}, !d), Ce = (e) => {
		if (d || e.defaultPrevented) return;
		let t = H ? getComputedStyle(H).direction === "rtl" : !1, n = l > 0 ? l : (c - s) / 100, r = Math.max(n, (c - s) / 10), i;
		switch (e.key) {
			case "ArrowRight":
				i = B + (t ? -n : n);
				break;
			case "ArrowLeft":
				i = B + (t ? n : -n);
				break;
			case "ArrowUp":
				i = B + n;
				break;
			case "ArrowDown":
				i = B - n;
				break;
			case "PageUp":
				i = B + r;
				break;
			case "PageDown":
				i = B - r;
				break;
			case "Home":
				i = s;
				break;
			case "End":
				i = c;
				break;
			default: return;
		}
		e.preventDefault();
		let u = o(i, L);
		ye(u), a?.(u);
	};
	return /* @__PURE__ */ D("div", {
		...N,
		ref: W,
		style: {
			...y,
			"--lg-slider-fraction": V,
			...h ? { "--lg-slider-fill": h } : {}
		},
		"data-lg-slider": "",
		"data-disabled": d || void 0,
		onPointerDown: (e) => {
			O?.(e), !(e.defaultPrevented || e.button !== 0 || Q.current !== null || !H) && (Se && e.pointerType === "touch" || $(de(e, H).x) && (Q.current = e.pointerId, ee(H, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			k?.(e), e.pointerId === Q.current && H && be(de(e, H).x);
		},
		onPointerUp: (e) => {
			A?.(e), e.pointerId === Q.current && xe(!0);
		},
		onPointerCancel: (e) => {
			j?.(e), e.pointerId === Q.current && xe(!1);
		},
		onLostPointerCapture: (e) => {
			M?.(e), e.pointerId === Q.current && xe(!1);
		},
		children: [
			/* @__PURE__ */ E("div", {
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ E("div", { "data-lg-slider-fill": "" })
			}),
			u && l > 0 && (c - s) / l <= 40 && /* @__PURE__ */ E("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((c - s) / l) + 1 }, (e, t) => /* @__PURE__ */ E("span", {}, t))
			}),
			/* @__PURE__ */ E("div", {
				ref: K,
				"data-lg-slider-rail": "",
				children: /* @__PURE__ */ E("div", {
					ref: se,
					role: "slider",
					tabIndex: d ? -1 : 0,
					"aria-valuemin": s,
					"aria-valuemax": c,
					"aria-valuenow": B,
					"aria-valuetext": p?.(B),
					"aria-orientation": "horizontal",
					"aria-disabled": d || void 0,
					"aria-label": b,
					"aria-labelledby": x,
					"aria-describedby": T,
					"data-lg-slider-thumb": "",
					onKeyDown: Ce,
					children: /* @__PURE__ */ E("span", {
						ref: q,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})
			}),
			f !== void 0 && /* @__PURE__ */ E("input", {
				type: "hidden",
				name: f,
				value: B,
				disabled: d
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/toolbar.tsx
var Zn = "[data-lg-toolbar-item]", Qn = {
	shapes: [],
	moving: !1
}, $n = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function er(e) {
	return [...e.querySelectorAll($n)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
}
function tr(e, t, n) {
	let r = getComputedStyle(e), i = Number.parseFloat(n ? r.paddingTop : r.paddingLeft) || 0, a = Number.parseFloat(n ? r.paddingBottom : r.paddingRight) || 0, o = [], s = [], c = () => {
		if (s.length === 0) return;
		let t = Math.min(...s.map((e) => n ? e.y : e.x)) - i, r = Math.max(...s.map((e) => n ? e.y + e.height : e.x + e.width)) + a;
		o.push(n ? {
			x: 0,
			y: t,
			width: e.offsetWidth,
			height: r - t
		} : {
			x: t,
			y: 0,
			width: r - t,
			height: e.offsetHeight
		}), s = [];
	};
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(ue(n, e));
	return c(), o;
}
function nr(e, t) {
	let n = Math.min(t.width, t.height) / 2;
	if (e === "capsule") return [
		n,
		n,
		n,
		n
	];
	if (typeof e == "number") {
		let t = Math.min(e, n);
		return [
			t,
			t,
			t,
			t
		];
	}
	return [
		Math.min(e[0], n),
		Math.min(e[1], n),
		Math.min(e[2], n),
		Math.min(e[3], n)
	];
}
function rr({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: f, onBlur: p, ...m }) {
	let { ref: h, surface: g, element: _ } = ie({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		floating: i,
		appearance: a,
		body: !0,
		labelsInGlass: void 0,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), v = G(h, s), y = o === "vertical", b = C(null), x = J(g, "clusters", (e, t, n) => {
		let i = b.current;
		return i ? {
			shapes: tr(n.element, i, y).map((e) => ({
				role: "body",
				rect: e,
				radii: nr(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : Qn;
	}, "layout");
	P(() => {
		if (!_) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => x()) : null, t = () => {
			let t = er(_);
			if (b.current = t.some((e) => e.hasAttribute("data-lg-toolbar-spacer")) ? t : null, e) {
				e.disconnect();
				for (let t of b.current ?? []) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), x();
		});
		return n.observe(_, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"data-lg-toolbar",
				"data-lg-toolbar-item",
				"data-lg-toolbar-separator",
				"data-lg-toolbar-spacer",
				"data-lg-menu-popup"
			]
		}), x(), () => {
			n.disconnect(), e?.disconnect(), b.current = null;
		};
	}, [_, x]);
	let [S, T] = w(null), [O, k] = w(null), A = (e) => {
		if (!(e instanceof Element) || !_) return null;
		let t = e.closest(Zn);
		return t && _.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.defaultPrevented || !_) return;
		let t = [..._.querySelectorAll(Zn)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(_).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ E("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...m,
		ref: v,
		onKeyDown: Q(M, l),
		onPointerOver: Q((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && T(A(e.target));
		}, u),
		onPointerLeave: Q(() => T(null), d),
		onFocus: Q((e) => {
			let t = A(e.target);
			k(t && t.matches(":focus-visible") ? t : null);
		}, f),
		onBlur: Q(() => k(null), p),
		children: /* @__PURE__ */ D(j, {
			value: g,
			children: [/* @__PURE__ */ E(Vn, { target: S ?? O }), c]
		})
	});
}
function ir({ type: e = "button", ...t }) {
	return /* @__PURE__ */ E(xe, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function ar(e) {
	return /* @__PURE__ */ E("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function or({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ E("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
//#endregion
//#region vendor/moerat/src/react/tabbar-fold.ts
var sr = {
	progress: .002,
	speed: .03
}, cr = 250, lr = (e, t, n) => e + (t - e) * n;
function ur(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = lr(0, i.x, a), l = lr(0, t.width - i.width, a), u = lr(o.x, i.x + s, a), d = lr(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: u + (e.rect.x - o.x) * d,
			width: e.rect.width * d
		}, n = Math.min(t.width, t.height) / 2, [r, i, a, s] = e.radii, f = [
			Math.min(r, n),
			Math.min(i, n),
			Math.min(a, n),
			Math.min(s, n)
		];
		return {
			...e,
			rect: t,
			radii: f
		};
	});
}
function dr(e, t) {
	let n = e.getBoundingClientRect().left, r = e.style.width;
	e.style.width = `${t}px`;
	let i = e.getBoundingClientRect();
	return e.style.width = r, {
		x: i.left - n,
		width: i.width
	};
}
function fr(e, t, n) {
	let r = String(Math.min(1, Math.max(0, 1 - 2 * n))), i = window.devicePixelRatio || 1, a = (e) => Math.round(e * i) / i;
	for (let { icon: i, label: o, centre: s, drop: c, active: l } of e) {
		let e = a((t.x + t.width / 2 - s) * n);
		i && (i.style.transform = l ? `translate(${e}px,${a(c * n)}px)` : `translate(${e}px,0px) scale(${1 - .3 * n})`, l || (i.style.opacity = r)), o && (o.style.transform = `translate(${e}px,0px)`, o.style.opacity = r);
	}
}
function pr(e) {
	for (let { icon: t, label: n } of e) for (let e of [t, n]) e && (e.style.transform = e.style.opacity = e.style.willChange = "");
}
var mr = (e) => !!e && !e.error && !te() && (globalThis.matchMedia?.("(pointer: coarse)").matches ?? !1);
function hr(e, t, r, o) {
	let s = z(), c = ne(), [u, d] = w(t), f = C(null), p = C(i(Number(t))), m = C([]), h = C([]), g = u !== t && !!c && mr(s);
	return P(() => {
		let i = e.current, c = p.current, u = Number(t);
		if (!g || !i || !s) {
			f.current = null, h.current = [], pr(m.current), m.current = [], l(c, u), d(t);
			return;
		}
		d(null);
		let _ = dr(i, o), v = [...i.querySelectorAll("[data-lg-tab]")], y = Math.max(0, v.findIndex((e) => e.dataset.value === r)), b = m.current = v.map((e, t) => ({
			icon: e.querySelector("[data-lg-tab-icon]"),
			label: e.querySelector("[data-lg-tab-label]"),
			centre: e.offsetLeft + e.offsetWidth / 2,
			drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
			active: t === y
		}));
		for (let { icon: e, label: t } of b) for (let n of [e, t]) n && (n.style.willChange = "transform,opacity");
		let x = h.current;
		x.length || x.push({
			frame: 0,
			at: 0,
			progress: c.value
		}), fr(b, _, x[0].progress), n(c, u, t ? {
			dampingRatio: .9,
			response: .38
		} : {
			dampingRatio: .82,
			response: .42
		});
		let S = !1;
		f.current = (e, n, r, o, f) => {
			a(c, f), Math.abs(c.value - u) < sr.progress && Math.abs(c.velocity) < sr.speed && l(c, u), x.at(-1).progress !== c.value && x.push({
				frame: s.frameOf(i).next,
				at: o,
				progress: c.value
			});
			let p = c.active || x.length > 1;
			return !p && !S && (S = !0, d(t)), {
				shapes: ur(e, n, r, y, _, c.value),
				moving: p
			};
		}, s.requestFrame();
		let C = requestAnimationFrame(function e(t) {
			let { shown: n } = s.frameOf(i), r = !1;
			for (; x[1] && (x[1].frame <= n || t - x[1].at > cr);) x.shift(), r = !0;
			r && fr(b, _, x[0].progress), C = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(C);
	}, [
		g,
		t,
		s,
		e,
		o
	]), {
		folding: g,
		fold: f
	};
}
//#endregion
//#region vendor/moerat/src/react/tabbar.tsx
var gr = 58;
function _r({ material: e = "regular", minimized: t, defaultMinimized: n = !1, onMinimizedChange: r, minimizeOnScroll: i = !1, scrollTarget: a, value: o, defaultValue: s = null, onValueChange: c, children: l, onClick: u, ...f }) {
	let p = C(null), m = G(p, f.ref), [g, _] = ae(o, s, (e) => {
		e !== null && c?.(e);
	}), [y, b] = ae(t, n, r);
	v(() => {
		if (!i) return;
		let e = a ?? window, t = () => Math.max(0, a?.scrollTop ?? window.scrollY), n = t(), r = () => {
			let e = t();
			e > 0 && Math.abs(e - n) < 12 || (b(e > n && e > 12), n = e);
		};
		return e.addEventListener("scroll", r, { passive: !0 }), () => e.removeEventListener("scroll", r);
	}, [
		i,
		a,
		b
	]);
	let x = d.toArray(l), S = x.filter((e) => h(e)), T = S.find((e) => e.props.value === g && !e.props.disabled) ?? S.find((e) => !e.props.disabled), D = y && !!T, { folding: O, fold: k } = hr(p, D, T?.props.value, gr), A = D && !O, [j, M] = w(D);
	return P(() => {
		if (D) {
			M(!0);
			return;
		}
		if (!j) return;
		let e = p.current?.getAnimations?.().find((e) => "transitionProperty" in e && e.transitionProperty === "width");
		if (!e) {
			M(D);
			return;
		}
		let t = !0, n = () => {
			t && M(D);
		};
		return e.finished.then(n, n), () => {
			t = !1;
		};
	}, [D, j]), /* @__PURE__ */ E(qn, {
		...f,
		ref: m,
		material: e,
		value: D ? T.props.value : g,
		onValueChange: D ? void 0 : _,
		"data-minimizable": i || t !== void 0 || n || void 0,
		"data-minimized": A || void 0,
		"data-expanding": !D && j && !O || void 0,
		onClick: (e) => {
			u?.(e), D && !f.disabled && !e.defaultPrevented && b(!1);
		},
		labelsInGlass: !D && !O && !j && (f.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": x.length,
			...f.style,
			...A ? { width: gr } : {}
		},
		fold: k,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: A ? [T] : x
	});
}
function vr({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ D(Jn, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ E("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ E("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
//#endregion
//#region vendor/moerat/src/react/select.tsx
var yr = p(null), br = (e) => {
	let t = _(yr);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function xr({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: d, form: f, children: p }) {
	let [m, h] = ae(e, t, (e) => {
		e !== null && n?.(e);
	}), g = S(() => m === null ? null : Sr(p, m) ?? { label: m }, [p, m]), _ = S(() => ({
		value: m,
		choose: h,
		placeholder: o,
		disabled: s,
		invalid: c,
		required: l,
		selected: g
	}), [
		m,
		h,
		o,
		s,
		c,
		l,
		g
	]);
	return /* @__PURE__ */ E(Gt, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: s ? !1 : i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ D(yr, {
			value: _,
			children: [p, u !== void 0 && /* @__PURE__ */ E("input", {
				type: "hidden",
				name: u,
				value: m ?? "",
				disabled: s || void 0,
				required: l || void 0,
				autoComplete: d,
				form: f
			})]
		})
	});
}
function Sr(e, t) {
	let n;
	return d.forEach(e, (e) => {
		if (n !== void 0 || !h(e)) return;
		let r = e.props;
		n = e.type === Tr && r.value === t ? {
			label: r.children ?? r.textValue ?? t,
			icon: r.icon
		} : Sr(r.children, t);
	}), n;
}
function Cr({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = Wt("GlassSelectTrigger"), f = br("GlassSelectTrigger"), p = G(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ D("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ E("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ D(T, { children: [y !== void 0 && /* @__PURE__ */ E("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ E("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ E("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ E("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ D(be, {
		...u,
		ref: p,
		specular: !1,
		tint: i ?? (v ? "rgb(255 59 48 / 0.1)" : void 0),
		id: d.triggerId,
		role: "combobox",
		"aria-haspopup": "listbox",
		"aria-expanded": d.open,
		"aria-controls": d.open ? d.popupId : void 0,
		"aria-invalid": v || void 0,
		"aria-required": u["aria-required"] ?? (f.required || void 0),
		disabled: h,
		"data-lg-select-trigger": "",
		"data-size": t,
		"data-invalid": v ? "" : void 0,
		"data-disabled": h ? "" : void 0,
		"data-lg-menu-open": d.open ? "" : void 0,
		"data-lg-face-proxied": d.faceHost ? "" : void 0,
		"data-placeholder": m ? "" : void 0,
		onClick: Q((e) => {
			h || e.defaultPrevented || d.setOpen(!d.open, "selected");
		}, o),
		onKeyDown: Q((e) => {
			h || e.defaultPrevented || d.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), d.setOpen(!0, "selected"));
		}, s),
		children: [x, d.faceHost && O(x, d.faceHost)]
	});
}
function wr({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ E(un, {
		"data-lg-select-popup": "",
		"data-align-trigger": t ? "true" : "false",
		...r,
		offset: n ?? (t ? 0 : 6),
		radius: e,
		role: "listbox",
		alignItem: t,
		keepTrigger: !t
	});
}
function Tr({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = Wt("GlassSelectOption"), d = Se(t, "row"), f = br("GlassSelectOption"), p = C(null), m = G(p, c), h = f.value === e;
	return /* @__PURE__ */ D("div", {
		...l,
		ref: m,
		role: "option",
		tabIndex: -1,
		"aria-selected": h,
		"aria-disabled": t || void 0,
		"data-lg-menu-item": "",
		"data-lg-select-option": "",
		onPointerDown: (e) => {
			l.onPointerDown?.(e), d(e);
		},
		"data-lg-label": n ?? (typeof a == "string" ? a : void 0),
		onClick: Q((n) => {
			t || n.defaultPrevented || (f.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: Q((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ E("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ D("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ E("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ E("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ E("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: h && /* @__PURE__ */ E("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var Er = p(void 0);
function Dr(e) {
	let t = y();
	return /* @__PURE__ */ E(Er, {
		value: t,
		children: /* @__PURE__ */ E("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function Or(e) {
	return /* @__PURE__ */ E("div", {
		id: _(Er),
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var kr = gn, Ar = (e) => e * e * (3 - 2 * e), jr = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), Mr = (e) => Math.max(0, Math.min(1, e)), Nr = (e) => (e % 360 + 360) % 360;
function Pr(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * Ar(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var Fr = /^#?([\da-f]{6})$/i;
function Ir(e) {
	let t = Fr.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + jr(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function Lr({ h: e, s: t, v: n }) {
	return `#${Pr(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
var Rr = 16, zr = /* @__PURE__ */ new Map();
function Br(e) {
	let t = zr.get(e);
	if (t) return t;
	if (zr.size >= Rr) {
		let e = zr.entries().next().value;
		e && (zr.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return t = new Promise((t, n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d");
		if (!i) return n(/* @__PURE__ */ Error("Canvas 2D is unavailable."));
		let a = i.createImageData(e, e), o = e / 2, s = 1, c = () => (s = s * 16807 % 2147483647, s / 2147483647 - .5);
		for (let t = 0; t < e; t += 1) for (let n = 0; n < e; n += 1) {
			let r = n + .5 - o, i = t + .5 - o, s = Math.hypot(r, i), l = Mr(o - s + .5);
			if (!l) continue;
			let [u, d, f] = Pr(Nr(Math.atan2(i, r) * 180 / Math.PI), Math.min(1, s / o), 1), p = (t * e + n) * 4;
			a.data[p] = u * 255 + c(), a.data[p + 1] = d * 255 + c(), a.data[p + 2] = f * 255 + c(), a.data[p + 3] = l * 255;
		}
		i.putImageData(a, 0, 0), r.toBlob((e) => e ? t(URL.createObjectURL(e)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	}), t.catch(() => zr.delete(e)), zr.set(e, t), t;
}
var Vr = 14, Hr = 60, Ur = 12, Wr = 1.1, Gr = {
	dampingRatio: .62,
	response: .3
}, Kr = {
	dampingRatio: 1,
	response: .22
};
function qr({ value: e, defaultValue: t = "#007aff", onValueChange: r, onValueCommit: o, size: s = 240, name: u, disabled: d = !1, appearance: f, specular: p, "aria-label": m = "Color", style: h, ref: g, ..._ }) {
	let y = ne(), [b, x] = w(() => Ir(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), T = Lr(b), [O, k] = w(e);
	if (e !== O) {
		k(e);
		let t = e === void 0 ? void 0 : Ir(e);
		t && Lr(t) !== T && x({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let A = C(b);
	P(() => {
		A.current = b;
	}, [b]);
	let [j, M] = w(null), [N, F] = w(), { ref: I, surface: L } = ie({
		body: !1,
		material: "clear",
		appearance: f,
		specular: p,
		lensHeight: Hr * Wr,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), R = G(C(null), I);
	v(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return Br(Math.round(s * t)).then((t) => e && F(t), () => void 0), () => {
			e = !1;
		};
	}, [s]);
	let z = C(i()), re = C(i()), B = C(null), V = j === null ? 0 : j === "touch" ? Wr : 1, H = C(null), U = C(null), W = J(L, "lens", (e, t) => {
		let r = z.current, i = re.current;
		te() ? (l(r, V), l(i, 0)) : (r.target !== V && n(r, V, V ? Gr : Kr), !V && i.target !== 0 && n(i, 0, Gr));
		let o = a(r, t), c = a(i, t) || o, u = Math.max(0, r.value), d = Math.min(1, u);
		if (H.current && (H.current.style.opacity = String(1 - Math.min(1, d * 3))), U.current && (U.current.style.opacity = String(Math.min(1, Math.max(0, d * 2 - 1)))), u < .004 || !y) return {
			shapes: [],
			moving: c
		};
		let f = A.current.h * Math.PI / 180, p = s / 2 + Math.cos(f) * A.current.s * (s / 2), m = s / 2 + Math.sin(f) * A.current.s * (s / 2), h = Vr + (Hr - Vr) * u, g = re.current.value * d, _ = Math.cos(f) * g, v = Math.sin(f) * g, b = h + Math.abs(_), x = h + Math.abs(v), S = {
			x: p + (_ - b) / 2,
			y: m + (v - x) / 2,
			width: b,
			height: x
		}, C = Math.min(b, x) / 2;
		return {
			shapes: [{
				role: "thumb",
				rect: S,
				radii: [
					C,
					C,
					C,
					C
				],
				lift: d,
				magnify: 1,
				alpha: Math.min(1, u * 4),
				merge: 0,
				tint: null,
				light: 0
			}],
			moving: c
		};
	}, "still");
	P(() => {
		d && (B.current = null, M(null));
	}, [d]), P(() => {
		W();
	}, [
		W,
		V,
		b.h,
		b.s
	]);
	let K = (e) => {
		let t = Lr(A.current);
		A.current = e, x(e);
		let n = Lr(e);
		n !== t && r?.(n);
	}, ae = () => o?.(Lr(A.current)), q = (e) => {
		let t = e.currentTarget.getBoundingClientRect(), r = e.clientX - (t.left + t.width / 2), i = e.clientY - (t.top + t.height / 2);
		if (!t.width) return;
		let a = Math.max(0, Math.hypot(r, i) / t.width - .5) * s;
		n(re.current, c(a, Ur), Gr), W(), K({
			h: Nr(Math.atan2(i, r) * 180 / Math.PI),
			s: Mr(Math.hypot(r, i) / (t.width / 2)),
			v: 1
		});
	}, Y = (e) => {
		B.current === e.pointerId && (B.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), M(null), ae());
	}, oe = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = A.current, i = e.key === "ArrowRight" ? {
			h: Nr(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: Nr(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: Mr(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: Mr(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), j === null && M("key"), K(i));
	}, se = b.h * Math.PI / 180, ce = {
		left: `${50 + Math.cos(se) * b.s * 50}%`,
		top: `${50 + Math.sin(se) * b.s * 50}%`
	}, X = S(() => N ? {
		backgroundImage: `url("${N}")`,
		backgroundSize: "100% 100%"
	} : {}, [N]);
	return /* @__PURE__ */ D("div", {
		..._,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": d || void 0,
		style: {
			...h,
			"--lg-color-wheel-size": `${s}px`,
			"--lg-color": T
		},
		children: [
			/* @__PURE__ */ E("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: X
			}),
			/* @__PURE__ */ D("div", {
				ref: R,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: d ? -1 : 0,
				"aria-label": m,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(b.h),
				"aria-valuetext": `${T}, hue ${Math.round(b.h)} degrees, saturation ${Math.round(b.s * 100)} percent`,
				"aria-disabled": d || void 0,
				onPointerDown: (e) => {
					d || e.button !== 0 || B.current !== null || (B.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ee(e.currentTarget, e.pointerId), M(e.pointerType === "touch" ? "touch" : "pointer"), q(e));
				},
				onPointerMove: (e) => {
					!d && B.current === e.pointerId && q(e);
				},
				onPointerUp: Y,
				onPointerCancel: Y,
				onLostPointerCapture: Y,
				onKeyDown: d ? void 0 : oe,
				onKeyUp: () => {
					j === "key" && (M(null), ae());
				},
				onBlur: () => {
					j === "key" && M(null);
				},
				children: [/* @__PURE__ */ E("span", {
					ref: H,
					"data-lg-color-knob": "",
					style: ce,
					"aria-hidden": "true"
				}), /* @__PURE__ */ E("span", {
					ref: U,
					"data-lg-color-point": "",
					style: {
						...ce,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			u !== void 0 && /* @__PURE__ */ E("input", {
				type: "hidden",
				name: u,
				value: T,
				disabled: d
			})
		]
	});
}
//#endregion
//#region react/live.tsx
function Jr({ items: e, children: t, ...n }) {
	return e ? /* @__PURE__ */ E(qn, {
		kind: "radio",
		floating: !0,
		defaultValue: e[0]?.value,
		...n,
		children: e.map(({ value: e, label: t }) => /* @__PURE__ */ E(Jn, {
			value: e,
			children: t
		}, e))
	}) : /* @__PURE__ */ E(qn, {
		...n,
		children: t
	});
}
function Yr({ ref: e, ...t }) {
	let n = z(), r = C(null), i = G(r, e);
	return v(() => {
		if (n && r.current) return n.addSource(r.current);
	}, [n]), /* @__PURE__ */ E("video", {
		...t,
		ref: i
	});
}
//#endregion
export { En as GlassActionSheet, jn as GlassActionSheetAction, kn as GlassActionSheetDescription, An as GlassActionSheetPopup, On as GlassActionSheetTitle, Dn as GlassActionSheetTrigger, be as GlassButton, it as GlassCallout, qr as GlassColorPicker, zn as GlassComposer, Kt as GlassContextMenu, Xt as GlassContextMenuTrigger, At as GlassDialog, Lt as GlassDialogAction, It as GlassDialogActions, Rt as GlassDialogClose, Ft as GlassDialogDescription, Mt as GlassDialogPopup, Pt as GlassDialogTitle, jt as GlassDialogTrigger, ke as GlassGroup, Vn as GlassHighlight, Gt as GlassMenu, mn as GlassMenuActions, hn as GlassMenuHeading, pn as GlassMenuItem, ln as GlassMenuPopup, gn as GlassMenuSeparator, _n as GlassMenuSubmenu, yn as GlassMenuSubmenuPopup, vn as GlassMenuSubmenuTrigger, qt as GlassMenuTrigger, je as GlassMorph, Bn as GlassNotice, Ne as GlassPageControl, bn as GlassPopover, Sn as GlassPopoverClose, wn as GlassPopoverPopup, Cn as GlassPopoverTitle, xn as GlassPopoverTrigger, ye as GlassScene, Rn as GlassSearchField, Jr as GlassSegmented, Jn as GlassSegmentedItem, xr as GlassSelect, Dr as GlassSelectGroup, Or as GlassSelectLabel, Tr as GlassSelectOption, wr as GlassSelectPopup, kr as GlassSelectSeparator, Cr as GlassSelectTrigger, Xn as GlassSlider, we as GlassSurface, Yn as GlassSwitch, vr as GlassTab, _r as GlassTabBar, rr as GlassToolbar, ir as GlassToolbarButton, ar as GlassToolbarSeparator, or as GlassToolbarSpacer, Yr as GlassVideo, e as preloadGlass, _e as preloadGlassEngine, z as useGlassScene, ie as useGlassSurface, re as useGlassSurfaceContext, B as useGlassTelemetry, W as useGlassTone, R as useHasGlassScene };
