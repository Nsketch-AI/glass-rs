"use client";
import { C as e, a as t, c as n, f as r, i, l as a, o, r as s, t as c, u as l, v as u } from "./rubber-band-khj6MVpM.js";
import { n as d } from "./stacking-CzR2aiTz.js";
import { Children as f, cloneElement as p, createContext as m, createElement as h, isValidElement as g, useCallback as _, useContext as v, useEffect as y, useId as b, useInsertionEffect as x, useLayoutEffect as S, useMemo as C, useRef as w, useState as T } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
import { createPortal as k } from "react-dom";
//#region vendor/moerat/src/react/hooks.ts
var A = m(null), j = m(null), M = m(null), N = m(null), P = /* @__PURE__ */ new WeakMap(), F = typeof window < "u" ? S : y;
function I(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
var L = 500;
function R() {
	let e = w(-Infinity);
	return C(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < L;
			return e.current = -Infinity, t;
		}
	}), []);
}
var z, ee = () => typeof matchMedia == "function" ? (z === void 0 && (z = matchMedia("(prefers-reduced-motion: reduce)") ?? null), z?.matches ?? !1) : !1, te = () => v(A) !== null, B = () => v(A)?.scene ?? null, ne = () => v(A)?.engine ?? null, V = () => v(M);
function H() {
	let e = B(), [t, n] = T(null);
	return y(() => e?.telemetry.subscribe(n), [e]), t;
}
function re(e) {
	let t = v(A), n = t?.scene ?? null, r = t?.fallback ?? null, i = v(N), [a, o] = T(null), [s, c] = T(null), l = w(e);
	F(() => {
		l.current = e;
	});
	let u = w(null);
	F(() => {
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
	let { radius: d, smoothing: f, material: p, tintAmount: m, tint: h, labelsInGlass: g, compositeBackdrop: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: E, shadowLift: D, appearance: O, adaptive: k, specular: j, steady: M } = e;
	return F(() => {
		if (!(!r || !a || x === !1)) return a.setAttribute("data-lg-fallback", ""), a.setAttribute("data-lg-appearance", O ?? r), () => {
			a.removeAttribute("data-lg-fallback"), a.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		a,
		O,
		x
	]), F(() => {
		if (!s) return;
		let e = u.current;
		u.current = null, !(e?.handle === s && G(e.options, l.current)) && s.update(l.current);
	}, [
		s,
		U(d),
		f,
		p,
		m,
		h,
		g,
		y,
		b,
		x,
		S,
		C,
		E,
		D,
		O,
		k,
		j,
		M
	]), {
		ref: _((e) => o(e), []),
		element: a,
		surface: s
	};
}
var U = (e) => Array.isArray(e) ? e.join(",") : e, W = [
	"smoothing",
	"material",
	"tintAmount",
	"tint",
	"labelsInGlass",
	"compositeBackdrop",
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
function G(e, t) {
	if (U(e.radius) !== U(t.radius)) return !1;
	for (let n of W) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function K(e) {
	let t = v(M), n = e === void 0 ? t : e, [r, i] = T(n?.tone ?? null);
	return y(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function q(...e) {
	return _(J(...e), e);
}
function J(...e) {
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
function ie(e, t, n) {
	let [r, i] = T(t), a = e !== void 0, o = a ? e : r, s = w(o), c = w(n);
	return F(() => {
		s.current = o, c.current = n;
	}), [o, _((e) => {
		Object.is(e, s.current) || (s.current = e, a || i(e), c.current?.(e));
	}, [a])];
}
function Y(e, t, n, r, i) {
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
	let a = v(A), o = a?.scene ?? null, s = a?.engine ?? null, c = i?.movesLayout ?? !1, l = i?.anchor, u = w(n);
	F(() => {
		u.current = n;
	});
	let d = w(null);
	return F(() => {
		if (!o || !s || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = l ? P.get(l) : void 0, r = i !== t;
			return i = t, r || o.layoutChanged || X(e, n);
		} : r === "still" ? () => !1 : null, f = Y(e, t, () => u.current, s.sameShapes, a);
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
	]), _(() => {
		d.current?.wake(), o?.requestFrame();
	}, [o]);
}
var oe = null, se = NaN, ce = !1;
function X(e, t) {
	return (e !== se || t !== oe) && (se = e, oe = t, ce = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running")), ce;
}
var le = /* @__PURE__ */ new Map(), ue = () => {
	for (let [e, t] of le) e.style.inset !== t && (e.style.inset = t);
	le.clear();
};
function de(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	le.size === 0 && queueMicrotask(ue), le.set(e, i);
}
function fe(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function pe(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function Z(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function me(e, t, n, r = !0) {
	let i = w(n);
	F(() => {
		i.current = n;
	});
	let [a, o] = T(!1);
	return F(() => {
		if (!e || !t || !r) return;
		let n = e.createDragPad(t, {
			sideways: i.current.sideways,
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
function he(e, t, n = !1) {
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
var ge = null, Q = null, _e = () => ge ??= Promise.all([
	import("./engine-Cz3F1Z3J.js"),
	import("./client-BIkWxZwZ.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-D5dowLPp.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), Q = e), (e) => {
	throw ge = null, e;
}), ve = () => {
	typeof window > "u" || (Q ? import("./client-BIkWxZwZ.js").then((e) => e.warmRenderWorker()) : _e()).catch(() => {});
};
function ye(e, t) {
	return Object.is(e.preset, t.preset) && Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.clearStyle, t.clearStyle) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.specular, t.specular);
}
function be({ captureRoot: t, captureClosest: n, preset: r = "moerat", material: i = "regular", appearance: a = r === "ios-dark" ? "dark" : r === "ios-light" ? "light" : "auto", tintAmount: o = "default", clearStyle: s = "transparent", backdrop: c, telemetry: l = !1, adaptive: d = r === "moerat" || r === "ios-auto", specular: f = !1, children: p, ref: m, ...h }) {
	let [g, _] = T(null), [v, y] = T(null), b = q(_, m), S = {
		preset: r,
		material: i,
		appearance: a,
		tintAmount: o,
		clearStyle: s,
		backdrop: c,
		telemetry: l,
		adaptive: d,
		specular: f
	}, E = w(S);
	F(() => {
		E.current = S;
	});
	let O = w(null);
	x(() => u(), []), F(() => {
		if (!g) return;
		let r = null, i = !0, a = (e) => {
			let i = n ? g.closest(n) : null, a = E.current;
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
		return e(), Q ? a(Q) : _e().then((e) => {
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
	let k = v?.scene ?? null;
	F(() => {
		if (!k) return;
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
		e?.scene === k && ye(e.options, t) || k.configure(t);
	}, [
		k,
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
	let j = k ? null : a === "auto" ? g && typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : a, M = C(() => ({
		scene: k,
		engine: v?.engine ?? null,
		fallback: j,
		preset: r,
		material: i,
		appearance: a,
		adaptive: d,
		tintAmount: o,
		root: g
	}), [
		k,
		v,
		j,
		r,
		i,
		a,
		d,
		o,
		g
	]);
	return /* @__PURE__ */ D("div", {
		...h,
		ref: b,
		"data-lg-scene": "",
		"data-lg-preset": r,
		children: /* @__PURE__ */ D(A, {
			value: M,
			children: p
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/button.tsx
function xe(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function Se({ specular: e, material: t, tintAmount: n, tint: r, radius: i, labelsInGlass: a, bleed: o, appearance: s, adaptive: c, pressScale: l, ref: u, type: d = "button", children: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, onLostPointerCapture: _, onKeyDown: y, onKeyUp: b, onBlur: x, ...S }) {
	let T = ne(), E = v(N), { ref: k, surface: A, element: j } = re({
		specular: e,
		radius: i,
		material: t,
		tintAmount: n,
		tint: r,
		labelsInGlass: a,
		bleed: o,
		appearance: s,
		adaptive: c,
		overhang: T ? T.press.measuredSize * (T.press.scale - 1) / 2 + T.press.pullLimit * (T.press.drift + .5) + 3 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), L = q(k, u), R = C(() => T?.createPressMachine({
		scale: l,
		reducedMotion: ee
	}), [T, l]), z = w(null), te = w(null), B = w(null), V = ae(A, "press", (e, t, n) => {
		if (!R || !T) return {
			shapes: [],
			moving: !1
		};
		R.size(n.size.width, n.size.height);
		let r = R.advance(t), i = xe(r.body, n.size.width, n.size.height);
		return i ? P.set(n.element, r.body) : P.delete(n.element), te.current && (te.current.style.transform = a && !E ? "" : i), B.current && (B.current.style.transform = i), {
			shapes: !r.moving && !R.pressed && r.light === 0 && r.scale === 1 ? [] : T.pressShapes(r, n.radii),
			moving: r.moving
		};
	}, "still");
	F(() => {
		!S.disabled || !R?.pressed || (z.current = null, R.release(), V());
	}, [
		S.disabled,
		R,
		V
	]);
	let H = () => {
		S.disabled || !R || (R.press(), V());
	}, U = () => {
		z.current = null, R?.release(), V();
	};
	return /* @__PURE__ */ D("button", {
		...S,
		type: d,
		ref: L,
		"data-lg-button": "",
		onPointerDown: Z((e) => {
			e.defaultPrevented || e.button !== 0 || z.current !== null || (z.current = e.pointerId, I(e.currentTarget, e.pointerId), H());
		}, p),
		onPointerMove: Z((e) => {
			e.pointerId !== z.current || !j || !R || (R.move(pe(e, j)), V());
		}, m),
		onPointerUp: Z((e) => {
			e.pointerId === z.current && U();
		}, h),
		onPointerCancel: Z((e) => {
			e.pointerId === z.current && U();
		}, g),
		onLostPointerCapture: Z((e) => {
			e.pointerId === z.current && U();
		}, _),
		onKeyDown: Z((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && H();
		}, y),
		onKeyUp: Z((e) => {
			(e.key === " " || e.key === "Enter") && U();
		}, b),
		onBlur: Z(() => {
			R?.pressed && U();
		}, x),
		children: /* @__PURE__ */ O(M, {
			value: A,
			children: [/* @__PURE__ */ D("span", {
				ref: te,
				"data-lg-button-face": "",
				children: f
			}), "data-lg-select-trigger" in S && /* @__PURE__ */ D("span", {
				ref: B,
				"data-lg-select-ring": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function Ce({ onPointerDown: e, disabled: t, ...n }) {
	let r = we(t);
	return /* @__PURE__ */ D("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function we(e = !1, t = "action") {
	let n = B(), r = ne(), i = w(null), a = w(null), o = w(null);
	return F(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), F(() => {
		e && o.current?.();
	}, [e]), (s) => {
		if (s.defaultPrevented || s.button !== 0 || e || o.current || !n || !r || ee()) return;
		let { currentTarget: c, pointerId: l } = s;
		if (c.matches(":disabled,[aria-disabled=true]")) return;
		if (t === "surface" && s.target instanceof Element) {
			let e = s.target.closest("button,a,input,select,textarea,[role=button],[data-lg-segmented],[data-lg-slider]");
			if (e && e !== c && c.contains(e)) return;
		}
		let u = i.current ??= r.createPressMachine({
			scale: t === "surface" ? void 0 : t === "row" ? .98 : .945,
			pullLimit: t === "surface" ? r.press.pullLimit : r.press.actionLimit,
			reducedMotion: ee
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
			let n = u.advance(t), r = xe(n.body, p, m);
			return r && c.style.getPropertyValue("--_lg-action-transform") !== r ? c.style.setProperty("--_lg-action-transform", r) : r || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !n.moving && a.current?.(), n.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			v(), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
//#endregion
//#region vendor/moerat/src/react/surface.tsx
function Te(e, t) {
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
function $(e) {
	let t = v(N), { enter: n, material: r, tintAmount: i, tint: a, radius: o, smoothing: s, labelsInGlass: c, compositeBackdrop: l, bleed: u, floating: d, appearance: f, adaptive: m, specular: _, render: y, as: b, children: x, ref: S, ...C } = e, { ref: w, surface: T } = re({
		radius: o,
		smoothing: s,
		material: r,
		tintAmount: i,
		tint: a,
		labelsInGlass: c,
		compositeBackdrop: l,
		bleed: u,
		floating: d,
		appearance: f,
		adaptive: m,
		specular: _,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), E = y && g(y) ? y : null, O = E?.type ?? b, k = O === "button" || O === "a" || C.role === "button" || E?.props.role === "button" || !!C.onClick || !!E?.props.onClick, A = we(!k || !!E?.props.disabled || !!C.disabled, "surface");
	if (k) {
		let e = C.onPointerDown;
		C.onPointerDown = (t) => {
			e?.(t), A(t);
		}, C["data-lg-flex"] = "";
	}
	n && !t && (C["data-lg-enter"] = "");
	let j = q(w, S, E?.props.ref), P = /* @__PURE__ */ D(M, {
		value: T,
		children: x
	});
	return E ? p(E, {
		...Te(E.props, C),
		ref: j
	}, P) : h(b ?? "div", {
		...C,
		ref: j
	}, P);
}
//#endregion
//#region vendor/moerat/src/react/group.tsx
var Ee = 24 / 7.33, De = /* @__PURE__ */ new WeakMap();
function Oe(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var ke = 0;
function Ae({ material: e, tintAmount: t, tint: n, appearance: r, floating: i, spacing: a = 7.33, labelsInGlass: o = !1, liftable: s, adaptive: c, ref: l, children: u, ...d }) {
	let f = v(A)?.engine ?? null, p = w(/* @__PURE__ */ new Map()), m = w({
		surface: null,
		element: null
	}), h = w(0), g = () => {
		let e = 0, t = 0;
		for (let n of p.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, h.current),
			lensHeight: t
		};
	}, y = () => {
		let i = (e) => {
			for (let t of p.current.values()) if (t.options[e] !== void 0 && t.options[e] !== null) return t.options[e];
		};
		return {
			material: e ?? i("material"),
			tintAmount: t ?? i("tintAmount"),
			tint: n ?? i("tint") ?? null,
			appearance: r ?? i("appearance"),
			specular: i("specular")
		};
	}, { ref: b, surface: S, element: T } = re({
		body: !1,
		...y(),
		floating: i,
		liftable: s,
		adaptive: c,
		labelsInGlass: o,
		...g(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	m.current = {
		surface: S,
		element: T
	};
	let E = q(b, l), O = _((e) => {
		let t = Oe(e);
		if (!f) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= f.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return (!e.radii || e.radiiKey !== r) && (e.radiiKey = r, e.radii = f.computedRadii(n, t.width, t.height)), e.radii;
	}, [f]), k = _(() => {
		let e = m.current.element;
		if (!e) return [];
		let t = Math.max(0, a) * Ee * (De.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
		for (let i of p.current.values()) {
			if (!i.element.isConnected || i.element.hasAttribute("data-lg-hidden")) continue;
			let a = fe(i.element, e), o = r ? a.width / (i.element.offsetWidth || 1) : 1;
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
				radii: O(i),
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
		let i = 0, o = e.offsetWidth, s = e.offsetHeight;
		for (let t of p.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = fe(t.element, e), r = Math.max(n.width, n.height) / 3;
			i = Math.max(i, -n.x + r, -n.y + r, n.x + n.width - o + r, n.y + n.height - s + r);
		}
		for (let e of n) i = Math.max(i, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - o, e.rect.y + e.rect.height - s);
		let c = Math.ceil((i + 4) / 32) * 32;
		return c > h.current && (h.current = c, m.current.surface?.update(g())), n;
	}, [O, a]), j = ae(S, "members", () => ({
		shapes: k(),
		moving: !1
	}), "layout"), P = _(() => {
		m.current.surface?.setShapes(k(), "members"), j();
	}, [k, j]), F = w(y);
	x(() => {
		F.current = y;
	});
	let I = C(() => ({ join(e, t) {
		let n = {
			id: ke += 1,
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
		return p.current.set(n.id, n), {
			id: -n.id,
			element: e,
			get size() {
				return Oe(n);
			},
			get radii() {
				return O(n);
			},
			get smoothing() {
				return m.current.surface?.smoothing ?? 1;
			},
			get tone() {
				return m.current.surface?.tone ?? t.appearance ?? "light";
			},
			onTone(e) {
				return m.current.surface?.onTone(e) ?? (() => {});
			},
			setShapes(e, t = "default") {
				n.layers.set(t, e), P();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, m.current.surface?.update({
					...g(),
					...F.current()
				}), P();
			},
			remove() {
				p.current.delete(n.id), p.current.size && m.current.surface?.update(F.current()), P();
			}
		};
	} }), [P, O]);
	return /* @__PURE__ */ D("div", {
		"data-lg-group": "",
		...d,
		ref: E,
		children: /* @__PURE__ */ D(M, {
			value: S,
			children: /* @__PURE__ */ D(N, {
				value: I,
				children: u
			})
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/transition.ts
function je(e, t, i, { enabled: o = !0, onRest: s, openResponse: c = .38, openDamping: u = .82, closeResponse: d = .28 } = {}) {
	let f = B(), p = w(n(Number(t))), m = w(i), h = w(s);
	return F(() => {
		m.current = i, h.current = s;
	}), F(() => {
		let t = p.current, n = Number(e);
		if (!o) {
			a(t, n);
			return;
		}
		if (ee() || !t.active && t.value === n) {
			a(t, n), m.current(n), h.current?.();
			return;
		}
		l(t, n, {
			dampingRatio: e ? u : .94,
			response: e ? c : d
		}), m.current(t.value);
		let i = performance.now();
		return he(f, (e) => {
			let n = r(t, Math.max(0, e - i) / 1e3);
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
function Me({ expanded: e, gap: t = 16, orientation: n = "horizontal", spacing: r = 12, style: i, children: a, ref: o, ...s }) {
	let c = w(null), l = q(c, o), u = B(), d = w([]), p = (e) => {
		let t = c.current;
		if (!t) return;
		let n = 1 - Math.min(1, Math.max(0, e)), r = 1 - n * n, i = Math.max(0, Math.min(1, (e - .25) * 2));
		De.set(t, r);
		for (let [t, { piece: n, x: a, y: o }] of d.current.entries()) n.style.transform = `translate(${a * (1 - e)}px,${o * (1 - e)}px) scale(${t === 0 ? 1 : r})`, n.style.opacity = t === 0 ? "1" : String(i * i * (3 - 2 * i));
	}, m = je(e, e, p, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return F(() => {
		let e = c.current;
		if (!e) return;
		let t = e.querySelectorAll(":scope > [data-lg-piece]"), n = () => {
			let n = e.clientWidth / 2, r = e.clientHeight / 2;
			d.current = Array.from(t, (e) => ({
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
	]), /* @__PURE__ */ D(Ae, {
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
		children: f.toArray(a).map((t, n) => /* @__PURE__ */ D("div", {
			"data-lg-piece": "",
			inert: !e && n > 0,
			children: t
		}, typeof t == "object" && "key" in t ? t.key : n))
	});
}
//#endregion
//#region vendor/moerat/src/react/page-control.tsx
var Ne = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function Pe({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 7, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: f, ...p }) {
	let [m, h] = ie(t, n, r), g = w(null), _ = Math.max(0, Ne(e)), v = Math.min(_, Math.max(3, Ne(i))), y = (e) => Math.max(0, Math.min(_ - 1, Ne(e))), b = y(m), x = Math.min(_ - v, Math.max(0, b - Math.floor(v / 2)));
	if (!_ || _ === 1 && a) return null;
	let S = (e) => {
		let t = g.current;
		if (!t || o || e.pointerId !== t.id) return;
		let n = (e.clientX - t.start) * (t.rtl ? -1 : 1), r = Math.round(n / t.pitch), i = e.type === "pointerdown" ? Math.min(v - 1, Math.max(0, r)) : r;
		h(y(t.first + i));
	}, C = (e) => {
		g.current?.id === e.pointerId && (g.current = null);
	};
	return /* @__PURE__ */ D($, {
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
			}, I(t, e.pointerId), S(e);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || S(e);
		},
		onPointerUp: (e) => {
			l?.(e), C(e);
		},
		onPointerCancel: (e) => {
			u?.(e), C(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), C(e);
		},
		onKeyDown: Z((e) => {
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
		children: /* @__PURE__ */ D("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: v }, (e, t) => {
				let n = x + t;
				return /* @__PURE__ */ D("span", {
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
var Fe = {
	dampingRatio: .74,
	response: .36
}, Ie = {
	dampingRatio: .86,
	response: .435
}, Le = {
	dampingRatio: 1,
	response: .2
}, Re = {
	dampingRatio: .74,
	response: .33
}, ze = {
	dampingRatio: .64,
	response: .41
}, Be = {
	dampingRatio: .75,
	response: .41
}, Ve = {
	dampingRatio: .92,
	response: .4
}, He = {
	dampingRatio: .76,
	response: .54
}, Ue = 1.24;
function We() {
	return {
		open: n(0),
		travel: n(0),
		kick: n(0),
		scale: n(Ue),
		round: n(1),
		label: n(0),
		trigger: n(1)
	};
}
function Ge(e, t, n) {
	let r = +!!t;
	l(e.open, r, t ? Fe : Ie), l(e.travel, r, t ? Le : Re);
	let i = Math.abs(e.open.value - r) >= .999 && Math.abs(e.kick.velocity) < .01;
	if (l(e.kick, 0, t ? ze : Be, i ? t ? 6.6 : 5.6 : void 0), l(e.scale, t ? 1 : .86, He), l(e.round, 1 - r, Ve), l(e.label, r, {
		dampingRatio: 1,
		response: t ? .28 : .114
	}), l(e.trigger, 1 - r, t ? {
		dampingRatio: .78,
		response: .165
	} : {
		dampingRatio: .66,
		response: .235
	}), n) for (let t of Object.values(e)) a(t, t.target);
}
function Ke(e, t) {
	let n = e.open.value, i = r(e.open, t);
	for (let n of [
		e.travel,
		e.kick,
		e.scale,
		e.label
	]) i = r(n, t) || i;
	let a = e.open.value, o = (e) => n === a ? t : t * Je((a - e) / (a - n));
	return (!e.open.target || a > .78) && (i = r(e.round, !e.open.target || n >= .78 ? t : o(.78)) || i), (e.open.target || a < .44) && (i = r(e.trigger, e.open.target || n <= .44 ? t : o(.44)) || i), i;
}
var qe = (e, t, n) => e + (t - e) * n, Je = (e) => Math.min(1, Math.max(0, e));
function Ye(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.side === "top" || t.side === "bottom", o = r.x + r.width / 2, s = r.y + r.height / 2, c = n.x + n.width / 2 - o, l = n.y + n.height / 2 - s, u = Math.max(0, e.open.value), d = i ? 0 : 18 / 56 * Math.min(r.width, r.height), f = qe(d, n.width, u), p = f * qe(1, n.height / Math.max(1, n.width), u), m = i ? 0 : .25 * e.travel.value, h = Je(u / .25), g = i ? 0 : e.kick.value * (1 - Je(-e.open.velocity) * (1 - h * h * (3 - 2 * h))), _ = o + c * (u + m * (1 - u) + (a ? 0 : g)) - f / 2, v = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, y = n.y + v * n.height, b = qe(s + (v - .5) * d + l * m, y, u) + l * g - v * p, x = t.pressed, S = Math.max(0, e.trigger.value), C = S * (x && r.width ? x.width / r.width : 1), w = S * (x && r.height ? x.height / r.height : 1), T = r.width * C, E = r.height * w, D = Math.max(0, Math.min(f, p) / 2), O = c * m + (x ? x.x + (x.width - r.width) / 2 : 0) * S, k = l * m + (x ? x.y + (x.height - r.height) / 2 : 0) * S;
	if (!i && C > 0) {
		let t = _ + f / 2, n = b + D + (p - 2 * D) * v, r = t - o - O, i = n - s - k, a = Je(1 - .86 * (D + Math.min(T, E) / 2) / Math.max(1, Math.hypot(r, i))) * Je(Math.abs(e.open.velocity) / 3);
		O += r * a, k += i * a;
	}
	let A = t.listbox ? Je((u - .62) / .32) : 0, j = 1 - A * A * (3 - 2 * A);
	return {
		panel: {
			x: _,
			y: b,
			width: f,
			height: p
		},
		corner: qe(Math.min(D, t.radius), D, Je(e.round.value)),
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
		merge: i ? 0 : Math.min(r.width, r.height) * .43 * Je(u / .125),
		grown: u,
		iconAlpha: i ? 1 - Je(u) : Je(e.trigger.value),
		contentAlpha: Je(e.label.value),
		contentScale: qe(1, e.scale.value, j),
		blur: 3.4 * (1 - Je(e.label.value)),
		shift: {
			x: (_ + f / 2 - n.x - n.width / 2) * j,
			y: (b + v * p - y) * j
		},
		anchorRest: `50% ${v * 100}%`
	};
}
function Xe(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function Ze(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
//#endregion
//#region vendor/moerat/src/react/panel-morph.ts
var Qe = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function $e(e, t, n, r = 1, i = null) {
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
function et(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function tt(e, t, n) {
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
function nt({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, listbox: d = !1, popupTint: f, immediate: p = !1, onClosed: m }) {
	let h = p || ee() || !!s?.error;
	Ge(e, t, h);
	let g = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && g) {
		let e = _.button, t = _.panel, n = P.get(r), i = n ? Math.max(-n.x, -n.y, n.x + n.width - e.width, n.y + n.height - e.height) : 0;
		c.update({ overhang: Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - t.width, e.y + e.height - t.height) + Math.min(e.width, e.height) * .43 + Math.max(8, i)) }), r.setAttribute("data-lg-hidden", "");
	}
	g && tt(o.current, _.button, r);
	let v = () => {
		let s = n.current;
		if (!s) return;
		let p = Ye(e, {
			...s,
			pressed: g ? P.get(r) : void 0,
			seedless: !g,
			listbox: d,
			radius: l
		}), m = p.panel, h = !f?.current && r.hasAttribute("data-invalid") ? Qe : null, _ = [$e(m, p.corner, p.merge, g ? 1 : Math.min(1, p.grown / .35))];
		g && p.buttonScale > .01 && _.push($e(p.button, Infinity, p.merge, 1, h)), c?.setShapes(_, "morph");
		let { width: v, height: y } = s.panel;
		i.style.clipPath = p.grown >= .998 && t ? "" : `inset(${m.y}px ${v - m.x - m.width}px ${y - m.y - m.height}px ${m.x}px round ${p.corner}px)`;
		let b = Math.abs(p.contentScale - 1) < 5e-4 && Math.abs(p.shift.x) < .05 && Math.abs(p.shift.y) < .05;
		if (a.style.transformOrigin = b ? "" : p.anchorRest, a.style.transform = b ? "" : `translate3d(${p.shift.x}px,${p.shift.y}px,0) scale(${p.contentScale})`, a.style.opacity = p.contentAlpha >= .999 ? "" : String(p.contentAlpha), Ze(a, t ? Xe(p.blur, p.contentAlpha) : ""), !u) return;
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
		et(r), m();
	};
	if (v(), h) {
		y();
		return;
	}
	let b = performance.now();
	return he(s, (n) => {
		let r = Math.max(0, (n - b) / 1e3);
		b = Math.max(n, b);
		let i = Ke(e, r);
		return v(), !i || !t && e.open.value <= .006 && (!g || Math.abs(1 - e.trigger.value) < .012) ? (y(), !1) : !0;
	}, !i.hasAttribute("data-lg-ignore"));
}
//#endregion
//#region vendor/moerat/src/react/callout.tsx
var rt = 10;
function it(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - rt / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: rt,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: rt,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: rt
	} : {
		x: -11,
		y: l,
		width: 12,
		height: rt
	};
}
function at({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = ot({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ D("div", {
		...c,
		ref: l,
		children: /* @__PURE__ */ D(M, {
			value: u,
			children: s
		})
	});
}
function ot({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o }) {
	let { ref: s, element: c, surface: l } = re({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), u = q(s, o), d = B();
	return F(() => d?.requestFrame(), [d, e]), ae(e ? l : null, "callout", (n, r, i) => {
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
		let l = fe(e, c), u = P.get(e), d = it(i.size, t, u ? {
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
var st = {
	dampingRatio: .72,
	response: .34
}, ct = {
	dampingRatio: .96,
	response: .19
}, lt = {
	dampingRatio: .82,
	response: .32
}, ut = {
	dampingRatio: .96,
	response: .19
}, dt = {
	dampingRatio: 1,
	response: .16
}, ft = {
	dampingRatio: 1,
	response: .135
}, pt = {
	dampingRatio: 1,
	response: .22
}, mt = {
	dampingRatio: 1,
	response: .15
}, ht = .88, gt = .91, _t = 8, vt = 4;
function yt(e = _t) {
	return {
		scale: n(ht),
		shift: n(e),
		alpha: n(0),
		scrim: n(0)
	};
}
function bt(e, t, n, r = vt) {
	l(e.scale, t ? 1 : gt, t ? st : ct), l(e.shift, t ? 0 : r, t ? lt : ut), l(e.alpha, +!!t, t ? dt : ft), l(e.scrim, +!!t, t ? pt : mt), n && (a(e.scale, e.scale.target), a(e.shift, e.shift.target), a(e.alpha, e.alpha.target), a(e.scrim, e.scrim.target));
}
function xt(e, t) {
	let n = r(e.scale, t);
	return n = r(e.shift, t) || n, n = r(e.alpha, t) || n, n = r(e.scrim, t) || n, n;
}
var St = (e) => Math.min(1, Math.max(0, e));
function Ct(e, t, n) {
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
var wt = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function Tt(e) {
	return [...e.querySelectorAll(wt)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var Et = (e) => e.props, Dt = (e) => e && g(e) ? Et(e).ref : void 0, Ot = (e) => e, kt = m(null), At = (e) => {
	let t = v(kt);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function jt({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: a }) {
	let [o, s] = ie(e, t, n), c = b(), l = w(null), [u, d] = T(null), [f, p] = T(0), [m, h] = T(0), g = _(() => (p((e) => e + 1), () => p((e) => Math.max(0, e - 1))), []), v = _(() => (h((e) => e + 1), () => h((e) => Math.max(0, e - 1))), []);
	return /* @__PURE__ */ D(kt, {
		value: C(() => ({
			open: o,
			setOpen: s,
			role: r,
			dismissible: i,
			popupId: `${c}-dialog`,
			titleId: `${c}-title`,
			descriptionId: `${c}-desc`,
			hasTitle: f > 0,
			hasDescription: m > 0,
			registerTitle: g,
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
			g,
			v,
			u
		]),
		children: a
	});
}
function Mt({ render: e, ref: t, onClick: n, ...r }) {
	let i = At("GlassDialogTrigger"), a = q(i.trigger, t, Dt(e)), o = {
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.popupId : void 0,
		onClick: Z((e) => {
			e.defaultPrevented || i.setOpen(!i.open);
		}, n)
	};
	if (e && g(e)) {
		let { children: t, ...n } = r;
		return p(Ot(e), {
			...Te(Et(e), {
				...n,
				...o
			}),
			ref: a
		}, t ?? Et(e).children);
	}
	return /* @__PURE__ */ O(Se, {
		...r,
		...o,
		ref: a,
		specular: !1,
		"data-lg-face-proxied": i.faceHost ? "" : void 0,
		children: [r.children, i.faceHost && k(r.children, i.faceHost)]
	});
}
function Nt({ container: e, ...t }) {
	let n = v(A), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? k(/* @__PURE__ */ D(N, {
		value: null,
		children: /* @__PURE__ */ D(Pt, { ...t })
	}), r) : null;
}
function Pt({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: s = !0, contained: c = !1, autoFocus: l = !0, style: u, children: d, onKeyDown: f, ref: p, ...m }) {
	let h = At("GlassDialogPopup"), g = B(), [_, v] = T(h.open), b = w(null), x = w(null), S = w(null), C = w(null), E = w(null), k = w(!1);
	h.open && !_ && v(!0);
	let { ref: A, surface: j } = re({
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
	}), N = q(b, A, p);
	if (F(() => {
		if (!_) return;
		let e = b.current, t = x.current;
		if (!e || !t) return;
		let n = h.open, r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = C.current ??= yt(o), c = ee(), l = !!(j && g && !g.error);
		bt(s, n, c, o);
		let u = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = St(s.alpha.value), u = St(s.scrim.value), d = n ? 3.2 * (1 - c) : 0;
			S.current && (S.current.style.opacity = String(u));
			let f = n && Math.abs(a - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) j?.setShapes([], "dialog");
				else {
					let t = j?.size.width || e.offsetWidth, n = j?.size.height || e.offsetHeight, r = t * a, s = n * a, l = (t - r) / 2, u = (n - s) / 2 + o;
					j?.setShapes([Ct({
						x: l,
						y: u,
						width: r,
						height: s
					}, i * a, c)], "dialog");
				}
				e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, t.style.opacity = c >= .998 ? "" : String(c), Ze(t, Xe(d, c));
			} else e.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, e.style.opacity = c >= .998 ? "" : String(c), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), Ze(t, Xe(d, c));
		}, d = () => {
			if (n) {
				l && j?.setShapes([], "dialog"), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), S.current && (S.current.style.opacity = "1");
				return;
			}
			C.current = null, v(!1);
		};
		if (u(), c) {
			d();
			return;
		}
		let f = performance.now();
		return he(g, (e) => {
			let t = Math.max(0, (e - f) / 1e3);
			f = Math.max(e, f);
			let r = xt(s, t);
			return u(), !r || !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (d(), !1) : !0;
		}, r);
	}, [
		h.open,
		_,
		g,
		j,
		i,
		a
	]), y(() => {
		if (h.open && !k.current) {
			k.current = !0;
			let e = document.activeElement;
			if (E.current = e instanceof HTMLElement ? e : null, l && b.current) {
				let e = b.current;
				(e.querySelector("[autofocus]") ?? Tt(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!h.open && k.current) {
			k.current = !1;
			let e = b.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((h.trigger.current?.isConnected ? h.trigger.current : null) ?? (E.current?.isConnected ? E.current : null))?.focus({ preventScroll: !0 }), E.current = null;
		}
	}, [
		h.open,
		h.trigger,
		l
	]), y(() => {
		if (!h.open || !h.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), h.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [h]), !_) return null;
	let P = (e) => {
		let t = b.current;
		if (!(e.defaultPrevented || !t) && e.key === "Tab") {
			let n = Tt(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? (document.activeElement === r || !t.contains(document.activeElement)) && (e.preventDefault(), i.focus({ preventScroll: !0 })) : (document.activeElement === i || !t.contains(document.activeElement)) && (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ O("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": c ? "" : void 0,
		style: { pointerEvents: h.open ? void 0 : "none" },
		children: [/* @__PURE__ */ D("div", {
			ref: S,
			"data-lg-dialog-backdrop": "",
			"data-dim": s ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				h.open && h.dismissible && e.target === e.currentTarget && h.setOpen(!1);
			}
		}), /* @__PURE__ */ D("div", {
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
			onKeyDown: Z(P, f),
			children: /* @__PURE__ */ D(M, {
				value: j,
				children: /* @__PURE__ */ D("div", {
					ref: x,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: d
				})
			})
		})]
	});
}
function Ft({ id: e, children: t, ...n }) {
	let r = At("GlassDialogTitle"), i = r.registerTitle;
	return F(() => i(), [i]), /* @__PURE__ */ D("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function It({ id: e, ...t }) {
	let n = At("GlassDialogDescription"), r = n.registerDescription;
	return F(() => r(), [r]), /* @__PURE__ */ D("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function Lt({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ D("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function Rt({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = At("GlassDialogAction");
	return /* @__PURE__ */ D(Ce, {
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
function zt({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ D(Rt, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
//#endregion
//#region vendor/moerat/src/react/menu.tsx
var Bt = {
	dampingRatio: .75,
	response: .35
}, Vt = {
	dampingRatio: .8,
	response: .49
}, Ht = .4, Ut = m(null), Wt = m(null), Gt = (e) => {
	let t = v(Ut);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function Kt({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, a] = ie(e, t, n), o = w(null), [s, c] = T(null), [l, u] = T(null), d = w(null), f = b(), p = _((e, t, n) => {
		e ? (d.current = t === "trigger" ? null : t ?? "panel", c(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && o.current?.focus({ preventScroll: !0 }), a(e);
	}, [a]);
	return /* @__PURE__ */ D(Ut, {
		value: C(() => ({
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
var qt = Kt;
function Jt({ ref: e, onClick: t, onKeyDown: n, render: r, ...i }) {
	let a = Gt("GlassMenuTrigger"), o = q(a.trigger, e, $t(r)), s = {
		id: a.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": a.open,
		"aria-controls": a.open ? a.popupId : void 0,
		"data-lg-menu-open": a.open ? "" : void 0,
		onClick: Z((e) => {
			e.defaultPrevented || a.setOpen(!a.open, e.detail === 0 ? "first" : "panel");
		}, t),
		onKeyDown: Z((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), a.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, n)
	};
	if (r && g(r)) {
		let { children: e, ...t } = i;
		return p(en(r), {
			...Te(Qt(r), {
				...t,
				...s
			}),
			ref: o
		}, e ?? Qt(r).children);
	}
	let c = /* @__PURE__ */ D("span", {
		"data-lg-menu-face": "",
		children: i.children
	});
	return /* @__PURE__ */ O(Se, {
		...i,
		...s,
		ref: o,
		specular: !1,
		"data-lg-face-proxied": a.faceHost ? "" : void 0,
		children: [c, a.faceHost && k(c, a.faceHost)]
	});
}
var Yt = 500, Xt = 10;
function Zt({ render: e, disabled: t = !1, ignore: n, ref: r, children: i, onContextMenu: a, onKeyDown: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, ...d }) {
	let f = Gt("GlassContextMenuTrigger"), m = q(f.trigger, r, $t(e)), h = w(null), _ = () => {
		h.current && window.clearTimeout(h.current.timer), h.current = null;
	};
	y(() => () => {
		h.current && window.clearTimeout(h.current.timer);
	}, []);
	let v = (e, t, n) => f.setOpen(!0, n, {
		x: e,
		y: t
	}), b = (e) => {
		let r = e.target instanceof Element ? e.target : null;
		return !t && !e.defaultPrevented && !!r && e.currentTarget.contains(r) && !(n && r.closest(n)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, x = {
		id: f.triggerId,
		tabIndex: d.tabIndex ?? (t ? void 0 : 0),
		"aria-haspopup": t ? void 0 : "menu",
		"aria-controls": f.open ? f.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": f.open ? "" : void 0,
		onContextMenu: Z((e) => {
			b(e) && (e.preventDefault(), _(), v(e.clientX, e.clientY, "panel"));
		}, a),
		onKeyDown: Z((e) => {
			if (!t && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				v(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, o),
		onPointerDown: Z((e) => {
			if (e.pointerType !== "touch" || !b(e)) return;
			_();
			let { clientX: t, clientY: n } = e;
			h.current = {
				x: t,
				y: n,
				timer: window.setTimeout(() => v(t, n, "panel"), Yt)
			};
		}, s),
		onPointerMove: Z((e) => {
			let t = h.current;
			t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Xt && _();
		}, c),
		onPointerUp: Z(_, l),
		onPointerCancel: Z(_, u)
	};
	return e && g(e) ? p(en(e), {
		...Te(Qt(e), {
			...d,
			...x
		}),
		ref: m
	}, i ?? Qt(e).children) : /* @__PURE__ */ D("div", {
		...d,
		...x,
		ref: m,
		children: i
	});
}
var Qt = (e) => e.props, $t = (e) => e && g(e) ? Qt(e).ref : void 0, en = (e) => e, tn = "[data-lg-menu-item]:not([aria-disabled=true])", nn = 150, rn = 600, an = 8, on = () => document.documentElement.clientHeight || window.innerHeight;
function sn(e, t, n) {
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
var cn = 6;
function ln(e, t, n, r, i, a, o) {
	let s = document.documentElement.clientWidth || window.innerWidth, c = on(), l = an, u = n === "top" || n === "bottom", d = u ? e.y : e.x, f = u ? e.height : e.width, p = u ? c : s, m = u ? t.height : t.width, h = o === "over" ? d + i : d + f + i, g = o === "over" ? d + f - i : d - i, _ = p - l - h, v = g - l, y = n === "bottom" || n === "right", b = y;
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
function un(e) {
	return /* @__PURE__ */ D(dn, { ...e });
}
function dn(e) {
	let t = Gt("GlassMenuPopup"), n = v(A);
	if (t.sub && !t.stacked) return /* @__PURE__ */ D(fn, { ...e });
	let { container: r, ...i } = e, a = r ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return a ? k(/* @__PURE__ */ D(N, {
		value: null,
		children: /* @__PURE__ */ D(fn, { ...i })
	}), a) : null;
}
function fn({ side: e = "bottom", align: t = "start", offset: i = 0, alignOffset: o = 0, material: s, tint: c, appearance: u, radius: d = 32, maxHeight: f = 532, width: p, style: m, children: h, onKeyDown: g, onPointerMove: b, onPointerLeave: x, ref: S, role: k = "menu", alignItem: A = !1, keepTrigger: N = !1, ...P }) {
	let I = Gt("GlassMenuPopup"), L = B(), R = w(null), [z, te] = T(I.open), [ne, V] = T(null), H = w(I.open);
	F(() => {
		H.current = I.open;
	}, [I.open]);
	let U = w(null), W = w(null), G = w(void 0), K = w({
		text: "",
		at: 0
	});
	y(() => () => clearTimeout(G.current), []);
	let [J, ie] = T({
		open: null,
		swapped: !1,
		stacked: !1
	}), Y = J.open, ae = _((e, t = !1) => ie((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), oe = C(() => ({
		openSub: I.open ? Y : null,
		swapped: J.swapped,
		closing: !I.open,
		setOpenSub: ae
	}), [
		Y,
		J.swapped,
		ae,
		I.open
	]), se = (e) => [...e.querySelectorAll(tn)].filter((t) => t.closest("[data-lg-menu-popup]") === e), ce = w(n());
	I.open && !z && te(!0);
	let X = w(null), le = w(null), ue = w(null), [de, fe] = T({
		up: !1,
		down: !1
	}), pe = _(() => {
		let e = X.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		fe((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), me = I.setFaceHost, ge = _((e) => {
		ue.current = e, me(e);
	}, [me]), Q = w(null), _e = w(null), ve = w(null), ye = w(!1), { ref: be, surface: xe } = re({
		body: !0,
		floating: !0,
		liftable: !I.sub,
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
	}), Se = q(R, be, S), Ce = _(() => {
		let n = R.current, r = X.current;
		if (!n || !r) return;
		let a = I.trigger.current, s = I.sub ? null : I.point, c = null;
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
		let l = I.stacked ? a?.closest("[data-lg-menu-popup]") : null;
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
			height: Math.min(f, r.scrollHeight)
		}, d = getComputedStyle(n).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = ln(c, u, l ? "bottom" : e, s || l ? "start" : d, s || l ? 0 : i, l ? 0 : I.sub ? o - cn : o, I.sub && !l || N ? "beside" : "over");
		I.sub && (n.style.transformOrigin = p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), h = p.top;
		if (l) h = Math.min(Math.max(an, c.y), on() - an - p.maxHeight);
		else if (A && !I.sub && !s && !N) {
			let e = r.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? r.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ye.current && r.scrollHeight > p.maxHeight && (ye.current = !0, r.scrollTop = Math.max(0, Math.min(r.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - r.scrollTop, n = c.y + c.height / 2 - t;
				h = Math.min(Math.max(an, n), on() - an - p.maxHeight);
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
		Q.current = {
			panel: _,
			button: v,
			side: p.side
		}, !I.sub && !s && !N && a && tt(ue.current, Q.current.button, a), pe();
	}, [
		I.sub,
		I.stacked,
		I.trigger,
		I.point,
		e,
		t,
		i,
		o,
		f,
		A,
		N,
		pe
	]), we = v(j);
	F(() => {
		let e = R.current;
		if (!(!z || !we || !e || I.point)) return we.add(e), () => {
			we.delete(e);
		};
	}, [
		z,
		we,
		I.point
	]), F(() => {
		if (!z) return;
		Ce();
		let e = 0, t = (t) => {
			t?.target === X.current || e || (e = requestAnimationFrame(() => {
				e = 0, Ce();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (X.current && n.observe(X.current), I.trigger.current && n.observe(I.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		z,
		Ce,
		I.trigger
	]);
	let Te = w(c);
	F(() => {
		Te.current = c;
	}, [c]), F(() => {
		if (I.sub || !z) return;
		let e = R.current, t = le.current, n = X.current, r = I.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = I.open, a = I.point;
		return i && a !== ve.current && (_e.current = null, V(null), ae(null)), ve.current = a, nt({
			state: _e.current ??= We(),
			opening: i,
			geometry: Q,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ue,
			scene: L,
			surface: xe,
			radius: d,
			replace: !a && !N,
			listbox: k === "listbox",
			popupTint: Te,
			onClosed() {
				_e.current = null, te(!1);
			}
		});
	}, [
		I.open,
		I.sub,
		I.trigger,
		I.point,
		z,
		L,
		d,
		xe,
		Ce,
		k,
		ae,
		N
	]), F(() => {
		if (I.sub) return;
		let e = I.trigger.current;
		return () => {
			e && et(e);
		};
	}, [
		I.sub,
		I.trigger,
		z
	]), F(() => {
		if (!I.sub || !z) return;
		let e = R.current;
		if (!e) return;
		let t = +!!I.open, n = I.stacked ? {
			dampingRatio: .86,
			response: I.open ? .4 : .25
		} : I.open ? Bt : Vt, i = ce.current, o = I.stacked ? I.trigger.current?.closest("[data-lg-menu-popup]") : null, s = o?.querySelector(":scope > [data-lg-menu-clip]");
		if (I.dismissing && o && s && !ee() && !L?.error) {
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
			}), c = o.animate([{ scale: String(1 - t * .03125) }, { scale: "1" }], { duration: 84 });
			return n.onfinish = () => {
				a(i, 0), te(!1);
			}, () => {
				n.cancel(), r.cancel(), c.cancel();
			};
		}
		let c = () => {
			o && (o.style.scale = ""), s && (s.style.opacity = "");
		}, u = performance.now(), f = () => {
			let t = i.value, n = Q.current;
			if (I.stacked && n && le.current) {
				o && (o.style.scale = String(1 - .03125 * t)), s && (s.style.opacity = String(1 - .5 * t));
				let { width: r, height: i } = n.panel, a = Math.min(64, i), c = a + (i - a) * t, l = (1 - t) * cn, u = {
					x: l,
					y: 0,
					width: r - 2 * l,
					height: c
				};
				xe?.setShapes([$e(u, d, 0, Math.min(1, t * 2.5))], "stack"), le.current.style.clipPath = t >= 1 ? "" : `inset(0 ${l}px ${i - c}px round ${d}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let r = Ht + (1 - Ht) * t;
			e.style.scale = Math.abs(r - 1) < .001 ? "" : `${r}`, e.style.opacity = t >= 1 ? "" : `${Math.min(1, Math.max(0, t * 2.2))}`, e.style.setProperty("--lg-menu-content", `${Math.min(1, Math.max(0, (t - .45) / .45))}`);
		};
		if (ee() || I.instant || L?.error) {
			a(i, t), f(), c(), I.open && I.stacked && xe?.setShapes([], "stack"), I.open || te(!1);
			return;
		}
		l(i, t, n);
		let p = (e) => {
			let t = r(i, Math.max(0, (e - u) / 1e3));
			return u = Math.max(u, e), f(), t ? !0 : (c(), I.open && I.stacked && xe?.setShapes([], "stack"), I.open || te(!1), !1);
		};
		f();
		let m = he(L, p, !0);
		return () => {
			m(), c();
		};
	}, [
		I.open,
		I.instant,
		I.dismissing,
		I.sub,
		I.stacked,
		I.trigger,
		z,
		L,
		xe,
		d
	]);
	let $ = I.open && J.stacked, Ee = _((e) => {
		if (!e) return;
		R.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = X.current;
		if (t) {
			let n = e.offsetTop - cn, r = e.offsetTop + e.offsetHeight + cn;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		V(e);
	}, []);
	if (y(() => {
		if (!I.open) return;
		let e = R.current;
		if (!e) return;
		let t = () => se(e), n = I.focusOnOpen.current;
		if (I.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? Ee(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		I.open,
		I.focusOnOpen,
		Ee
	]), y(() => {
		if (!I.open || I.sub && !I.stacked) return;
		let e = R.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			if (r?.dataset.lgMenuTree === I.rootId) {
				I.stacked && r.contains(I.trigger.current) && I.setOpen(!1, "trigger");
				return;
			}
			I.sub || I.point === null && I.trigger.current?.contains(n) || I.setOpen(!1);
		}, n = () => {
			!I.sub && !document.hasFocus() && I.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [I]), y(() => {
		I.open || (ye.current = !1, clearTimeout(G.current), G.current = void 0, U.current = null, W.current = null, K.current = {
			text: "",
			at: 0
		}, V(null), ae(null));
	}, [I.open, ae]), !z) return null;
	let De = (e) => {
		let t = R.current;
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
				e.preventDefault(), e.stopPropagation(), I.setOpen(!1, "trigger");
				return;
			case "ArrowLeft":
			case "ArrowRight":
				if (!I.sub || e.key === "ArrowRight" !== a) return;
				e.preventDefault(), I.setOpen(!1, "trigger");
				return;
			case "Tab":
				I.closeAll();
				return;
			default: {
				if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
				let t = performance.now(), i = K.current, a = e.key.toLocaleLowerCase();
				if (i.text = t - i.at > rn || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
				let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
				c && (e.preventDefault(), Ee(c));
				return;
			}
		}
		e.preventDefault(), Ee(n[(i + n.length) % n.length]);
	};
	return /* @__PURE__ */ D("div", {
		...P,
		ref: Se,
		id: I.popupId,
		role: k,
		"aria-labelledby": P["aria-label"] ? void 0 : P["aria-labelledby"] ?? I.triggerId,
		inert: !I.open,
		"data-lg-menu-tree": I.rootId,
		"data-lg-menu-covered": $ ? "" : void 0,
		"data-lg-menu-stacked": I.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": e,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: I.open ? void 0 : "none",
			transformOrigin: I.sub ? void 0 : t === "end" ? "100% 0%" : t === "center" ? "50% 0%" : "0% 0%",
			width: p,
			borderRadius: d,
			"--lg-menu-radius": `${d}px`,
			...m
		},
		onKeyDown: Z(De, g),
		onPointerMove: Z((e) => {
			if (!I.open || $ || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = W.current;
			W.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== R.current) {
				clearTimeout(G.current), G.current = void 0, U.current = null;
				return;
			}
			let i = r?.closest(tn) ?? null;
			if (!i && !Y && V(null), !i || i === ne) {
				i === ne && (clearTimeout(G.current), G.current = void 0, U.current = null);
				return;
			}
			if (U.current === i) return;
			let a = () => {
				if (G.current = void 0, U.current = null, !H.current) return;
				R.current?.setAttribute("data-lg-pointer", ""), V(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== Y && ae(e);
			};
			clearTimeout(G.current), G.current = void 0, U.current = null;
			let o = Y !== null && i.dataset.lgSubmenu !== Y ? R.current?.querySelector(`[data-lg-menu-submenu]:has(> [data-lg-submenu="${Y}"]) > [data-lg-menu-popup]`) : null;
			o && n && sn(n, t, o.getBoundingClientRect()) ? (U.current = i, G.current = window.setTimeout(a, nn)) : a();
		}, b),
		onPointerLeave: Z(() => {
			clearTimeout(G.current), G.current = void 0, U.current = null, !(Y !== null || !I.open || R.current?.matches(":focus-within") === !1) && (V(null), R.current?.focus({ preventScroll: !0 }));
		}, x),
		children: /* @__PURE__ */ D(M, {
			value: xe,
			children: /* @__PURE__ */ O(Wt, {
				value: oe,
				children: [!I.sub && !I.point && !N && !!(L && !L.error) && /* @__PURE__ */ D("div", {
					ref: ge,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ O("div", {
					ref: le,
					inert: $,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						de.up && /* @__PURE__ */ D("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ D("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ D("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ O("div", {
							ref: X,
							"data-lg-menu-content": "",
							"data-scroll-top": de.up ? "" : void 0,
							"data-scroll-bottom": de.down ? "" : void 0,
							onScroll: pe,
							children: [
								/* @__PURE__ */ D(pn, { target: $ || !I.open ? null : ne }),
								I.stacked && /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => I.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), I.setOpen(!1, "trigger"));
									},
									children: [I.back, /* @__PURE__ */ D("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ D("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ D(_n, {})] }),
								h
							]
						}),
						de.down && /* @__PURE__ */ D("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ D("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ D("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function pn({ target: e }) {
	return F(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function mn({ onSelect: e, closeOnSelect: t = !0, disabled: n = !1, icon: r, subtitle: i, destructive: a, detail: o, role: s = "menuitem", checked: c, current: l, tint: u, label: d, render: f, children: m, onClick: h, onKeyDown: _, ref: v, ...y }) {
	let b = Gt("GlassMenuItem"), x = we(n, "row"), S = w(null), C = q(S, v, $t(f)), T = () => {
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
		onClick: Z((e) => {
			if (n) {
				e.preventDefault();
				return;
			}
			e.defaultPrevented || T();
		}, n ? void 0 : h),
		onKeyDown: Z((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), S.current?.click());
		}, n ? void 0 : _)
	}, A = /* @__PURE__ */ O(E, { children: [
		r !== void 0 && /* @__PURE__ */ D("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: r
		}),
		/* @__PURE__ */ O("span", {
			"data-lg-menu-label": "",
			children: [m, i != null && /* @__PURE__ */ D("span", {
				"data-lg-menu-subtitle": "",
				children: i
			})]
		}),
		o !== void 0 && /* @__PURE__ */ D("span", {
			"data-lg-menu-detail": "",
			children: o
		}),
		s !== "menuitem" && /* @__PURE__ */ D("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: c && /* @__PURE__ */ D("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (f && g(f)) {
		let e = Te(Qt(f), {
			...y,
			...k
		});
		return n && (e.onClick = k.onClick, e.onKeyDown = k.onKeyDown), p(en(f), {
			...e,
			ref: C
		}, A);
	}
	return /* @__PURE__ */ D("div", {
		...y,
		...k,
		ref: C,
		children: A
	});
}
function hn(e) {
	return /* @__PURE__ */ D("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function gn(e) {
	return /* @__PURE__ */ D("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function _n(e) {
	return /* @__PURE__ */ D("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function vn({ onOpenChange: e, presentation: t = "stack", children: n, ...r }) {
	let i = Gt("GlassMenuSubmenu"), a = v(Wt), o = b(), s = w(e);
	F(() => {
		s.current = e;
	}, [e]);
	let c = w(null), l = w(null), u = a?.openSub === o, d = t === "stack", p = f.toArray(n).find((e) => g(e) && e.type === yn)?.props, m = w(!1);
	F(() => {
		!u && m.current && (m.current = !1, c.current?.focus({ preventScroll: !0 }));
	}, [u]);
	let h = w(u);
	y(() => {
		h.current !== u && (h.current = u, s.current?.(u));
	}, [u]);
	let x = _((e, t) => {
		e && (l.current = t === "trigger" ? null : t ?? "none"), m.current = !e && t === "trigger", a?.setOpenSub(e ? o : null, e && d);
	}, [
		a,
		o,
		d
	]), S = C(() => ({
		open: u,
		setOpen: x,
		closeAll: i.closeAll,
		sub: !0,
		rootId: i.rootId,
		stacked: d,
		dismissing: a?.closing,
		back: /* @__PURE__ */ O(E, { children: [p?.icon && /* @__PURE__ */ D("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: p.icon
		}), /* @__PURE__ */ D("span", {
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
		d
	]);
	return /* @__PURE__ */ D("div", {
		"data-lg-menu-submenu": "",
		...r,
		children: /* @__PURE__ */ D(Ut, {
			value: S,
			children: n
		})
	});
}
function yn({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = Gt("GlassMenuSubmenuTrigger"), m = we(i, "row"), h = q(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ O("div", {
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
		onClick: Z((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: Z((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ D("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ O("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ D("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ D("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ D("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ D("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function bn({ side: e = "right", offset: t = 10, ...n }) {
	return /* @__PURE__ */ D(un, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
//#endregion
//#region vendor/moerat/src/react/popover.tsx
var xn = jt, Sn = Mt, Cn = zt, wn = Ft;
function Tn({ container: e, ...t }) {
	let n = v(A), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? k(/* @__PURE__ */ D(N, {
		value: null,
		children: /* @__PURE__ */ D(En, { ...t })
	}), r) : null;
}
function En({ side: e = "auto", align: t = "center", offset: i, arrow: o = !0, replaceTrigger: s = !1, radius: c = 24, material: u, tint: d, appearance: f, adaptive: p, width: m = 300, maxHeight: h = Infinity, autoFocus: g = !0, ref: _, style: b, children: x, onPointerDownCapture: S, onFocusCapture: C, onKeyDown: E, ...k }) {
	let N = At("GlassPopoverPopup"), P = v(A)?.scene ?? null, { open: I, trigger: L, dismissible: R, setOpen: z } = N, [te, B] = T(I), [ne, V] = T(null), H = w(null), re = w(null), U = w(null), W = s && !!P && !P.error, G = w(null), K = w(null), J = w(null), ie = q(J, N.setFaceHost), { merged: Y, surface: ae } = ot({
		pointAt: o && !s ? ne : null,
		radius: c,
		material: u,
		tint: d,
		appearance: f,
		adaptive: p,
		ref: q(H, _)
	}), oe = w({
		x: .16,
		y: .16,
		dx: 0,
		dy: 0
	}), [se] = T(() => /* @__PURE__ */ new Set()), [ce] = T(() => ({
		x: n(),
		y: n()
	})), X = w(/* @__PURE__ */ new WeakSet()), le = w(!1);
	return I && !te && B(!0), F(() => {
		if (!te) return;
		let n = L.current, c = H.current, u = U.current, d = u?.firstElementChild;
		if (!n || !c || !u || !(d instanceof HTMLElement)) return;
		V(n), s && (n.setAttribute("data-lg-hidden", ""), n.setAttribute("data-lg-popover-source", ""));
		let { x: f, y: p } = ce, m = f.value, g = p.value, _ = () => {
			let e = f.value - m, t = p.value - g;
			if (!(!e && !t && c.style.left !== "")) {
				m = f.value, g = p.value, c.style.left = f.value + "px", c.style.top = p.value + "px";
				for (let n of se) n.style.left = parseFloat(n.style.left) + e + "px", n.style.top = parseFloat(n.style.top) + t + "px";
			}
		}, v = !0, y = () => {
			let r = n.getBoundingClientRect();
			if (r.bottom < 0 || r.right < 0 || r.top > window.innerHeight || r.left > window.innerWidth) {
				c.style.visibility = "hidden";
				return;
			}
			c.style.visibility = "";
			let m = document.documentElement.clientHeight || window.innerHeight, g = e === "auto" ? r.top > m - r.bottom ? "top" : "bottom" : e, y = getComputedStyle(c).direction === "rtl" && (g === "top" || g === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, b = i ?? (s ? 0 : o ? 12 : 6), x = Math.min(h, d.offsetHeight), S = {
				width: c.offsetWidth,
				height: x
			}, C = s ? "over" : "beside", w = ln(r, S, g, y, b, 0, C);
			if (!s && (w.side === "left" || w.side === "right") && (w.side === "left" ? r.left : window.innerWidth - r.right) - b - 8 < S.width && (w = ln(r, S, "bottom", y, b, 0, C)), !s && (w.side === "top" || w.side === "bottom")) {
				let e = (w.side === "top" ? r.top : m - r.bottom) - b - 8;
				e < x && (w = ln(r, {
					...S,
					height: Math.max(0, e)
				}, w.side, y, b, 0, C));
			}
			let T = Math.round(w.left), E = Math.round(w.top), D = r.left + r.width / 2 - T, O = r.top + r.height / 2 - E, k = r.width / (S.width || 1), A = r.height / (w.maxHeight || 1);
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
			}, G.current = {
				panel: {
					x: 0,
					y: 0,
					width: S.width,
					height: w.maxHeight
				},
				button: {
					x: r.left - T,
					y: r.top - E,
					width: r.width,
					height: r.height
				},
				side: w.side
			}, c.style.transformOrigin = `${D}px ${O}px`;
			let j = v && c.style.left !== "" && !ee();
			for (let [e, t] of [[f, T], [p, E]]) j ? e.target !== t && l(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !v && e.active ? (e.value += t - e.target, e.target = t) : a(e, t);
			v = !1, _(), c.dataset.side !== w.side && (c.dataset.side = w.side), u.style.maxHeight = w.maxHeight + "px";
		};
		y();
		let b = performance.now(), x = f.active || p.active ? he(P, (e) => {
			let t = Math.max(0, e - b) / 1e3;
			return b = Math.max(b, e), r(f, t), r(p, t), _(), f.active || p.active;
		}, !0) : void 0, S = P?.animate(() => (P.layoutChanged && y(), !1), { movesLayout: !1 }), C = typeof ResizeObserver > "u" ? null : new ResizeObserver(y);
		return C?.observe(n), C?.observe(c), C?.observe(d), window.addEventListener("scroll", y, !0), window.addEventListener("resize", y), () => {
			x?.(), S?.(), C?.disconnect(), window.removeEventListener("scroll", y, !0), window.removeEventListener("resize", y), s && (et(n), n.removeAttribute("data-lg-popover-source"), n.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		P,
		te,
		L,
		t,
		e,
		i,
		o,
		s,
		h,
		m,
		ce,
		se
	]), F(() => {
		let e = H.current, t = re.current, n = U.current, r = L.current;
		if (!te || !e || !t || !n || !r) return;
		if (!W) {
			K.current && (ae?.setShapes([], "morph"), K.current = null, t.style.clipPath = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = I && le.current && !K.current;
		return e.style.transform = "", e.style.opacity = "", nt({
			state: K.current ??= We(),
			opening: I,
			geometry: G,
			trigger: r,
			mask: t,
			inner: n,
			proxy: J,
			scene: P,
			surface: ae,
			radius: c,
			replace: !0,
			immediate: i,
			onClosed() {
				K.current = null, B(!1);
			}
		});
	}, [
		I,
		te,
		L,
		W,
		P,
		ae,
		c
	]), je(I, !1, (e) => {
		let t = H.current;
		if (!t) return;
		let n = (t) => Math.max(.01, t + (1 - t) * e);
		t.style.transform = e === 1 ? "" : `translate(${oe.current.dx * (1 - e)}px,${oe.current.dy * (1 - e)}px) scale(${n(oe.current.x)},${n(oe.current.y)})`, U.current && (U.current.style.opacity = String(Math.max(0, Math.min(1, (e - .3) * 2))));
		let r = Math.min(1, Math.max(0, e * (s ? 5 : 2)));
		t.style.opacity = String(r);
		let i = L.current;
		s && i && (i.toggleAttribute("data-lg-hidden", r === 1), i.style.setProperty("--_lg-source-opacity", String(1 - r)));
	}, {
		enabled: !W,
		onRest: () => {
			I || B(!1);
		}
	}), F(() => {
		let e = H.current;
		I && !le.current && g && e && (Tt(e)[0] ?? e).focus({ preventScroll: !0 }), !I && le.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && L.current?.focus({ preventScroll: !0 }), le.current = I;
	}, [
		I,
		g,
		L
	]), y(() => {
		if (!I || !R) return;
		let e = (e) => {
			!(e.target instanceof Node) || X.current.has(e) || L.current?.contains(e.target) || H.current?.contains(e.target) || z(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), z(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		I,
		R,
		z,
		L
	]), te ? /* @__PURE__ */ D("div", {
		...k,
		ref: Y,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": k["aria-labelledby"] ?? (!k["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !I,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: c,
			...b
		},
		onKeyDown: (e) => {
			E?.(e), I && R && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), z(!1));
		},
		onPointerDownCapture: (e) => {
			X.current.add(e.nativeEvent), S?.(e);
		},
		onFocusCapture: (e) => {
			X.current.add(e.nativeEvent), C?.(e);
		},
		children: /* @__PURE__ */ O(M, {
			value: ae,
			children: [W && /* @__PURE__ */ D("div", {
				ref: ie,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ D(j, {
				value: se,
				children: /* @__PURE__ */ D("div", {
					"data-lg-popover-clip": "",
					ref: re,
					children: /* @__PURE__ */ D("div", {
						"data-lg-popover-scroll": "",
						ref: U,
						children: /* @__PURE__ */ D("div", {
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
var Dn = jt, On = Mt, kn = Ft, An = It;
function jn({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ D(Nt, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function Mn({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ D(Rt, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
//#endregion
//#region vendor/moerat/src/react/search-ring.ts
function Nn(e, t) {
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
function Pn(e, t, n) {
	let r = Nn(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
//#endregion
//#region vendor/moerat/src/react/fields.tsx
function Fn({ path: e }) {
	return /* @__PURE__ */ D("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ D("path", { d: e })
	});
}
var In = "M6 6l12 12M6 18 18 6";
function Ln({ open: e, ring: t }) {
	let i = B(), o = V(), s = w(null), c = w(n(Number(e))), u = ae(o, "search", (t, n, o) => {
		let u = Number(e), d = c.current;
		i?.reducedMotion ? a(d, u) : d.target !== u && l(d, u, {
			dampingRatio: .82,
			response: .32
		});
		let f = r(d, n), p = o.size.width || o.element.offsetWidth, m = o.size.height || o.element.offsetHeight;
		if (!m || !p) return {
			shapes: [],
			moving: !1
		};
		let h = m / 2, g = m + (p - m) * Math.max(0, d.value);
		return s.current && Pn(s.current, g, m), e && !f ? {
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
	return F(() => {
		(c.current.target !== Number(e) || t && !s.current?.style.clipPath) && u();
	}, [
		u,
		e,
		t
	]), t ? /* @__PURE__ */ O("svg", {
		ref: s,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ D("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ D("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ D("path", { strokeWidth: "3" })
		]
	}) : null;
}
function Rn({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, focusRing: u = !0, ...d }) {
	let [f, p] = ie(n, r, i), m = w(null), h = q(m, o), g = w(null), [_, v] = T(!1), y = !l || _ || !!f, b = () => {
		p(""), v(!1), g.current?.focus();
	}, x = /* @__PURE__ */ D(Fn, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), S = () => {
		p(""), m.current?.focus();
	}, C = () => {
		!a && s && f.trim() && (s(f.trim()), S());
	};
	return /* @__PURE__ */ O($, {
		...d,
		radius: "capsule",
		"data-lg-expand": l ? String(y) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || u) && /* @__PURE__ */ D(Ln, {
				open: y,
				ring: u
			}),
			l ? /* @__PURE__ */ D(Ce, {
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
			/* @__PURE__ */ D("input", {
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
					e.nativeEvent.isComposing || (s && e.key === "Enter" && (e.preventDefault(), C()), !s && (f || l) && e.key === "Escape" && (e.preventDefault(), f ? S() : b()));
				}
			}),
			s ? /* @__PURE__ */ D(Ce, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !f.trim(),
				onClick: C,
				children: /* @__PURE__ */ D(Fn, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : f && /* @__PURE__ */ D(Ce, {
				type: "button",
				"aria-label": "Clear search",
				disabled: a,
				onClick: S,
				children: /* @__PURE__ */ D(Fn, { path: In })
			})
		]
	});
}
function zn(e) {
	return /* @__PURE__ */ D(Rn, {
		label: "Search",
		...e
	});
}
function Bn(e) {
	return /* @__PURE__ */ D(Rn, {
		label: "Message",
		...e
	});
}
function Vn({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ O($, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ D("output", { children: e }),
			t && /* @__PURE__ */ D(Ce, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ D(Ce, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ D(Fn, { path: In })
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/highlight.tsx
function Hn({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ne(), a = V(), o = C(() => i?.createHighlightMachine({ reducedMotion: ee }), [i]), s = C(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), c = C(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		Array.isArray(t) ? t.join(",") : t,
		e,
		i
	]), l = ae(a, `highlight${b()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? fe(e, a.element) : null, e);
		let l = o.advance(r);
		return {
			shapes: i.highlightShapes(l, c, s, n ? a : null),
			moving: l.moving
		};
	}, "layout");
	return y(() => {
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
//#region vendor/moerat/src/core/ios.ts
function Un(e, t, n, r) {
	return n + (e < .5 ? t - n : r - n) * Math.abs(2 * e - 1);
}
function Wn(e, t, n, r, i) {
	return e <= .5 ? t + (n - t) * (e / .5) : e < .8 ? n + (r - n) * ((e - .5) / .3) : e === .8 ? r : i + (r - i) * ((1 - e) / .2);
}
function Gn(e) {
	return Wn(e, .76, .3, .1, 0);
}
function Kn(e) {
	let t = o(e), n = Wn(t, 67, 73, 57, 49);
	return {
		"--lg-icon-fill": `rgb(${n} ${n} ${n} / ${Wn(t, .41, .41, .64, .71)})`,
		"--lg-icon-filter": `blur(18px) saturate(1.55) brightness(1.36) opacity(${1 - Gn(t)})`
	};
}
var qn = {
	picker: {
		dark: [
			[
				52,
				128,
				167
			],
			[
				52,
				128,
				167
			],
			[
				52,
				128,
				166
			],
			[
				49,
				106,
				135
			],
			[
				52,
				90,
				109
			]
		],
		light: [
			[
				106,
				170,
				234
			],
			[
				120,
				177,
				234
			],
			[
				133,
				184,
				234
			],
			[
				153,
				193,
				234
			],
			[
				169,
				203,
				234
			]
		]
	},
	glass: {
		dark: [
			[
				32,
				132,
				183
			],
			[
				32,
				132,
				183
			],
			[
				32,
				132,
				183
			],
			[
				28,
				103,
				141
			],
			[
				32,
				82,
				107
			]
		],
		light: [
			[
				105,
				179,
				251
			],
			[
				121,
				186,
				251
			],
			[
				136,
				193,
				251
			],
			[
				158,
				204,
				251
			],
			[
				178,
				215,
				251
			]
		]
	}
};
function Jn(e, t, n, r) {
	let i = qn[t][e ? "light" : "dark"], a = Math.min(3, Math.floor(n * 4)), o = i[a][r];
	return o + (i[a + 1][r] - o) * (n * 4 - a);
}
function Yn(e, t, n, r, i = "picker") {
	let a = o(n), s = i === "toolbar" ? "glass" : i, c = Jn(e, s, a, 0), l = Jn(e, s, a, 1), u = i === "toolbar" && e, d = 1 - ((u ? 254 : Jn(e, s, a, 2)) - c) / 255, f = c / d, p = Gn(a), m, h, g;
	if (!e && i === "glass") {
		let e = 1.42;
		m = (e - p) / (1 - p), h = (1.92 - p) / (e - p), g = 13;
	} else m = (l - c) / 128 / (1 - d), g = u ? Un(a, 3, 4.5, 11) : e ? Un(a, 4, 8, 15) : Un(a, 5, 10, 16), h = u ? Un(a, 2.55, 2.25, 1.15) : s === "glass" ? Un(a, 1.2, 1.03, .6) : e ? Un(a, 1.6, 1.74, 1.04) : Un(a, 1.33, 1.33, .87);
	return {
		"--lg-track-tint": r ? `color-mix(in srgb, ${r} ${e ? 90 : 66}%, transparent)` : "transparent",
		"--lg-track-fill": t ? `rgba(${f},${f},${f + (s === "glass" ? 0 : e ? 1 : 3) / d},${d})` : "rgba(120,120,128,.24)",
		"--lg-track-filter": t ? `blur(${g}px) saturate(${h}) brightness(${m}) opacity(${1 - p})` : "blur(8px)"
	};
}
//#endregion
//#region vendor/moerat/src/react/segmented.tsx
var Xn = [
	.925,
	.925,
	.97,
	.3
], Zn = [
	1,
	1,
	1,
	1
], Qn = [
	0,
	0,
	0,
	.5
], $n = m(null), er = "[data-lg-segment]", tr = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function nr({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", scrollable: i = !1, disabled: a = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: f, bleed: p, floating: m = !1, track: h = "picker", selectionStyle: g, appearance: y, name: b, ref: x, children: S, onPointerDown: k, onPointerMove: j, onPointerLeave: P, onPointerUp: L, onPointerCancel: z, onLostPointerCapture: te, onKeyDown: V, fold: H, suspendLens: U = !1, ...W }) {
	let G = B(), J = "data-lg-tabbar" in W, Y = v(A), oe = Y?.preset, se = oe === "ios-auto", ce = !!oe?.startsWith("ios-") && !J, X = y ? y === "light" : se ? (Y?.fallback ?? G?.appearance) === "light" : oe === "ios-light", le = w(null), ue = f ?? !(ce && i), de = v(N), he = (s ?? Y?.material) === "regular", ge = ce && he && !de && !!Y?.root && typeof globalThis.CSS?.supports == "function" && (!c || CSS.supports("color", "color-mix(in srgb, red, blue)")) && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")), Q = ne(), [_e, ve] = ie(e, t, (e) => {
		e !== null && n?.(e);
	}), [ye, be] = T(0), [xe, Se] = T(0), Ce = m && he, { ref: we, surface: Te, element: $ } = re({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: ue,
		bleed: p,
		lensHeight: ye,
		overhang: xe,
		body: !0,
		floating: m && !Ce,
		shadowLift: Ce && !ce ? 1 : 0,
		appearance: y,
		steady: !!H
	}), Ee = ce && Ce && h === "toolbar" && !i, De = h === "toolbar" && !Ee ? "glass" : h, Oe = Ee || se, ke = K(Oe ? Te : null), Ae = Oe && ke ? ke === "light" : X, je = Ee || ce && Ce && De === "glass" && Ae, Me = Ee && W.style?.scale === void 0, Ne = q(we, x), Pe = w(void 0), Fe = Ee ? "iosToolbar" : ce ? "ios" : m ? "tabBar" : "segmented", Ie = w(Fe), Le = w(null), Re = w(null), ze = w([]), Be = w(null), Ve = w(null), He = R(), Ue = w(_e);
	F(() => {
		Ue.current = _e;
	}, [_e]);
	let We = ae(Te, "lens", (e, t) => {
		let n = Le.current, r = Re.current?.layout;
		if (!n || !r || !Q) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e);
		Me && $ && ($.style.scale = String(1 + .06 * i.lift));
		let a = Q.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			selectionColor: Pe.current,
			pillTint: !je && (g ? g === "neutral" : ce) ? (ce || se ? Ae : (y ?? G?.appearance) === "light") ? Zn : Xn : g === "dark" && !je && !Ae ? Qn : void 0,
			nativeTrack: ge,
			tabBar: J
		}), o = H?.current?.(a, r.bar, ze.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still", { movesLayout: Me });
	F(() => We(), [
		We,
		ce,
		Ae,
		ge,
		g,
		je
	]);
	let Ge = _(() => {
		if (!$) return null;
		let e = [...$.querySelectorAll(er)].filter((e) => e.closest("[data-lg-segmented]") === $), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: $.offsetWidth,
					height: $.offsetHeight
				},
				segments: e.map((e) => fe(e, $)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return Re.current = t, t;
	}, [$]), Ke = _(() => {
		let e = Ge();
		if (!e || !Q || !$) return null;
		let t = Math.max(0, e.values.indexOf(Ue.current ?? ""));
		Pe.current = Q.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0;
		let n = J ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout;
		ze.current = n.segments, !Le.current || Ie.current !== Fe ? (Ie.current = Fe, Le.current = Q.createLensMachine(n, t, {
			reducedMotion: ee,
			profile: Fe
		})) : (Le.current.layout(n), Ue.current !== null && t !== Le.current.selected && Le.current.select(t, !H?.current));
		let r = Q.lensRoom(n, Fe);
		return be(r.lensHeight), Se(r.overhang), We(), Le.current;
	}, [
		$,
		Ge,
		We,
		Q,
		Fe,
		H,
		J
	]);
	F(() => {
		if (!$) return;
		Ke();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => Ke()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe($);
				for (let t of $.querySelectorAll(er)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), Ke();
		});
		n.observe($, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver((e) => {
			Q && (Me && e.every((e) => e.attributeName === "style" && d(e.oldValue, $.getAttribute("style"))) || (Pe.current = Q.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0, We()));
		});
		return r.observe($, {
			attributes: !0,
			attributeOldValue: Me,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone",
				"data-lg-appearance",
				"data-lg-ios",
				"data-lg-selection"
			]
		}), () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		$,
		Ke,
		Q,
		We,
		Me
	]), F(() => {
		let e = le.current, t = e?.querySelector("[data-lg-segment][data-selected]");
		if (!e || !t) return;
		let n = fe(t, e);
		e.scrollTo({
			left: e.scrollLeft + n.x + (n.width - e.clientWidth) / 2,
			behavior: ee() ? "instant" : "smooth"
		});
	}, [i, _e]), F(() => {
		let e = Le.current, t = Re.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(_e ?? "");
		n >= 0 && n !== e.selected && (e.select(n), We());
	}, [_e, We]);
	let qe = (e) => {
		let t = Re.current?.values[e];
		t !== void 0 && ve(t);
	}, Je = (e) => {
		let t = Re.current?.layout;
		return t ? t.segments.findIndex((n) => tr({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, Ye = (e) => {
		let t = Re.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = Je(e);
		if (n < 0) {
			let r = Infinity;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, Xe = (e) => {
		if (a || U) return !1;
		let t = Ke(), n = Ye(e);
		return !t || n === null ? !1 : (t.press(n, e), We(), !0);
	}, Ze = (e) => {
		Ve.current !== e && (Ve.current = e, Le.current?.hover(e), We());
	}, Qe = (e) => {
		Le.current?.move(e), We();
	}, $e = (e) => {
		let t = Le.current;
		if (!t) return;
		let n = t.release(e);
		e && (qe(n), He.mark()), We();
	};
	F(() => {
		let e = Le.current;
		!a || !e?.touching || (Be.current = null, e.release(!1), We());
	}, [a, We]);
	let et = me(G, $, {
		down: Xe,
		move: Qe,
		up: $e
	}, !a && !i && !U), tt = _((e) => ve(e), [ve]), nt = C(() => ({
		value: _e,
		kind: r,
		disabled: a,
		select: tt,
		consumeClick: He.consume
	}), [
		_e,
		r,
		a,
		tt,
		He
	]);
	F(() => {
		if (!$) return;
		let e = [...$.querySelectorAll(er)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let rt = (e) => {
		if (e.defaultPrevented || !$) return;
		let t = [...$.querySelectorAll(er)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === $), n = t.findIndex((e) => e === document.activeElement);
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
		o !== void 0 && ve(o);
	};
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("div", {
		...W,
		style: {
			...ge && Yn(Ae, m, Y?.tintAmount, c, De),
			...Me && { scale: "1" },
			...W.style
		},
		ref: Ne,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": a || void 0,
		"data-lg-segmented": "",
		"data-lg-selection": g,
		"data-lg-ios": ce ? Ae ? "light" : "dark" : void 0,
		"data-lg-backdrop": ge || void 0,
		"data-lg-track": Ee || ge && m ? De : void 0,
		"data-lg-recessed": je || void 0,
		"data-lg-scrollable": i || void 0,
		"data-lg-native-labels": !ue || void 0,
		onKeyDown: Z(rt, V),
		onPointerDown: Z((e) => {
			e.defaultPrevented || e.button !== 0 || Be.current !== null || !$ || et && e.pointerType === "touch" || (Ze(null), Xe(pe(e, $)) && (Be.current = e.pointerId, I($, e.pointerId)));
		}, k),
		onPointerMove: Z((e) => {
			if ($) {
				if (e.pointerId === Be.current) Qe(pe(e, $));
				else if (!m && e.pointerType === "mouse" && Be.current === null && !a) {
					let t = Je(pe(e, $));
					Ze(t < 0 ? null : t);
				}
			}
		}, j),
		onPointerLeave: Z(() => Ze(null), P),
		onPointerUp: Z((e) => {
			e.pointerId === Be.current && (Be.current = null, $e(!0));
		}, L),
		onPointerCancel: Z((e) => {
			e.pointerId === Be.current && (Be.current = null, $e(!1));
		}, z),
		onLostPointerCapture: Z((e) => {
			e.pointerId === Be.current && (Be.current = null, $e(!1));
		}, te),
		children: /* @__PURE__ */ D(M, {
			value: Te,
			children: /* @__PURE__ */ D($n, {
				value: nt,
				children: i ? /* @__PURE__ */ D("div", {
					"data-lg-strip": "",
					ref: le,
					onScroll: Ke,
					children: S
				}) : S
			})
		})
	}), r === "radio" && b !== void 0 && /* @__PURE__ */ D("input", {
		type: "hidden",
		name: b,
		value: _e ?? ""
	})] });
}
function rr({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = v($n);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let o = a.value === e, s = t || a.disabled;
	return /* @__PURE__ */ D("button", {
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
		onClick: Z((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
//#endregion
//#region vendor/moerat/src/react/switch.tsx
function ir({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, onKeyUp: v, onBlur: y, ...b }) {
	let x = B(), S = ne(), [k, A] = ie(e, t, n), [j, M] = T(null), N = q(M, u), [P, L] = T({
		width: 32,
		height: 20
	}), { ref: z, surface: te, element: V } = re({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: S ? Math.ceil(P.height * (1 + 2 * S.thumb.growY)) : void 0,
		overhang: S ? Math.ceil(P.height * S.thumb.growX + (P.height * S.thumb.growX + P.width / 2) * S.thumb.stretchMax) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), H = w(null), U = C(() => S?.createSwitchMachine(k, { reducedMotion: ee }) ?? null, [S]), W = w(null), G = R(), K = w({
		offset: NaN,
		face: NaN,
		on: k
	}), J = ae(te, "thumb", (e, t, n) => {
		if (!U || !S) return {
			shapes: [],
			moving: !1
		};
		let r = U.advance(t, e);
		V && r.offset !== K.current.offset && (K.current.offset = r.offset, V.style.translate = `${r.offset}px 0`);
		let i = 1 - r.progress;
		H.current && i !== K.current.face && (K.current.face = i, H.current.style.opacity = String(i)), j && r.on !== K.current.on && (K.current.on = r.on, j.toggleAttribute("data-lg-on", r.on)), (n.size.width !== P.width || n.size.height !== P.height) && L(n.size);
		let a = S.thumbShapes(n.size, r);
		return de(H.current, n.size, a), {
			shapes: a,
			moving: r.moving
		};
	}, "still", { movesLayout: !0 }), Y = () => {
		if (!j || !V) return null;
		let e = getComputedStyle(j), t = getComputedStyle(V), n = Number.parseFloat(e.width) || j.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || V.offsetWidth;
		return {
			width: n,
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, oe = () => {
		let e = Y();
		!e || !V || U?.layout(e);
	};
	F(() => {
		if (!j || !V || (oe(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			oe(), J();
		});
		return e.observe(j), e.observe(V), () => e.disconnect();
	}, [
		j,
		V,
		J,
		U
	]), F(() => {
		if (U || !V) return;
		let e = Y(), t = k && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		V.style.translate = t ? `${t}px 0` : "";
	}, [
		U,
		V,
		j,
		k
	]), F(() => {
		U && (U.setChecked(k), J());
	}, [
		k,
		U,
		J
	]);
	let se = (e) => l || !U || U.pressed ? !1 : (oe(), U.press(e, performance.now()), J(), !0), ce = (e) => {
		U?.drag(e), J();
	}, X = (t) => {
		if (!U?.pressed) return;
		let n = U.release(t, performance.now());
		n !== null && (A(n), e !== void 0 && U.setChecked(e)), G.mark(), J();
	};
	F(() => {
		!l || !U?.pressed || (W.current = null, U.release(!1, performance.now()), J());
	}, [
		l,
		U,
		J
	]);
	let le = me(x, j, {
		down: (e) => se(e.x),
		move: (e) => ce(e.x),
		up: X
	}, !l);
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O("button", {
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
		onClick: Z((e) => {
			G.consume() || e.defaultPrevented || A(!k);
		}, d),
		onPointerDown: Z((e) => {
			e.defaultPrevented || e.button !== 0 || W.current !== null || !j || le && e.pointerType === "touch" || se(pe(e, j).x) && (W.current = e.pointerId, I(j, e.pointerId));
		}, f),
		onPointerMove: Z((e) => {
			e.pointerId === W.current && j && ce(pe(e, j).x);
		}, p),
		onPointerUp: Z((e) => {
			e.pointerId === W.current && (W.current = null, X(!0));
		}, m),
		onPointerCancel: Z((e) => {
			e.pointerId === W.current && (W.current = null, X(!1));
		}, h),
		onLostPointerCapture: Z((e) => {
			e.pointerId === W.current && (W.current = null, X(!1));
		}, g),
		onKeyDown: Z((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && !l && U && (oe(), U.press(0, performance.now()), J());
		}, _),
		onKeyUp: Z((e) => {
			(e.key === " " || e.key === "Enter") && U?.pressed && W.current === null && (U.release(!1, performance.now()), J());
		}, v),
		onBlur: Z(() => {
			U?.pressed && W.current === null && (U.release(!1, performance.now()), J());
		}, y),
		children: [/* @__PURE__ */ D("span", {
			"data-lg-switch-track": "",
			"aria-hidden": "true"
		}), /* @__PURE__ */ D("span", {
			ref: z,
			"data-lg-switch-thumb": "",
			children: /* @__PURE__ */ D("span", {
				ref: H,
				"data-lg-thumb-face": "",
				"data-lg-ignore": ""
			})
		})]
	}), s !== void 0 && k && /* @__PURE__ */ D("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
//#endregion
//#region vendor/moerat/src/react/slider.tsx
function ar({ value: e, defaultValue: n, onValueChange: r, onValueCommit: a, min: o = 0, max: c = 100, step: l = 1, ticks: u = !1, disabled: d = !1, name: f, getValueText: p, material: m = "clear", tint: h, appearance: g, specular: _, ref: v, style: y, "aria-label": b, "aria-labelledby": x, "aria-describedby": S, onPointerDown: E, onPointerMove: k, onPointerUp: A, onPointerCancel: j, onLostPointerCapture: M, ...N }) {
	let P = B(), L = ne(), R = C(() => ({
		min: o,
		max: c,
		step: l
	}), [
		o,
		c,
		l
	]), [z, te] = ie(e, s(n ?? o, R), r), V = s(z, R), H = t(V, R), [U, W] = T(null), G = q(W, v), K = w(null), J = w(null), [Y, oe] = T({
		width: 37,
		height: 24
	}), { ref: se, surface: ce, element: X } = re({
		radius: "capsule",
		material: m,
		tint: null,
		appearance: g,
		specular: _,
		body: !1,
		lensHeight: L ? Math.ceil(Y.height * (1 + 2 * L.slider.growY)) : void 0,
		overhang: L ? Math.ceil(Y.width * L.slider.growX + Y.width * (.5 + L.slider.growX) * L.slider.deform.widest + L.slider.deform.maxOffset) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), le = C(() => L?.createSliderMachine({ reducedMotion: ee }), [L]), ue = w(null), Z = w(null), he = w(0), ge = w(V);
	F(() => {
		ge.current = V;
	}, [ge, V]);
	let Q = w({
		face: NaN,
		position: null,
		pull: 0
	}), _e = w(0), ve = ae(ce, "thumb", (e, n, r) => {
		if (!le || !L) return {
			shapes: [],
			moving: !1
		};
		let i = _e.current, a = t(ge.current, R) * i, o = le.advance(n, e, a, he.current), s = i > 0 && (le.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / i)) : null;
		if (U && Q.current.position !== s && (Q.current.position = s, s === null ? U.style.removeProperty("--_lg-position") : U.style.setProperty("--_lg-position", String(s))), U && Q.current.pull !== o.pull) {
			Q.current.pull = o.pull, U.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / L.slider.pullLimit;
			U.style.setProperty("--_lg-thickness", String(1 - e * L.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		J.current && c !== Q.current.face && (Q.current.face = c, J.current.style.opacity = String(c)), (r.size.height !== Y.height || r.size.width !== Y.width) && oe(r.size);
		let l = L.thumbShapes(r.size, o, !1, "slider");
		return de(J.current, r.size, l), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !0 });
	F(() => {
		let e = K.current;
		if (!e || (_e.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== _e.current && (_e.current = e.offsetWidth, ve());
		});
		return t.observe(e), () => t.disconnect();
	}, [ve]);
	let ye = (e) => {
		ge.current = e, te(e);
	}, be = (e) => {
		e.waiting = !1, X?.focus({
			preventScroll: !0,
			focusVisible: !1
		}), le?.press(performance.now(), e.width < 0);
	}, xe = (e, t = !1) => {
		if (d || !U || !K.current || !X || Z.current) return !1;
		let n = fe(K.current, U);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(U).direction === "rtl", a = fe(J.current ?? X, U), o = Math.abs(e - a.x - a.width / 2) <= Math.max(22, a.width / 2), s = r ? n.x + n.width - e : e - n.x, c = {
			x: e,
			fraction: o ? Q.current.position ?? H : s / n.width,
			width: r ? -n.width : n.width,
			waiting: t && !o
		};
		return Z.current = c, c.waiting ? !0 : (be(c), o || ye(i(c.fraction, 1, R)), ve(), !0);
	}, Se = (e) => {
		let t = Z.current;
		if (!t || d) return;
		t.waiting && be(t);
		let n = t.fraction + (e - t.x) / t.width;
		he.current = (n - Math.max(0, Math.min(1, n))) * Math.abs(t.width), ye(i(n, 1, R)), ve();
	}, Ce = (e) => {
		let t = Z.current;
		t && (ue.current = null, Z.current = null, he.current = 0, t.waiting && e && (be(t), ye(i(t.fraction, 1, R))), t.waiting || le?.release(performance.now()), e && a?.(ge.current), ve());
	};
	F(() => {
		d && Ce(!1);
	}, [d]);
	let we = me(P, U, {
		sideways: !0,
		down: (e) => xe(e.x, !0),
		move: (e) => Se(e.x),
		up: Ce
	}, !d), Te = (e) => {
		if (d || e.defaultPrevented) return;
		let t = U ? getComputedStyle(U).direction === "rtl" : !1, n = l > 0 ? l : (c - o) / 100, r = Math.max(n, (c - o) / 10), i;
		switch (e.key) {
			case "ArrowRight":
				i = V + (t ? -n : n);
				break;
			case "ArrowLeft":
				i = V + (t ? n : -n);
				break;
			case "ArrowUp":
				i = V + n;
				break;
			case "ArrowDown":
				i = V - n;
				break;
			case "PageUp":
				i = V + r;
				break;
			case "PageDown":
				i = V - r;
				break;
			case "Home":
				i = o;
				break;
			case "End":
				i = c;
				break;
			default: return;
		}
		e.preventDefault();
		let u = s(i, R);
		ye(u), a?.(u);
	};
	return /* @__PURE__ */ O("div", {
		...N,
		ref: G,
		style: {
			...y,
			"--lg-slider-fraction": H,
			...h ? { "--lg-slider-fill": h } : {}
		},
		"data-lg-slider": "",
		"data-disabled": d || void 0,
		onPointerDown: (e) => {
			E?.(e), !(e.defaultPrevented || e.button !== 0 || ue.current !== null || !U) && (we && e.pointerType === "touch" || xe(pe(e, U).x) && (ue.current = e.pointerId, I(U, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			k?.(e), e.pointerId === ue.current && U && Se(pe(e, U).x);
		},
		onPointerUp: (e) => {
			A?.(e), e.pointerId === ue.current && Ce(!0);
		},
		onPointerCancel: (e) => {
			j?.(e), e.pointerId === ue.current && Ce(!1);
		},
		onLostPointerCapture: (e) => {
			M?.(e), e.pointerId === ue.current && Ce(!1);
		},
		children: [
			/* @__PURE__ */ D("div", {
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ D("div", { "data-lg-slider-fill": "" })
			}),
			u && l > 0 && (c - o) / l <= 40 && /* @__PURE__ */ D("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((c - o) / l) + 1 }, (e, t) => /* @__PURE__ */ D("span", {}, t))
			}),
			/* @__PURE__ */ D("div", {
				ref: K,
				"data-lg-slider-rail": "",
				children: /* @__PURE__ */ D("div", {
					ref: se,
					role: "slider",
					tabIndex: d ? -1 : 0,
					"aria-valuemin": o,
					"aria-valuemax": c,
					"aria-valuenow": V,
					"aria-valuetext": p?.(V),
					"aria-orientation": "horizontal",
					"aria-disabled": d || void 0,
					"aria-label": b,
					"aria-labelledby": x,
					"aria-describedby": S,
					"data-lg-slider-thumb": "",
					onKeyDown: Te,
					children: /* @__PURE__ */ D("span", {
						ref: J,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})
			}),
			f !== void 0 && /* @__PURE__ */ D("input", {
				type: "hidden",
				name: f,
				value: V,
				disabled: d
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/toolbar.tsx
var or = "[data-lg-toolbar-item]", sr = {
	shapes: [],
	moving: !1
}, cr = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function lr(e) {
	return [...e.querySelectorAll(cr)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
}
function ur(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(fe(n, e));
	return c(), o;
}
function dr(e, t) {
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
function fr({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: f, onBlur: p, ...m }) {
	let { ref: h, surface: g, element: _ } = re({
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
	}), v = q(h, s), y = o === "vertical", b = w(null), x = ae(g, "clusters", (e, t, n) => {
		let i = b.current;
		return i ? {
			shapes: ur(n.element, i, y).map((e) => ({
				role: "body",
				rect: e,
				radii: dr(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : sr;
	}, "layout");
	F(() => {
		if (!_) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => x()) : null, t = () => {
			let t = lr(_);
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
	let [S, C] = T(null), [E, k] = T(null), A = (e) => {
		if (!(e instanceof Element) || !_) return null;
		let t = e.closest(or);
		return t && _.contains(t) && !t.matches(":disabled") ? t : null;
	}, j = (e) => {
		if (e.defaultPrevented || !_) return;
		let t = [..._.querySelectorAll(or)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(_).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ D("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...m,
		ref: v,
		onKeyDown: Z(j, l),
		onPointerOver: Z((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && C(A(e.target));
		}, u),
		onPointerLeave: Z(() => C(null), d),
		onFocus: Z((e) => {
			let t = A(e.target);
			k(t && t.matches(":focus-visible") ? t : null);
		}, f),
		onBlur: Z(() => k(null), p),
		children: /* @__PURE__ */ O(M, {
			value: g,
			children: [/* @__PURE__ */ D(Hn, { target: S ?? E }), c]
		})
	});
}
function pr({ type: e = "button", ...t }) {
	return /* @__PURE__ */ D(Ce, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function mr(e) {
	return /* @__PURE__ */ D("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function hr({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ D("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
//#endregion
//#region vendor/moerat/src/react/tabbar-fold.ts
var gr = {
	progress: .002,
	speed: .03
}, _r = 250, vr = (e, t, n) => e + (t - e) * n;
function yr(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = vr(0, i.x, a), l = vr(0, t.width - i.width, a), u = vr(o.x, i.x + s, a), d = vr(1, (i.width - 2 * s) / o.width, a);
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
function br(e, t) {
	let n = e.getBoundingClientRect().left, r = e.style.width;
	e.style.width = `${t}px`;
	let i = e.getBoundingClientRect();
	return e.style.width = r, {
		x: i.left - n,
		width: i.width
	};
}
function xr(e, t, n) {
	let r = String(Math.min(1, Math.max(0, 1 - 2 * n))), i = window.devicePixelRatio || 1, a = (e) => Math.round(e * i) / i;
	for (let { icon: i, label: o, centre: s, drop: c, active: l } of e) {
		let e = a((t.x + t.width / 2 - s) * n);
		i && (i.style.transform = l ? `translate(${e}px,${a(c * n)}px)` : `translate(${e}px,0px) scale(${1 - .3 * n})`, l || (i.style.opacity = r)), o && (o.style.transform = `translate(${e}px,0px)`, o.style.opacity = r);
	}
}
function Sr(e) {
	for (let { icon: t, label: n } of e) for (let e of [t, n]) e && (e.style.transform = e.style.opacity = e.style.willChange = "");
}
var Cr = (e) => !!e && !e.error && !ee();
function wr(e, t, i, o) {
	let s = B(), c = ne(), [u, d] = T(t), f = w(null), p = w(n(Number(t))), m = w([]), h = w([]), g = u !== t && !!c && Cr(s);
	return F(() => {
		let n = e.current, c = p.current, u = Number(t);
		if (!g || !n || !s) {
			f.current = null, h.current = [], Sr(m.current), m.current = [], a(c, u), d(t);
			return;
		}
		d(null);
		let _ = br(n, o), v = [...n.querySelectorAll("[data-lg-tab]")], y = Math.max(0, v.findIndex((e) => e.dataset.value === i)), b = m.current = v.map((e, t) => ({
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
		}), xr(b, _, x[0].progress), l(c, u, t ? {
			dampingRatio: .9,
			response: .38
		} : {
			dampingRatio: .82,
			response: .42
		});
		let S = !1;
		f.current = (e, i, o, l, f) => {
			r(c, f), Math.abs(c.value - u) < gr.progress && Math.abs(c.velocity) < gr.speed && a(c, u), x.at(-1).progress !== c.value && x.push({
				frame: s.frameOf(n).next,
				at: l,
				progress: c.value
			});
			let p = c.active || x.length > 1;
			return !p && !S && (S = !0, d(t)), {
				shapes: yr(e, i, o, y, _, c.value),
				moving: p
			};
		}, s.requestFrame();
		let C = requestAnimationFrame(function e(t) {
			let { shown: r } = s.frameOf(n), i = !1;
			for (; x[1] && (x[1].frame <= r || t - x[1].at > _r);) x.shift(), i = !0;
			i && xr(b, _, x[0].progress), C = requestAnimationFrame(e);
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
var Tr = 58;
function Er({ material: e = "regular", minimized: t, defaultMinimized: n = !1, onMinimizedChange: r, minimizeOnScroll: i = !1, scrollTarget: a, value: o, defaultValue: s = null, onValueChange: c, children: l, onClick: u, ...d }) {
	let p = w(null), m = q(p, d.ref), [h, _] = ie(o, s, (e) => {
		e !== null && c?.(e);
	}), [v, b] = ie(t, n, r);
	y(() => {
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
	let x = f.toArray(l), S = x.filter((e) => g(e)), C = S.find((e) => e.props.value === h && !e.props.disabled) ?? S.find((e) => !e.props.disabled), E = v && !!C, { folding: O, fold: k } = wr(p, E, C?.props.value, Tr), A = E && !O, [j, M] = T(E);
	return F(() => {
		if (E) {
			M(!0);
			return;
		}
		if (!j) return;
		let e = p.current?.getAnimations?.().find((e) => "transitionProperty" in e && e.transitionProperty === "width");
		if (!e) {
			M(E);
			return;
		}
		let t = !0, n = () => {
			t && M(E);
		};
		return e.finished.then(n, n), () => {
			t = !1;
		};
	}, [E, j]), /* @__PURE__ */ D(nr, {
		...d,
		ref: m,
		material: e,
		value: E ? C.props.value : h,
		onValueChange: E ? void 0 : _,
		"data-minimizable": i || t !== void 0 || n || void 0,
		"data-minimized": A || void 0,
		"data-expanding": !E && j && !O || void 0,
		onClick: (e) => {
			u?.(e), E && !d.disabled && !e.defaultPrevented && b(!1);
		},
		labelsInGlass: !E && !O && !j && (d.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": x.length,
			...d.style,
			...A ? { width: Tr } : {}
		},
		fold: k,
		suspendLens: O || E,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: A ? [C] : x
	});
}
function Dr({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ O(rr, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ D("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ D("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
//#endregion
//#region vendor/moerat/src/react/select.tsx
var Or = m(null), kr = (e) => {
	let t = v(Or);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function Ar({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: d, form: f, children: p }) {
	let [m, h] = ie(e, t, (e) => {
		e !== null && n?.(e);
	}), g = C(() => m === null ? null : jr(p, m) ?? { label: m }, [p, m]), _ = C(() => ({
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
	return /* @__PURE__ */ D(Kt, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: s ? !1 : i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ O(Or, {
			value: _,
			children: [p, u !== void 0 && /* @__PURE__ */ D("input", {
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
function jr(e, t) {
	let n;
	return f.forEach(e, (e) => {
		if (n !== void 0 || !g(e)) return;
		let r = e.props;
		n = e.type === Pr && r.value === t ? {
			label: r.children ?? r.textValue ?? t,
			icon: r.icon
		} : jr(r.children, t);
	}), n;
}
function Mr({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = Gt("GlassSelectTrigger"), f = kr("GlassSelectTrigger"), p = q(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ O("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ D("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ O(E, { children: [y !== void 0 && /* @__PURE__ */ D("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ D("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ D("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ D("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ O(Se, {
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
		onClick: Z((e) => {
			h || e.defaultPrevented || d.setOpen(!d.open, "selected");
		}, o),
		onKeyDown: Z((e) => {
			h || e.defaultPrevented || d.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), d.setOpen(!0, "selected"));
		}, s),
		children: [x, d.faceHost && k(x, d.faceHost)]
	});
}
function Nr({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ D(dn, {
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
function Pr({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = Gt("GlassSelectOption"), d = we(t, "row"), f = kr("GlassSelectOption"), p = w(null), m = q(p, c), h = f.value === e;
	return /* @__PURE__ */ O("div", {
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
		onClick: Z((n) => {
			t || n.defaultPrevented || (f.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: Z((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ D("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ O("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ D("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ D("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ D("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: h && /* @__PURE__ */ D("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var Fr = m(void 0);
function Ir(e) {
	let t = b();
	return /* @__PURE__ */ D(Fr, {
		value: t,
		children: /* @__PURE__ */ D("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function Lr(e) {
	return /* @__PURE__ */ D("div", {
		id: v(Fr),
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var Rr = _n, zr = .7, Br = (e, t) => ({
	dampingRatio: e,
	response: t * zr
}), Vr = Br(.75, .5), Hr = Br(.8, .7), Ur = Br(1, .2), Wr = Br(1, .3), Gr = Br(.8, .45), Kr = Br(1, .1), qr = Br(1, .6), Jr = .1 * zr, Yr = {
	open: .12 * zr,
	close: .1 * zr
}, Xr = {
	open: .3 * zr,
	close: .1 * zr
}, Zr = .25, Qr = 20, $r = 4, ei = () => ({
	open: n(0),
	round: n(1),
	kick: n(0),
	lens: n(0),
	union: n(0),
	opening: !1,
	time: 0
}), ti = (e, t, n) => e + (t - e) * n, ni = (e, t, n) => Math.min(n, Math.max(t, e));
function ri({ panel: e, button: t }) {
	return (1 - 2 * ni((t.y + t.height / 2) / Math.max(1, e.height), 0, 1)) * 80 * ni((e.height - 60) / 140, .5, 1);
}
function ii(e, t, n, r = !1) {
	e.opening = t, e.time = 0, l(e.open, +!!t, t ? Vr : Hr), l(e.kick, ri(n), Ur), l(e.lens, 1, Wr), l(e.union, 1, Kr), t || l(e.round, 1, Hr), r && ai(e);
}
function ai(e) {
	a(e.open, +!!e.opening), a(e.round, +!e.opening);
	for (let t of [
		e.kick,
		e.lens,
		e.union
	]) a(t, 0);
	e.time = Infinity;
}
function oi(e, t) {
	let { opening: n } = e, i = n ? "open" : "close", a = [
		{
			time: Jr,
			spring: e.kick,
			params: n ? Vr : Hr
		},
		...n ? [{
			time: Jr,
			spring: e.round,
			params: Vr
		}] : [],
		{
			time: Yr[i],
			spring: e.lens,
			params: Gr
		},
		{
			time: Xr[i],
			spring: e.union,
			params: qr
		}
	], o = e.time;
	e.time += t, r(e.open, t), n || r(e.round, t);
	for (let { time: n, spring: i, params: s } of a) {
		let a = ni(e.time - n, 0, t);
		a > 0 && o <= n && (r(i, t - a), l(i, 0, s)), r(i, a > 0 && o <= n ? a : t);
	}
	let s = (e, t, n) => Math.abs(e.value - e.target) < t && Math.abs(e.velocity) < n, c = n ? s(e.open, 8e-4, .02) && s(e.round, .004, .1) && s(e.kick, .1, 2) : e.open.value <= .002;
	return e.time > Xr[i] && c ? (ai(e), !1) : !0;
}
function si(e, { panel: t, button: n, radius: r }, i = 0) {
	let { width: a, height: o } = t, s = Math.max(0, e.open.value), c = n.x + n.width / 2, l = n.y + n.height / 2, u = Math.max(0, ti(n.height * .5 / Math.max(a, o), 1, s)), d = a * u, f = Math.max(0, ti(a, o, s)) * u, p = ti(c, a / 2, s), m = ti(l, o / 2, s) + e.kick.value * u, h = Math.min(d, f) / 2, g = {
		rect: {
			x: p - d / 2,
			y: m - f / 2,
			width: d,
			height: f
		},
		radius: ti(Math.min(r * u, h), h, ni(e.round.value, 0, 1))
	}, _ = Math.min(n.width, n.height), v = _ * Zr / 2, y = Math.max(0, ti(n.width, _ * Zr, s)), b = Math.max(0, ti(n.height, _ * Zr, s)), x = ti(c, ni(ti(c, a / 2, Zr), v, a - v), s), S = ti(l, ni(ti(l, o / 2, Zr), v, o - v), s), C = {
		rect: {
			x: x - y / 2,
			y: S - b / 2,
			width: y,
			height: b
		},
		radius: Math.min(y, b) / 2
	}, w = ni(s, 0, 1), T = ti(1.3, 1.1, ni((o - 215) / 305, 0, 1)), E = Math.max(0, e.lens.value), D = ti(1, T, E), O = Math.max(.001, u * D), k = ({ rect: e, radius: t }) => ({
		rect: {
			...e,
			x: e.x + i,
			y: e.y + i
		},
		radius: t
	}), A = k(g), j = k(C), M = pi(A);
	return {
		menu: g,
		source: C,
		path: M + pi(j) + mi(A, j, Qr * e.union.value),
		rim: M,
		labels: {
			x: p - a / 2,
			y: m - D * f / 2,
			scale: O,
			alpha: w,
			blur: $r * Math.max(1 - w, ni(E, 0, 1)),
			clip: ci(a, o, {
				rect: {
					x: a / 2 - d / 2 / O,
					y: f * (D - 1) / 2 / O,
					width: d / O,
					height: f / O
				},
				radius: g.radius / O
			})
		},
		face: {
			alpha: 1 - w,
			scale: ti(1, Zr, s),
			x: x - c,
			y: S - l
		}
	};
}
function ci(e, t, { rect: n, radius: r }) {
	return `inset(${[
		n.y,
		e - n.x - n.width,
		t - n.y - n.height,
		n.x
	].map((e) => `${li(e)}px`).join(" ")} round ${li(r)}px)`;
}
var li = (e) => String(Math.round(e * 100) / 100), ui = ([e, t]) => `${li(e)} ${li(t)}`, di = [
	[1.528665, 0],
	[1.088493, 0],
	[.868407, 0],
	[.631494, .074911],
	[.372824, .16906],
	[.16906, .372824],
	[.074911, .631494],
	[0, .868407],
	[0, 1.088493],
	[0, 1.528665]
], fi = (() => {
	let e = Math.atan2(.368506, .925089), t = [[1, 0]];
	for (let [n, r] of [
		[0, e],
		[e, Math.PI / 2 - e],
		[Math.PI / 2 - e, Math.PI / 2]
	]) {
		let e = 4 / 3 * Math.tan((r - n) / 4), i = (e) => [1 - Math.sin(e), 1 - Math.cos(e)], [a, o] = i(n), [s, c] = i(r);
		t.push([a - e * Math.cos(n), o + e * Math.sin(n)], [s + e * Math.cos(r), c - e * Math.sin(r)], [s, c]);
	}
	return t;
})();
function pi({ rect: e, radius: t }) {
	let { x: n, y: r, width: i, height: a } = e;
	if (i < .5 || a < .5) return "";
	let o = ni(t, .01, Math.min(i, a) / 2), s = ni((Math.min(i, a) / 2 / o - 1) / .528665, 0, 1), c = di.map(([e, t], n) => [ti(fi[n][0], e, s) * o, ti(fi[n][1], t, s) * o]), l = [...c].reverse(), u = n + i, d = r + a;
	return [
		c.map(([e, t]) => [u - e, r + t]),
		l.map(([e, t]) => [u - e, d - t]),
		c.map(([e, t]) => [n + e, d - t]),
		l.map(([e, t]) => [n + e, r + t])
	].map((e, t) => `${t ? "L" : "M"}${ui(e[0])}` + [
		1,
		4,
		7
	].map((t) => `C${ui(e[t])} ${ui(e[t + 1])} ${ui(e[t + 2])}`).join("")).join("") + "Z";
}
function mi(e, t, n) {
	let r = t.radius, i = e.radius;
	if (n < .5 || i < 1 || r < 1) return "";
	let { rect: a } = e, o = t.rect.x + t.rect.width / 2, s = t.rect.y + t.rect.height / 2, c = ni(o, a.x + i, a.x + a.width - i), l = ni(s, a.y + i, a.y + a.height - i), u = Math.hypot(c - o, l - s);
	if (u <= Math.abs(i - r) + .01 || u >= i + r + n) return "";
	let d = u < i + r, f = d ? Math.acos((i * i + u * u - r * r) / (2 * i * u)) : 0, p = d ? Math.acos((r * r + u * u - i * i) / (2 * r * u)) : 0, m = Math.atan2(s - l, o - c), h = Math.acos(ni((i - r) / u, -1, 1)), g = .5 * ni(n / Qr, 0, 1) * (d ? 1 : 1 - (u - i - r) / n), _ = f + (h - f) * g, v = Math.PI - p - (Math.PI - p - h) * g, y = (e, t, n, r) => [e + n * Math.cos(r), t + n * Math.sin(r)], b = y(c, l, i, m + _), x = y(c, l, i, m - _), S = y(o, s, r, m + v), C = y(o, s, r, m - v), w = Math.min(2.4 * g, Math.hypot(b[0] - S[0], b[1] - S[1]) / (i + r)) * Math.min(1, 2 * u / (i + r)), T = Math.PI / 2;
	return `M${ui(x)}C${ui(y(x[0], x[1], i * w, m - _ + T))} ${ui(y(C[0], C[1], r * w, m - v - T))} ${ui(C)}L${ui(S)}C${ui(y(S[0], S[1], r * w, m + v + T))} ${ui(y(b[0], b[1], i * w, m + _ - T))} ${ui(b)}Z`;
}
//#endregion
//#region vendor/moerat/src/react/liquid-panel.tsx
var hi = 48, gi = .08;
function _i({ open: e, trigger: t, face: n, radius: r = 32, onClosed: i, className: a, children: o }) {
	let s = w(null), c = w(null), l = w(null), u = w(null), d = w(null), f = w(i);
	return F(() => {
		f.current = i;
	}), F(() => {
		let n = {
			glass: s.current,
			rim: c.current,
			icon: l.current,
			labels: u.current
		};
		if (!n.glass || !n.rim || !n.icon || !n.labels) return;
		let i = d.current ??= ei(), a = t.current, o = n.glass, p = n.labels, m = n.icon, h = n.rim, g, _ = () => {
			let e = p.offsetParent?.getBoundingClientRect(), t = a?.getBoundingClientRect(), n = p.offsetWidth, i = p.offsetHeight, o = a?.offsetWidth ?? 0, s = a?.offsetHeight ?? 0;
			g = {
				panel: {
					width: n,
					height: i
				},
				button: {
					x: t && e ? t.left + t.width / 2 - e.left - o / 2 : n / 2,
					y: t && e ? t.top + t.height / 2 - e.top - s / 2 : 0,
					width: o,
					height: s
				},
				radius: r
			}, m.style.left = `${g.button.x + o / 2}px`, m.style.top = `${g.button.y + s / 2}px`;
		}, v = (t) => {
			let n = si(i, g, hi);
			o.style.clipPath = `path("${n.path}")`;
			let r = Math.max(0, i.open.value);
			h.setAttribute("d", n.rim), h.style.opacity = r < .5 ? String(r * 2) : "";
			let s = e ? 1 : Math.min(1, r / gi);
			if (o.style.opacity = s < 1 ? String(s) : "", a && (a.style.opacity = String(1 - s)), m.style.opacity = String(n.face.alpha * s), m.style.transform = `translate(-50%,-50%) translate(${n.face.x}px,${n.face.y}px) scale(${n.face.scale})`, !t) {
				for (let e of [
					"transform",
					"clip-path",
					"opacity",
					"filter",
					"pointer-events"
				]) p.style.removeProperty(e);
				return;
			}
			let { x: c, y: l, scale: u, alpha: d, blur: f, clip: _ } = n.labels;
			p.style.transform = `translate(${c}px,${l}px) scale(${u})`, p.style.clipPath = _, p.style.opacity = String(d), Ze(p, Xe(f, d)), p.style.pointerEvents = e && r > .9 ? "" : "none";
		}, y = 0, b = 0, x = !1, S = (t) => {
			b || (_(), ii(i, e, g, ee()));
			let n = oi(i, b ? Math.min(.1, (t - b) / 1e3) : 0);
			if (b = t, !n && !e) {
				f.current?.();
				return;
			}
			v(n), x = !n, n && (y = requestAnimationFrame(S));
		};
		y = requestAnimationFrame(S);
		let C = new ResizeObserver(() => {
			x && (_(), v(!1));
		});
		return C.observe(p), () => {
			cancelAnimationFrame(y), C.disconnect();
		};
	}, [
		e,
		r,
		t
	]), F(() => {
		let e = t.current;
		return () => {
			e && (e.style.opacity = "");
		};
	}, [t]), /* @__PURE__ */ O(E, { children: [
		/* @__PURE__ */ D("div", {
			ref: s,
			"data-lg-liquid": "",
			"data-lg-ignore": "",
			"aria-hidden": "true",
			children: /* @__PURE__ */ D("svg", { children: /* @__PURE__ */ D("path", { ref: c }) })
		}),
		/* @__PURE__ */ D("div", {
			ref: l,
			"data-lg-liquid-face": "",
			"data-lg-ignore": "",
			"aria-hidden": "true",
			children: n
		}),
		/* @__PURE__ */ D("div", {
			ref: u,
			"data-lg-liquid-labels": "",
			"data-lg-ignore": "",
			className: a,
			children: o
		})
	] });
}
//#endregion
//#region vendor/moerat/src/react/color-picker.tsx
var vi = (e) => e * e * (3 - 2 * e), yi = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), bi = (e) => Math.max(0, Math.min(1, e)), xi = (e) => (e % 360 + 360) % 360;
function Si(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * vi(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var Ci = /^#?([\da-f]{6})$/i;
function wi(e) {
	let t = Ci.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + yi(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function Ti({ h: e, s: t, v: n }) {
	return `#${Si(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
var Ei = 16, Di = /* @__PURE__ */ new Map();
function Oi(e) {
	let t = Di.get(e);
	if (t) return t;
	if (Di.size >= Ei) {
		let e = Di.entries().next().value;
		e && (Di.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return t = new Promise((t, n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d");
		if (!i) return n(/* @__PURE__ */ Error("Canvas 2D is unavailable."));
		let a = i.createImageData(e, e), o = e / 2, s = 1, c = () => (s = s * 16807 % 2147483647, s / 2147483647 - .5);
		for (let t = 0; t < e; t += 1) for (let n = 0; n < e; n += 1) {
			let r = n + .5 - o, i = t + .5 - o, s = Math.hypot(r, i), l = bi(o - s + .5);
			if (!l) continue;
			let [u, d, f] = Si(xi(Math.atan2(i, r) * 180 / Math.PI), Math.min(1, s / o), 1), p = (t * e + n) * 4;
			a.data[p] = u * 255 + c(), a.data[p + 1] = d * 255 + c(), a.data[p + 2] = f * 255 + c(), a.data[p + 3] = l * 255;
		}
		i.putImageData(a, 0, 0), r.toBlob((e) => e ? t(URL.createObjectURL(e)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	}), t.catch(() => Di.delete(e)), Di.set(e, t), t;
}
var ki = 14, Ai = 60, ji = 12, Mi = 1.1, Ni = {
	dampingRatio: .62,
	response: .3
}, Pi = {
	dampingRatio: 1,
	response: .22
};
function Fi({ value: e, defaultValue: t = "#007aff", onValueChange: i, onValueCommit: o, size: s = 240, name: u, disabled: d = !1, appearance: f, specular: p, "aria-label": m = "Color", style: h, ref: g, ..._ }) {
	let v = ne(), [b, x] = T(() => wi(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), S = Ti(b), [E, k] = T(e);
	if (e !== E) {
		k(e);
		let t = e === void 0 ? void 0 : wi(e);
		t && Ti(t) !== S && x({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let A = w(b);
	F(() => {
		A.current = b;
	}, [b]);
	let [j, M] = T(null), [N, P] = T(), { ref: L, surface: R } = re({
		body: !1,
		material: "clear",
		appearance: f,
		specular: p,
		lensHeight: Ai * Mi,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), z = q(w(null), L);
	y(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return Oi(Math.round(s * t)).then((t) => e && P(t), () => void 0), () => {
			e = !1;
		};
	}, [s]);
	let te = w(n()), B = w(n()), V = w(null), H = j === null ? 0 : j === "touch" ? Mi : 1, U = w(null), W = w(null), G = ae(R, "lens", (e, t) => {
		let n = te.current, i = B.current;
		ee() ? (a(n, H), a(i, 0)) : (n.target !== H && l(n, H, H ? Ni : Pi), !H && i.target !== 0 && l(i, 0, Ni));
		let o = r(n, t), c = r(i, t) || o, u = Math.max(0, n.value), d = Math.min(1, u);
		if (U.current && (U.current.style.opacity = String(1 - Math.min(1, d * 3))), W.current && (W.current.style.opacity = String(Math.min(1, Math.max(0, d * 2 - 1)))), u < .004 || !v) return {
			shapes: [],
			moving: c
		};
		let f = A.current.h * Math.PI / 180, p = s / 2 + Math.cos(f) * A.current.s * (s / 2), m = s / 2 + Math.sin(f) * A.current.s * (s / 2), h = ki + (Ai - ki) * u, g = B.current.value * d, _ = Math.cos(f) * g, y = Math.sin(f) * g, b = h + Math.abs(_), x = h + Math.abs(y), S = {
			x: p + (_ - b) / 2,
			y: m + (y - x) / 2,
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
	F(() => {
		d && (V.current = null, M(null));
	}, [d]), F(() => {
		G();
	}, [
		G,
		H,
		b.h,
		b.s
	]);
	let K = (e) => {
		let t = Ti(A.current);
		A.current = e, x(e);
		let n = Ti(e);
		n !== t && i?.(n);
	}, J = () => o?.(Ti(A.current)), ie = (e) => {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - (t.left + t.width / 2), r = e.clientY - (t.top + t.height / 2);
		if (!t.width) return;
		let i = Math.max(0, Math.hypot(n, r) / t.width - .5) * s;
		l(B.current, c(i, ji), Ni), G(), K({
			h: xi(Math.atan2(r, n) * 180 / Math.PI),
			s: bi(Math.hypot(n, r) / (t.width / 2)),
			v: 1
		});
	}, Y = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), M(null), J());
	}, oe = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = A.current, i = e.key === "ArrowRight" ? {
			h: xi(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: xi(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: bi(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: bi(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), j === null && M("key"), K(i));
	}, se = b.h * Math.PI / 180, ce = {
		left: `${50 + Math.cos(se) * b.s * 50}%`,
		top: `${50 + Math.sin(se) * b.s * 50}%`
	}, X = C(() => N ? {
		backgroundImage: `url("${N}")`,
		backgroundSize: "100% 100%"
	} : {}, [N]);
	return /* @__PURE__ */ O("div", {
		..._,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": d || void 0,
		style: {
			...h,
			"--lg-color-wheel-size": `${s}px`,
			"--lg-color": S
		},
		children: [
			/* @__PURE__ */ D("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: X
			}),
			/* @__PURE__ */ O("div", {
				ref: z,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: d ? -1 : 0,
				"aria-label": m,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(b.h),
				"aria-valuetext": `${S}, hue ${Math.round(b.h)} degrees, saturation ${Math.round(b.s * 100)} percent`,
				"aria-disabled": d || void 0,
				onPointerDown: (e) => {
					d || e.button !== 0 || V.current !== null || (V.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), I(e.currentTarget, e.pointerId), M(e.pointerType === "touch" ? "touch" : "pointer"), ie(e));
				},
				onPointerMove: (e) => {
					!d && V.current === e.pointerId && ie(e);
				},
				onPointerUp: Y,
				onPointerCancel: Y,
				onLostPointerCapture: Y,
				onKeyDown: d ? void 0 : oe,
				onKeyUp: () => {
					j === "key" && (M(null), J());
				},
				onBlur: () => {
					j === "key" && M(null);
				},
				children: [/* @__PURE__ */ D("span", {
					ref: U,
					"data-lg-color-knob": "",
					style: ce,
					"aria-hidden": "true"
				}), /* @__PURE__ */ D("span", {
					ref: W,
					"data-lg-color-point": "",
					style: {
						...ce,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			u !== void 0 && /* @__PURE__ */ D("input", {
				type: "hidden",
				name: u,
				value: S,
				disabled: d
			})
		]
	});
}
//#endregion
//#region react/icon-button.tsx
function Ii({ size: e = 40, tintAmount: t, type: n = "button", style: r, ...i }) {
	let a = v(A), o = !v(N) && !i.tint && a?.preset === "ios-dark" && a.appearance === "dark" && !a.adaptive && (i.material ?? a.material) === "regular" && (!a.root || typeof globalThis.CSS?.supports == "function" && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")));
	return /* @__PURE__ */ D($, {
		...i,
		as: "button",
		type: n,
		radius: "capsule",
		smoothing: 0,
		labelsInGlass: !1,
		tintAmount: t,
		compositeBackdrop: o,
		"data-lg-button": "",
		"data-lg-icon-button": o ? "live" : "",
		style: {
			"--lg-icon-size": e + "px",
			...o && Kn(t ?? a.tintAmount),
			...r
		}
	});
}
//#endregion
//#region react/live.tsx
function Li({ items: e, children: t, ...n }) {
	return e ? /* @__PURE__ */ D(nr, {
		kind: "radio",
		floating: !0,
		defaultValue: e[0]?.value,
		...n,
		children: e.map(({ value: e, label: t }) => /* @__PURE__ */ D(rr, {
			value: e,
			children: t
		}, e))
	}) : /* @__PURE__ */ D(nr, {
		...n,
		children: t
	});
}
function Ri({ ref: e, ...t }) {
	let n = B(), r = w(null), i = q(r, e);
	return y(() => {
		if (n && r.current) return n.addSource(r.current);
	}, [n]), /* @__PURE__ */ D("video", {
		...t,
		ref: i
	});
}
//#endregion
export { Dn as GlassActionSheet, Mn as GlassActionSheetAction, An as GlassActionSheetDescription, jn as GlassActionSheetPopup, kn as GlassActionSheetTitle, On as GlassActionSheetTrigger, Se as GlassButton, at as GlassCallout, Fi as GlassColorPicker, Bn as GlassComposer, qt as GlassContextMenu, Zt as GlassContextMenuTrigger, jt as GlassDialog, Rt as GlassDialogAction, Lt as GlassDialogActions, zt as GlassDialogClose, It as GlassDialogDescription, Nt as GlassDialogPopup, Ft as GlassDialogTitle, Mt as GlassDialogTrigger, Ae as GlassGroup, Hn as GlassHighlight, Ii as GlassIconButton, _i as GlassLiquidPanel, Kt as GlassMenu, hn as GlassMenuActions, gn as GlassMenuHeading, mn as GlassMenuItem, un as GlassMenuPopup, _n as GlassMenuSeparator, vn as GlassMenuSubmenu, bn as GlassMenuSubmenuPopup, yn as GlassMenuSubmenuTrigger, Jt as GlassMenuTrigger, Me as GlassMorph, Vn as GlassNotice, Pe as GlassPageControl, xn as GlassPopover, Cn as GlassPopoverClose, Tn as GlassPopoverPopup, wn as GlassPopoverTitle, Sn as GlassPopoverTrigger, be as GlassScene, zn as GlassSearchField, Li as GlassSegmented, rr as GlassSegmentedItem, Ar as GlassSelect, Ir as GlassSelectGroup, Lr as GlassSelectLabel, Pr as GlassSelectOption, Nr as GlassSelectPopup, Rr as GlassSelectSeparator, Mr as GlassSelectTrigger, ar as GlassSlider, $ as GlassSurface, ir as GlassSwitch, Dr as GlassTab, Er as GlassTabBar, fr as GlassToolbar, pr as GlassToolbarButton, mr as GlassToolbarSeparator, hr as GlassToolbarSpacer, Ri as GlassVideo, e as preloadGlass, ve as preloadGlassEngine, B as useGlassScene, re as useGlassSurface, V as useGlassSurfaceContext, H as useGlassTelemetry, K as useGlassTone, te as useHasGlassScene };
