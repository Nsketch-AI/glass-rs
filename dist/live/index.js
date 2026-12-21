"use client";
import { a as e, c as t, d as n, g as r, i, l as a, r as o, s, t as c, x as l } from "./rubber-band-B527UXOF.js";
import { Children as u, cloneElement as d, createContext as f, createElement as p, isValidElement as m, useCallback as h, useContext as g, useEffect as _, useId as v, useInsertionEffect as y, useLayoutEffect as b, useMemo as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
import { createPortal as D } from "react-dom";
//#region vendor/moerat/src/react/hooks.ts
var O = f(null), k = f(null), A = f(null), j = f(null), M = /* @__PURE__ */ new WeakMap(), N = typeof window < "u" ? b : _;
function ee(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
var P = 500;
function F() {
	let e = S(-Infinity);
	return x(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < P;
			return e.current = -Infinity, t;
		}
	}), []);
}
var I, te = () => typeof matchMedia == "function" ? (I === void 0 && (I = matchMedia("(prefers-reduced-motion: reduce)") ?? null), I?.matches ?? !1) : !1, L = () => g(O) !== null, R = () => g(O)?.scene ?? null, z = () => g(O)?.engine ?? null, B = () => g(A);
function V() {
	let e = R(), [t, n] = C(null);
	return _(() => e?.telemetry.subscribe(n), [e]), t;
}
function ne(e) {
	let t = g(O), n = t?.scene ?? null, r = t?.fallback ?? null, i = g(j), [a, o] = C(null), [s, c] = C(null), l = S(e);
	N(() => {
		l.current = e;
	});
	let u = S(null);
	N(() => {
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
	let { radius: d, smoothing: f, material: p, tint: m, labelsInGlass: _, bleed: v, body: y, overhang: b, lensHeight: x, floating: w, shadowLift: T, appearance: E, adaptive: D, specular: k, steady: A } = e;
	return N(() => {
		if (!(!r || !a || y === !1)) return a.setAttribute("data-lg-fallback", ""), a.setAttribute("data-lg-appearance", E ?? r), () => {
			a.removeAttribute("data-lg-fallback"), a.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		a,
		E,
		y
	]), N(() => {
		if (!s) return;
		let e = u.current;
		u.current = null, !(e?.handle === s && W(e.options, l.current)) && s.update(l.current);
	}, [
		s,
		H(d),
		f,
		p,
		m,
		_,
		v,
		y,
		b,
		x,
		w,
		T,
		E,
		D,
		k,
		A
	]), {
		ref: h((e) => o(e), []),
		element: a,
		surface: s
	};
}
var H = (e) => Array.isArray(e) ? e.join(",") : e, U = [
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
function W(e, t) {
	if (H(e.radius) !== H(t.radius)) return !1;
	for (let n of U) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function G(e) {
	let t = g(A), n = e === void 0 ? t : e, [r, i] = C(n?.tone ?? null);
	return _(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function K(...e) {
	return h(q(...e), e);
}
function q(...e) {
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
function re(e, t, n) {
	let [r, i] = C(t), a = e !== void 0, o = a ? e : r, s = S(o), c = S(n);
	return N(() => {
		s.current = o, c.current = n;
	}), [o, h((e) => {
		Object.is(e, s.current) || (s.current = e, a || i(e), c.current?.(e));
	}, [a])];
}
function ie(e, t, n, r, i) {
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
function ae(e, t, n, r, i) {
	let a = g(O), o = a?.scene ?? null, s = a?.engine ?? null, c = i?.movesLayout ?? !1, l = i?.anchor, u = S(n);
	N(() => {
		u.current = n;
	});
	let d = S(null);
	return N(() => {
		if (!o || !s || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = l ? M.get(l) : void 0, r = i !== t;
			return i = t, r || o.layoutChanged || oe(e, n);
		} : r === "still" ? () => !1 : null, f = ie(e, t, () => u.current, s.sameShapes, a);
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
	]), h(() => {
		d.current?.wake(), o?.requestFrame();
	}, [o]);
}
var J = null, Y = NaN, X = !1;
function oe(e, t) {
	return (e !== Y || t !== J) && (Y = e, J = t, X = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running")), X;
}
var se = /* @__PURE__ */ new Map(), Z = () => {
	for (let [e, t] of se) e.style.inset !== t && (e.style.inset = t);
	se.clear();
};
function Q(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	se.size === 0 && queueMicrotask(Z), se.set(e, i);
}
function ce(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function le(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function $(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function ue(e, t, n, r = !0) {
	let i = S(n);
	N(() => {
		i.current = n;
	});
	let [a, o] = C(!1);
	return N(() => {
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
function de(e, t, n = !1) {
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
var fe = null, pe = null, me = () => fe ??= Promise.all([
	import("./engine-noI3_cDg.js"),
	import("./client-_xmVEBiX.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-BzcLD6Ru.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), pe = e), (e) => {
	throw fe = null, e;
}), he = () => {
	typeof window > "u" || (pe ? import("./client-_xmVEBiX.js").then((e) => e.warmRenderWorker()) : me()).catch(() => {});
};
function ge(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.specular, t.specular);
}
function _e({ captureRoot: e, captureClosest: t, material: n = "regular", appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, specular: u = !1, children: d, ref: f, ...p }) {
	let [m, h] = C(null), [g, _] = C(null), v = K(h, f), b = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		specular: u
	}, w = S(b);
	N(() => {
		w.current = b;
	});
	let E = S(null);
	y(() => r(), []), N(() => {
		if (!m) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? m.closest(t) : null, a = w.current;
			n = r.createGlassScene({
				root: e ?? i ?? m,
				...a
			}), E.current = {
				scene: n,
				options: a
			}, _({
				scene: n,
				engine: r
			});
		};
		return l(), pe ? i(pe) : me().then((e) => {
			r && i(e);
		}, (e) => {
			r && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			r = !1, n?.destroy(), _(null);
		};
	}, [
		m,
		e,
		t
	]);
	let D = g?.scene ?? null;
	N(() => {
		if (!D) return;
		let e = E.current;
		E.current = null;
		let t = {
			material: n,
			appearance: i,
			tintAmount: a,
			backdrop: o,
			telemetry: s,
			adaptive: c,
			specular: u
		};
		e?.scene === D && ge(e.options, t) || D.configure(t);
	}, [
		D,
		n,
		i,
		a,
		o,
		s,
		c,
		u
	]);
	let k = D ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, A = x(() => ({
		scene: D,
		engine: g?.engine ?? null,
		fallback: k,
		root: m
	}), [
		D,
		g,
		k,
		m
	]);
	return /* @__PURE__ */ T("div", {
		...p,
		ref: v,
		"data-lg-scene": "",
		children: /* @__PURE__ */ T(O, {
			value: A,
			children: d
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/button.tsx
function ve(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function ye({ specular: e, material: t, tint: n, radius: r, labelsInGlass: i, bleed: a, appearance: o, adaptive: s, pressScale: c, ref: l, type: u = "button", children: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: _, onKeyDown: v, onKeyUp: y, onBlur: b, ...C }) {
	let w = z(), D = g(j), { ref: O, surface: k, element: P } = ne({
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
	}), F = K(O, l), I = x(() => w?.createPressMachine({
		scale: c,
		reducedMotion: te
	}), [w, c]), L = S(null), R = S(null), B = S(null), V = ae(k, "press", (e, t, n) => {
		if (!I || !w) return {
			shapes: [],
			moving: !1
		};
		I.size(n.size.width, n.size.height);
		let r = I.advance(t), a = ve(r.body, n.size.width, n.size.height);
		return a ? M.set(n.element, r.body) : M.delete(n.element), R.current && (R.current.style.transform = i && !D ? "" : a), B.current && (B.current.style.transform = a), {
			shapes: !r.moving && !I.pressed && r.light === 0 && r.scale === 1 ? [] : w.pressShapes(r, n.radii),
			moving: r.moving
		};
	}, "still");
	N(() => {
		!C.disabled || !I?.pressed || (L.current = null, I.release(), V());
	}, [
		C.disabled,
		I,
		V
	]);
	let H = () => {
		C.disabled || !I || (I.press(), V());
	}, U = () => {
		L.current = null, I?.release(), V();
	};
	return /* @__PURE__ */ T("button", {
		...C,
		type: u,
		ref: F,
		"data-lg-button": "",
		onPointerDown: $((e) => {
			e.defaultPrevented || e.button !== 0 || L.current !== null || (L.current = e.pointerId, ee(e.currentTarget, e.pointerId), H());
		}, f),
		onPointerMove: $((e) => {
			e.pointerId !== L.current || !P || !I || (I.move(le(e, P)), V());
		}, p),
		onPointerUp: $((e) => {
			e.pointerId === L.current && U();
		}, m),
		onPointerCancel: $((e) => {
			e.pointerId === L.current && U();
		}, h),
		onLostPointerCapture: $((e) => {
			e.pointerId === L.current && U();
		}, _),
		onKeyDown: $((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && H();
		}, v),
		onKeyUp: $((e) => {
			(e.key === " " || e.key === "Enter") && U();
		}, y),
		onBlur: $(() => {
			I?.pressed && U();
		}, b),
		children: /* @__PURE__ */ E(A, {
			value: k,
			children: [/* @__PURE__ */ T("span", {
				ref: R,
				"data-lg-button-face": "",
				children: d
			}), "data-lg-select-trigger" in C && /* @__PURE__ */ T("span", {
				ref: B,
				"data-lg-select-ring": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function be({ onPointerDown: e, disabled: t, ...n }) {
	let r = xe(t);
	return /* @__PURE__ */ T("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function xe(e = !1, t = "action") {
	let n = R(), r = z(), i = S(null), a = S(null), o = S(null);
	return N(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), N(() => {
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
			let n = u.advance(t), r = ve(n.body, p, m);
			return r && c.style.getPropertyValue("--_lg-action-transform") !== r ? c.style.setProperty("--_lg-action-transform", r) : r || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !n.moving && a.current?.(), n.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			v(), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
//#endregion
//#region vendor/moerat/src/react/surface.tsx
function Se(e, t) {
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
function Ce(e) {
	let t = g(j), { enter: n, material: r, tint: i, radius: a, smoothing: o, labelsInGlass: s, bleed: c, floating: l, appearance: u, adaptive: f, specular: h, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ne({
		radius: a,
		smoothing: o,
		material: r,
		tint: i,
		labelsInGlass: s,
		bleed: c,
		floating: l,
		appearance: u,
		adaptive: f,
		specular: h,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), w = _ && m(_) ? _ : null, E = w?.type ?? v, D = E === "button" || E === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick, O = xe(!D || !!w?.props.disabled || !!x.disabled, "surface");
	if (D) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), O(t);
		}, x["data-lg-flex"] = "";
	}
	n && !t && (x["data-lg-enter"] = "");
	let k = K(S, b, w?.props.ref), M = /* @__PURE__ */ T(A, {
		value: C,
		children: y
	});
	return w ? d(w, {
		...Se(w.props, x),
		ref: k
	}, M) : p(v ?? "div", {
		...x,
		ref: k
	}, M);
}
//#endregion
//#region vendor/moerat/src/react/group.tsx
var we = 24 / 7.33, Te = /* @__PURE__ */ new WeakMap();
function Ee(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var De = 0;
function Oe({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: a = !1, liftable: o, adaptive: s, ref: c, children: l, ...u }) {
	let d = g(O)?.engine ?? null, f = S(/* @__PURE__ */ new Map()), p = S({
		surface: null,
		element: null
	}), m = S(0), _ = () => {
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
	}, { ref: y, surface: b, element: C } = ne({
		body: !1,
		...v(),
		floating: r,
		liftable: o,
		adaptive: s,
		labelsInGlass: a,
		..._(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	p.current = {
		surface: b,
		element: C
	};
	let w = K(y, c), E = h((e) => {
		let t = Ee(e);
		if (!d) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= d.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return (!e.radii || e.radiiKey !== r) && (e.radiiKey = r, e.radii = d.computedRadii(n, t.width, t.height)), e.radii;
	}, [d]), D = h(() => {
		let e = p.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * we * (Te.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
		for (let i of f.current.values()) {
			if (!i.element.isConnected || i.element.hasAttribute("data-lg-hidden")) continue;
			let a = ce(i.element, e), o = r ? a.width / (i.element.offsetWidth || 1) : 1;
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
				radii: E(i),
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
			let n = ce(t.element, e), r = Math.max(n.width, n.height) / 3;
			a = Math.max(a, -n.x + r, -n.y + r, n.x + n.width - o + r, n.y + n.height - s + r);
		}
		for (let e of n) a = Math.max(a, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - o, e.rect.y + e.rect.height - s);
		let c = Math.ceil((a + 4) / 32) * 32;
		return c > m.current && (m.current = c, p.current.surface?.update(_())), n;
	}, [E, i]), k = ae(b, "members", () => ({
		shapes: D(),
		moving: !1
	}), "layout"), M = h(() => {
		p.current.surface?.setShapes(D(), "members"), k();
	}, [D, k]), N = x(() => ({ join(e, t) {
		let n = {
			id: De += 1,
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
				return Ee(n);
			},
			get radii() {
				return E(n);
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
				n.layers.set(t, e), M();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, p.current.surface?.update({
					..._(),
					...v()
				}), M();
			},
			remove() {
				f.current.delete(n.id), M();
			}
		};
	} }), [M, E]);
	return /* @__PURE__ */ T("div", {
		"data-lg-group": "",
		...u,
		ref: w,
		children: /* @__PURE__ */ T(A, {
			value: b,
			children: /* @__PURE__ */ T(j, {
				value: N,
				children: l
			})
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/transition.ts
function ke(e, r, i, { enabled: o = !0, onRest: c, openResponse: l = .38, openDamping: u = .82, closeResponse: d = .28 } = {}) {
	let f = R(), p = S(s(Number(r))), m = S(i), h = S(c);
	return N(() => {
		m.current = i, h.current = c;
	}), N(() => {
		let r = p.current, i = Number(e);
		if (!o) {
			t(r, i);
			return;
		}
		if (te() || !r.active && r.value === i) {
			t(r, i), m.current(i), h.current?.();
			return;
		}
		a(r, i, {
			dampingRatio: e ? u : .94,
			response: e ? l : d
		}), m.current(r.value);
		let s = performance.now();
		return de(f, (e) => {
			let t = n(r, Math.max(0, e - s) / 1e3);
			return s = Math.max(s, e), m.current(r.value), t || h.current?.(), t;
		}, !0);
	}, [
		o,
		e,
		f,
		l,
		u,
		d
	]), p;
}
//#endregion
//#region vendor/moerat/src/react/morph.tsx
function Ae({ expanded: e, gap: t = 16, orientation: n = "horizontal", spacing: r = 12, style: i, children: a, ref: o, ...s }) {
	let c = S(null), l = K(c, o), d = R(), f = S([]), p = (e) => {
		let t = c.current;
		if (!t) return;
		let n = 1 - Math.min(1, Math.max(0, e)), r = 1 - n * n, i = Math.max(0, Math.min(1, (e - .25) * 2));
		Te.set(t, r);
		for (let [t, { piece: n, x: a, y: o }] of f.current.entries()) n.style.transform = `translate(${a * (1 - e)}px,${o * (1 - e)}px) scale(${t === 0 ? 1 : r})`, n.style.opacity = t === 0 ? "1" : String(i * i * (3 - 2 * i));
	}, m = ke(e, e, p, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return N(() => {
		let e = c.current;
		if (!e) return;
		let t = e.querySelectorAll(":scope > [data-lg-piece]"), n = () => {
			let n = e.clientWidth / 2, r = e.clientHeight / 2;
			f.current = Array.from(t, (e) => ({
				piece: e,
				x: n - e.offsetLeft - e.offsetWidth / 2,
				y: r - e.offsetTop - e.offsetHeight / 2
			})), p(m.current.value), d?.requestFrame();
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
		d,
		m
	]), /* @__PURE__ */ T(Oe, {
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
		children: u.toArray(a).map((t, n) => /* @__PURE__ */ T("div", {
			"data-lg-piece": "",
			inert: !e && n > 0,
			children: t
		}, typeof t == "object" && "key" in t ? t.key : n))
	});
}
//#endregion
//#region vendor/moerat/src/react/page-control.tsx
var je = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function Me({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 7, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: f, ...p }) {
	let [m, h] = re(t, n, r), g = S(null), _ = Math.max(0, je(e)), v = Math.min(_, Math.max(3, je(i))), y = (e) => Math.max(0, Math.min(_ - 1, je(e))), b = y(m), x = Math.min(_ - v, Math.max(0, b - Math.floor(v / 2)));
	if (!_ || _ === 1 && a) return null;
	let C = (e) => {
		let t = g.current;
		if (!t || o || e.pointerId !== t.id) return;
		let n = (e.clientX - t.start) * (t.rtl ? -1 : 1), r = Math.round(n / t.pitch), i = e.type === "pointerdown" ? Math.min(v - 1, Math.max(0, r)) : r;
		h(y(t.first + i));
	}, w = (e) => {
		g.current?.id === e.pointerId && (g.current = null);
	};
	return /* @__PURE__ */ T(Ce, {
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
			}, ee(t, e.pointerId), C(e);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || C(e);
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
		onKeyDown: $((e) => {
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
		children: /* @__PURE__ */ T("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: v }, (e, t) => {
				let n = x + t;
				return /* @__PURE__ */ T("span", {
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
var Ne = {
	dampingRatio: .74,
	response: .36
}, Pe = {
	dampingRatio: .86,
	response: .435
}, Fe = {
	dampingRatio: 1,
	response: .2
}, Ie = {
	dampingRatio: .74,
	response: .33
}, Le = {
	dampingRatio: .64,
	response: .41
}, Re = {
	dampingRatio: .75,
	response: .41
}, ze = {
	dampingRatio: .92,
	response: .4
}, Be = {
	dampingRatio: .76,
	response: .54
}, Ve = 1.24;
function He() {
	return {
		open: s(0),
		travel: s(0),
		kick: s(0),
		scale: s(Ve),
		round: s(1),
		label: s(0),
		trigger: s(1)
	};
}
function Ue(e, n, r) {
	let i = +!!n;
	a(e.open, i, n ? Ne : Pe), a(e.travel, i, n ? Fe : Ie);
	let o = Math.abs(e.open.value - i) >= .999 && Math.abs(e.kick.velocity) < .01;
	if (a(e.kick, 0, n ? Le : Re, o ? n ? 6.6 : 5.6 : void 0), a(e.scale, n ? 1 : .86, Be), a(e.round, 1 - i, ze), a(e.label, i, {
		dampingRatio: 1,
		response: n ? .28 : .114
	}), a(e.trigger, 1 - i, n ? {
		dampingRatio: .78,
		response: .165
	} : {
		dampingRatio: .66,
		response: .235
	}), r) for (let n of Object.values(e)) t(n, n.target);
}
function We(e, t) {
	let r = e.open.value, i = n(e.open, t);
	for (let r of [
		e.travel,
		e.kick,
		e.scale,
		e.label
	]) i = n(r, t) || i;
	let a = e.open.value, o = (e) => r === a ? t : t * Ke((a - e) / (a - r));
	return (!e.open.target || a > .78) && (i = n(e.round, !e.open.target || r >= .78 ? t : o(.78)) || i), (e.open.target || a < .44) && (i = n(e.trigger, e.open.target || r <= .44 ? t : o(.44)) || i), i;
}
var Ge = (e, t, n) => e + (t - e) * n, Ke = (e) => Math.min(1, Math.max(0, e));
function qe(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.side === "top" || t.side === "bottom", o = r.x + r.width / 2, s = r.y + r.height / 2, c = n.x + n.width / 2 - o, l = n.y + n.height / 2 - s, u = Math.max(0, e.open.value), d = i ? 0 : 18 / 56 * Math.min(r.width, r.height), f = Ge(d, n.width, u), p = f * Ge(1, n.height / Math.max(1, n.width), u), m = i ? 0 : .25 * e.travel.value, h = Ke(u / .25), g = i ? 0 : e.kick.value * (1 - Ke(-e.open.velocity) * (1 - h * h * (3 - 2 * h))), _ = o + c * (u + m * (1 - u) + (a ? 0 : g)) - f / 2, v = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, y = n.y + v * n.height, b = Ge(s + (v - .5) * d + l * m, y, u) + l * g - v * p, x = t.pressed, S = Math.max(0, e.trigger.value), C = S * (x && r.width ? x.width / r.width : 1), w = S * (x && r.height ? x.height / r.height : 1), T = r.width * C, E = r.height * w, D = Math.max(0, Math.min(f, p) / 2), O = c * m + (x ? x.x + (x.width - r.width) / 2 : 0) * S, k = l * m + (x ? x.y + (x.height - r.height) / 2 : 0) * S;
	if (!i && C > 0) {
		let t = _ + f / 2, n = b + D + (p - 2 * D) * v, r = t - o - O, i = n - s - k, a = Ke(1 - .86 * (D + Math.min(T, E) / 2) / Math.max(1, Math.hypot(r, i))) * Ke(Math.abs(e.open.velocity) / 3);
		O += r * a, k += i * a;
	}
	let A = t.listbox ? Ke((u - .62) / .32) : 0, j = 1 - A * A * (3 - 2 * A);
	return {
		panel: {
			x: _,
			y: b,
			width: f,
			height: p
		},
		corner: Ge(Math.min(D, t.radius), D, Ke(e.round.value)),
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
		merge: i ? 0 : Math.min(r.width, r.height) * .43 * Ke(u / .125),
		grown: u,
		iconAlpha: i ? 1 - Ke(u) : Ke(e.trigger.value),
		contentAlpha: Ke(e.label.value),
		contentScale: Ge(1, e.scale.value, j),
		blur: 3.4 * (1 - Ke(e.label.value)),
		shift: {
			x: (_ + f / 2 - n.x - n.width / 2) * j,
			y: (b + v * p - y) * j
		},
		anchorRest: `50% ${v * 100}%`
	};
}
function Je(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function Ye(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
//#endregion
//#region vendor/moerat/src/react/panel-morph.ts
var Xe = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function Ze(e, t, n, r = 1, i = null) {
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
function Qe(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function $e(e, t, n) {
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
function et({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, listbox: d = !1, popupTint: f, immediate: p = !1, onClosed: m }) {
	let h = p || te() || !!s?.error;
	Ue(e, t, h);
	let g = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && g) {
		let e = _.button, t = _.panel, n = M.get(r), i = n ? Math.max(-n.x, -n.y, n.x + n.width - e.width, n.y + n.height - e.height) : 0;
		c.update({ overhang: Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - t.width, e.y + e.height - t.height) + Math.min(e.width, e.height) * .43 + Math.max(8, i)) }), r.setAttribute("data-lg-hidden", "");
	}
	g && $e(o.current, _.button, r);
	let v = () => {
		let s = n.current;
		if (!s) return;
		let p = qe(e, {
			...s,
			pressed: g ? M.get(r) : void 0,
			seedless: !g,
			listbox: d,
			radius: l
		}), m = p.panel, h = !f?.current && r.hasAttribute("data-invalid") ? Xe : null, _ = [Ze(m, p.corner, p.merge, g ? 1 : Math.min(1, p.grown / .35))];
		g && p.buttonScale > .01 && _.push(Ze(p.button, Infinity, p.merge, 1, h)), c?.setShapes(_, "morph");
		let { width: v, height: y } = s.panel;
		i.style.clipPath = p.grown >= .998 && t ? "" : `inset(${m.y}px ${v - m.x - m.width}px ${y - m.y - m.height}px ${m.x}px round ${p.corner}px)`;
		let b = Math.abs(p.contentScale - 1) < 5e-4 && Math.abs(p.shift.x) < .05 && Math.abs(p.shift.y) < .05;
		if (a.style.transformOrigin = b ? "" : p.anchorRest, a.style.transform = b ? "" : `translate3d(${p.shift.x}px,${p.shift.y}px,0) scale(${p.contentScale})`, a.style.opacity = p.contentAlpha >= .999 ? "" : String(p.contentAlpha), Ye(a, t ? Je(p.blur, p.contentAlpha) : ""), !u) return;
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
		Qe(r), m();
	};
	if (v(), h) {
		y();
		return;
	}
	let b = performance.now();
	return de(s, (n) => {
		let r = Math.max(0, (n - b) / 1e3);
		b = Math.max(n, b);
		let i = We(e, r);
		return v(), !i || !t && e.open.value <= .006 && (!g || Math.abs(1 - e.trigger.value) < .012) ? (y(), !1) : !0;
	}, !i.hasAttribute("data-lg-ignore"));
}
//#endregion
//#region vendor/moerat/src/react/callout.tsx
var tt = 10;
function nt(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - tt / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: tt,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: tt,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: tt
	} : {
		x: -11,
		y: l,
		width: 12,
		height: tt
	};
}
function rt({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = it({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ T("div", {
		...c,
		ref: l,
		children: /* @__PURE__ */ T(A, {
			value: u,
			children: s
		})
	});
}
function it({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o }) {
	let { ref: s, element: c, surface: l } = ne({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), u = K(s, o), d = R();
	return N(() => d?.requestFrame(), [d, e]), ae(e ? l : null, "callout", (n, r, i) => {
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
		let l = ce(e, c), u = M.get(e), d = nt(i.size, t, u ? {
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
var at = {
	dampingRatio: .72,
	response: .34
}, ot = {
	dampingRatio: .96,
	response: .19
}, st = {
	dampingRatio: .82,
	response: .32
}, ct = {
	dampingRatio: .96,
	response: .19
}, lt = {
	dampingRatio: 1,
	response: .16
}, ut = {
	dampingRatio: 1,
	response: .135
}, dt = {
	dampingRatio: 1,
	response: .22
}, ft = {
	dampingRatio: 1,
	response: .15
}, pt = .88, mt = .91, ht = 8, gt = 4;
function _t(e = ht) {
	return {
		scale: s(pt),
		shift: s(e),
		alpha: s(0),
		scrim: s(0)
	};
}
function vt(e, n, r, i = gt) {
	a(e.scale, n ? 1 : mt, n ? at : ot), a(e.shift, n ? 0 : i, n ? st : ct), a(e.alpha, +!!n, n ? lt : ut), a(e.scrim, +!!n, n ? dt : ft), r && (t(e.scale, e.scale.target), t(e.shift, e.shift.target), t(e.alpha, e.alpha.target), t(e.scrim, e.scrim.target));
}
function yt(e, t) {
	let r = n(e.scale, t);
	return r = n(e.shift, t) || r, r = n(e.alpha, t) || r, r = n(e.scrim, t) || r, r;
}
var bt = (e) => Math.min(1, Math.max(0, e));
function xt(e, t, n) {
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
var St = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function Ct(e) {
	return [...e.querySelectorAll(St)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var wt = (e) => e.props, Tt = (e) => e && m(e) ? wt(e).ref : void 0, Et = (e) => e, Dt = f(null), Ot = (e) => {
	let t = g(Dt);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function kt({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: a }) {
	let [o, s] = re(e, t, n), c = v(), l = S(null), [u, d] = C(null), [f, p] = C(0), [m, g] = C(0), _ = h(() => (p((e) => e + 1), () => p((e) => Math.max(0, e - 1))), []), y = h(() => (g((e) => e + 1), () => g((e) => Math.max(0, e - 1))), []);
	return /* @__PURE__ */ T(Dt, {
		value: x(() => ({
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
			registerDescription: y,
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
			y,
			u
		]),
		children: a
	});
}
function At({ render: e, ref: t, onClick: n, ...r }) {
	let i = Ot("GlassDialogTrigger"), a = K(i.trigger, t, Tt(e)), o = {
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.popupId : void 0,
		onClick: $((e) => {
			e.defaultPrevented || i.setOpen(!i.open);
		}, n)
	};
	if (e && m(e)) {
		let { children: t, ...n } = r;
		return d(Et(e), {
			...Se(wt(e), {
				...n,
				...o
			}),
			ref: a
		}, t ?? wt(e).children);
	}
	return /* @__PURE__ */ E(ye, {
		...r,
		...o,
		ref: a,
		specular: !1,
		"data-lg-face-proxied": i.faceHost ? "" : void 0,
		children: [r.children, i.faceHost && D(r.children, i.faceHost)]
	});
}
function jt({ container: e, ...t }) {
	let n = g(O), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? D(/* @__PURE__ */ T(j, {
		value: null,
		children: /* @__PURE__ */ T(Mt, { ...t })
	}), r) : null;
}
function Mt({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: s = !0, contained: c = !1, autoFocus: l = !0, style: u, children: d, onKeyDown: f, ref: p, ...m }) {
	let h = Ot("GlassDialogPopup"), g = R(), [v, y] = C(h.open), b = S(null), x = S(null), w = S(null), D = S(null), O = S(null), k = S(!1);
	h.open && !v && y(!0);
	let { ref: j, surface: M } = ne({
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
	}), ee = K(b, j, p);
	if (N(() => {
		if (!v) return;
		let e = b.current, t = x.current;
		if (!e || !t) return;
		let n = h.open, r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = D.current ??= _t(o), c = te(), l = !!(M && g && !g.error);
		vt(s, n, c, o);
		let u = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = bt(s.alpha.value), u = bt(s.scrim.value), d = n ? 3.2 * (1 - c) : 0;
			w.current && (w.current.style.opacity = String(u));
			let f = n && Math.abs(a - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) M?.setShapes([], "dialog");
				else {
					let t = M?.size.width || e.offsetWidth, n = M?.size.height || e.offsetHeight, r = t * a, s = n * a, l = (t - r) / 2, u = (n - s) / 2 + o;
					M?.setShapes([xt({
						x: l,
						y: u,
						width: r,
						height: s
					}, i * a, c)], "dialog");
				}
				e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, t.style.opacity = c >= .998 ? "" : String(c), Ye(t, Je(d, c));
			} else e.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, e.style.opacity = c >= .998 ? "" : String(c), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), Ye(t, Je(d, c));
		}, d = () => {
			if (n) {
				l && M?.setShapes([], "dialog"), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), w.current && (w.current.style.opacity = "1");
				return;
			}
			D.current = null, y(!1);
		};
		if (u(), c) {
			d();
			return;
		}
		let f = performance.now();
		return de(g, (e) => {
			let t = Math.max(0, (e - f) / 1e3);
			f = Math.max(e, f);
			let r = yt(s, t);
			return u(), !r || !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (d(), !1) : !0;
		}, r);
	}, [
		h.open,
		v,
		g,
		M,
		i,
		a
	]), _(() => {
		if (h.open && !k.current) {
			k.current = !0;
			let e = document.activeElement;
			if (O.current = e instanceof HTMLElement ? e : null, l && b.current) {
				let e = b.current;
				(e.querySelector("[autofocus]") ?? Ct(e)[0] ?? e).focus({ preventScroll: !0 });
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
	]), _(() => {
		if (!h.open || !h.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), h.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [h]), !v) return null;
	let P = (e) => {
		let t = b.current;
		if (!(e.defaultPrevented || !t) && e.key === "Tab") {
			let n = Ct(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? (document.activeElement === r || !t.contains(document.activeElement)) && (e.preventDefault(), i.focus({ preventScroll: !0 })) : (document.activeElement === i || !t.contains(document.activeElement)) && (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ E("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": c ? "" : void 0,
		style: { pointerEvents: h.open ? void 0 : "none" },
		children: [/* @__PURE__ */ T("div", {
			ref: w,
			"data-lg-dialog-backdrop": "",
			"data-dim": s ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				h.open && h.dismissible && e.target === e.currentTarget && h.setOpen(!1);
			}
		}), /* @__PURE__ */ T("div", {
			...m,
			ref: ee,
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
			onKeyDown: $(P, f),
			children: /* @__PURE__ */ T(A, {
				value: M,
				children: /* @__PURE__ */ T("div", {
					ref: x,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: d
				})
			})
		})]
	});
}
function Nt({ id: e, children: t, ...n }) {
	let r = Ot("GlassDialogTitle"), i = r.registerTitle;
	return N(() => i(), [i]), /* @__PURE__ */ T("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function Pt({ id: e, ...t }) {
	let n = Ot("GlassDialogDescription"), r = n.registerDescription;
	return N(() => r(), [r]), /* @__PURE__ */ T("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function Ft({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ T("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function It({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = Ot("GlassDialogAction");
	return /* @__PURE__ */ T(be, {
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
function Lt({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ T(It, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
//#endregion
//#region vendor/moerat/src/react/menu.tsx
var Rt = {
	dampingRatio: .75,
	response: .35
}, zt = {
	dampingRatio: .8,
	response: .49
}, Bt = .4, Vt = f(null), Ht = f(null), Ut = (e) => {
	let t = g(Vt);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function Wt({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, a] = re(e, t, n), o = S(null), [s, c] = C(null), [l, u] = C(null), d = S(null), f = v(), p = h((e, t, n) => {
		e ? (d.current = t === "trigger" ? null : t ?? "panel", c(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && o.current?.focus({ preventScroll: !0 }), a(e);
	}, [a]);
	return /* @__PURE__ */ T(Vt, {
		value: x(() => ({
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
var Gt = Wt;
function Kt({ ref: e, onClick: t, onKeyDown: n, render: r, ...i }) {
	let a = Ut("GlassMenuTrigger"), o = K(a.trigger, e, Zt(r)), s = {
		id: a.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": a.open,
		"aria-controls": a.open ? a.popupId : void 0,
		"data-lg-menu-open": a.open ? "" : void 0,
		onClick: $((e) => {
			e.defaultPrevented || a.setOpen(!a.open, e.detail === 0 ? "first" : "panel");
		}, t),
		onKeyDown: $((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), a.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, n)
	};
	if (r && m(r)) {
		let { children: e, ...t } = i;
		return d(Qt(r), {
			...Se(Xt(r), {
				...t,
				...s
			}),
			ref: o
		}, e ?? Xt(r).children);
	}
	let c = /* @__PURE__ */ T("span", {
		"data-lg-menu-face": "",
		children: i.children
	});
	return /* @__PURE__ */ E(ye, {
		...i,
		...s,
		ref: o,
		specular: !1,
		"data-lg-face-proxied": a.faceHost ? "" : void 0,
		children: [c, a.faceHost && D(c, a.faceHost)]
	});
}
var qt = 500, Jt = 10;
function Yt({ render: e, disabled: t = !1, ignore: n, ref: r, children: i, onContextMenu: a, onKeyDown: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, ...f }) {
	let p = Ut("GlassContextMenuTrigger"), h = K(p.trigger, r, Zt(e)), g = S(null), v = () => {
		g.current && window.clearTimeout(g.current.timer), g.current = null;
	};
	_(() => () => {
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
		tabIndex: f.tabIndex ?? (t ? void 0 : 0),
		"aria-haspopup": t ? void 0 : "menu",
		"aria-controls": p.open ? p.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": p.open ? "" : void 0,
		onContextMenu: $((e) => {
			b(e) && (e.preventDefault(), v(), y(e.clientX, e.clientY, "panel"));
		}, a),
		onKeyDown: $((e) => {
			if (!t && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				y(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, o),
		onPointerDown: $((e) => {
			if (e.pointerType !== "touch" || !b(e)) return;
			v();
			let { clientX: t, clientY: n } = e;
			g.current = {
				x: t,
				y: n,
				timer: window.setTimeout(() => y(t, n, "panel"), qt)
			};
		}, s),
		onPointerMove: $((e) => {
			let t = g.current;
			t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Jt && v();
		}, c),
		onPointerUp: $(v, l),
		onPointerCancel: $(v, u)
	};
	return e && m(e) ? d(Qt(e), {
		...Se(Xt(e), {
			...f,
			...x
		}),
		ref: h
	}, i ?? Xt(e).children) : /* @__PURE__ */ T("div", {
		...f,
		...x,
		ref: h,
		children: i
	});
}
var Xt = (e) => e.props, Zt = (e) => e && m(e) ? Xt(e).ref : void 0, Qt = (e) => e, $t = "[data-lg-menu-item]:not([aria-disabled=true])", en = 150, tn = 600, nn = 8, rn = () => document.documentElement.clientHeight || window.innerHeight;
function an(e, t, n) {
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
var on = 6;
function sn(e, t, n, r, i, a, o) {
	let s = document.documentElement.clientWidth || window.innerWidth, c = rn(), l = nn, u = n === "top" || n === "bottom", d = u ? e.y : e.x, f = u ? e.height : e.width, p = u ? c : s, m = u ? t.height : t.width, h = o === "over" ? d + i : d + f + i, g = o === "over" ? d + f - i : d - i, _ = p - l - h, v = g - l, y = n === "bottom" || n === "right", b = y;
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
function cn(e) {
	return /* @__PURE__ */ T(ln, { ...e });
}
function ln(e) {
	let t = Ut("GlassMenuPopup"), n = g(O);
	if (t.sub && !t.stacked) return /* @__PURE__ */ T(un, { ...e });
	let { container: r, ...i } = e, a = r ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return a ? D(/* @__PURE__ */ T(j, {
		value: null,
		children: /* @__PURE__ */ T(un, { ...i })
	}), a) : null;
}
function un({ side: e = "bottom", align: r = "start", offset: i = 0, alignOffset: o = 0, material: c, tint: l, appearance: u, radius: d = 32, maxHeight: f = 532, width: p, style: m, children: v, onKeyDown: y, onPointerMove: b, onPointerLeave: D, ref: O, role: j = "menu", alignItem: M = !1, keepTrigger: ee = !1, ...P }) {
	let F = Ut("GlassMenuPopup"), I = R(), L = S(null), [z, B] = C(F.open), [V, H] = C(null), U = S(F.open);
	N(() => {
		U.current = F.open;
	}, [F.open]);
	let W = S(null), G = S(null), q = S(void 0), re = S({
		text: "",
		at: 0
	});
	_(() => () => clearTimeout(q.current), []);
	let [ie, ae] = C({
		open: null,
		swapped: !1,
		stacked: !1
	}), J = ie.open, Y = h((e, t = !1) => ae((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), X = x(() => ({
		openSub: F.open ? J : null,
		swapped: ie.swapped,
		closing: !F.open,
		setOpenSub: Y
	}), [
		J,
		ie.swapped,
		Y,
		F.open
	]), oe = (e) => [...e.querySelectorAll($t)].filter((t) => t.closest("[data-lg-menu-popup]") === e), se = S(s());
	F.open && !z && B(!0);
	let Z = S(null), Q = S(null), ce = S(null), [le, ue] = C({
		up: !1,
		down: !1
	}), fe = h(() => {
		let e = Z.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		ue((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), pe = F.setFaceHost, me = h((e) => {
		ce.current = e, pe(e);
	}, [pe]), he = S(null), ge = S(null), _e = S(null), ve = S(!1), { ref: ye, surface: be } = ne({
		body: !0,
		floating: !0,
		liftable: !F.sub,
		shadowLift: 1,
		material: c,
		tint: l,
		appearance: u,
		specular: !1,
		radius: d,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), xe = K(L, ye, O), Se = h(() => {
		let t = L.current, n = Z.current;
		if (!t || !n) return;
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
			let e = a.closest("[data-lg-menu-content]"), n = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: n - 10
			}, t.style.width = `${c.width}px`;
		}
		t.style.setProperty("--lg-anchor-width", `${c.width}px`);
		let u = {
			width: t.offsetWidth,
			height: Math.min(f, n.scrollHeight)
		}, d = getComputedStyle(t).direction === "rtl" && (e === "bottom" || e === "top") && r !== "center" ? r === "start" ? "end" : "start" : r, p = sn(c, u, l ? "bottom" : e, s || l ? "start" : d, s || l ? 0 : i, l ? 0 : F.sub ? o - on : o, F.sub && !l || ee ? "beside" : "over");
		F.sub && (t.style.transformOrigin = p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), h = p.top;
		if (l) h = Math.min(Math.max(nn, c.y), rn() - nn - p.maxHeight);
		else if (M && !F.sub && !s && !ee) {
			let e = n.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? n.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ve.current && n.scrollHeight > p.maxHeight && (ve.current = !0, n.scrollTop = Math.max(0, Math.min(n.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - n.scrollTop, r = c.y + c.height / 2 - t;
				h = Math.min(Math.max(nn, r), rn() - nn - p.maxHeight);
			}
		}
		let g = Math.round(h);
		t.style.left = `${m}px`, t.style.top = `${g}px`, t.style.maxHeight = `${Math.floor(p.maxHeight)}px`, t.dataset.side = p.side;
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
		if (ee) {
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
		he.current = {
			panel: _,
			button: v,
			side: p.side
		}, !F.sub && !s && !ee && a && $e(ce.current, he.current.button, a), fe();
	}, [
		F.sub,
		F.stacked,
		F.trigger,
		F.point,
		e,
		r,
		i,
		o,
		f,
		M,
		ee,
		fe
	]), Ce = g(k);
	N(() => {
		let e = L.current;
		if (!(!z || !Ce || !e || F.point)) return Ce.add(e), () => {
			Ce.delete(e);
		};
	}, [
		z,
		Ce,
		F.point
	]), N(() => {
		if (!z) return;
		Se();
		let e = 0, t = (t) => {
			t?.target === Z.current || e || (e = requestAnimationFrame(() => {
				e = 0, Se();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (Z.current && n.observe(Z.current), F.trigger.current && n.observe(F.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		z,
		Se,
		F.trigger
	]);
	let we = S(l);
	N(() => {
		we.current = l;
	}, [l]), N(() => {
		if (F.sub || !z) return;
		let e = L.current, t = Q.current, n = Z.current, r = F.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = F.open, a = F.point;
		return i && a !== _e.current && (ge.current = null, H(null), Y(null)), _e.current = a, et({
			state: ge.current ??= He(),
			opening: i,
			geometry: he,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ce,
			scene: I,
			surface: be,
			radius: d,
			replace: !a && !ee,
			listbox: j === "listbox",
			popupTint: we,
			onClosed() {
				ge.current = null, B(!1);
			}
		});
	}, [
		F.open,
		F.sub,
		F.trigger,
		F.point,
		z,
		I,
		d,
		be,
		Se,
		j,
		Y,
		ee
	]), N(() => {
		if (F.sub) return;
		let e = F.trigger.current;
		return () => {
			e && Qe(e);
		};
	}, [
		F.sub,
		F.trigger,
		z
	]), N(() => {
		if (!F.sub || !z) return;
		let e = L.current;
		if (!e) return;
		let r = +!!F.open, i = F.stacked ? {
			dampingRatio: .86,
			response: F.open ? .4 : .25
		} : F.open ? Rt : zt, o = se.current, s = F.stacked ? F.trigger.current?.closest("[data-lg-menu-popup]") : null, c = s?.querySelector(":scope > [data-lg-menu-clip]");
		if (F.dismissing && s && c && !te() && !I?.error) {
			let n = Math.max(0, Math.min(1, o.value)), r = e.animate([{
				opacity: Math.min(1, n * 4),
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
			}), i = c.animate([{ opacity: 1 - n * .5 }, { opacity: 0 }], {
				duration: 84,
				fill: "forwards"
			}), a = s.animate([{ scale: String(1 - n * .03125) }, { scale: "1" }], { duration: 84 });
			return r.onfinish = () => {
				t(o, 0), B(!1);
			}, () => {
				r.cancel(), i.cancel(), a.cancel();
			};
		}
		let l = () => {
			s && (s.style.scale = ""), c && (c.style.opacity = "");
		}, u = performance.now(), f = () => {
			let t = o.value, n = he.current;
			if (F.stacked && n && Q.current) {
				s && (s.style.scale = String(1 - .03125 * t)), c && (c.style.opacity = String(1 - .5 * t));
				let { width: r, height: i } = n.panel, a = Math.min(64, i), o = a + (i - a) * t, l = (1 - t) * on, u = {
					x: l,
					y: 0,
					width: r - 2 * l,
					height: o
				};
				be?.setShapes([Ze(u, d, 0, Math.min(1, t * 2.5))], "stack"), Q.current.style.clipPath = t >= 1 ? "" : `inset(0 ${l}px ${i - o}px round ${d}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let r = Bt + (1 - Bt) * t;
			e.style.scale = Math.abs(r - 1) < .001 ? "" : `${r}`, e.style.opacity = t >= 1 ? "" : `${Math.min(1, Math.max(0, t * 2.2))}`, e.style.setProperty("--lg-menu-content", `${Math.min(1, Math.max(0, (t - .45) / .45))}`);
		};
		if (te() || F.instant || I?.error) {
			t(o, r), f(), l(), F.open && F.stacked && be?.setShapes([], "stack"), F.open || B(!1);
			return;
		}
		a(o, r, i);
		let p = (e) => {
			let t = n(o, Math.max(0, (e - u) / 1e3));
			return u = Math.max(u, e), f(), t ? !0 : (l(), F.open && F.stacked && be?.setShapes([], "stack"), F.open || B(!1), !1);
		};
		f();
		let m = de(I, p, !0);
		return () => {
			m(), l();
		};
	}, [
		F.open,
		F.instant,
		F.dismissing,
		F.sub,
		F.stacked,
		F.trigger,
		z,
		I,
		be,
		d
	]);
	let Te = F.open && ie.stacked, Ee = h((e) => {
		if (!e) return;
		L.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = Z.current;
		if (t) {
			let n = e.offsetTop - on, r = e.offsetTop + e.offsetHeight + on;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		H(e);
	}, []);
	if (_(() => {
		if (!F.open) return;
		let e = L.current;
		if (!e) return;
		let t = () => oe(e), n = F.focusOnOpen.current;
		if (F.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? Ee(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		F.open,
		F.focusOnOpen,
		Ee
	]), _(() => {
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
	}, [F]), _(() => {
		F.open || (ve.current = !1, clearTimeout(q.current), q.current = void 0, W.current = null, G.current = null, re.current = {
			text: "",
			at: 0
		}, H(null), Y(null));
	}, [F.open, Y]), !z) return null;
	let De = (e) => {
		let t = L.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = oe(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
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
				let t = performance.now(), i = re.current, a = e.key.toLocaleLowerCase();
				if (i.text = t - i.at > tn || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
				let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
				c && (e.preventDefault(), Ee(c));
				return;
			}
		}
		e.preventDefault(), Ee(n[(i + n.length) % n.length]);
	};
	return /* @__PURE__ */ T("div", {
		...P,
		ref: xe,
		id: F.popupId,
		role: j,
		"aria-labelledby": P["aria-label"] ? void 0 : P["aria-labelledby"] ?? F.triggerId,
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
			transformOrigin: F.sub ? void 0 : r === "end" ? "100% 0%" : r === "center" ? "50% 0%" : "0% 0%",
			width: p,
			borderRadius: d,
			"--lg-menu-radius": `${d}px`,
			...m
		},
		onKeyDown: $(De, y),
		onPointerMove: $((e) => {
			if (!F.open || Te || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = G.current;
			G.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(q.current), q.current = void 0, W.current = null;
				return;
			}
			let i = r?.closest($t) ?? null;
			if (!i && !J && H(null), !i || i === V) {
				i === V && (clearTimeout(q.current), q.current = void 0, W.current = null);
				return;
			}
			if (W.current === i) return;
			let a = () => {
				if (q.current = void 0, W.current = null, !U.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), H(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== J && Y(e);
			};
			clearTimeout(q.current), q.current = void 0, W.current = null;
			let o = J !== null && i.dataset.lgSubmenu !== J ? L.current?.querySelector(`[data-lg-menu-submenu]:has(> [data-lg-submenu="${J}"]) > [data-lg-menu-popup]`) : null;
			o && n && an(n, t, o.getBoundingClientRect()) ? (W.current = i, q.current = window.setTimeout(a, en)) : a();
		}, b),
		onPointerLeave: $(() => {
			clearTimeout(q.current), q.current = void 0, W.current = null, !(J !== null || !F.open || L.current?.matches(":focus-within") === !1) && (H(null), L.current?.focus({ preventScroll: !0 }));
		}, D),
		children: /* @__PURE__ */ T(A, {
			value: be,
			children: /* @__PURE__ */ E(Ht, {
				value: X,
				children: [!F.sub && !F.point && !ee && !!(I && !I.error) && /* @__PURE__ */ T("div", {
					ref: me,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ E("div", {
					ref: Q,
					inert: Te,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						le.up && /* @__PURE__ */ T("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ T("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ T("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ E("div", {
							ref: Z,
							"data-lg-menu-content": "",
							"data-scroll-top": le.up ? "" : void 0,
							"data-scroll-bottom": le.down ? "" : void 0,
							onScroll: fe,
							children: [
								/* @__PURE__ */ T(dn, { target: Te || !F.open ? null : V }),
								F.stacked && /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => F.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), F.setOpen(!1, "trigger"));
									},
									children: [F.back, /* @__PURE__ */ T("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ T("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ T(hn, {})] }),
								v
							]
						}),
						le.down && /* @__PURE__ */ T("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ T("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ T("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function dn({ target: e }) {
	return N(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function fn({ onSelect: e, closeOnSelect: t = !0, disabled: n = !1, icon: r, subtitle: i, destructive: a, detail: o, role: s = "menuitem", checked: c, current: l, tint: u, label: f, render: p, children: h, onClick: g, onKeyDown: _, ref: v, ...y }) {
	let b = Ut("GlassMenuItem"), x = xe(n, "row"), C = S(null), D = K(C, v, Zt(p)), O = () => {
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
		"data-lg-label": f ?? (typeof h == "string" ? h : void 0),
		onClick: $((e) => {
			if (n) {
				e.preventDefault();
				return;
			}
			e.defaultPrevented || O();
		}, n ? void 0 : g),
		onKeyDown: $((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), C.current?.click());
		}, n ? void 0 : _)
	}, A = /* @__PURE__ */ E(w, { children: [
		r !== void 0 && /* @__PURE__ */ T("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: r
		}),
		/* @__PURE__ */ E("span", {
			"data-lg-menu-label": "",
			children: [h, i != null && /* @__PURE__ */ T("span", {
				"data-lg-menu-subtitle": "",
				children: i
			})]
		}),
		o !== void 0 && /* @__PURE__ */ T("span", {
			"data-lg-menu-detail": "",
			children: o
		}),
		s !== "menuitem" && /* @__PURE__ */ T("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: c && /* @__PURE__ */ T("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (p && m(p)) {
		let e = Se(Xt(p), {
			...y,
			...k
		});
		return n && (e.onClick = k.onClick, e.onKeyDown = k.onKeyDown), d(Qt(p), {
			...e,
			ref: D
		}, A);
	}
	return /* @__PURE__ */ T("div", {
		...y,
		...k,
		ref: D,
		children: A
	});
}
function pn(e) {
	return /* @__PURE__ */ T("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function mn(e) {
	return /* @__PURE__ */ T("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function hn(e) {
	return /* @__PURE__ */ T("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function gn({ onOpenChange: e, presentation: t = "stack", children: n, ...r }) {
	let i = Ut("GlassMenuSubmenu"), a = g(Ht), o = v(), s = S(e);
	N(() => {
		s.current = e;
	}, [e]);
	let c = S(null), l = S(null), d = a?.openSub === o, f = t === "stack", p = u.toArray(n).find((e) => m(e) && e.type === _n)?.props, y = S(!1);
	N(() => {
		!d && y.current && (y.current = !1, c.current?.focus({ preventScroll: !0 }));
	}, [d]);
	let b = S(d);
	_(() => {
		b.current !== d && (b.current = d, s.current?.(d));
	}, [d]);
	let C = h((e, t) => {
		e && (l.current = t === "trigger" ? null : t ?? "none"), y.current = !e && t === "trigger", a?.setOpenSub(e ? o : null, e && f);
	}, [
		a,
		o,
		f
	]), D = x(() => ({
		open: d,
		setOpen: C,
		closeAll: i.closeAll,
		sub: !0,
		rootId: i.rootId,
		stacked: f,
		dismissing: a?.closing,
		back: /* @__PURE__ */ E(w, { children: [p?.icon && /* @__PURE__ */ T("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: p.icon
		}), /* @__PURE__ */ T("span", {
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
		d,
		C,
		i.rootId,
		i.closeAll,
		a?.swapped,
		a?.closing,
		o,
		p,
		f
	]);
	return /* @__PURE__ */ T("div", {
		"data-lg-menu-submenu": "",
		...r,
		children: /* @__PURE__ */ T(Vt, {
			value: D,
			children: n
		})
	});
}
function _n({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = Ut("GlassMenuSubmenuTrigger"), m = xe(i, "row"), h = K(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ E("div", {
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
		onClick: $((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: $((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ T("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ E("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ T("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ T("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ T("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ T("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function vn({ side: e = "right", offset: t = 10, ...n }) {
	return /* @__PURE__ */ T(cn, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
//#endregion
//#region vendor/moerat/src/react/popover.tsx
var yn = kt, bn = At, xn = Lt, Sn = Nt;
function Cn({ container: e, ...t }) {
	let n = g(O), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? D(/* @__PURE__ */ T(j, {
		value: null,
		children: /* @__PURE__ */ T(wn, { ...t })
	}), r) : null;
}
function wn({ side: e = "auto", align: r = "center", offset: i, arrow: o = !0, replaceTrigger: c = !1, radius: l = 24, material: u, tint: d, appearance: f, adaptive: p, width: m = 300, maxHeight: h = Infinity, autoFocus: v = !0, ref: y, style: b, children: x, onPointerDownCapture: w, onFocusCapture: D, onKeyDown: j, ...M }) {
	let ee = Ot("GlassPopoverPopup"), P = g(O)?.scene ?? null, { open: F, trigger: I, dismissible: L, setOpen: R } = ee, [z, B] = C(F), [V, ne] = C(null), H = S(null), U = S(null), W = S(null), G = c && !!P && !P.error, q = S(null), re = S(null), ie = S(null), ae = K(ie, ee.setFaceHost), { merged: J, surface: Y } = it({
		pointAt: o && !c ? V : null,
		radius: l,
		material: u,
		tint: d,
		appearance: f,
		adaptive: p,
		ref: K(H, y)
	}), X = S({
		x: .16,
		y: .16,
		dx: 0,
		dy: 0
	}), [oe] = C(() => /* @__PURE__ */ new Set()), [se] = C(() => ({
		x: s(),
		y: s()
	})), Z = S(/* @__PURE__ */ new WeakSet()), Q = S(!1);
	return F && !z && B(!0), N(() => {
		if (!z) return;
		let s = I.current, l = H.current, u = W.current, d = u?.firstElementChild;
		if (!s || !l || !u || !(d instanceof HTMLElement)) return;
		ne(s), c && (s.setAttribute("data-lg-hidden", ""), s.setAttribute("data-lg-popover-source", ""));
		let { x: f, y: p } = se, m = f.value, g = p.value, _ = () => {
			let e = f.value - m, t = p.value - g;
			if (!(!e && !t && l.style.left !== "")) {
				m = f.value, g = p.value, l.style.left = f.value + "px", l.style.top = p.value + "px";
				for (let n of oe) n.style.left = parseFloat(n.style.left) + e + "px", n.style.top = parseFloat(n.style.top) + t + "px";
			}
		}, v = !0, y = () => {
			let n = s.getBoundingClientRect();
			if (n.bottom < 0 || n.right < 0 || n.top > window.innerHeight || n.left > window.innerWidth) {
				l.style.visibility = "hidden";
				return;
			}
			l.style.visibility = "";
			let m = document.documentElement.clientHeight || window.innerHeight, g = e === "auto" ? n.top > m - n.bottom ? "top" : "bottom" : e, y = getComputedStyle(l).direction === "rtl" && (g === "top" || g === "bottom") && r !== "center" ? r === "start" ? "end" : "start" : r, b = i ?? (c ? 0 : o ? 12 : 6), x = Math.min(h, d.offsetHeight), S = {
				width: l.offsetWidth,
				height: x
			}, C = c ? "over" : "beside", w = sn(n, S, g, y, b, 0, C);
			if (!c && (w.side === "left" || w.side === "right") && (w.side === "left" ? n.left : window.innerWidth - n.right) - b - 8 < S.width && (w = sn(n, S, "bottom", y, b, 0, C)), !c && (w.side === "top" || w.side === "bottom")) {
				let e = (w.side === "top" ? n.top : m - n.bottom) - b - 8;
				e < x && (w = sn(n, {
					...S,
					height: Math.max(0, e)
				}, w.side, y, b, 0, C));
			}
			let T = Math.round(w.left), E = Math.round(w.top), D = n.left + n.width / 2 - T, O = n.top + n.height / 2 - E, k = n.width / (S.width || 1), A = n.height / (w.maxHeight || 1);
			X.current = c ? {
				x: k,
				y: A,
				dx: (D - S.width / 2) * k,
				dy: (O - w.maxHeight / 2) * A
			} : {
				x: .16,
				y: .16,
				dx: 0,
				dy: 0
			}, q.current = {
				panel: {
					x: 0,
					y: 0,
					width: S.width,
					height: w.maxHeight
				},
				button: {
					x: n.left - T,
					y: n.top - E,
					width: n.width,
					height: n.height
				},
				side: w.side
			}, l.style.transformOrigin = `${D}px ${O}px`;
			let j = v && l.style.left !== "" && !te();
			for (let [e, n] of [[f, T], [p, E]]) j ? e.target !== n && a(e, n, {
				dampingRatio: .9,
				response: .34
			}) : !v && e.active ? (e.value += n - e.target, e.target = n) : t(e, n);
			v = !1, _(), l.dataset.side !== w.side && (l.dataset.side = w.side), u.style.maxHeight = w.maxHeight + "px";
		};
		y();
		let b = performance.now(), x = f.active || p.active ? de(P, (e) => {
			let t = Math.max(0, e - b) / 1e3;
			return b = Math.max(b, e), n(f, t), n(p, t), _(), f.active || p.active;
		}, !0) : void 0, S = P?.animate(() => (P.layoutChanged && y(), !1), { movesLayout: !1 }), C = typeof ResizeObserver > "u" ? null : new ResizeObserver(y);
		return C?.observe(s), C?.observe(l), C?.observe(d), window.addEventListener("scroll", y, !0), window.addEventListener("resize", y), () => {
			x?.(), S?.(), C?.disconnect(), window.removeEventListener("scroll", y, !0), window.removeEventListener("resize", y), c && (Qe(s), s.removeAttribute("data-lg-popover-source"), s.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		P,
		z,
		I,
		r,
		e,
		i,
		o,
		c,
		h,
		m,
		se,
		oe
	]), N(() => {
		let e = H.current, t = U.current, n = W.current, r = I.current;
		if (!z || !e || !t || !n || !r) return;
		if (!G) {
			re.current && (Y?.setShapes([], "morph"), re.current = null, t.style.clipPath = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = F && Q.current && !re.current;
		return e.style.transform = "", e.style.opacity = "", et({
			state: re.current ??= He(),
			opening: F,
			geometry: q,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ie,
			scene: P,
			surface: Y,
			radius: l,
			replace: !0,
			immediate: i,
			onClosed() {
				re.current = null, B(!1);
			}
		});
	}, [
		F,
		z,
		I,
		G,
		P,
		Y,
		l
	]), ke(F, !1, (e) => {
		let t = H.current;
		if (!t) return;
		let n = (t) => Math.max(.01, t + (1 - t) * e);
		t.style.transform = e === 1 ? "" : `translate(${X.current.dx * (1 - e)}px,${X.current.dy * (1 - e)}px) scale(${n(X.current.x)},${n(X.current.y)})`, W.current && (W.current.style.opacity = String(Math.max(0, Math.min(1, (e - .3) * 2))));
		let r = Math.min(1, Math.max(0, e * (c ? 5 : 2)));
		t.style.opacity = String(r);
		let i = I.current;
		c && i && (i.toggleAttribute("data-lg-hidden", r === 1), i.style.setProperty("--_lg-source-opacity", String(1 - r)));
	}, {
		enabled: !G,
		onRest: () => {
			F || B(!1);
		}
	}), N(() => {
		let e = H.current;
		F && !Q.current && v && e && (Ct(e)[0] ?? e).focus({ preventScroll: !0 }), !F && Q.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && I.current?.focus({ preventScroll: !0 }), Q.current = F;
	}, [
		F,
		v,
		I
	]), _(() => {
		if (!F || !L) return;
		let e = (e) => {
			!(e.target instanceof Node) || Z.current.has(e) || I.current?.contains(e.target) || H.current?.contains(e.target) || R(!1);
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
	]), z ? /* @__PURE__ */ T("div", {
		...M,
		ref: J,
		role: ee.role,
		id: ee.popupId,
		"aria-labelledby": M["aria-labelledby"] ?? (!M["aria-label"] && ee.hasTitle ? ee.titleId : void 0),
		tabIndex: -1,
		inert: !F,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: l,
			...b
		},
		onKeyDown: (e) => {
			j?.(e), F && L && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), R(!1));
		},
		onPointerDownCapture: (e) => {
			Z.current.add(e.nativeEvent), w?.(e);
		},
		onFocusCapture: (e) => {
			Z.current.add(e.nativeEvent), D?.(e);
		},
		children: /* @__PURE__ */ E(A, {
			value: Y,
			children: [G && /* @__PURE__ */ T("div", {
				ref: ae,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ T(k, {
				value: oe,
				children: /* @__PURE__ */ T("div", {
					"data-lg-popover-clip": "",
					ref: U,
					children: /* @__PURE__ */ T("div", {
						"data-lg-popover-scroll": "",
						ref: W,
						children: /* @__PURE__ */ T("div", {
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
var Tn = kt, En = At, Dn = Nt, On = Pt;
function kn({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ T(jt, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function An({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ T(It, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
//#endregion
//#region vendor/moerat/src/react/search-ring.ts
function jn(e, t) {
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
function Mn(e, t, n) {
	let r = jn(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
//#endregion
//#region vendor/moerat/src/react/fields.tsx
function Nn({ path: e }) {
	return /* @__PURE__ */ T("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ T("path", { d: e })
	});
}
var Pn = "M6 6l12 12M6 18 18 6";
function Fn({ open: e, ring: r }) {
	let i = R(), o = B(), c = S(null), l = S(s(Number(e))), u = ae(o, "search", (r, o, s) => {
		let u = Number(e), d = l.current;
		i?.reducedMotion ? t(d, u) : d.target !== u && a(d, u, {
			dampingRatio: .82,
			response: .32
		});
		let f = n(d, o), p = s.size.width || s.element.offsetWidth, m = s.size.height || s.element.offsetHeight;
		if (!m || !p) return {
			shapes: [],
			moving: !1
		};
		let h = m / 2, g = m + (p - m) * Math.max(0, d.value);
		return c.current && Mn(c.current, g, m), e && !f ? {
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
	return N(() => {
		(l.current.target !== Number(e) || r && !c.current?.style.clipPath) && u();
	}, [
		u,
		e,
		r
	]), r ? /* @__PURE__ */ E("svg", {
		ref: c,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ T("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ T("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ T("path", { strokeWidth: "3" })
		]
	}) : null;
}
function In({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, focusRing: u = !0, ...d }) {
	let [f, p] = re(n, r, i), m = S(null), h = K(m, o), g = S(null), [_, v] = C(!1), y = !l || _ || !!f, b = () => {
		p(""), v(!1), g.current?.focus();
	}, x = /* @__PURE__ */ T(Nn, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), w = () => {
		p(""), m.current?.focus();
	}, D = () => {
		!a && s && f.trim() && (s(f.trim()), w());
	};
	return /* @__PURE__ */ E(Ce, {
		...d,
		radius: "capsule",
		"data-lg-expand": l ? String(y) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || u) && /* @__PURE__ */ T(Fn, {
				open: y,
				ring: u
			}),
			l ? /* @__PURE__ */ T(be, {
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
			/* @__PURE__ */ T("input", {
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
					e.nativeEvent.isComposing || (s && e.key === "Enter" && (e.preventDefault(), D()), !s && (f || l) && e.key === "Escape" && (e.preventDefault(), f ? w() : b()));
				}
			}),
			s ? /* @__PURE__ */ T(be, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !f.trim(),
				onClick: D,
				children: /* @__PURE__ */ T(Nn, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : f && /* @__PURE__ */ T(be, {
				type: "button",
				"aria-label": "Clear search",
				disabled: a,
				onClick: w,
				children: /* @__PURE__ */ T(Nn, { path: Pn })
			})
		]
	});
}
function Ln(e) {
	return /* @__PURE__ */ T(In, {
		label: "Search",
		...e
	});
}
function Rn(e) {
	return /* @__PURE__ */ T(In, {
		label: "Message",
		...e
	});
}
function zn({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ E(Ce, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ T("output", { children: e }),
			t && /* @__PURE__ */ T(be, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ T(be, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ T(Nn, { path: Pn })
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/highlight.tsx
function Bn({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = z(), a = B(), o = x(() => i?.createHighlightMachine({ reducedMotion: te }), [i]), s = x(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), c = x(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		Array.isArray(t) ? t.join(",") : t,
		e,
		i
	]), l = ae(a, `highlight${v()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? ce(e, a.element) : null, e);
		let l = o.advance(r);
		return {
			shapes: i.highlightShapes(l, c, s, n ? a : null),
			moving: l.moving
		};
	}, "layout");
	return _(() => {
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
var Vn = f(null), Hn = "[data-lg-segment]", Un = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function Wn({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: a, material: o, tint: s, radius: c = "capsule", segmentRadius: l, labelsInGlass: u = !0, bleed: d, floating: f = !1, appearance: p, name: m, ref: g, children: _, onPointerDown: v, onPointerMove: y, onPointerLeave: b, onPointerUp: D, onPointerCancel: O, onLostPointerCapture: k, onKeyDown: j, fold: M, ...P }) {
	let I = R(), L = "data-lg-tabbar" in P, B = z(), [V, H] = re(e, t, (e) => {
		e !== null && n?.(e);
	}), [U, W] = C(0), [G, q] = C(0), ie = f && (o ?? I?.material) === "regular", { ref: J, surface: Y, element: X } = ne({
		specular: a,
		radius: c,
		material: o,
		tint: s,
		labelsInGlass: u,
		bleed: d,
		lensHeight: U,
		overhang: G,
		body: !0,
		floating: f && !ie,
		shadowLift: +!!ie,
		appearance: p,
		steady: !!M
	}), oe = K(J, g), se = S(void 0), Z = S(f), Q = S(null), de = S(null), fe = S([]), pe = S(null), me = S(null), he = F(), ge = S(V);
	N(() => {
		ge.current = V;
	}, [V]);
	let _e = ae(Y, "lens", (e, t) => {
		let n = Q.current, r = de.current?.layout;
		if (!n || !r || !B) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = B.lensShapes(i, {
			bar: c,
			segment: l ?? null,
			restBar: r.bar,
			selectionColor: se.current,
			tabBar: L
		}), o = M?.current?.(a, r.bar, fe.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), ve = h(() => {
		if (!X) return null;
		let e = [...X.querySelectorAll(Hn)].filter((e) => e.closest("[data-lg-segmented]") === X), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: X.offsetWidth,
					height: X.offsetHeight
				},
				segments: e.map((e) => ce(e, X)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return de.current = t, t;
	}, [X]), ye = h(() => {
		let e = ve();
		if (!e || !B || !X) return null;
		let t = Math.max(0, e.values.indexOf(ge.current ?? ""));
		se.current = B.resolveColor("var(--_lg-selection, #0091ff)", X) ?? void 0;
		let n = L ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout;
		fe.current = n.segments, !Q.current || Z.current !== f ? (Z.current = f, Q.current = B.createLensMachine(n, t, {
			reducedMotion: te,
			profile: f ? "tabBar" : "segmented"
		})) : (Q.current.layout(n), ge.current !== null && t !== Q.current.selected && Q.current.select(t, !M?.current));
		let r = B.lensRoom(n, f ? "tabBar" : "segmented");
		return W(r.lensHeight), q(r.overhang), _e(), Q.current;
	}, [
		X,
		ve,
		_e,
		B,
		f,
		M,
		L
	]);
	N(() => {
		if (!X) return;
		ye();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => ye()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(X);
				for (let t of X.querySelectorAll(Hn)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), ye();
		});
		n.observe(X, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			B && (se.current = B.resolveColor("var(--_lg-selection, #0091ff)", X) ?? void 0, _e());
		});
		return r.observe(X, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		}), () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		X,
		ye,
		B,
		_e
	]), N(() => {
		let e = Q.current, t = de.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(V ?? "");
		n >= 0 && n !== e.selected && (e.select(n), _e());
	}, [V, _e]);
	let be = (e) => {
		let t = de.current?.values[e];
		t !== void 0 && H(t);
	}, xe = (e) => {
		let t = de.current?.layout;
		return t ? t.segments.findIndex((n) => Un({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, Se = (e) => {
		let t = de.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = xe(e);
		if (n < 0) {
			let r = Infinity;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, Ce = (e) => {
		if (i) return !1;
		let t = ye(), n = Se(e);
		return !t || n === null ? !1 : (t.press(n, e), _e(), !0);
	}, we = (e) => {
		me.current !== e && (me.current = e, Q.current?.hover(e), _e());
	}, Te = (e) => {
		Q.current?.move(e), _e();
	}, Ee = (e) => {
		let t = Q.current;
		if (!t) return;
		let n = t.release(e);
		e && (be(n), he.mark()), _e();
	};
	N(() => {
		let e = Q.current;
		!i || !e?.touching || (pe.current = null, e.release(!1), _e());
	}, [i, _e]);
	let De = ue(I, X, {
		down: Ce,
		move: Te,
		up: Ee
	}, !i), Oe = h((e) => H(e), [H]), ke = x(() => ({
		value: V,
		kind: r,
		disabled: i,
		select: Oe,
		consumeClick: he.consume
	}), [
		V,
		r,
		i,
		Oe,
		he
	]);
	N(() => {
		if (!X) return;
		let e = [...X.querySelectorAll(Hn)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let Ae = (e) => {
		if (e.defaultPrevented || !X) return;
		let t = [...X.querySelectorAll(Hn)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === X), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle(X).direction === "rtl", i;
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
		o !== void 0 && H(o);
	};
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T("div", {
		...P,
		ref: oe,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !u || void 0,
		onKeyDown: $(Ae, j),
		onPointerDown: $((e) => {
			e.defaultPrevented || e.button !== 0 || pe.current !== null || !X || De && e.pointerType === "touch" || (we(null), Ce(le(e, X)) && (pe.current = e.pointerId, ee(X, e.pointerId)));
		}, v),
		onPointerMove: $((e) => {
			if (X) {
				if (e.pointerId === pe.current) Te(le(e, X));
				else if (!f && e.pointerType === "mouse" && pe.current === null && !i) {
					let t = xe(le(e, X));
					we(t < 0 ? null : t);
				}
			}
		}, y),
		onPointerLeave: $(() => we(null), b),
		onPointerUp: $((e) => {
			e.pointerId === pe.current && (pe.current = null, Ee(!0));
		}, D),
		onPointerCancel: $((e) => {
			e.pointerId === pe.current && (pe.current = null, Ee(!1));
		}, O),
		onLostPointerCapture: $((e) => {
			e.pointerId === pe.current && (pe.current = null, Ee(!1));
		}, k),
		children: /* @__PURE__ */ T(A, {
			value: Y,
			children: /* @__PURE__ */ T(Vn, {
				value: ke,
				children: _
			})
		})
	}), r === "radio" && m !== void 0 && /* @__PURE__ */ T("input", {
		type: "hidden",
		name: m,
		value: V ?? ""
	})] });
}
function Gn({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = g(Vn);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let o = a.value === e, s = t || a.disabled;
	return /* @__PURE__ */ T("button", {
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
		onClick: $((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
//#endregion
//#region vendor/moerat/src/react/switch.tsx
function Kn({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, onKeyUp: v, onBlur: y, ...b }) {
	let D = R(), O = z(), [k, A] = re(e, t, n), [j, M] = C(null), P = K(M, u), [I, L] = C({
		width: 32,
		height: 20
	}), { ref: B, surface: V, element: H } = ne({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: O ? Math.ceil(I.height * (1 + 2 * O.thumb.growY)) : void 0,
		overhang: O ? Math.ceil(I.height * O.thumb.growX + (I.height * O.thumb.growX + I.width / 2) * O.thumb.stretchMax) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), U = S(null), W = x(() => O?.createSwitchMachine(k, { reducedMotion: te }) ?? null, [O]), G = S(null), q = F(), ie = S({
		offset: NaN,
		face: NaN,
		on: k
	}), J = ae(V, "thumb", (e, t, n) => {
		if (!W || !O) return {
			shapes: [],
			moving: !1
		};
		let r = W.advance(t, e);
		H && r.offset !== ie.current.offset && (ie.current.offset = r.offset, H.style.translate = `${r.offset}px 0`);
		let i = 1 - r.progress;
		U.current && i !== ie.current.face && (ie.current.face = i, U.current.style.opacity = String(i)), j && r.on !== ie.current.on && (ie.current.on = r.on, j.toggleAttribute("data-lg-on", r.on)), (n.size.width !== I.width || n.size.height !== I.height) && L(n.size);
		let a = O.thumbShapes(n.size, r);
		return Q(U.current, n.size, a), {
			shapes: a,
			moving: r.moving
		};
	}, "still", { movesLayout: !0 }), Y = () => {
		if (!j || !H) return null;
		let e = getComputedStyle(j), t = getComputedStyle(H), n = Number.parseFloat(e.width) || j.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || H.offsetWidth;
		return {
			width: n,
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, X = () => {
		let e = Y();
		!e || !H || W?.layout(e);
	};
	N(() => {
		if (!j || !H || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), J();
		});
		return e.observe(j), e.observe(H), () => e.disconnect();
	}, [
		j,
		H,
		J,
		W
	]), N(() => {
		if (W || !H) return;
		let e = Y(), t = k && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		H.style.translate = t ? `${t}px 0` : "";
	}, [
		W,
		H,
		j,
		k
	]), N(() => {
		W && (W.setChecked(k), J());
	}, [
		k,
		W,
		J
	]);
	let oe = (e) => l || !W || W.pressed ? !1 : (X(), W.press(e, performance.now()), J(), !0), se = (e) => {
		W?.drag(e), J();
	}, Z = (t) => {
		if (!W?.pressed) return;
		let n = W.release(t, performance.now());
		n !== null && (A(n), e !== void 0 && W.setChecked(e)), q.mark(), J();
	};
	N(() => {
		!l || !W?.pressed || (G.current = null, W.release(!1, performance.now()), J());
	}, [
		l,
		W,
		J
	]);
	let ce = ue(D, j, {
		down: (e) => oe(e.x),
		move: (e) => se(e.x),
		up: Z
	}, !l);
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E("button", {
		...b,
		ref: P,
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
		onClick: $((e) => {
			q.consume() || e.defaultPrevented || A(!k);
		}, d),
		onPointerDown: $((e) => {
			e.defaultPrevented || e.button !== 0 || G.current !== null || !j || ce && e.pointerType === "touch" || oe(le(e, j).x) && (G.current = e.pointerId, ee(j, e.pointerId));
		}, f),
		onPointerMove: $((e) => {
			e.pointerId === G.current && j && se(le(e, j).x);
		}, p),
		onPointerUp: $((e) => {
			e.pointerId === G.current && (G.current = null, Z(!0));
		}, m),
		onPointerCancel: $((e) => {
			e.pointerId === G.current && (G.current = null, Z(!1));
		}, h),
		onLostPointerCapture: $((e) => {
			e.pointerId === G.current && (G.current = null, Z(!1));
		}, g),
		onKeyDown: $((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && !l && W && (X(), W.press(0, performance.now()), J());
		}, _),
		onKeyUp: $((e) => {
			(e.key === " " || e.key === "Enter") && W?.pressed && G.current === null && (W.release(!1, performance.now()), J());
		}, v),
		onBlur: $(() => {
			W?.pressed && G.current === null && (W.release(!1, performance.now()), J());
		}, y),
		children: [/* @__PURE__ */ T("span", {
			"data-lg-switch-track": "",
			"aria-hidden": "true"
		}), /* @__PURE__ */ T("span", {
			ref: B,
			"data-lg-switch-thumb": "",
			children: /* @__PURE__ */ T("span", {
				ref: U,
				"data-lg-thumb-face": "",
				"data-lg-ignore": ""
			})
		})]
	}), s !== void 0 && k && /* @__PURE__ */ T("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
//#endregion
//#region vendor/moerat/src/react/slider.tsx
function qn({ value: t, defaultValue: n, onValueChange: r, onValueCommit: a, min: s = 0, max: c = 100, step: l = 1, ticks: u = !1, disabled: d = !1, name: f, getValueText: p, material: m = "clear", tint: h, appearance: g, specular: _, ref: v, style: y, "aria-label": b, "aria-labelledby": w, "aria-describedby": D, onPointerDown: O, onPointerMove: k, onPointerUp: A, onPointerCancel: j, onLostPointerCapture: M, ...P }) {
	let F = R(), I = z(), L = x(() => ({
		min: s,
		max: c,
		step: l
	}), [
		s,
		c,
		l
	]), [B, V] = re(t, o(n ?? s, L), r), H = o(B, L), U = e(H, L), [W, G] = C(null), q = K(G, v), ie = S(null), J = S(null), [Y, X] = C({
		width: 37,
		height: 24
	}), { ref: oe, surface: se, element: Z } = ne({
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
	}), $ = x(() => I?.createSliderMachine({ reducedMotion: te }), [I]), de = S(null), fe = S(null), pe = S(0), me = S(H);
	N(() => {
		me.current = H;
	}, [me, H]);
	let he = S({
		face: NaN,
		position: null,
		pull: 0
	}), ge = S(0), _e = ae(se, "thumb", (t, n, r) => {
		if (!$ || !I) return {
			shapes: [],
			moving: !1
		};
		let i = ge.current, a = e(me.current, L) * i, o = $.advance(n, t, a, pe.current), s = i > 0 && ($.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / i)) : null;
		if (W && he.current.position !== s && (he.current.position = s, s === null ? W.style.removeProperty("--_lg-position") : W.style.setProperty("--_lg-position", String(s))), W && he.current.pull !== o.pull) {
			he.current.pull = o.pull, W.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / I.slider.pullLimit;
			W.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		J.current && c !== he.current.face && (he.current.face = c, J.current.style.opacity = String(c)), (r.size.height !== Y.height || r.size.width !== Y.width) && X(r.size);
		let l = I.thumbShapes(r.size, o, !1, "slider");
		return Q(J.current, r.size, l), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !0 });
	N(() => {
		let e = ie.current;
		if (!e || (ge.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== ge.current && (ge.current = e.offsetWidth, _e());
		});
		return t.observe(e), () => t.disconnect();
	}, [_e]);
	let ve = (e) => {
		me.current = e, V(e);
	}, ye = (e) => {
		if (d || !W || !ie.current || !Z || fe.current) return !1;
		let t = ce(ie.current, W);
		if (t.width <= 0) return !1;
		let n = getComputedStyle(W).direction === "rtl", r = ce(J.current ?? Z, W), a = Math.abs(e - r.x - r.width / 2) <= Math.max(22, r.width / 2), o = n ? t.x + t.width - e : e - t.x, s = a ? he.current.position ?? U : o / t.width, c = t.width;
		return fe.current = {
			x: e,
			fraction: s,
			width: n ? -c : c
		}, Z.focus({
			preventScroll: !0,
			focusVisible: !1
		}), $?.press(performance.now(), n), a || ve(i(o, t.width, L)), _e(), !0;
	}, be = (e) => {
		let t = fe.current;
		if (!t || d) return;
		let n = t.fraction + (e - t.x) / t.width;
		pe.current = (n - Math.max(0, Math.min(1, n))) * Math.abs(t.width), ve(i(n, 1, L)), _e();
	}, xe = (e) => {
		fe.current && (de.current = null, fe.current = null, pe.current = 0, $?.release(performance.now()), e && a?.(me.current), _e());
	};
	N(() => {
		d && xe(!1);
	}, [d]);
	let Se = ue(F, W, {
		down: (e) => ye(e.x),
		move: (e) => be(e.x),
		up: xe
	}, !d), Ce = (e) => {
		if (d || e.defaultPrevented) return;
		let t = W ? getComputedStyle(W).direction === "rtl" : !1, n = l > 0 ? l : (c - s) / 100, r = Math.max(n, (c - s) / 10), i;
		switch (e.key) {
			case "ArrowRight":
				i = H + (t ? -n : n);
				break;
			case "ArrowLeft":
				i = H + (t ? n : -n);
				break;
			case "ArrowUp":
				i = H + n;
				break;
			case "ArrowDown":
				i = H - n;
				break;
			case "PageUp":
				i = H + r;
				break;
			case "PageDown":
				i = H - r;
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
		ve(u), a?.(u);
	};
	return /* @__PURE__ */ E("div", {
		...P,
		ref: q,
		style: {
			...y,
			"--lg-slider-fraction": U,
			...h ? { "--lg-slider-fill": h } : {}
		},
		"data-lg-slider": "",
		"data-disabled": d || void 0,
		onPointerDown: (e) => {
			O?.(e), !(e.defaultPrevented || e.button !== 0 || de.current !== null || !W) && (Se && e.pointerType === "touch" || ye(le(e, W).x) && (de.current = e.pointerId, ee(W, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			k?.(e), e.pointerId === de.current && W && be(le(e, W).x);
		},
		onPointerUp: (e) => {
			A?.(e), e.pointerId === de.current && xe(!0);
		},
		onPointerCancel: (e) => {
			j?.(e), e.pointerId === de.current && xe(!1);
		},
		onLostPointerCapture: (e) => {
			M?.(e), e.pointerId === de.current && xe(!1);
		},
		children: [
			/* @__PURE__ */ T("div", {
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ T("div", { "data-lg-slider-fill": "" })
			}),
			u && l > 0 && (c - s) / l <= 40 && /* @__PURE__ */ T("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((c - s) / l) + 1 }, (e, t) => /* @__PURE__ */ T("span", {}, t))
			}),
			/* @__PURE__ */ T("div", {
				ref: ie,
				"data-lg-slider-rail": "",
				children: /* @__PURE__ */ T("div", {
					ref: oe,
					role: "slider",
					tabIndex: d ? -1 : 0,
					"aria-valuemin": s,
					"aria-valuemax": c,
					"aria-valuenow": H,
					"aria-valuetext": p?.(H),
					"aria-orientation": "horizontal",
					"aria-disabled": d || void 0,
					"aria-label": b,
					"aria-labelledby": w,
					"aria-describedby": D,
					"data-lg-slider-thumb": "",
					onKeyDown: Ce,
					children: /* @__PURE__ */ T("span", {
						ref: J,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})
			}),
			f !== void 0 && /* @__PURE__ */ T("input", {
				type: "hidden",
				name: f,
				value: H,
				disabled: d
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/toolbar.tsx
var Jn = "[data-lg-toolbar-item]", Yn = {
	shapes: [],
	moving: !1
}, Xn = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function Zn(e) {
	return [...e.querySelectorAll(Xn)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
}
function Qn(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(ce(n, e));
	return c(), o;
}
function $n(e, t) {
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
function er({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: f, onBlur: p, ...m }) {
	let { ref: h, surface: g, element: _ } = ne({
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
	}), v = K(h, s), y = o === "vertical", b = S(null), x = ae(g, "clusters", (e, t, n) => {
		let i = b.current;
		return i ? {
			shapes: Qn(n.element, i, y).map((e) => ({
				role: "body",
				rect: e,
				radii: $n(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : Yn;
	}, "layout");
	N(() => {
		if (!_) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => x()) : null, t = () => {
			let t = Zn(_);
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
	let [w, D] = C(null), [O, k] = C(null), j = (e) => {
		if (!(e instanceof Element) || !_) return null;
		let t = e.closest(Jn);
		return t && _.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.defaultPrevented || !_) return;
		let t = [..._.querySelectorAll(Jn)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(_).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ T("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...m,
		ref: v,
		onKeyDown: $(M, l),
		onPointerOver: $((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && D(j(e.target));
		}, u),
		onPointerLeave: $(() => D(null), d),
		onFocus: $((e) => {
			let t = j(e.target);
			k(t && t.matches(":focus-visible") ? t : null);
		}, f),
		onBlur: $(() => k(null), p),
		children: /* @__PURE__ */ E(A, {
			value: g,
			children: [/* @__PURE__ */ T(Bn, { target: w ?? O }), c]
		})
	});
}
function tr({ type: e = "button", ...t }) {
	return /* @__PURE__ */ T(be, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function nr(e) {
	return /* @__PURE__ */ T("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function rr({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ T("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
//#endregion
//#region vendor/moerat/src/react/tabbar-fold.ts
var ir = {
	progress: .002,
	speed: .03
}, ar = 250, or = (e, t, n) => e + (t - e) * n;
function sr(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = or(0, i.x, a), l = or(0, t.width - i.width, a), u = or(o.x, i.x + s, a), d = or(1, (i.width - 2 * s) / o.width, a);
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
function cr(e, t) {
	let n = e.getBoundingClientRect().left, r = e.style.width;
	e.style.width = `${t}px`;
	let i = e.getBoundingClientRect();
	return e.style.width = r, {
		x: i.left - n,
		width: i.width
	};
}
function lr(e, t, n) {
	let r = String(Math.min(1, Math.max(0, 1 - 2 * n))), i = window.devicePixelRatio || 1, a = (e) => Math.round(e * i) / i;
	for (let { icon: i, label: o, centre: s, drop: c, active: l } of e) {
		let e = a((t.x + t.width / 2 - s) * n);
		i && (i.style.transform = l ? `translate(${e}px,${a(c * n)}px)` : `translate(${e}px,0px) scale(${1 - .3 * n})`, l || (i.style.opacity = r)), o && (o.style.transform = `translate(${e}px,0px)`, o.style.opacity = r);
	}
}
function ur(e) {
	for (let { icon: t, label: n } of e) for (let e of [t, n]) e && (e.style.transform = e.style.opacity = e.style.willChange = "");
}
var dr = (e) => !!e && !e.error && !te() && (globalThis.matchMedia?.("(pointer: coarse)").matches ?? !1);
function fr(e, r, i, o) {
	let c = R(), l = z(), [u, d] = C(r), f = S(null), p = S(s(Number(r))), m = S([]), h = S([]), g = u !== r && !!l && dr(c);
	return N(() => {
		let s = e.current, l = p.current, u = Number(r);
		if (!g || !s || !c) {
			f.current = null, h.current = [], ur(m.current), m.current = [], t(l, u), d(r);
			return;
		}
		d(null);
		let _ = cr(s, o), v = [...s.querySelectorAll("[data-lg-tab]")], y = Math.max(0, v.findIndex((e) => e.dataset.value === i)), b = m.current = v.map((e, t) => ({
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
			progress: l.value
		}), lr(b, _, x[0].progress), a(l, u, r ? {
			dampingRatio: .9,
			response: .38
		} : {
			dampingRatio: .82,
			response: .42
		});
		let S = !1;
		f.current = (e, i, a, o, f) => {
			n(l, f), Math.abs(l.value - u) < ir.progress && Math.abs(l.velocity) < ir.speed && t(l, u), x.at(-1).progress !== l.value && x.push({
				frame: c.frameOf(s).next,
				at: o,
				progress: l.value
			});
			let p = l.active || x.length > 1;
			return !p && !S && (S = !0, d(r)), {
				shapes: sr(e, i, a, y, _, l.value),
				moving: p
			};
		}, c.requestFrame();
		let C = requestAnimationFrame(function e(t) {
			let { shown: n } = c.frameOf(s), r = !1;
			for (; x[1] && (x[1].frame <= n || t - x[1].at > ar);) x.shift(), r = !0;
			r && lr(b, _, x[0].progress), C = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(C);
	}, [
		g,
		r,
		c,
		e,
		o
	]), {
		folding: g,
		fold: f
	};
}
//#endregion
//#region vendor/moerat/src/react/tabbar.tsx
var pr = 58;
function mr({ material: e = "regular", minimized: t, defaultMinimized: n = !1, onMinimizedChange: r, minimizeOnScroll: i = !1, scrollTarget: a, value: o, defaultValue: s = null, onValueChange: c, children: l, onClick: d, ...f }) {
	let p = S(null), h = K(p, f.ref), [g, v] = re(o, s, (e) => {
		e !== null && c?.(e);
	}), [y, b] = re(t, n, r);
	_(() => {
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
	let x = u.toArray(l), w = x.filter((e) => m(e)), E = w.find((e) => e.props.value === g && !e.props.disabled) ?? w.find((e) => !e.props.disabled), D = y && !!E, { folding: O, fold: k } = fr(p, D, E?.props.value, pr), A = D && !O, [j, M] = C(D);
	return N(() => {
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
	}, [D, j]), /* @__PURE__ */ T(Wn, {
		...f,
		ref: h,
		material: e,
		value: D ? E.props.value : g,
		onValueChange: D ? void 0 : v,
		"data-minimizable": i || t !== void 0 || n || void 0,
		"data-minimized": A || void 0,
		"data-expanding": !D && j && !O || void 0,
		onClick: (e) => {
			d?.(e), D && !f.disabled && !e.defaultPrevented && b(!1);
		},
		labelsInGlass: !D && !O && !j && (f.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": x.length,
			...f.style,
			...A ? { width: pr } : {}
		},
		fold: k,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: A ? [E] : x
	});
}
function hr({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ E(Gn, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ T("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ T("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
//#endregion
//#region vendor/moerat/src/react/select.tsx
var gr = f(null), _r = (e) => {
	let t = g(gr);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function vr({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: d, form: f, children: p }) {
	let [m, h] = re(e, t, (e) => {
		e !== null && n?.(e);
	}), g = x(() => m === null ? null : yr(p, m) ?? { label: m }, [p, m]), _ = x(() => ({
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
	return /* @__PURE__ */ T(Wt, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: s ? !1 : i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ E(gr, {
			value: _,
			children: [p, u !== void 0 && /* @__PURE__ */ T("input", {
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
function yr(e, t) {
	let n;
	return u.forEach(e, (e) => {
		if (n !== void 0 || !m(e)) return;
		let r = e.props;
		n = e.type === Sr && r.value === t ? {
			label: r.children ?? r.textValue ?? t,
			icon: r.icon
		} : yr(r.children, t);
	}), n;
}
function br({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = Ut("GlassSelectTrigger"), f = _r("GlassSelectTrigger"), p = K(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ E("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ T("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ E(w, { children: [y !== void 0 && /* @__PURE__ */ T("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ T("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ T("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ T("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ E(ye, {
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
		onClick: $((e) => {
			h || e.defaultPrevented || d.setOpen(!d.open, "selected");
		}, o),
		onKeyDown: $((e) => {
			h || e.defaultPrevented || d.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), d.setOpen(!0, "selected"));
		}, s),
		children: [x, d.faceHost && D(x, d.faceHost)]
	});
}
function xr({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ T(ln, {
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
function Sr({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = Ut("GlassSelectOption"), d = xe(t, "row"), f = _r("GlassSelectOption"), p = S(null), m = K(p, c), h = f.value === e;
	return /* @__PURE__ */ E("div", {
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
		onClick: $((n) => {
			t || n.defaultPrevented || (f.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: $((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ T("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ E("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ T("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ T("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ T("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: h && /* @__PURE__ */ T("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var Cr = f(void 0);
function wr(e) {
	let t = v();
	return /* @__PURE__ */ T(Cr, {
		value: t,
		children: /* @__PURE__ */ T("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function Tr(e) {
	return /* @__PURE__ */ T("div", {
		id: g(Cr),
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var Er = hn, Dr = (e) => e * e * (3 - 2 * e), Or = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), kr = (e) => Math.max(0, Math.min(1, e)), Ar = (e) => (e % 360 + 360) % 360;
function jr(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * Dr(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var Mr = /^#?([\da-f]{6})$/i;
function Nr(e) {
	let t = Mr.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + Or(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function Pr({ h: e, s: t, v: n }) {
	return `#${jr(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
var Fr = 16, Ir = /* @__PURE__ */ new Map();
function Lr(e) {
	let t = Ir.get(e);
	if (t) return t;
	if (Ir.size >= Fr) {
		let e = Ir.entries().next().value;
		e && (Ir.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return t = new Promise((t, n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d");
		if (!i) return n(/* @__PURE__ */ Error("Canvas 2D is unavailable."));
		let a = i.createImageData(e, e), o = e / 2, s = 1, c = () => (s = s * 16807 % 2147483647, s / 2147483647 - .5);
		for (let t = 0; t < e; t += 1) for (let n = 0; n < e; n += 1) {
			let r = n + .5 - o, i = t + .5 - o, s = Math.hypot(r, i), l = kr(o - s + .5);
			if (!l) continue;
			let [u, d, f] = jr(Ar(Math.atan2(i, r) * 180 / Math.PI), Math.min(1, s / o), 1), p = (t * e + n) * 4;
			a.data[p] = u * 255 + c(), a.data[p + 1] = d * 255 + c(), a.data[p + 2] = f * 255 + c(), a.data[p + 3] = l * 255;
		}
		i.putImageData(a, 0, 0), r.toBlob((e) => e ? t(URL.createObjectURL(e)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	}), t.catch(() => Ir.delete(e)), Ir.set(e, t), t;
}
var Rr = 14, zr = 60, Br = 12, Vr = 1.1, Hr = {
	dampingRatio: .62,
	response: .3
}, Ur = {
	dampingRatio: 1,
	response: .22
};
function Wr({ value: e, defaultValue: r = "#007aff", onValueChange: i, onValueCommit: o, size: l = 240, name: u, disabled: d = !1, appearance: f, specular: p, "aria-label": m = "Color", style: h, ref: g, ...v }) {
	let y = z(), [b, w] = C(() => Nr(e ?? r) ?? {
		h: 211,
		s: 1,
		v: 1
	}), D = Pr(b), [O, k] = C(e);
	if (e !== O) {
		k(e);
		let t = e === void 0 ? void 0 : Nr(e);
		t && Pr(t) !== D && w({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let A = S(b);
	N(() => {
		A.current = b;
	}, [b]);
	let [j, M] = C(null), [P, F] = C(), { ref: I, surface: L } = ne({
		body: !1,
		material: "clear",
		appearance: f,
		specular: p,
		lensHeight: zr * Vr,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), R = K(S(null), I);
	_(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return Lr(Math.round(l * t)).then((t) => e && F(t), () => void 0), () => {
			e = !1;
		};
	}, [l]);
	let B = S(s()), V = S(s()), H = S(null), U = j === null ? 0 : j === "touch" ? Vr : 1, W = S(null), G = S(null), q = ae(L, "lens", (e, r) => {
		let i = B.current, o = V.current;
		te() ? (t(i, U), t(o, 0)) : (i.target !== U && a(i, U, U ? Hr : Ur), !U && o.target !== 0 && a(o, 0, Hr));
		let s = n(i, r), c = n(o, r) || s, u = Math.max(0, i.value), d = Math.min(1, u);
		if (W.current && (W.current.style.opacity = String(1 - Math.min(1, d * 3))), G.current && (G.current.style.opacity = String(Math.min(1, Math.max(0, d * 2 - 1)))), u < .004 || !y) return {
			shapes: [],
			moving: c
		};
		let f = A.current.h * Math.PI / 180, p = l / 2 + Math.cos(f) * A.current.s * (l / 2), m = l / 2 + Math.sin(f) * A.current.s * (l / 2), h = Rr + (zr - Rr) * u, g = V.current.value * d, _ = Math.cos(f) * g, v = Math.sin(f) * g, b = h + Math.abs(_), x = h + Math.abs(v), S = {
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
	N(() => {
		d && (H.current = null, M(null));
	}, [d]), N(() => {
		q();
	}, [
		q,
		U,
		b.h,
		b.s
	]);
	let re = (e) => {
		let t = Pr(A.current);
		A.current = e, w(e);
		let n = Pr(e);
		n !== t && i?.(n);
	}, ie = () => o?.(Pr(A.current)), J = (e) => {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - (t.left + t.width / 2), r = e.clientY - (t.top + t.height / 2);
		if (!t.width) return;
		let i = Math.max(0, Math.hypot(n, r) / t.width - .5) * l;
		a(V.current, c(i, Br), Hr), q(), re({
			h: Ar(Math.atan2(r, n) * 180 / Math.PI),
			s: kr(Math.hypot(n, r) / (t.width / 2)),
			v: 1
		});
	}, Y = (e) => {
		H.current === e.pointerId && (H.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), M(null), ie());
	}, X = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = A.current, i = e.key === "ArrowRight" ? {
			h: Ar(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: Ar(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: kr(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: kr(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), j === null && M("key"), re(i));
	}, oe = b.h * Math.PI / 180, se = {
		left: `${50 + Math.cos(oe) * b.s * 50}%`,
		top: `${50 + Math.sin(oe) * b.s * 50}%`
	}, Z = x(() => P ? {
		backgroundImage: `url("${P}")`,
		backgroundSize: "100% 100%"
	} : {}, [P]);
	return /* @__PURE__ */ E("div", {
		...v,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": d || void 0,
		style: {
			...h,
			"--lg-color-wheel-size": `${l}px`,
			"--lg-color": D
		},
		children: [
			/* @__PURE__ */ T("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: Z
			}),
			/* @__PURE__ */ E("div", {
				ref: R,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: d ? -1 : 0,
				"aria-label": m,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(b.h),
				"aria-valuetext": `${D}, hue ${Math.round(b.h)} degrees, saturation ${Math.round(b.s * 100)} percent`,
				"aria-disabled": d || void 0,
				onPointerDown: (e) => {
					d || e.button !== 0 || H.current !== null || (H.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ee(e.currentTarget, e.pointerId), M(e.pointerType === "touch" ? "touch" : "pointer"), J(e));
				},
				onPointerMove: (e) => {
					!d && H.current === e.pointerId && J(e);
				},
				onPointerUp: Y,
				onPointerCancel: Y,
				onLostPointerCapture: Y,
				onKeyDown: d ? void 0 : X,
				onKeyUp: () => {
					j === "key" && (M(null), ie());
				},
				onBlur: () => {
					j === "key" && M(null);
				},
				children: [/* @__PURE__ */ T("span", {
					ref: W,
					"data-lg-color-knob": "",
					style: se,
					"aria-hidden": "true"
				}), /* @__PURE__ */ T("span", {
					ref: G,
					"data-lg-color-point": "",
					style: {
						...se,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			u !== void 0 && /* @__PURE__ */ T("input", {
				type: "hidden",
				name: u,
				value: D,
				disabled: d
			})
		]
	});
}
//#endregion
//#region react/live.tsx
function Gr({ items: e, children: t, ...n }) {
	return e ? /* @__PURE__ */ T(Wn, {
		kind: "radio",
		floating: !0,
		defaultValue: e[0]?.value,
		...n,
		children: e.map(({ value: e, label: t }) => /* @__PURE__ */ T(Gn, {
			value: e,
			children: t
		}, e))
	}) : /* @__PURE__ */ T(Wn, {
		...n,
		children: t
	});
}
function Kr({ ref: e, ...t }) {
	let n = R(), r = S(null), i = K(r, e);
	return _(() => {
		if (n && r.current) return n.addSource(r.current);
	}, [n]), /* @__PURE__ */ T("video", {
		...t,
		ref: i
	});
}
//#endregion
export { Tn as GlassActionSheet, An as GlassActionSheetAction, On as GlassActionSheetDescription, kn as GlassActionSheetPopup, Dn as GlassActionSheetTitle, En as GlassActionSheetTrigger, ye as GlassButton, rt as GlassCallout, Wr as GlassColorPicker, Rn as GlassComposer, Gt as GlassContextMenu, Yt as GlassContextMenuTrigger, kt as GlassDialog, It as GlassDialogAction, Ft as GlassDialogActions, Lt as GlassDialogClose, Pt as GlassDialogDescription, jt as GlassDialogPopup, Nt as GlassDialogTitle, At as GlassDialogTrigger, Oe as GlassGroup, Bn as GlassHighlight, Wt as GlassMenu, pn as GlassMenuActions, mn as GlassMenuHeading, fn as GlassMenuItem, cn as GlassMenuPopup, hn as GlassMenuSeparator, gn as GlassMenuSubmenu, vn as GlassMenuSubmenuPopup, _n as GlassMenuSubmenuTrigger, Kt as GlassMenuTrigger, Ae as GlassMorph, zn as GlassNotice, Me as GlassPageControl, yn as GlassPopover, xn as GlassPopoverClose, Cn as GlassPopoverPopup, Sn as GlassPopoverTitle, bn as GlassPopoverTrigger, _e as GlassScene, Ln as GlassSearchField, Gr as GlassSegmented, Gn as GlassSegmentedItem, vr as GlassSelect, wr as GlassSelectGroup, Tr as GlassSelectLabel, Sr as GlassSelectOption, xr as GlassSelectPopup, Er as GlassSelectSeparator, br as GlassSelectTrigger, qn as GlassSlider, Ce as GlassSurface, Kn as GlassSwitch, hr as GlassTab, mr as GlassTabBar, er as GlassToolbar, tr as GlassToolbarButton, nr as GlassToolbarSeparator, rr as GlassToolbarSpacer, Kr as GlassVideo, l as preloadGlass, he as preloadGlassEngine, R as useGlassScene, ne as useGlassSurface, B as useGlassSurfaceContext, V as useGlassTelemetry, G as useGlassTone, L as useHasGlassScene };
