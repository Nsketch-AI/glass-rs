"use client";
import { E as e, a as t, f as n, g as r, i, l as a, m as o, o as s, p as c, r as l, t as u, x as d } from "./rubber-band-DZPhxvKV.js";
import { n as f } from "./stacking-CzR2aiTz.js";
import { Children as p, cloneElement as m, createContext as h, createElement as g, isValidElement as _, useCallback as v, useContext as y, useEffect as b, useId as x, useInsertionEffect as S, useLayoutEffect as C, useMemo as w, useRef as T, useState as E } from "react";
import { Fragment as D, jsx as O, jsxs as k } from "react/jsx-runtime";
import { createPortal as A } from "react-dom";
//#region vendor/moerat/src/react/hooks.ts
var j = h(null), M = h(null), ee = h(null), N = h(null), P = /* @__PURE__ */ new WeakMap(), F = typeof window < "u" ? C : b;
function I(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
var L = 500;
function R() {
	let e = T(-Infinity);
	return w(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < L;
			return e.current = -Infinity, t;
		}
	}), []);
}
var z, te = () => typeof matchMedia == "function" ? (z === void 0 && (z = matchMedia("(prefers-reduced-motion: reduce)") ?? null), z?.matches ?? !1) : !1, B = () => y(j) !== null, V = () => y(j)?.scene ?? null, ne = () => y(j)?.engine ?? null, H = () => y(ee);
function U() {
	let e = V(), [t, n] = E(null);
	return b(() => e?.telemetry.subscribe(n), [e]), t;
}
function re(e) {
	let t = y(j), n = t?.scene ?? null, r = t?.fallback ?? null, i = y(N), [a, o] = E(null), [s, c] = E(null), l = T(e);
	F(() => {
		l.current = e;
	});
	let u = T(null);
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
	let { radius: d, smoothing: f, material: p, tintAmount: m, tint: h, labelsInGlass: g, compositeBackdrop: _, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, shadowLift: D, appearance: O, adaptive: k, specular: A, steady: M } = e;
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
		u.current = null, !(e?.handle === s && K(e.options, l.current)) && s.update(l.current);
	}, [
		s,
		W(d),
		f,
		p,
		m,
		h,
		g,
		_,
		b,
		x,
		S,
		C,
		w,
		D,
		O,
		k,
		A,
		M
	]), {
		ref: v((e) => o(e), []),
		element: a,
		surface: s
	};
}
var W = (e) => Array.isArray(e) ? e.join(",") : e, G = [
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
function K(e, t) {
	if (W(e.radius) !== W(t.radius)) return !1;
	for (let n of G) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function q(e) {
	let t = y(ee), n = e === void 0 ? t : e, [r, i] = E(n?.tone ?? null);
	return b(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function J(...e) {
	return v(ie(...e), e);
}
function ie(...e) {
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
function Y(e, t, n) {
	let [r, i] = E(t), a = e !== void 0, o = a ? e : r, s = T(o), c = T(n);
	return F(() => {
		s.current = o, c.current = n;
	}), [o, v((e) => {
		Object.is(e, s.current) || (s.current = e, a || i(e), c.current?.(e));
	}, [a])];
}
function X(e, t, n, r, i) {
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
	let a = y(j), o = a?.scene ?? null, s = a?.engine ?? null, c = i?.movesLayout ?? !1, l = i?.anchor, u = T(n);
	F(() => {
		u.current = n;
	});
	let d = T(null);
	return F(() => {
		if (!o || !s || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = l ? P.get(l) : void 0, r = i !== t;
			return i = t, r || o.layoutChanged || ce(e, n);
		} : r === "still" ? () => !1 : null, f = X(e, t, () => u.current, s.sameShapes, a);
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
	]), v(() => {
		d.current?.wake(), o?.requestFrame();
	}, [o]);
}
var oe = null, se = NaN, Z = !1;
function ce(e, t) {
	return (e !== se || t !== oe) && (se = e, oe = t, Z = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running")), Z;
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
function Q(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function me(e, t, n, r = !0) {
	let i = T(n);
	F(() => {
		i.current = n;
	});
	let [a, o] = E(!1);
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
var ge = null, _e = null, ve = () => ge ??= Promise.all([
	import("./engine-DO_rL8Jt.js"),
	import("./client-CEQW0X51.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-HPzVpKBU.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), _e = e), (e) => {
	throw ge = null, e;
}), ye = () => {
	typeof window > "u" || (_e ? import("./client-CEQW0X51.js").then((e) => e.warmRenderWorker()) : ve()).catch(() => {});
};
function be(e, t) {
	return Object.is(e.preset, t.preset) && Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.clearStyle, t.clearStyle) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.specular, t.specular);
}
function xe({ captureRoot: t, captureClosest: n, preset: r = "moerat", material: i = "regular", appearance: a = r === "ios-dark" ? "dark" : r === "ios-light" ? "light" : "auto", tintAmount: o = "default", clearStyle: s = "transparent", backdrop: c, telemetry: l = !1, adaptive: u = r === "moerat" || r === "ios-auto", specular: f = !1, children: p, ref: m, ...h }) {
	let [g, _] = E(null), [v, y] = E(null), b = J(_, m), x = {
		preset: r,
		material: i,
		appearance: a,
		tintAmount: o,
		clearStyle: s,
		backdrop: c,
		telemetry: l,
		adaptive: u,
		specular: f
	}, C = T(x);
	F(() => {
		C.current = x;
	});
	let D = T(null);
	S(() => d(), []), F(() => {
		if (!g) return;
		let r = null, i = !0, a = (e) => {
			let i = n ? g.closest(n) : null, a = C.current;
			r = e.createGlassScene({
				root: t ?? i ?? g,
				...a
			}), D.current = {
				scene: r,
				options: a
			}, y({
				scene: r,
				engine: e
			});
		};
		return e(), _e ? a(_e) : ve().then((e) => {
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
		let e = D.current;
		D.current = null;
		let t = {
			preset: r,
			material: i,
			appearance: a,
			tintAmount: o,
			clearStyle: s,
			backdrop: c,
			telemetry: l,
			adaptive: u,
			specular: f
		};
		e?.scene === k && be(e.options, t) || k.configure(t);
	}, [
		k,
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		u,
		f
	]);
	let A = k ? null : a === "auto" ? g && typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : a, M = w(() => ({
		scene: k,
		engine: v?.engine ?? null,
		fallback: A,
		preset: r,
		material: i,
		appearance: a,
		adaptive: u,
		tintAmount: o,
		root: g
	}), [
		k,
		v,
		A,
		r,
		i,
		a,
		u,
		o,
		g
	]);
	return /* @__PURE__ */ O("div", {
		...h,
		ref: b,
		"data-lg-scene": "",
		"data-lg-preset": r,
		children: /* @__PURE__ */ O(j, {
			value: M,
			children: p
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/button.tsx
function Se(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function Ce({ specular: e, material: t, tintAmount: n, tint: r, radius: i, labelsInGlass: a, bleed: o, appearance: s, adaptive: c, pressScale: l, ref: u, type: d = "button", children: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, onLostPointerCapture: _, onKeyDown: v, onKeyUp: b, onBlur: x, ...S }) {
	let C = ne(), E = y(N), { ref: D, surface: A, element: j } = re({
		specular: e,
		radius: i,
		material: t,
		tintAmount: n,
		tint: r,
		labelsInGlass: a,
		bleed: o,
		appearance: s,
		adaptive: c,
		overhang: C ? C.press.measuredSize * (C.press.scale - 1) / 2 + C.press.pullLimit * (C.press.drift + .5) + 3 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), M = J(D, u), L = w(() => C?.createPressMachine({
		scale: l,
		reducedMotion: te
	}), [C, l]), R = T(null), z = T(null), B = T(null), V = ae(A, "press", (e, t, n) => {
		if (!L || !C) return {
			shapes: [],
			moving: !1
		};
		L.size(n.size.width, n.size.height);
		let r = L.advance(t), i = Se(r.body, n.size.width, n.size.height);
		return i ? P.set(n.element, r.body) : P.delete(n.element), z.current && (z.current.style.transform = a && !E ? "" : i), B.current && (B.current.style.transform = i), {
			shapes: !r.moving && !L.pressed && r.light === 0 && r.scale === 1 ? [] : C.pressShapes(r, n.radii),
			moving: r.moving
		};
	}, "still");
	F(() => {
		!S.disabled || !L?.pressed || (R.current = null, L.release(), V());
	}, [
		S.disabled,
		L,
		V
	]);
	let H = () => {
		S.disabled || !L || (L.press(), V());
	}, U = () => {
		R.current = null, L?.release(), V();
	};
	return /* @__PURE__ */ O("button", {
		...S,
		type: d,
		ref: M,
		"data-lg-button": "",
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || R.current !== null || (R.current = e.pointerId, I(e.currentTarget, e.pointerId), H());
		}, p),
		onPointerMove: Q((e) => {
			e.pointerId !== R.current || !j || !L || (L.move(pe(e, j)), V());
		}, m),
		onPointerUp: Q((e) => {
			e.pointerId === R.current && U();
		}, h),
		onPointerCancel: Q((e) => {
			e.pointerId === R.current && U();
		}, g),
		onLostPointerCapture: Q((e) => {
			e.pointerId === R.current && U();
		}, _),
		onKeyDown: Q((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && H();
		}, v),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && U();
		}, b),
		onBlur: Q(() => {
			L?.pressed && U();
		}, x),
		children: /* @__PURE__ */ k(ee, {
			value: A,
			children: [/* @__PURE__ */ O("span", {
				ref: z,
				"data-lg-button-face": "",
				children: f
			}), "data-lg-select-trigger" in S && /* @__PURE__ */ O("span", {
				ref: B,
				"data-lg-select-ring": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function we({ onPointerDown: e, disabled: t, ...n }) {
	let r = Te(t);
	return /* @__PURE__ */ O("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function Te(e = !1, t = "action") {
	let n = V(), r = ne(), i = T(null), a = T(null), o = T(null);
	return F(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), F(() => {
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
			let n = u.advance(t), r = Se(n.body, p, m);
			return r && c.style.getPropertyValue("--_lg-action-transform") !== r ? c.style.setProperty("--_lg-action-transform", r) : r || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !n.moving && a.current?.(), n.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			v(), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
//#endregion
//#region vendor/moerat/src/react/surface.tsx
function Ee(e, t) {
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
	let t = y(N), { enter: n, material: r, tintAmount: i, tint: a, radius: o, smoothing: s, labelsInGlass: c, compositeBackdrop: l, bleed: u, floating: d, appearance: f, adaptive: p, specular: h, render: v, as: b, children: x, ref: S, ...C } = e, { ref: w, surface: T } = re({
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
		adaptive: p,
		specular: h,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), E = v && _(v) ? v : null, D = E?.type ?? b, k = D === "button" || D === "a" || C.role === "button" || E?.props.role === "button" || !!C.onClick || !!E?.props.onClick, A = Te(!k || !!E?.props.disabled || !!C.disabled, "surface");
	if (k) {
		let e = C.onPointerDown;
		C.onPointerDown = (t) => {
			e?.(t), A(t);
		}, C["data-lg-flex"] = "";
	}
	n && !t && (C["data-lg-enter"] = "");
	let j = J(w, S, E?.props.ref), M = /* @__PURE__ */ O(ee, {
		value: T,
		children: x
	});
	return E ? m(E, {
		...Ee(E.props, C),
		ref: j
	}, M) : g(b ?? "div", {
		...C,
		ref: j
	}, M);
}
//#endregion
//#region vendor/moerat/src/react/group.tsx
var De = 24 / 7.33, Oe = /* @__PURE__ */ new WeakMap();
function ke(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var Ae = 0;
function je({ material: e, tintAmount: t, tint: n, appearance: r, floating: i, spacing: a = 7.33, labelsInGlass: o = !1, liftable: s, adaptive: c, ref: l, children: u, ...d }) {
	let f = y(j)?.engine ?? null, p = T(/* @__PURE__ */ new Map()), m = T({
		surface: null,
		element: null
	}), h = T(0), g = () => {
		let e = 0, t = 0;
		for (let n of p.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, h.current),
			lensHeight: t
		};
	}, _ = () => {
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
	}, { ref: b, surface: x, element: C } = re({
		body: !1,
		..._(),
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
		surface: x,
		element: C
	};
	let E = J(b, l), D = v((e) => {
		let t = ke(e);
		if (!f) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= f.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return (!e.radii || e.radiiKey !== r) && (e.radiiKey = r, e.radii = f.computedRadii(n, t.width, t.height)), e.radii;
	}, [f]), k = v(() => {
		let e = m.current.element;
		if (!e) return [];
		let t = Math.max(0, a) * De * (Oe.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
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
				radii: D(i),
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
	}, [D, a]), A = ae(x, "members", () => ({
		shapes: k(),
		moving: !1
	}), "layout"), M = v(() => {
		m.current.surface?.setShapes(k(), "members"), A();
	}, [k, A]), P = T(_);
	S(() => {
		P.current = _;
	});
	let F = w(() => ({ join(e, t) {
		let n = {
			id: Ae += 1,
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
				return ke(n);
			},
			get radii() {
				return D(n);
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
				n.layers.set(t, e), M();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, m.current.surface?.update({
					...g(),
					...P.current()
				}), M();
			},
			remove() {
				p.current.delete(n.id), p.current.size && m.current.surface?.update(P.current()), M();
			}
		};
	} }), [M, D]);
	return /* @__PURE__ */ O("div", {
		"data-lg-group": "",
		...d,
		ref: E,
		children: /* @__PURE__ */ O(ee, {
			value: x,
			children: /* @__PURE__ */ O(N, {
				value: F,
				children: u
			})
		})
	});
}
//#endregion
//#region vendor/moerat/src/react/transition.ts
function Me(e, t, i, { enabled: a = !0, onRest: s, openResponse: l = .38, openDamping: u = .82, closeResponse: d = .28 } = {}) {
	let f = V(), p = T(n(Number(t))), m = T(i), h = T(s);
	return F(() => {
		m.current = i, h.current = s;
	}), F(() => {
		let t = p.current, n = Number(e);
		if (!a) {
			c(t, n);
			return;
		}
		if (te() || !t.active && t.value === n) {
			c(t, n), m.current(n), h.current?.();
			return;
		}
		o(t, n, {
			dampingRatio: e ? u : .94,
			response: e ? l : d
		}), m.current(t.value);
		let i = performance.now();
		return he(f, (e) => {
			let n = r(t, Math.max(0, e - i) / 1e3);
			return i = Math.max(i, e), m.current(t.value), n || h.current?.(), n;
		}, !0);
	}, [
		a,
		e,
		f,
		l,
		u,
		d
	]), p;
}
//#endregion
//#region vendor/moerat/src/react/morph.tsx
function Ne({ expanded: e, gap: t = 16, orientation: n = "horizontal", spacing: r = 12, style: i, children: a, ref: o, ...s }) {
	let c = T(null), l = J(c, o), u = V(), d = T([]), f = (e) => {
		let t = c.current;
		if (!t) return;
		let n = 1 - Math.min(1, Math.max(0, e)), r = 1 - n * n, i = Math.max(0, Math.min(1, (e - .25) * 2));
		Oe.set(t, r);
		for (let [t, { piece: n, x: a, y: o }] of d.current.entries()) n.style.transform = `translate(${a * (1 - e)}px,${o * (1 - e)}px) scale(${t === 0 ? 1 : r})`, n.style.opacity = t === 0 ? "1" : String(i * i * (3 - 2 * i));
	}, m = Me(e, e, f, {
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
			})), f(m.current.value), u?.requestFrame();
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
	]), /* @__PURE__ */ O(je, {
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
		children: p.toArray(a).map((t, n) => /* @__PURE__ */ O("div", {
			"data-lg-piece": "",
			inert: !e && n > 0,
			children: t
		}, typeof t == "object" && "key" in t ? t.key : n))
	});
}
//#endregion
//#region vendor/moerat/src/react/page-control.tsx
var Pe = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function Fe({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 7, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: f, ...p }) {
	let [m, h] = Y(t, n, r), g = T(null), _ = Math.max(0, Pe(e)), v = Math.min(_, Math.max(3, Pe(i))), y = (e) => Math.max(0, Math.min(_ - 1, Pe(e))), b = y(m), x = Math.min(_ - v, Math.max(0, b - Math.floor(v / 2)));
	if (!_ || _ === 1 && a) return null;
	let S = (e) => {
		let t = g.current;
		if (!t || o || e.pointerId !== t.id) return;
		let n = (e.clientX - t.start) * (t.rtl ? -1 : 1), r = Math.round(n / t.pitch), i = e.type === "pointerdown" ? Math.min(v - 1, Math.max(0, r)) : r;
		h(y(t.first + i));
	}, C = (e) => {
		g.current?.id === e.pointerId && (g.current = null);
	};
	return /* @__PURE__ */ O($, {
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
		children: /* @__PURE__ */ O("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: v }, (e, t) => {
				let n = x + t;
				return /* @__PURE__ */ O("span", {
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
var Ie = {
	dampingRatio: .74,
	response: .36
}, Le = {
	dampingRatio: .86,
	response: .435
}, Re = {
	dampingRatio: 1,
	response: .2
}, ze = {
	dampingRatio: .74,
	response: .33
}, Be = {
	dampingRatio: .64,
	response: .41
}, Ve = {
	dampingRatio: .75,
	response: .41
}, He = {
	dampingRatio: .92,
	response: .4
}, Ue = {
	dampingRatio: .76,
	response: .54
}, We = 1.24;
function Ge() {
	return {
		open: n(0),
		travel: n(0),
		kick: n(0),
		scale: n(We),
		round: n(1),
		label: n(0),
		trigger: n(1)
	};
}
function Ke(e, t, n) {
	let r = +!!t;
	o(e.open, r, t ? Ie : Le), o(e.travel, r, t ? Re : ze);
	let i = Math.abs(e.open.value - r) >= .999 && Math.abs(e.kick.velocity) < .01;
	if (o(e.kick, 0, t ? Be : Ve, i ? t ? 6.6 : 5.6 : void 0), o(e.scale, t ? 1 : .86, Ue), o(e.round, 1 - r, He), o(e.label, r, {
		dampingRatio: 1,
		response: t ? .28 : .114
	}), o(e.trigger, 1 - r, t ? {
		dampingRatio: .78,
		response: .165
	} : {
		dampingRatio: .66,
		response: .235
	}), n) for (let t of Object.values(e)) c(t, t.target);
}
function qe(e, t) {
	let n = e.open.value, i = r(e.open, t);
	for (let n of [
		e.travel,
		e.kick,
		e.scale,
		e.label
	]) i = r(n, t) || i;
	let a = e.open.value, o = (e) => n === a ? t : t * Ye((a - e) / (a - n));
	return (!e.open.target || a > .78) && (i = r(e.round, !e.open.target || n >= .78 ? t : o(.78)) || i), (e.open.target || a < .44) && (i = r(e.trigger, e.open.target || n <= .44 ? t : o(.44)) || i), i;
}
var Je = (e, t, n) => e + (t - e) * n, Ye = (e) => Math.min(1, Math.max(0, e));
function Xe(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.side === "top" || t.side === "bottom", o = r.x + r.width / 2, s = r.y + r.height / 2, c = n.x + n.width / 2 - o, l = n.y + n.height / 2 - s, u = Math.max(0, e.open.value), d = i ? 0 : 18 / 56 * Math.min(r.width, r.height), f = Je(d, n.width, u), p = f * Je(1, n.height / Math.max(1, n.width), u), m = i ? 0 : .25 * e.travel.value, h = Ye(u / .25), g = i ? 0 : e.kick.value * (1 - Ye(-e.open.velocity) * (1 - h * h * (3 - 2 * h))), _ = o + c * (u + m * (1 - u) + (a ? 0 : g)) - f / 2, v = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, y = n.y + v * n.height, b = Je(s + (v - .5) * d + l * m, y, u) + l * g - v * p, x = t.pressed, S = Math.max(0, e.trigger.value), C = S * (x && r.width ? x.width / r.width : 1), w = S * (x && r.height ? x.height / r.height : 1), T = r.width * C, E = r.height * w, D = Math.max(0, Math.min(f, p) / 2), O = c * m + (x ? x.x + (x.width - r.width) / 2 : 0) * S, k = l * m + (x ? x.y + (x.height - r.height) / 2 : 0) * S;
	if (!i && C > 0) {
		let t = _ + f / 2, n = b + D + (p - 2 * D) * v, r = t - o - O, i = n - s - k, a = Ye(1 - .86 * (D + Math.min(T, E) / 2) / Math.max(1, Math.hypot(r, i))) * Ye(Math.abs(e.open.velocity) / 3);
		O += r * a, k += i * a;
	}
	let A = t.listbox ? Ye((u - .62) / .32) : 0, j = 1 - A * A * (3 - 2 * A);
	return {
		panel: {
			x: _,
			y: b,
			width: f,
			height: p
		},
		corner: Je(Math.min(D, t.radius), D, Ye(e.round.value)),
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
		merge: i ? 0 : Math.min(r.width, r.height) * .43 * Ye(u / .125),
		grown: u,
		iconAlpha: i ? 1 - Ye(u) : Ye(e.trigger.value),
		contentAlpha: Ye(e.label.value),
		contentScale: Je(1, e.scale.value, j),
		blur: 3.4 * (1 - Ye(e.label.value)),
		shift: {
			x: (_ + f / 2 - n.x - n.width / 2) * j,
			y: (b + v * p - y) * j
		},
		anchorRest: `50% ${v * 100}%`
	};
}
function Ze(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function Qe(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
//#endregion
//#region vendor/moerat/src/react/panel-morph.ts
var $e = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function et(e, t, n, r = 1, i = null) {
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
function tt(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function nt(e, t, n) {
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
function rt({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, listbox: d = !1, popupTint: f, immediate: p = !1, onClosed: m }) {
	let h = p || te() || !!s?.error;
	Ke(e, t, h);
	let g = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && g) {
		let e = _.button, t = _.panel, n = P.get(r), i = n ? Math.max(-n.x, -n.y, n.x + n.width - e.width, n.y + n.height - e.height) : 0;
		c.update({ overhang: Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - t.width, e.y + e.height - t.height) + Math.min(e.width, e.height) * .43 + Math.max(8, i)) }), r.setAttribute("data-lg-hidden", "");
	}
	g && nt(o.current, _.button, r);
	let v = () => {
		let s = n.current;
		if (!s) return;
		let p = Xe(e, {
			...s,
			pressed: g ? P.get(r) : void 0,
			seedless: !g,
			listbox: d,
			radius: l
		}), m = p.panel, h = !f?.current && r.hasAttribute("data-invalid") ? $e : null, _ = [et(m, p.corner, p.merge, g ? 1 : Math.min(1, p.grown / .35))];
		g && p.buttonScale > .01 && _.push(et(p.button, Infinity, p.merge, 1, h)), c?.setShapes(_, "morph");
		let { width: v, height: y } = s.panel;
		i.style.clipPath = p.grown >= .998 && t ? "" : `inset(${m.y}px ${v - m.x - m.width}px ${y - m.y - m.height}px ${m.x}px round ${p.corner}px)`;
		let b = Math.abs(p.contentScale - 1) < 5e-4 && Math.abs(p.shift.x) < .05 && Math.abs(p.shift.y) < .05;
		if (a.style.transformOrigin = b ? "" : p.anchorRest, a.style.transform = b ? "" : `translate3d(${p.shift.x}px,${p.shift.y}px,0) scale(${p.contentScale})`, a.style.opacity = p.contentAlpha >= .999 ? "" : String(p.contentAlpha), Qe(a, t ? Ze(p.blur, p.contentAlpha) : ""), !u) return;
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
		tt(r), m();
	};
	if (v(), h) {
		y();
		return;
	}
	let b = performance.now();
	return he(s, (n) => {
		let r = Math.max(0, (n - b) / 1e3);
		b = Math.max(n, b);
		let i = qe(e, r);
		return v(), !i || !t && e.open.value <= .006 && (!g || Math.abs(1 - e.trigger.value) < .012) ? (y(), !1) : !0;
	}, !i.hasAttribute("data-lg-ignore"));
}
//#endregion
//#region vendor/moerat/src/react/callout.tsx
var it = 10;
function at(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - it / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: it,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: it,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: it
	} : {
		x: -11,
		y: l,
		width: 12,
		height: it
	};
}
function ot({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = st({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ O("div", {
		...c,
		ref: l,
		children: /* @__PURE__ */ O(ee, {
			value: u,
			children: s
		})
	});
}
function st({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o }) {
	let { ref: s, element: c, surface: l } = re({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), u = J(s, o), d = V();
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
		let l = fe(e, c), u = P.get(e), d = at(i.size, t, u ? {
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
var ct = {
	dampingRatio: .72,
	response: .34
}, lt = {
	dampingRatio: .96,
	response: .19
}, ut = {
	dampingRatio: .82,
	response: .32
}, dt = {
	dampingRatio: .96,
	response: .19
}, ft = {
	dampingRatio: 1,
	response: .16
}, pt = {
	dampingRatio: 1,
	response: .135
}, mt = {
	dampingRatio: 1,
	response: .22
}, ht = {
	dampingRatio: 1,
	response: .15
}, gt = .88, _t = .91, vt = 8, yt = 4;
function bt(e = vt) {
	return {
		scale: n(gt),
		shift: n(e),
		alpha: n(0),
		scrim: n(0)
	};
}
function xt(e, t, n, r = yt) {
	o(e.scale, t ? 1 : _t, t ? ct : lt), o(e.shift, t ? 0 : r, t ? ut : dt), o(e.alpha, +!!t, t ? ft : pt), o(e.scrim, +!!t, t ? mt : ht), n && (c(e.scale, e.scale.target), c(e.shift, e.shift.target), c(e.alpha, e.alpha.target), c(e.scrim, e.scrim.target));
}
function St(e, t) {
	let n = r(e.scale, t);
	return n = r(e.shift, t) || n, n = r(e.alpha, t) || n, n = r(e.scrim, t) || n, n;
}
var Ct = (e) => Math.min(1, Math.max(0, e));
function wt(e, t, n) {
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
var Tt = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function Et(e) {
	return [...e.querySelectorAll(Tt)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var Dt = (e) => e.props, Ot = (e) => e && _(e) ? Dt(e).ref : void 0, kt = (e) => e, At = h(null), jt = (e) => {
	let t = y(At);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function Mt({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: a }) {
	let [o, s] = Y(e, t, n), c = x(), l = T(null), [u, d] = E(null), [f, p] = E(0), [m, h] = E(0), g = v(() => (p((e) => e + 1), () => p((e) => Math.max(0, e - 1))), []), _ = v(() => (h((e) => e + 1), () => h((e) => Math.max(0, e - 1))), []);
	return /* @__PURE__ */ O(At, {
		value: w(() => ({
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
			registerDescription: _,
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
			_,
			u
		]),
		children: a
	});
}
function Nt({ render: e, ref: t, onClick: n, ...r }) {
	let i = jt("GlassDialogTrigger"), a = J(i.trigger, t, Ot(e)), o = {
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || i.setOpen(!i.open);
		}, n)
	};
	if (e && _(e)) {
		let { children: t, ...n } = r;
		return m(kt(e), {
			...Ee(Dt(e), {
				...n,
				...o
			}),
			ref: a
		}, t ?? Dt(e).children);
	}
	return /* @__PURE__ */ k(Ce, {
		...r,
		...o,
		ref: a,
		specular: !1,
		"data-lg-face-proxied": i.faceHost ? "" : void 0,
		children: [r.children, i.faceHost && A(r.children, i.faceHost)]
	});
}
function Pt({ container: e, ...t }) {
	let n = y(j), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? A(/* @__PURE__ */ O(N, {
		value: null,
		children: /* @__PURE__ */ O(Ft, { ...t })
	}), r) : null;
}
function Ft({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: s = !0, contained: c = !1, autoFocus: l = !0, style: u, children: d, onKeyDown: f, ref: p, ...m }) {
	let h = jt("GlassDialogPopup"), g = V(), [_, v] = E(h.open), y = T(null), x = T(null), S = T(null), C = T(null), w = T(null), D = T(!1);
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
	}), M = J(y, A, p);
	if (F(() => {
		if (!_) return;
		let e = y.current, t = x.current;
		if (!e || !t) return;
		let n = h.open, r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = C.current ??= bt(o), c = te(), l = !!(j && g && !g.error);
		xt(s, n, c, o);
		let u = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = Ct(s.alpha.value), u = Ct(s.scrim.value), d = n ? 3.2 * (1 - c) : 0;
			S.current && (S.current.style.opacity = String(u));
			let f = n && Math.abs(a - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) j?.setShapes([], "dialog");
				else {
					let t = j?.size.width || e.offsetWidth, n = j?.size.height || e.offsetHeight, r = t * a, s = n * a, l = (t - r) / 2, u = (n - s) / 2 + o;
					j?.setShapes([wt({
						x: l,
						y: u,
						width: r,
						height: s
					}, i * a, c)], "dialog");
				}
				e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), t.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, t.style.opacity = c >= .998 ? "" : String(c), Qe(t, Ze(d, c));
			} else e.style.transform = f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`, e.style.opacity = c >= .998 ? "" : String(c), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), Qe(t, Ze(d, c));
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
			let r = St(s, t);
			return u(), !r || !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (d(), !1) : !0;
		}, r);
	}, [
		h.open,
		_,
		g,
		j,
		i,
		a
	]), b(() => {
		if (h.open && !D.current) {
			D.current = !0;
			let e = document.activeElement;
			if (w.current = e instanceof HTMLElement ? e : null, l && y.current) {
				let e = y.current;
				(e.querySelector("[autofocus]") ?? Et(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!h.open && D.current) {
			D.current = !1;
			let e = y.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((h.trigger.current?.isConnected ? h.trigger.current : null) ?? (w.current?.isConnected ? w.current : null))?.focus({ preventScroll: !0 }), w.current = null;
		}
	}, [
		h.open,
		h.trigger,
		l
	]), b(() => {
		if (!h.open || !h.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), h.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [h]), !_) return null;
	let N = (e) => {
		let t = y.current;
		if (!(e.defaultPrevented || !t) && e.key === "Tab") {
			let n = Et(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? (document.activeElement === r || !t.contains(document.activeElement)) && (e.preventDefault(), i.focus({ preventScroll: !0 })) : (document.activeElement === i || !t.contains(document.activeElement)) && (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ k("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": c ? "" : void 0,
		style: { pointerEvents: h.open ? void 0 : "none" },
		children: [/* @__PURE__ */ O("div", {
			ref: S,
			"data-lg-dialog-backdrop": "",
			"data-dim": s ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				h.open && h.dismissible && e.target === e.currentTarget && h.setOpen(!1);
			}
		}), /* @__PURE__ */ O("div", {
			...m,
			ref: M,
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
			onKeyDown: Q(N, f),
			children: /* @__PURE__ */ O(ee, {
				value: j,
				children: /* @__PURE__ */ O("div", {
					ref: x,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: d
				})
			})
		})]
	});
}
function It({ id: e, children: t, ...n }) {
	let r = jt("GlassDialogTitle"), i = r.registerTitle;
	return F(() => i(), [i]), /* @__PURE__ */ O("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function Lt({ id: e, ...t }) {
	let n = jt("GlassDialogDescription"), r = n.registerDescription;
	return F(() => r(), [r]), /* @__PURE__ */ O("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function Rt({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ O("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function zt({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = jt("GlassDialogAction");
	return /* @__PURE__ */ O(we, {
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
function Bt({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ O(zt, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
//#endregion
//#region vendor/moerat/src/react/menu.tsx
var Vt = {
	dampingRatio: .75,
	response: .35
}, Ht = {
	dampingRatio: .8,
	response: .49
}, Ut = .4, Wt = h(null), Gt = h(null), Kt = (e) => {
	let t = y(Wt);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function qt({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, a] = Y(e, t, n), o = T(null), [s, c] = E(null), [l, u] = E(null), d = T(null), f = x(), p = v((e, t, n) => {
		e ? (d.current = t === "trigger" ? null : t ?? "panel", c(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && o.current?.focus({ preventScroll: !0 }), a(e);
	}, [a]);
	return /* @__PURE__ */ O(Wt, {
		value: w(() => ({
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
var Jt = qt;
function Yt({ ref: e, onClick: t, onKeyDown: n, render: r, ...i }) {
	let a = Kt("GlassMenuTrigger"), o = J(a.trigger, e, en(r)), s = {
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
	if (r && _(r)) {
		let { children: e, ...t } = i;
		return m(tn(r), {
			...Ee($t(r), {
				...t,
				...s
			}),
			ref: o
		}, e ?? $t(r).children);
	}
	let c = /* @__PURE__ */ O("span", {
		"data-lg-menu-face": "",
		children: i.children
	});
	return /* @__PURE__ */ k(Ce, {
		...i,
		...s,
		ref: o,
		specular: !1,
		"data-lg-face-proxied": a.faceHost ? "" : void 0,
		children: [c, a.faceHost && A(c, a.faceHost)]
	});
}
var Xt = 500, Zt = 10;
function Qt({ render: e, disabled: t = !1, ignore: n, ref: r, children: i, onContextMenu: a, onKeyDown: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, ...d }) {
	let f = Kt("GlassContextMenuTrigger"), p = J(f.trigger, r, en(e)), h = T(null), g = () => {
		h.current && window.clearTimeout(h.current.timer), h.current = null;
	};
	b(() => () => {
		h.current && window.clearTimeout(h.current.timer);
	}, []);
	let v = (e, t, n) => f.setOpen(!0, n, {
		x: e,
		y: t
	}), y = (e) => {
		let r = e.target instanceof Element ? e.target : null;
		return !t && !e.defaultPrevented && !!r && e.currentTarget.contains(r) && !(n && r.closest(n)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, x = {
		id: f.triggerId,
		tabIndex: d.tabIndex ?? (t ? void 0 : 0),
		"aria-haspopup": t ? void 0 : "menu",
		"aria-controls": f.open ? f.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": f.open ? "" : void 0,
		onContextMenu: Q((e) => {
			y(e) && (e.preventDefault(), g(), v(e.clientX, e.clientY, "panel"));
		}, a),
		onKeyDown: Q((e) => {
			if (!t && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				v(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, o),
		onPointerDown: Q((e) => {
			if (e.pointerType !== "touch" || !y(e)) return;
			g();
			let { clientX: t, clientY: n } = e;
			h.current = {
				x: t,
				y: n,
				timer: window.setTimeout(() => v(t, n, "panel"), Xt)
			};
		}, s),
		onPointerMove: Q((e) => {
			let t = h.current;
			t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Zt && g();
		}, c),
		onPointerUp: Q(g, l),
		onPointerCancel: Q(g, u)
	};
	return e && _(e) ? m(tn(e), {
		...Ee($t(e), {
			...d,
			...x
		}),
		ref: p
	}, i ?? $t(e).children) : /* @__PURE__ */ O("div", {
		...d,
		...x,
		ref: p,
		children: i
	});
}
var $t = (e) => e.props, en = (e) => e && _(e) ? $t(e).ref : void 0, tn = (e) => e, nn = "[data-lg-menu-item]:not([aria-disabled=true])", rn = 150, an = 600, on = 8, sn = () => document.documentElement.clientHeight || window.innerHeight;
function cn(e, t, n) {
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
var ln = 6;
function un(e, t, n, r, i, a, o) {
	let s = document.documentElement.clientWidth || window.innerWidth, c = sn(), l = on, u = n === "top" || n === "bottom", d = u ? e.y : e.x, f = u ? e.height : e.width, p = u ? c : s, m = u ? t.height : t.width, h = o === "over" ? d + i : d + f + i, g = o === "over" ? d + f - i : d - i, _ = p - l - h, v = g - l, y = n === "bottom" || n === "right", b = y;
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
function dn(e) {
	return /* @__PURE__ */ O(fn, { ...e });
}
function fn(e) {
	let t = Kt("GlassMenuPopup"), n = y(j);
	if (t.sub && !t.stacked) return /* @__PURE__ */ O(pn, { ...e });
	let { container: r, ...i } = e, a = r ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return a ? A(/* @__PURE__ */ O(N, {
		value: null,
		children: /* @__PURE__ */ O(pn, { ...i })
	}), a) : null;
}
function pn({ side: e = "bottom", align: t = "start", offset: i = 0, alignOffset: a = 0, material: s, tint: l, appearance: u, radius: d = 32, maxHeight: f = 532, width: p, style: m, children: h, onKeyDown: g, onPointerMove: _, onPointerLeave: x, ref: S, role: C = "menu", alignItem: A = !1, keepTrigger: j = !1, ...N }) {
	let P = Kt("GlassMenuPopup"), I = V(), L = T(null), [R, z] = E(P.open), [B, ne] = E(null), H = T(P.open);
	F(() => {
		H.current = P.open;
	}, [P.open]);
	let U = T(null), W = T(null), G = T(void 0), K = T({
		text: "",
		at: 0
	});
	b(() => () => clearTimeout(G.current), []);
	let [q, ie] = E({
		open: null,
		swapped: !1,
		stacked: !1
	}), Y = q.open, X = v((e, t = !1) => ie((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), ae = w(() => ({
		openSub: P.open ? Y : null,
		swapped: q.swapped,
		closing: !P.open,
		setOpenSub: X
	}), [
		Y,
		q.swapped,
		X,
		P.open
	]), oe = (e) => [...e.querySelectorAll(nn)].filter((t) => t.closest("[data-lg-menu-popup]") === e), se = T(n());
	P.open && !R && z(!0);
	let Z = T(null), ce = T(null), le = T(null), [ue, de] = E({
		up: !1,
		down: !1
	}), fe = v(() => {
		let e = Z.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		de((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), pe = P.setFaceHost, me = v((e) => {
		le.current = e, pe(e);
	}, [pe]), ge = T(null), _e = T(null), ve = T(null), ye = T(!1), { ref: be, surface: xe } = re({
		body: !0,
		floating: !0,
		liftable: !P.sub,
		shadowLift: 1,
		material: s,
		tint: l,
		appearance: u,
		specular: !1,
		radius: d,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), Se = J(L, be, S), Ce = v(() => {
		let n = L.current, r = Z.current;
		if (!n || !r) return;
		let o = P.trigger.current, s = P.sub ? null : P.point, c = null;
		if (s) c = {
			x: s.x,
			y: s.y,
			width: 0,
			height: 0
		};
		else if (o) {
			let e = o.getBoundingClientRect();
			c = {
				x: e.left,
				y: e.top,
				width: e.width,
				height: e.height
			};
		}
		if (!c) return;
		let l = P.stacked ? o?.closest("[data-lg-menu-popup]") : null;
		if (l && o) {
			let e = o.closest("[data-lg-menu-content]"), t = e && o.offsetParent === e ? l.offsetTop + o.offsetTop - e.scrollTop : c.y;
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
		}, d = getComputedStyle(n).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = un(c, u, l ? "bottom" : e, s || l ? "start" : d, s || l ? 0 : i, l ? 0 : P.sub ? a - ln : a, P.sub && !l || j ? "beside" : "over");
		P.sub && (n.style.transformOrigin = p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), h = p.top;
		if (l) h = Math.min(Math.max(on, c.y), sn() - on - p.maxHeight);
		else if (A && !P.sub && !s && !j) {
			let e = r.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? r.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ye.current && r.scrollHeight > p.maxHeight && (ye.current = !0, r.scrollTop = Math.max(0, Math.min(r.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - r.scrollTop, n = c.y + c.height / 2 - t;
				h = Math.min(Math.max(on, n), sn() - on - p.maxHeight);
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
		if (j) {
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
		}, !P.sub && !s && !j && o && nt(le.current, ge.current.button, o), fe();
	}, [
		P.sub,
		P.stacked,
		P.trigger,
		P.point,
		e,
		t,
		i,
		a,
		f,
		A,
		j,
		fe
	]), we = y(M);
	F(() => {
		let e = L.current;
		if (!(!R || !we || !e || P.point)) return we.add(e), () => {
			we.delete(e);
		};
	}, [
		R,
		we,
		P.point
	]), F(() => {
		if (!R) return;
		Ce();
		let e = 0, t = (t) => {
			t?.target === Z.current || e || (e = requestAnimationFrame(() => {
				e = 0, Ce();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (Z.current && n.observe(Z.current), P.trigger.current && n.observe(P.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		R,
		Ce,
		P.trigger
	]);
	let Te = T(l);
	F(() => {
		Te.current = l;
	}, [l]), F(() => {
		if (P.sub || !R) return;
		let e = L.current, t = ce.current, n = Z.current, r = P.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = P.open, a = P.point;
		return i && a !== ve.current && (_e.current = null, ne(null), X(null)), ve.current = a, rt({
			state: _e.current ??= Ge(),
			opening: i,
			geometry: ge,
			trigger: r,
			mask: t,
			inner: n,
			proxy: le,
			scene: I,
			surface: xe,
			radius: d,
			replace: !a && !j,
			listbox: C === "listbox",
			popupTint: Te,
			onClosed() {
				_e.current = null, z(!1);
			}
		});
	}, [
		P.open,
		P.sub,
		P.trigger,
		P.point,
		R,
		I,
		d,
		xe,
		Ce,
		C,
		X,
		j
	]), F(() => {
		if (P.sub) return;
		let e = P.trigger.current;
		return () => {
			e && tt(e);
		};
	}, [
		P.sub,
		P.trigger,
		R
	]), F(() => {
		if (!P.sub || !R) return;
		let e = L.current;
		if (!e) return;
		let t = +!!P.open, n = P.stacked ? {
			dampingRatio: .86,
			response: P.open ? .4 : .25
		} : P.open ? Vt : Ht, i = se.current, a = P.stacked ? P.trigger.current?.closest("[data-lg-menu-popup]") : null, s = a?.querySelector(":scope > [data-lg-menu-clip]");
		if (P.dismissing && a && s && !te() && !I?.error) {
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
			}), o = a.animate([{ scale: String(1 - t * .03125) }, { scale: "1" }], { duration: 84 });
			return n.onfinish = () => {
				c(i, 0), z(!1);
			}, () => {
				n.cancel(), r.cancel(), o.cancel();
			};
		}
		let l = () => {
			a && (a.style.scale = ""), s && (s.style.opacity = "");
		}, u = performance.now(), f = () => {
			let t = i.value, n = ge.current;
			if (P.stacked && n && ce.current) {
				a && (a.style.scale = String(1 - .03125 * t)), s && (s.style.opacity = String(1 - .5 * t));
				let { width: r, height: i } = n.panel, o = Math.min(64, i), c = o + (i - o) * t, l = (1 - t) * ln, u = {
					x: l,
					y: 0,
					width: r - 2 * l,
					height: c
				};
				xe?.setShapes([et(u, d, 0, Math.min(1, t * 2.5))], "stack"), ce.current.style.clipPath = t >= 1 ? "" : `inset(0 ${l}px ${i - c}px round ${d}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let r = Ut + (1 - Ut) * t;
			e.style.scale = Math.abs(r - 1) < .001 ? "" : `${r}`, e.style.opacity = t >= 1 ? "" : `${Math.min(1, Math.max(0, t * 2.2))}`, e.style.setProperty("--lg-menu-content", `${Math.min(1, Math.max(0, (t - .45) / .45))}`);
		};
		if (te() || P.instant || I?.error) {
			c(i, t), f(), l(), P.open && P.stacked && xe?.setShapes([], "stack"), P.open || z(!1);
			return;
		}
		o(i, t, n);
		let p = (e) => {
			let t = r(i, Math.max(0, (e - u) / 1e3));
			return u = Math.max(u, e), f(), t ? !0 : (l(), P.open && P.stacked && xe?.setShapes([], "stack"), P.open || z(!1), !1);
		};
		f();
		let m = he(I, p, !0);
		return () => {
			m(), l();
		};
	}, [
		P.open,
		P.instant,
		P.dismissing,
		P.sub,
		P.stacked,
		P.trigger,
		R,
		I,
		xe,
		d
	]);
	let Ee = P.open && q.stacked, $ = v((e) => {
		if (!e) return;
		L.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = Z.current;
		if (t) {
			let n = e.offsetTop - ln, r = e.offsetTop + e.offsetHeight + ln;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		ne(e);
	}, []);
	if (b(() => {
		if (!P.open) return;
		let e = L.current;
		if (!e) return;
		let t = () => oe(e), n = P.focusOnOpen.current;
		if (P.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? $(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		P.open,
		P.focusOnOpen,
		$
	]), b(() => {
		if (!P.open || P.sub && !P.stacked) return;
		let e = L.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			if (r?.dataset.lgMenuTree === P.rootId) {
				P.stacked && r.contains(P.trigger.current) && P.setOpen(!1, "trigger");
				return;
			}
			P.sub || P.point === null && P.trigger.current?.contains(n) || P.setOpen(!1);
		}, n = () => {
			!P.sub && !document.hasFocus() && P.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [P]), b(() => {
		P.open || (ye.current = !1, clearTimeout(G.current), G.current = void 0, U.current = null, W.current = null, K.current = {
			text: "",
			at: 0
		}, ne(null), X(null));
	}, [P.open, X]), !R) return null;
	let De = (e) => {
		let t = L.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = oe(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			$(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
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
				e.preventDefault(), e.stopPropagation(), P.setOpen(!1, "trigger");
				return;
			case "ArrowLeft":
			case "ArrowRight":
				if (!P.sub || e.key === "ArrowRight" !== a) return;
				e.preventDefault(), P.setOpen(!1, "trigger");
				return;
			case "Tab":
				P.closeAll();
				return;
			default: {
				if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
				let t = performance.now(), i = K.current, a = e.key.toLocaleLowerCase();
				if (i.text = t - i.at > an || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
				let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
				c && (e.preventDefault(), $(c));
				return;
			}
		}
		e.preventDefault(), $(n[(i + n.length) % n.length]);
	};
	return /* @__PURE__ */ O("div", {
		...N,
		ref: Se,
		id: P.popupId,
		role: C,
		"aria-labelledby": N["aria-label"] ? void 0 : N["aria-labelledby"] ?? P.triggerId,
		inert: !P.open,
		"data-lg-menu-tree": P.rootId,
		"data-lg-menu-covered": Ee ? "" : void 0,
		"data-lg-menu-stacked": P.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": e,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: P.open ? void 0 : "none",
			transformOrigin: P.sub ? void 0 : t === "end" ? "100% 0%" : t === "center" ? "50% 0%" : "0% 0%",
			width: p,
			borderRadius: d,
			"--lg-menu-radius": `${d}px`,
			...m
		},
		onKeyDown: Q(De, g),
		onPointerMove: Q((e) => {
			if (!P.open || Ee || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = W.current;
			W.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(G.current), G.current = void 0, U.current = null;
				return;
			}
			let i = r?.closest(nn) ?? null;
			if (!i && !Y && ne(null), !i || i === B) {
				i === B && (clearTimeout(G.current), G.current = void 0, U.current = null);
				return;
			}
			if (U.current === i) return;
			let a = () => {
				if (G.current = void 0, U.current = null, !H.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), ne(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== Y && X(e);
			};
			clearTimeout(G.current), G.current = void 0, U.current = null;
			let o = Y !== null && i.dataset.lgSubmenu !== Y ? L.current?.querySelector(`[data-lg-menu-submenu]:has(> [data-lg-submenu="${Y}"]) > [data-lg-menu-popup]`) : null;
			o && n && cn(n, t, o.getBoundingClientRect()) ? (U.current = i, G.current = window.setTimeout(a, rn)) : a();
		}, _),
		onPointerLeave: Q(() => {
			clearTimeout(G.current), G.current = void 0, U.current = null, !(Y !== null || !P.open || L.current?.matches(":focus-within") === !1) && (ne(null), L.current?.focus({ preventScroll: !0 }));
		}, x),
		children: /* @__PURE__ */ O(ee, {
			value: xe,
			children: /* @__PURE__ */ k(Gt, {
				value: ae,
				children: [!P.sub && !P.point && !j && !!(I && !I.error) && /* @__PURE__ */ O("div", {
					ref: me,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ k("div", {
					ref: ce,
					inert: Ee,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						ue.up && /* @__PURE__ */ O("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ O("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ O("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ k("div", {
							ref: Z,
							"data-lg-menu-content": "",
							"data-scroll-top": ue.up ? "" : void 0,
							"data-scroll-bottom": ue.down ? "" : void 0,
							onScroll: fe,
							children: [
								/* @__PURE__ */ O(mn, { target: Ee || !P.open ? null : B }),
								P.stacked && /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ k("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => P.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), P.setOpen(!1, "trigger"));
									},
									children: [P.back, /* @__PURE__ */ O("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ O("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ O(vn, {})] }),
								h
							]
						}),
						ue.down && /* @__PURE__ */ O("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ O("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ O("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function mn({ target: e }) {
	return F(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function hn({ onSelect: e, closeOnSelect: t = !0, disabled: n = !1, icon: r, subtitle: i, destructive: a, detail: o, role: s = "menuitem", checked: c, current: l, tint: u, label: d, render: f, children: p, onClick: h, onKeyDown: g, ref: v, ...y }) {
	let b = Kt("GlassMenuItem"), x = Te(n, "row"), S = T(null), C = J(S, v, en(f)), w = () => {
		if (n) return;
		let r = new Event("select", { cancelable: !0 });
		e?.(r), t && !r.defaultPrevented && b.closeAll();
	}, E = {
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
		"data-lg-label": d ?? (typeof p == "string" ? p : void 0),
		onClick: Q((e) => {
			if (n) {
				e.preventDefault();
				return;
			}
			e.defaultPrevented || w();
		}, n ? void 0 : h),
		onKeyDown: Q((e) => {
			!e.defaultPrevented && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), S.current?.click());
		}, n ? void 0 : g)
	}, A = /* @__PURE__ */ k(D, { children: [
		r !== void 0 && /* @__PURE__ */ O("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: r
		}),
		/* @__PURE__ */ k("span", {
			"data-lg-menu-label": "",
			children: [p, i != null && /* @__PURE__ */ O("span", {
				"data-lg-menu-subtitle": "",
				children: i
			})]
		}),
		o !== void 0 && /* @__PURE__ */ O("span", {
			"data-lg-menu-detail": "",
			children: o
		}),
		s !== "menuitem" && /* @__PURE__ */ O("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: c && /* @__PURE__ */ O("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (f && _(f)) {
		let e = Ee($t(f), {
			...y,
			...E
		});
		return n && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), m(tn(f), {
			...e,
			ref: C
		}, A);
	}
	return /* @__PURE__ */ O("div", {
		...y,
		...E,
		ref: C,
		children: A
	});
}
function gn(e) {
	return /* @__PURE__ */ O("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function _n(e) {
	return /* @__PURE__ */ O("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function vn(e) {
	return /* @__PURE__ */ O("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function yn({ onOpenChange: e, presentation: t = "stack", children: n, ...r }) {
	let i = Kt("GlassMenuSubmenu"), a = y(Gt), o = x(), s = T(e);
	F(() => {
		s.current = e;
	}, [e]);
	let c = T(null), l = T(null), u = a?.openSub === o, d = t === "stack", f = p.toArray(n).find((e) => _(e) && e.type === bn)?.props, m = T(!1);
	F(() => {
		!u && m.current && (m.current = !1, c.current?.focus({ preventScroll: !0 }));
	}, [u]);
	let h = T(u);
	b(() => {
		h.current !== u && (h.current = u, s.current?.(u));
	}, [u]);
	let g = v((e, t) => {
		e && (l.current = t === "trigger" ? null : t ?? "none"), m.current = !e && t === "trigger", a?.setOpenSub(e ? o : null, e && d);
	}, [
		a,
		o,
		d
	]), S = w(() => ({
		open: u,
		setOpen: g,
		closeAll: i.closeAll,
		sub: !0,
		rootId: i.rootId,
		stacked: d,
		dismissing: a?.closing,
		back: /* @__PURE__ */ k(D, { children: [f?.icon && /* @__PURE__ */ O("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: f.icon
		}), /* @__PURE__ */ O("span", {
			"data-lg-menu-label": "",
			children: f?.children ?? "Back"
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
		g,
		i.rootId,
		i.closeAll,
		a?.swapped,
		a?.closing,
		o,
		f,
		d
	]);
	return /* @__PURE__ */ O("div", {
		"data-lg-menu-submenu": "",
		...r,
		children: /* @__PURE__ */ O(Wt, {
			value: S,
			children: n
		})
	});
}
function bn({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = Kt("GlassMenuSubmenuTrigger"), m = Te(i, "row"), h = J(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ k("div", {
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
			e !== void 0 && /* @__PURE__ */ O("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ k("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ O("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ O("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ O("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ O("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function xn({ side: e = "right", offset: t = 10, ...n }) {
	return /* @__PURE__ */ O(dn, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
//#endregion
//#region vendor/moerat/src/react/popover.tsx
var Sn = Mt, Cn = Nt, wn = Bt, Tn = It;
function En({ container: e, ...t }) {
	let n = y(j), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? A(/* @__PURE__ */ O(N, {
		value: null,
		children: /* @__PURE__ */ O(Dn, { ...t })
	}), r) : null;
}
function Dn({ side: e = "auto", align: t = "center", offset: i, arrow: a = !0, replaceTrigger: s = !1, radius: l = 24, material: u, tint: d, appearance: f, adaptive: p, width: m = 300, maxHeight: h = Infinity, autoFocus: g = !0, ref: _, style: v, children: x, onPointerDownCapture: S, onFocusCapture: C, onKeyDown: w, ...D }) {
	let A = jt("GlassPopoverPopup"), N = y(j)?.scene ?? null, { open: P, trigger: I, dismissible: L, setOpen: R } = A, [z, B] = E(P), [V, ne] = E(null), H = T(null), U = T(null), re = T(null), W = s && !!N && !N.error, G = T(null), K = T(null), q = T(null), ie = J(q, A.setFaceHost), { merged: Y, surface: X } = st({
		pointAt: a && !s ? V : null,
		radius: l,
		material: u,
		tint: d,
		appearance: f,
		adaptive: p,
		ref: J(H, _)
	}), ae = T({
		x: .16,
		y: .16,
		dx: 0,
		dy: 0
	}), [oe] = E(() => /* @__PURE__ */ new Set()), [se] = E(() => ({
		x: n(),
		y: n()
	})), Z = T(/* @__PURE__ */ new WeakSet()), ce = T(!1);
	return P && !z && B(!0), F(() => {
		if (!z) return;
		let n = I.current, l = H.current, u = re.current, d = u?.firstElementChild;
		if (!n || !l || !u || !(d instanceof HTMLElement)) return;
		ne(n), s && (n.setAttribute("data-lg-hidden", ""), n.setAttribute("data-lg-popover-source", ""));
		let { x: f, y: p } = se, m = f.value, g = p.value, _ = () => {
			let e = f.value - m, t = p.value - g;
			if (!(!e && !t && l.style.left !== "")) {
				m = f.value, g = p.value, l.style.left = f.value + "px", l.style.top = p.value + "px";
				for (let n of oe) n.style.left = parseFloat(n.style.left) + e + "px", n.style.top = parseFloat(n.style.top) + t + "px";
			}
		}, v = !0, y = () => {
			let r = n.getBoundingClientRect();
			if (r.bottom < 0 || r.right < 0 || r.top > window.innerHeight || r.left > window.innerWidth) {
				l.style.visibility = "hidden";
				return;
			}
			l.style.visibility = "";
			let m = document.documentElement.clientHeight || window.innerHeight, g = e === "auto" ? r.top > m - r.bottom ? "top" : "bottom" : e, y = getComputedStyle(l).direction === "rtl" && (g === "top" || g === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, b = i ?? (s ? 0 : a ? 12 : 6), x = Math.min(h, d.offsetHeight), S = {
				width: l.offsetWidth,
				height: x
			}, C = s ? "over" : "beside", w = un(r, S, g, y, b, 0, C);
			if (!s && (w.side === "left" || w.side === "right") && (w.side === "left" ? r.left : window.innerWidth - r.right) - b - 8 < S.width && (w = un(r, S, "bottom", y, b, 0, C)), !s && (w.side === "top" || w.side === "bottom")) {
				let e = (w.side === "top" ? r.top : m - r.bottom) - b - 8;
				e < x && (w = un(r, {
					...S,
					height: Math.max(0, e)
				}, w.side, y, b, 0, C));
			}
			let T = Math.round(w.left), E = Math.round(w.top), D = r.left + r.width / 2 - T, O = r.top + r.height / 2 - E, k = r.width / (S.width || 1), A = r.height / (w.maxHeight || 1);
			ae.current = s ? {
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
			}, l.style.transformOrigin = `${D}px ${O}px`;
			let j = v && l.style.left !== "" && !te();
			for (let [e, t] of [[f, T], [p, E]]) j ? e.target !== t && o(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !v && e.active ? (e.value += t - e.target, e.target = t) : c(e, t);
			v = !1, _(), l.dataset.side !== w.side && (l.dataset.side = w.side), u.style.maxHeight = w.maxHeight + "px";
		};
		y();
		let b = performance.now(), x = f.active || p.active ? he(N, (e) => {
			let t = Math.max(0, e - b) / 1e3;
			return b = Math.max(b, e), r(f, t), r(p, t), _(), f.active || p.active;
		}, !0) : void 0, S = N?.animate(() => (N.layoutChanged && y(), !1), { movesLayout: !1 }), C = typeof ResizeObserver > "u" ? null : new ResizeObserver(y);
		return C?.observe(n), C?.observe(l), C?.observe(d), window.addEventListener("scroll", y, !0), window.addEventListener("resize", y), () => {
			x?.(), S?.(), C?.disconnect(), window.removeEventListener("scroll", y, !0), window.removeEventListener("resize", y), s && (tt(n), n.removeAttribute("data-lg-popover-source"), n.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		N,
		z,
		I,
		t,
		e,
		i,
		a,
		s,
		h,
		m,
		se,
		oe
	]), F(() => {
		let e = H.current, t = U.current, n = re.current, r = I.current;
		if (!z || !e || !t || !n || !r) return;
		if (!W) {
			K.current && (X?.setShapes([], "morph"), K.current = null, t.style.clipPath = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = P && ce.current && !K.current;
		return e.style.transform = "", e.style.opacity = "", rt({
			state: K.current ??= Ge(),
			opening: P,
			geometry: G,
			trigger: r,
			mask: t,
			inner: n,
			proxy: q,
			scene: N,
			surface: X,
			radius: l,
			replace: !0,
			immediate: i,
			onClosed() {
				K.current = null, B(!1);
			}
		});
	}, [
		P,
		z,
		I,
		W,
		N,
		X,
		l
	]), Me(P, !1, (e) => {
		let t = H.current;
		if (!t) return;
		let n = (t) => Math.max(.01, t + (1 - t) * e);
		t.style.transform = e === 1 ? "" : `translate(${ae.current.dx * (1 - e)}px,${ae.current.dy * (1 - e)}px) scale(${n(ae.current.x)},${n(ae.current.y)})`, re.current && (re.current.style.opacity = String(Math.max(0, Math.min(1, (e - .3) * 2))));
		let r = Math.min(1, Math.max(0, e * (s ? 5 : 2)));
		t.style.opacity = String(r);
		let i = I.current;
		s && i && (i.toggleAttribute("data-lg-hidden", r === 1), i.style.setProperty("--_lg-source-opacity", String(1 - r)));
	}, {
		enabled: !W,
		onRest: () => {
			P || B(!1);
		}
	}), F(() => {
		let e = H.current;
		P && !ce.current && g && e && (Et(e)[0] ?? e).focus({ preventScroll: !0 }), !P && ce.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && I.current?.focus({ preventScroll: !0 }), ce.current = P;
	}, [
		P,
		g,
		I
	]), b(() => {
		if (!P || !L) return;
		let e = (e) => {
			!(e.target instanceof Node) || Z.current.has(e) || I.current?.contains(e.target) || H.current?.contains(e.target) || R(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), R(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		P,
		L,
		R,
		I
	]), z ? /* @__PURE__ */ O("div", {
		...D,
		ref: Y,
		role: A.role,
		id: A.popupId,
		"aria-labelledby": D["aria-labelledby"] ?? (!D["aria-label"] && A.hasTitle ? A.titleId : void 0),
		tabIndex: -1,
		inert: !P,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: l,
			...v
		},
		onKeyDown: (e) => {
			w?.(e), P && L && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), R(!1));
		},
		onPointerDownCapture: (e) => {
			Z.current.add(e.nativeEvent), S?.(e);
		},
		onFocusCapture: (e) => {
			Z.current.add(e.nativeEvent), C?.(e);
		},
		children: /* @__PURE__ */ k(ee, {
			value: X,
			children: [W && /* @__PURE__ */ O("div", {
				ref: ie,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ O(M, {
				value: oe,
				children: /* @__PURE__ */ O("div", {
					"data-lg-popover-clip": "",
					ref: U,
					children: /* @__PURE__ */ O("div", {
						"data-lg-popover-scroll": "",
						ref: re,
						children: /* @__PURE__ */ O("div", {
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
var On = Mt, kn = Nt, An = It, jn = Lt;
function Mn({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ O(Pt, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function Nn({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ O(zt, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
//#endregion
//#region vendor/moerat/src/react/search-ring.ts
function Pn(e, t) {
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
function Fn(e, t, n) {
	let r = Pn(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
//#endregion
//#region vendor/moerat/src/react/fields.tsx
function In({ path: e }) {
	return /* @__PURE__ */ O("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ O("path", { d: e })
	});
}
var Ln = "M6 6l12 12M6 18 18 6";
function Rn({ open: e, ring: t }) {
	let i = V(), a = H(), s = T(null), l = T(n(Number(e))), u = ae(a, "search", (t, n, a) => {
		let u = Number(e), d = l.current;
		i?.reducedMotion ? c(d, u) : d.target !== u && o(d, u, {
			dampingRatio: .82,
			response: .32
		});
		let f = r(d, n), p = a.size.width || a.element.offsetWidth, m = a.size.height || a.element.offsetHeight;
		if (!m || !p) return {
			shapes: [],
			moving: !1
		};
		let h = m / 2, g = m + (p - m) * Math.max(0, d.value);
		return s.current && Fn(s.current, g, m), e && !f ? {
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
		(l.current.target !== Number(e) || t && !s.current?.style.clipPath) && u();
	}, [
		u,
		e,
		t
	]), t ? /* @__PURE__ */ k("svg", {
		ref: s,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ O("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ O("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ O("path", { strokeWidth: "3" })
		]
	}) : null;
}
function zn({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, focusRing: u = !0, ...d }) {
	let [f, p] = Y(n, r, i), m = T(null), h = J(m, o), g = T(null), [_, v] = E(!1), y = !l || _ || !!f, b = () => {
		p(""), v(!1), g.current?.focus();
	}, x = /* @__PURE__ */ O(In, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), S = () => {
		p(""), m.current?.focus();
	}, C = () => {
		!a && s && f.trim() && (s(f.trim()), S());
	};
	return /* @__PURE__ */ k($, {
		...d,
		radius: "capsule",
		"data-lg-expand": l ? String(y) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || u) && /* @__PURE__ */ O(Rn, {
				open: y,
				ring: u
			}),
			l ? /* @__PURE__ */ O(we, {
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
			/* @__PURE__ */ O("input", {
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
			s ? /* @__PURE__ */ O(we, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !f.trim(),
				onClick: C,
				children: /* @__PURE__ */ O(In, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : f && /* @__PURE__ */ O(we, {
				type: "button",
				"aria-label": "Clear search",
				disabled: a,
				onClick: S,
				children: /* @__PURE__ */ O(In, { path: Ln })
			})
		]
	});
}
function Bn(e) {
	return /* @__PURE__ */ O(zn, {
		label: "Search",
		...e
	});
}
function Vn(e) {
	return /* @__PURE__ */ O(zn, {
		label: "Message",
		...e
	});
}
function Hn({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ k($, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ O("output", { children: e }),
			t && /* @__PURE__ */ O(we, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ O(we, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ O(In, { path: Ln })
			})
		]
	});
}
//#endregion
//#region vendor/moerat/src/react/highlight.tsx
function Un({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ne(), a = H(), o = w(() => i?.createHighlightMachine({ reducedMotion: te }), [i]), s = w(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), c = w(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		Array.isArray(t) ? t.join(",") : t,
		e,
		i
	]), l = ae(a, `highlight${x()}`, (t, r, a) => {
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
	return b(() => {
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
var Wn = [
	.925,
	.925,
	.97,
	.3
], Gn = [
	1,
	1,
	1,
	1
], Kn = h(null), qn = "[data-lg-segment]", Jn = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function Yn({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", scrollable: i = !1, disabled: o = !1, specular: s, material: c, tint: l, radius: u = "capsule", segmentRadius: d, labelsInGlass: p, bleed: m, floating: h = !1, track: g = "picker", selectionStyle: _, appearance: b, name: x, ref: S, children: C, onPointerDown: A, onPointerMove: M, onPointerLeave: P, onPointerUp: L, onPointerCancel: z, onLostPointerCapture: B, onKeyDown: H, fold: U, suspendLens: W = !1, ...G }) {
	let K = V(), ie = "data-lg-tabbar" in G, X = y(j), oe = X?.preset, se = oe === "ios-auto", Z = !!oe?.startsWith("ios-") && !ie, ce = b ? b === "light" : se ? (X?.fallback ?? K?.appearance) === "light" : oe === "ios-light", le = T(null), ue = p ?? !(Z && i), de = y(N), he = (c ?? X?.material) === "regular", ge = Z && he && !de && !!X?.root && typeof globalThis.CSS?.supports == "function" && (!l || CSS.supports("color", "color-mix(in srgb, red, blue)")) && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")), _e = ne(), [ve, ye] = Y(e, t, (e) => {
		e !== null && n?.(e);
	}), [be, xe] = E(0), [Se, Ce] = E(0), we = h && he, { ref: Te, surface: Ee, element: $ } = re({
		specular: s,
		radius: u,
		material: c,
		tint: l,
		labelsInGlass: ue,
		bleed: m,
		lensHeight: be,
		overhang: Se,
		body: !0,
		floating: h && !we,
		shadowLift: we && !Z ? 1 : 0,
		appearance: b,
		steady: !!U
	}), De = Z && we && g === "toolbar" && !i, Oe = g === "toolbar" && !De ? "glass" : g, ke = De || se, Ae = q(ke ? Ee : null), je = ke && Ae ? Ae === "light" : ce, Me = De || Z && we && Oe === "glass" && je, Ne = De && G.style?.scale === void 0, Pe = J(Te, S), Fe = T(void 0), Ie = De ? "iosToolbar" : Z ? "ios" : h ? "tabBar" : "segmented", Le = T(Ie), Re = T(null), ze = T(null), Be = T([]), Ve = T(null), He = T(null), Ue = R(), We = T(ve);
	F(() => {
		We.current = ve;
	}, [ve]);
	let Ge = ae(Ee, "lens", (e, t) => {
		let n = Re.current, r = ze.current?.layout;
		if (!n || !r || !_e) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e);
		Ne && $ && ($.style.scale = String(1 + .06 * i.lift));
		let a = _e.lensShapes(i, {
			bar: u,
			segment: d ?? null,
			restBar: r.bar,
			selectionColor: Fe.current,
			pillTint: !Me && (_ ? _ === "neutral" : Z) ? (Z || se ? je : (b ?? K?.appearance) === "light") ? Gn : Wn : void 0,
			nativeTrack: ge,
			tabBar: ie
		}), o = U?.current?.(a, r.bar, Be.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still", { movesLayout: Ne });
	F(() => Ge(), [
		Ge,
		Z,
		je,
		ge,
		_,
		Me
	]);
	let Ke = v(() => {
		if (!$) return null;
		let e = [...$.querySelectorAll(qn)].filter((e) => e.closest("[data-lg-segmented]") === $), t = {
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
		return ze.current = t, t;
	}, [$]), qe = v(() => {
		let e = Ke();
		if (!e || !_e || !$) return null;
		let t = Math.max(0, e.values.indexOf(We.current ?? ""));
		Fe.current = _e.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0;
		let n = ie ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout;
		Be.current = n.segments, !Re.current || Le.current !== Ie ? (Le.current = Ie, Re.current = _e.createLensMachine(n, t, {
			reducedMotion: te,
			profile: Ie
		})) : (Re.current.layout(n), We.current !== null && t !== Re.current.selected && Re.current.select(t, !U?.current));
		let r = _e.lensRoom(n, Ie);
		return xe(r.lensHeight), Ce(r.overhang), Ge(), Re.current;
	}, [
		$,
		Ke,
		Ge,
		_e,
		Ie,
		U,
		ie
	]);
	F(() => {
		if (!$) return;
		qe();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => qe()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe($);
				for (let t of $.querySelectorAll(qn)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), qe();
		});
		n.observe($, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver((e) => {
			_e && (Ne && e.every((e) => e.attributeName === "style" && f(e.oldValue, $.getAttribute("style"))) || (Fe.current = _e.resolveColor("var(--_lg-selection, #0091ff)", $) ?? void 0, Ge()));
		});
		return r.observe($, {
			attributes: !0,
			attributeOldValue: Ne,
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
		qe,
		_e,
		Ge,
		Ne
	]), F(() => {
		let e = le.current, t = e?.querySelector("[data-lg-segment][data-selected]");
		if (!e || !t) return;
		let n = fe(t, e);
		e.scrollTo({
			left: e.scrollLeft + n.x + (n.width - e.clientWidth) / 2,
			behavior: te() ? "instant" : "smooth"
		});
	}, [i, ve]), F(() => {
		let e = Re.current, t = ze.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(ve ?? "");
		n >= 0 && n !== e.selected && (e.select(n), Ge());
	}, [ve, Ge]);
	let Je = (e) => {
		let t = ze.current?.values[e];
		t !== void 0 && ye(t);
	}, Ye = (e) => {
		let t = ze.current?.layout;
		return t ? t.segments.findIndex((n) => Jn({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, Xe = (e) => {
		let t = ze.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = Ye(e);
		if (n < 0) {
			let r = Infinity;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, Ze = (e) => {
		if (o || W) return !1;
		let t = qe(), n = Xe(e);
		return !t || n === null ? !1 : (t.press(n, e), Ge(), !0);
	}, Qe = (e) => {
		He.current !== e && (He.current = e, Re.current?.hover(e), Ge());
	}, $e = (e) => {
		Re.current?.move(e), Ge();
	}, et = (e) => {
		let t = Re.current;
		if (!t) return;
		let n = t.release(e);
		e && (Je(n), Ue.mark()), Ge();
	};
	F(() => {
		let e = Re.current;
		!o || !e?.touching || (Ve.current = null, e.release(!1), Ge());
	}, [o, Ge]);
	let tt = me(K, $, {
		down: Ze,
		move: $e,
		up: et
	}, !o && !i && !W), nt = v((e) => ye(e), [ye]), rt = w(() => ({
		value: ve,
		kind: r,
		disabled: o,
		select: nt,
		consumeClick: Ue.consume
	}), [
		ve,
		r,
		o,
		nt,
		Ue
	]);
	F(() => {
		if (!$) return;
		let e = [...$.querySelectorAll(qn)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let it = (e) => {
		if (e.defaultPrevented || !$) return;
		let t = [...$.querySelectorAll(qn)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === $), n = t.findIndex((e) => e === document.activeElement);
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
		o !== void 0 && ye(o);
	};
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ O("div", {
		...G,
		style: {
			...ge && a(je, h, X?.tintAmount, l, Oe),
			...Ne && { scale: "1" },
			...G.style
		},
		ref: Pe,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": o || void 0,
		"data-lg-segmented": "",
		"data-lg-selection": _,
		"data-lg-ios": Z ? je ? "light" : "dark" : void 0,
		"data-lg-backdrop": ge || void 0,
		"data-lg-track": De || ge && h ? Oe : void 0,
		"data-lg-recessed": Me || void 0,
		"data-lg-scrollable": i || void 0,
		"data-lg-native-labels": !ue || void 0,
		onKeyDown: Q(it, H),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || Ve.current !== null || !$ || tt && e.pointerType === "touch" || (Qe(null), Ze(pe(e, $)) && (Ve.current = e.pointerId, I($, e.pointerId)));
		}, A),
		onPointerMove: Q((e) => {
			if ($) {
				if (e.pointerId === Ve.current) $e(pe(e, $));
				else if (!h && e.pointerType === "mouse" && Ve.current === null && !o) {
					let t = Ye(pe(e, $));
					Qe(t < 0 ? null : t);
				}
			}
		}, M),
		onPointerLeave: Q(() => Qe(null), P),
		onPointerUp: Q((e) => {
			e.pointerId === Ve.current && (Ve.current = null, et(!0));
		}, L),
		onPointerCancel: Q((e) => {
			e.pointerId === Ve.current && (Ve.current = null, et(!1));
		}, z),
		onLostPointerCapture: Q((e) => {
			e.pointerId === Ve.current && (Ve.current = null, et(!1));
		}, B),
		children: /* @__PURE__ */ O(ee, {
			value: Ee,
			children: /* @__PURE__ */ O(Kn, {
				value: rt,
				children: i ? /* @__PURE__ */ O("div", {
					"data-lg-strip": "",
					ref: le,
					onScroll: qe,
					children: C
				}) : C
			})
		})
	}), r === "radio" && x !== void 0 && /* @__PURE__ */ O("input", {
		type: "hidden",
		name: x,
		value: ve ?? ""
	})] });
}
function Xn({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = y(Kn);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let o = a.value === e, s = t || a.disabled;
	return /* @__PURE__ */ O("button", {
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
function Zn({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, onKeyUp: v, onBlur: y, ...b }) {
	let x = V(), S = ne(), [C, A] = Y(e, t, n), [j, M] = E(null), ee = J(M, u), [N, P] = E({
		width: 32,
		height: 20
	}), { ref: L, surface: z, element: B } = re({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: S ? Math.ceil(N.height * (1 + 2 * S.thumb.growY)) : void 0,
		overhang: S ? Math.ceil(N.height * S.thumb.growX + (N.height * S.thumb.growX + N.width / 2) * S.thumb.stretchMax) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), H = T(null), U = w(() => S?.createSwitchMachine(C, { reducedMotion: te }) ?? null, [S]), W = T(null), G = R(), K = T({
		offset: NaN,
		face: NaN,
		on: C
	}), q = ae(z, "thumb", (e, t, n) => {
		if (!U || !S) return {
			shapes: [],
			moving: !1
		};
		let r = U.advance(t, e);
		B && r.offset !== K.current.offset && (K.current.offset = r.offset, B.style.translate = `${r.offset}px 0`);
		let i = 1 - r.progress;
		H.current && i !== K.current.face && (K.current.face = i, H.current.style.opacity = String(i)), j && r.on !== K.current.on && (K.current.on = r.on, j.toggleAttribute("data-lg-on", r.on)), (n.size.width !== N.width || n.size.height !== N.height) && P(n.size);
		let a = S.thumbShapes(n.size, r);
		return de(H.current, n.size, a), {
			shapes: a,
			moving: r.moving
		};
	}, "still", { movesLayout: !0 }), ie = () => {
		if (!j || !B) return null;
		let e = getComputedStyle(j), t = getComputedStyle(B), n = Number.parseFloat(e.width) || j.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || B.offsetWidth;
		return {
			width: n,
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, X = () => {
		let e = ie();
		!e || !B || U?.layout(e);
	};
	F(() => {
		if (!j || !B || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), q();
		});
		return e.observe(j), e.observe(B), () => e.disconnect();
	}, [
		j,
		B,
		q,
		U
	]), F(() => {
		if (U || !B) return;
		let e = ie(), t = C && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		B.style.translate = t ? `${t}px 0` : "";
	}, [
		U,
		B,
		j,
		C
	]), F(() => {
		U && (U.setChecked(C), q());
	}, [
		C,
		U,
		q
	]);
	let oe = (e) => l || !U || U.pressed ? !1 : (X(), U.press(e, performance.now()), q(), !0), se = (e) => {
		U?.drag(e), q();
	}, Z = (t) => {
		if (!U?.pressed) return;
		let n = U.release(t, performance.now());
		n !== null && (A(n), e !== void 0 && U.setChecked(e)), G.mark(), q();
	};
	F(() => {
		!l || !U?.pressed || (W.current = null, U.release(!1, performance.now()), q());
	}, [
		l,
		U,
		q
	]);
	let ce = me(x, j, {
		down: (e) => oe(e.x),
		move: (e) => se(e.x),
		up: Z
	}, !l);
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ k("button", {
		...b,
		ref: ee,
		type: "button",
		role: "switch",
		"aria-checked": C,
		disabled: l,
		style: i ? {
			...b.style,
			"--lg-switch-on": i
		} : b.style,
		"data-lg-switch": "",
		"data-lg-on": C || void 0,
		onClick: Q((e) => {
			G.consume() || e.defaultPrevented || A(!C);
		}, d),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || W.current !== null || !j || ce && e.pointerType === "touch" || oe(pe(e, j).x) && (W.current = e.pointerId, I(j, e.pointerId));
		}, f),
		onPointerMove: Q((e) => {
			e.pointerId === W.current && j && se(pe(e, j).x);
		}, p),
		onPointerUp: Q((e) => {
			e.pointerId === W.current && (W.current = null, Z(!0));
		}, m),
		onPointerCancel: Q((e) => {
			e.pointerId === W.current && (W.current = null, Z(!1));
		}, h),
		onLostPointerCapture: Q((e) => {
			e.pointerId === W.current && (W.current = null, Z(!1));
		}, g),
		onKeyDown: Q((e) => {
			!e.repeat && (e.key === " " || e.key === "Enter") && !l && U && (X(), U.press(0, performance.now()), q());
		}, _),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && U?.pressed && W.current === null && (U.release(!1, performance.now()), q());
		}, v),
		onBlur: Q(() => {
			U?.pressed && W.current === null && (U.release(!1, performance.now()), q());
		}, y),
		children: [/* @__PURE__ */ O("span", {
			"data-lg-switch-track": "",
			"aria-hidden": "true"
		}), /* @__PURE__ */ O("span", {
			ref: L,
			"data-lg-switch-thumb": "",
			children: /* @__PURE__ */ O("span", {
				ref: H,
				"data-lg-thumb-face": "",
				"data-lg-ignore": ""
			})
		})]
	}), s !== void 0 && C && /* @__PURE__ */ O("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
//#endregion
//#region vendor/moerat/src/react/slider.tsx
function Qn({ value: e, defaultValue: n, onValueChange: r, onValueCommit: a, min: o = 0, max: s = 100, step: c = 1, ticks: u = !1, disabled: d = !1, name: f, getValueText: p, material: m = "clear", tint: h, appearance: g, specular: _, ref: v, style: y, "aria-label": b, "aria-labelledby": x, "aria-describedby": S, onPointerDown: C, onPointerMove: D, onPointerUp: A, onPointerCancel: j, onLostPointerCapture: M, ...ee }) {
	let N = V(), P = ne(), L = w(() => ({
		min: o,
		max: s,
		step: c
	}), [
		o,
		s,
		c
	]), [R, z] = Y(e, l(n ?? o, L), r), B = l(R, L), H = t(B, L), [U, W] = E(null), G = J(W, v), K = T(null), q = T(null), [ie, X] = E({
		width: 37,
		height: 24
	}), { ref: oe, surface: se, element: Z } = re({
		radius: "capsule",
		material: m,
		tint: null,
		appearance: g,
		specular: _,
		body: !1,
		lensHeight: P ? Math.ceil(ie.height * (1 + 2 * P.slider.growY)) : void 0,
		overhang: P ? Math.ceil(ie.width * P.slider.growX + ie.width * (.5 + P.slider.growX) * P.slider.deform.widest + P.slider.deform.maxOffset) : void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), ce = w(() => P?.createSliderMachine({ reducedMotion: te }), [P]), le = T(null), ue = T(null), Q = T(0), he = T(B);
	F(() => {
		he.current = B;
	}, [he, B]);
	let ge = T({
		face: NaN,
		position: null,
		pull: 0
	}), _e = T(0), ve = ae(se, "thumb", (e, n, r) => {
		if (!ce || !P) return {
			shapes: [],
			moving: !1
		};
		let i = _e.current, a = t(he.current, L) * i, o = ce.advance(n, e, a, Q.current), s = i > 0 && (ce.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / i)) : null;
		if (U && ge.current.position !== s && (ge.current.position = s, s === null ? U.style.removeProperty("--_lg-position") : U.style.setProperty("--_lg-position", String(s))), U && ge.current.pull !== o.pull) {
			ge.current.pull = o.pull, U.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / P.slider.pullLimit;
			U.style.setProperty("--_lg-thickness", String(1 - e * P.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		q.current && c !== ge.current.face && (ge.current.face = c, q.current.style.opacity = String(c)), (r.size.height !== ie.height || r.size.width !== ie.width) && X(r.size);
		let l = P.thumbShapes(r.size, o, !1, "slider");
		return de(q.current, r.size, l), {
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
		he.current = e, z(e);
	}, be = (e) => {
		e.waiting = !1, Z?.focus({
			preventScroll: !0,
			focusVisible: !1
		}), ce?.press(performance.now(), e.width < 0);
	}, xe = (e, t = !1) => {
		if (d || !U || !K.current || !Z || ue.current) return !1;
		let n = fe(K.current, U);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(U).direction === "rtl", a = fe(q.current ?? Z, U), o = Math.abs(e - a.x - a.width / 2) <= Math.max(22, a.width / 2), s = r ? n.x + n.width - e : e - n.x, c = {
			x: e,
			fraction: o ? ge.current.position ?? H : s / n.width,
			width: r ? -n.width : n.width,
			waiting: t && !o
		};
		return ue.current = c, c.waiting ? !0 : (be(c), o || ye(i(c.fraction, 1, L)), ve(), !0);
	}, Se = (e) => {
		let t = ue.current;
		if (!t || d) return;
		t.waiting && be(t);
		let n = t.fraction + (e - t.x) / t.width;
		Q.current = (n - Math.max(0, Math.min(1, n))) * Math.abs(t.width), ye(i(n, 1, L)), ve();
	}, Ce = (e) => {
		let t = ue.current;
		t && (le.current = null, ue.current = null, Q.current = 0, t.waiting && e && (be(t), ye(i(t.fraction, 1, L))), t.waiting || ce?.release(performance.now()), e && a?.(he.current), ve());
	};
	F(() => {
		d && Ce(!1);
	}, [d]);
	let we = me(N, U, {
		sideways: !0,
		down: (e) => xe(e.x, !0),
		move: (e) => Se(e.x),
		up: Ce
	}, !d), Te = (e) => {
		if (d || e.defaultPrevented) return;
		let t = U ? getComputedStyle(U).direction === "rtl" : !1, n = c > 0 ? c : (s - o) / 100, r = Math.max(n, (s - o) / 10), i;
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
				i = o;
				break;
			case "End":
				i = s;
				break;
			default: return;
		}
		e.preventDefault();
		let u = l(i, L);
		ye(u), a?.(u);
	};
	return /* @__PURE__ */ k("div", {
		...ee,
		ref: G,
		style: {
			...y,
			"--lg-slider-fraction": H,
			...h ? { "--lg-slider-fill": h } : {}
		},
		"data-lg-slider": "",
		"data-disabled": d || void 0,
		onPointerDown: (e) => {
			C?.(e), !(e.defaultPrevented || e.button !== 0 || le.current !== null || !U) && (we && e.pointerType === "touch" || xe(pe(e, U).x) && (le.current = e.pointerId, I(U, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			D?.(e), e.pointerId === le.current && U && Se(pe(e, U).x);
		},
		onPointerUp: (e) => {
			A?.(e), e.pointerId === le.current && Ce(!0);
		},
		onPointerCancel: (e) => {
			j?.(e), e.pointerId === le.current && Ce(!1);
		},
		onLostPointerCapture: (e) => {
			M?.(e), e.pointerId === le.current && Ce(!1);
		},
		children: [
			/* @__PURE__ */ O("div", {
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ O("div", { "data-lg-slider-fill": "" })
			}),
			u && c > 0 && (s - o) / c <= 40 && /* @__PURE__ */ O("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((s - o) / c) + 1 }, (e, t) => /* @__PURE__ */ O("span", {}, t))
			}),
			/* @__PURE__ */ O("div", {
				ref: K,
				"data-lg-slider-rail": "",
				children: /* @__PURE__ */ O("div", {
					ref: oe,
					role: "slider",
					tabIndex: d ? -1 : 0,
					"aria-valuemin": o,
					"aria-valuemax": s,
					"aria-valuenow": B,
					"aria-valuetext": p?.(B),
					"aria-orientation": "horizontal",
					"aria-disabled": d || void 0,
					"aria-label": b,
					"aria-labelledby": x,
					"aria-describedby": S,
					"data-lg-slider-thumb": "",
					onKeyDown: Te,
					children: /* @__PURE__ */ O("span", {
						ref: q,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})
			}),
			f !== void 0 && /* @__PURE__ */ O("input", {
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
var $n = "[data-lg-toolbar-item]", er = {
	shapes: [],
	moving: !1
}, tr = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function nr(e) {
	return [...e.querySelectorAll(tr)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
}
function rr(e, t, n) {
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
function ir(e, t) {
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
function ar({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: f, onBlur: p, ...m }) {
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
	}), v = J(h, s), y = o === "vertical", b = T(null), x = ae(g, "clusters", (e, t, n) => {
		let i = b.current;
		return i ? {
			shapes: rr(n.element, i, y).map((e) => ({
				role: "body",
				rect: e,
				radii: ir(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : er;
	}, "layout");
	F(() => {
		if (!_) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => x()) : null, t = () => {
			let t = nr(_);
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
	let [S, C] = E(null), [w, D] = E(null), A = (e) => {
		if (!(e instanceof Element) || !_) return null;
		let t = e.closest($n);
		return t && _.contains(t) && !t.matches(":disabled") ? t : null;
	}, j = (e) => {
		if (e.defaultPrevented || !_) return;
		let t = [..._.querySelectorAll($n)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(_).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ O("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...m,
		ref: v,
		onKeyDown: Q(j, l),
		onPointerOver: Q((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && C(A(e.target));
		}, u),
		onPointerLeave: Q(() => C(null), d),
		onFocus: Q((e) => {
			let t = A(e.target);
			D(t && t.matches(":focus-visible") ? t : null);
		}, f),
		onBlur: Q(() => D(null), p),
		children: /* @__PURE__ */ k(ee, {
			value: g,
			children: [/* @__PURE__ */ O(Un, { target: S ?? w }), c]
		})
	});
}
function or({ type: e = "button", ...t }) {
	return /* @__PURE__ */ O(we, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function sr(e) {
	return /* @__PURE__ */ O("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function cr({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ O("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
//#endregion
//#region vendor/moerat/src/react/tabbar-fold.ts
var lr = {
	progress: .002,
	speed: .03
}, ur = 250, dr = (e, t, n) => e + (t - e) * n;
function fr(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = dr(0, i.x, a), l = dr(0, t.width - i.width, a), u = dr(o.x, i.x + s, a), d = dr(1, (i.width - 2 * s) / o.width, a);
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
function pr(e, t) {
	let n = e.getBoundingClientRect().left, r = e.style.width;
	e.style.width = `${t}px`;
	let i = e.getBoundingClientRect();
	return e.style.width = r, {
		x: i.left - n,
		width: i.width
	};
}
function mr(e, t, n) {
	let r = String(Math.min(1, Math.max(0, 1 - 2 * n))), i = window.devicePixelRatio || 1, a = (e) => Math.round(e * i) / i;
	for (let { icon: i, label: o, centre: s, drop: c, active: l } of e) {
		let e = a((t.x + t.width / 2 - s) * n);
		i && (i.style.transform = l ? `translate(${e}px,${a(c * n)}px)` : `translate(${e}px,0px) scale(${1 - .3 * n})`, l || (i.style.opacity = r)), o && (o.style.transform = `translate(${e}px,0px)`, o.style.opacity = r);
	}
}
function hr(e) {
	for (let { icon: t, label: n } of e) for (let e of [t, n]) e && (e.style.transform = e.style.opacity = e.style.willChange = "");
}
var gr = (e) => !!e && !e.error && !te();
function _r(e, t, i, a) {
	let s = V(), l = ne(), [u, d] = E(t), f = T(null), p = T(n(Number(t))), m = T([]), h = T([]), g = u !== t && !!l && gr(s);
	return F(() => {
		let n = e.current, l = p.current, u = Number(t);
		if (!g || !n || !s) {
			f.current = null, h.current = [], hr(m.current), m.current = [], c(l, u), d(t);
			return;
		}
		d(null);
		let _ = pr(n, a), v = [...n.querySelectorAll("[data-lg-tab]")], y = Math.max(0, v.findIndex((e) => e.dataset.value === i)), b = m.current = v.map((e, t) => ({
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
		}), mr(b, _, x[0].progress), o(l, u, t ? {
			dampingRatio: .9,
			response: .38
		} : {
			dampingRatio: .82,
			response: .42
		});
		let S = !1;
		f.current = (e, i, a, o, f) => {
			r(l, f), Math.abs(l.value - u) < lr.progress && Math.abs(l.velocity) < lr.speed && c(l, u), x.at(-1).progress !== l.value && x.push({
				frame: s.frameOf(n).next,
				at: o,
				progress: l.value
			});
			let p = l.active || x.length > 1;
			return !p && !S && (S = !0, d(t)), {
				shapes: fr(e, i, a, y, _, l.value),
				moving: p
			};
		}, s.requestFrame();
		let C = requestAnimationFrame(function e(t) {
			let { shown: r } = s.frameOf(n), i = !1;
			for (; x[1] && (x[1].frame <= r || t - x[1].at > ur);) x.shift(), i = !0;
			i && mr(b, _, x[0].progress), C = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(C);
	}, [
		g,
		t,
		s,
		e,
		a
	]), {
		folding: g,
		fold: f
	};
}
//#endregion
//#region vendor/moerat/src/react/tabbar.tsx
var vr = 58;
function yr({ material: e = "regular", minimized: t, defaultMinimized: n = !1, onMinimizedChange: r, minimizeOnScroll: i = !1, scrollTarget: a, value: o, defaultValue: s = null, onValueChange: c, children: l, onClick: u, ...d }) {
	let f = T(null), m = J(f, d.ref), [h, g] = Y(o, s, (e) => {
		e !== null && c?.(e);
	}), [v, y] = Y(t, n, r);
	b(() => {
		if (!i) return;
		let e = a ?? window, t = () => Math.max(0, a?.scrollTop ?? window.scrollY), n = t(), r = () => {
			let e = t();
			e > 0 && Math.abs(e - n) < 12 || (y(e > n && e > 12), n = e);
		};
		return e.addEventListener("scroll", r, { passive: !0 }), () => e.removeEventListener("scroll", r);
	}, [
		i,
		a,
		y
	]);
	let x = p.toArray(l), S = x.filter((e) => _(e)), C = S.find((e) => e.props.value === h && !e.props.disabled) ?? S.find((e) => !e.props.disabled), w = v && !!C, { folding: D, fold: k } = _r(f, w, C?.props.value, vr), A = w && !D, [j, M] = E(w);
	return F(() => {
		if (w) {
			M(!0);
			return;
		}
		if (!j) return;
		let e = f.current?.getAnimations?.().find((e) => "transitionProperty" in e && e.transitionProperty === "width");
		if (!e) {
			M(w);
			return;
		}
		let t = !0, n = () => {
			t && M(w);
		};
		return e.finished.then(n, n), () => {
			t = !1;
		};
	}, [w, j]), /* @__PURE__ */ O(Yn, {
		...d,
		ref: m,
		material: e,
		value: w ? C.props.value : h,
		onValueChange: w ? void 0 : g,
		"data-minimizable": i || t !== void 0 || n || void 0,
		"data-minimized": A || void 0,
		"data-expanding": !w && j && !D || void 0,
		onClick: (e) => {
			u?.(e), w && !d.disabled && !e.defaultPrevented && y(!1);
		},
		labelsInGlass: !w && !D && !j && (d.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": x.length,
			...d.style,
			...A ? { width: vr } : {}
		},
		fold: k,
		suspendLens: D || w,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: A ? [C] : x
	});
}
function br({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ k(Xn, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ O("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ O("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
//#endregion
//#region vendor/moerat/src/react/select.tsx
var xr = h(null), Sr = (e) => {
	let t = y(xr);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function Cr({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: d, form: f, children: p }) {
	let [m, h] = Y(e, t, (e) => {
		e !== null && n?.(e);
	}), g = w(() => m === null ? null : wr(p, m) ?? { label: m }, [p, m]), _ = w(() => ({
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
	return /* @__PURE__ */ O(qt, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: s ? !1 : i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ k(xr, {
			value: _,
			children: [p, u !== void 0 && /* @__PURE__ */ O("input", {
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
function wr(e, t) {
	let n;
	return p.forEach(e, (e) => {
		if (n !== void 0 || !_(e)) return;
		let r = e.props;
		n = e.type === Dr && r.value === t ? {
			label: r.children ?? r.textValue ?? t,
			icon: r.icon
		} : wr(r.children, t);
	}), n;
}
function Tr({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = Kt("GlassSelectTrigger"), f = Sr("GlassSelectTrigger"), p = J(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ k("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ O("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ k(D, { children: [y !== void 0 && /* @__PURE__ */ O("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ O("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ O("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ O("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ k(Ce, {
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
		children: [x, d.faceHost && A(x, d.faceHost)]
	});
}
function Er({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ O(fn, {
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
function Dr({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = Kt("GlassSelectOption"), d = Te(t, "row"), f = Sr("GlassSelectOption"), p = T(null), m = J(p, c), h = f.value === e;
	return /* @__PURE__ */ k("div", {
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
			r !== void 0 && /* @__PURE__ */ O("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ k("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ O("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ O("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ O("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: h && /* @__PURE__ */ O("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var Or = h(void 0);
function kr(e) {
	let t = x();
	return /* @__PURE__ */ O(Or, {
		value: t,
		children: /* @__PURE__ */ O("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function Ar(e) {
	return /* @__PURE__ */ O("div", {
		id: y(Or),
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var jr = vn, Mr = (e) => e * e * (3 - 2 * e), Nr = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), Pr = (e) => Math.max(0, Math.min(1, e)), Fr = (e) => (e % 360 + 360) % 360;
function Ir(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * Mr(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var Lr = /^#?([\da-f]{6})$/i;
function Rr(e) {
	let t = Lr.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + Nr(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function zr({ h: e, s: t, v: n }) {
	return `#${Ir(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
var Br = 16, Vr = /* @__PURE__ */ new Map();
function Hr(e) {
	let t = Vr.get(e);
	if (t) return t;
	if (Vr.size >= Br) {
		let e = Vr.entries().next().value;
		e && (Vr.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return t = new Promise((t, n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d");
		if (!i) return n(/* @__PURE__ */ Error("Canvas 2D is unavailable."));
		let a = i.createImageData(e, e), o = e / 2, s = 1, c = () => (s = s * 16807 % 2147483647, s / 2147483647 - .5);
		for (let t = 0; t < e; t += 1) for (let n = 0; n < e; n += 1) {
			let r = n + .5 - o, i = t + .5 - o, s = Math.hypot(r, i), l = Pr(o - s + .5);
			if (!l) continue;
			let [u, d, f] = Ir(Fr(Math.atan2(i, r) * 180 / Math.PI), Math.min(1, s / o), 1), p = (t * e + n) * 4;
			a.data[p] = u * 255 + c(), a.data[p + 1] = d * 255 + c(), a.data[p + 2] = f * 255 + c(), a.data[p + 3] = l * 255;
		}
		i.putImageData(a, 0, 0), r.toBlob((e) => e ? t(URL.createObjectURL(e)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	}), t.catch(() => Vr.delete(e)), Vr.set(e, t), t;
}
var Ur = 14, Wr = 60, Gr = 12, Kr = 1.1, qr = {
	dampingRatio: .62,
	response: .3
}, Jr = {
	dampingRatio: 1,
	response: .22
};
function Yr({ value: e, defaultValue: t = "#007aff", onValueChange: i, onValueCommit: a, size: s = 240, name: l, disabled: d = !1, appearance: f, specular: p, "aria-label": m = "Color", style: h, ref: g, ..._ }) {
	let v = ne(), [y, x] = E(() => Rr(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), S = zr(y), [C, D] = E(e);
	if (e !== C) {
		D(e);
		let t = e === void 0 ? void 0 : Rr(e);
		t && zr(t) !== S && x({
			h: t.s && t.v ? t.h : y.h,
			s: t.v ? t.s : y.s,
			v: t.v
		});
	}
	let A = T(y);
	F(() => {
		A.current = y;
	}, [y]);
	let [j, M] = E(null), [ee, N] = E(), { ref: P, surface: L } = re({
		body: !1,
		material: "clear",
		appearance: f,
		specular: p,
		lensHeight: Wr * Kr,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), R = J(T(null), P);
	b(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return Hr(Math.round(s * t)).then((t) => e && N(t), () => void 0), () => {
			e = !1;
		};
	}, [s]);
	let z = T(n()), B = T(n()), V = T(null), H = j === null ? 0 : j === "touch" ? Kr : 1, U = T(null), W = T(null), G = ae(L, "lens", (e, t) => {
		let n = z.current, i = B.current;
		te() ? (c(n, H), c(i, 0)) : (n.target !== H && o(n, H, H ? qr : Jr), !H && i.target !== 0 && o(i, 0, qr));
		let a = r(n, t), l = r(i, t) || a, u = Math.max(0, n.value), d = Math.min(1, u);
		if (U.current && (U.current.style.opacity = String(1 - Math.min(1, d * 3))), W.current && (W.current.style.opacity = String(Math.min(1, Math.max(0, d * 2 - 1)))), u < .004 || !v) return {
			shapes: [],
			moving: l
		};
		let f = A.current.h * Math.PI / 180, p = s / 2 + Math.cos(f) * A.current.s * (s / 2), m = s / 2 + Math.sin(f) * A.current.s * (s / 2), h = Ur + (Wr - Ur) * u, g = B.current.value * d, _ = Math.cos(f) * g, y = Math.sin(f) * g, b = h + Math.abs(_), x = h + Math.abs(y), S = {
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
			moving: l
		};
	}, "still");
	F(() => {
		d && (V.current = null, M(null));
	}, [d]), F(() => {
		G();
	}, [
		G,
		H,
		y.h,
		y.s
	]);
	let K = (e) => {
		let t = zr(A.current);
		A.current = e, x(e);
		let n = zr(e);
		n !== t && i?.(n);
	}, q = () => a?.(zr(A.current)), ie = (e) => {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - (t.left + t.width / 2), r = e.clientY - (t.top + t.height / 2);
		if (!t.width) return;
		let i = Math.max(0, Math.hypot(n, r) / t.width - .5) * s;
		o(B.current, u(i, Gr), qr), G(), K({
			h: Fr(Math.atan2(r, n) * 180 / Math.PI),
			s: Pr(Math.hypot(n, r) / (t.width / 2)),
			v: 1
		});
	}, Y = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), M(null), q());
	}, X = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = A.current, i = e.key === "ArrowRight" ? {
			h: Fr(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: Fr(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: Pr(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: Pr(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), j === null && M("key"), K(i));
	}, oe = y.h * Math.PI / 180, se = {
		left: `${50 + Math.cos(oe) * y.s * 50}%`,
		top: `${50 + Math.sin(oe) * y.s * 50}%`
	}, Z = w(() => ee ? {
		backgroundImage: `url("${ee}")`,
		backgroundSize: "100% 100%"
	} : {}, [ee]);
	return /* @__PURE__ */ k("div", {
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
			/* @__PURE__ */ O("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: Z
			}),
			/* @__PURE__ */ k("div", {
				ref: R,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: d ? -1 : 0,
				"aria-label": m,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(y.h),
				"aria-valuetext": `${S}, hue ${Math.round(y.h)} degrees, saturation ${Math.round(y.s * 100)} percent`,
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
				onKeyDown: d ? void 0 : X,
				onKeyUp: () => {
					j === "key" && (M(null), q());
				},
				onBlur: () => {
					j === "key" && M(null);
				},
				children: [/* @__PURE__ */ O("span", {
					ref: U,
					"data-lg-color-knob": "",
					style: se,
					"aria-hidden": "true"
				}), /* @__PURE__ */ O("span", {
					ref: W,
					"data-lg-color-point": "",
					style: {
						...se,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			l !== void 0 && /* @__PURE__ */ O("input", {
				type: "hidden",
				name: l,
				value: S,
				disabled: d
			})
		]
	});
}
//#endregion
//#region react/icon-button.tsx
function Xr({ size: e = 40, tintAmount: t, type: n = "button", style: r, ...i }) {
	let a = y(j), o = !y(N) && !i.tint && a?.preset === "ios-dark" && a.appearance === "dark" && !a.adaptive && (i.material ?? a.material) === "regular" && (!a.root || typeof globalThis.CSS?.supports == "function" && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")));
	return /* @__PURE__ */ O($, {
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
			...o && s(t ?? a.tintAmount),
			...r
		}
	});
}
//#endregion
//#region react/live.tsx
function Zr({ items: e, children: t, ...n }) {
	return e ? /* @__PURE__ */ O(Yn, {
		kind: "radio",
		floating: !0,
		defaultValue: e[0]?.value,
		...n,
		children: e.map(({ value: e, label: t }) => /* @__PURE__ */ O(Xn, {
			value: e,
			children: t
		}, e))
	}) : /* @__PURE__ */ O(Yn, {
		...n,
		children: t
	});
}
function Qr({ ref: e, ...t }) {
	let n = V(), r = T(null), i = J(r, e);
	return b(() => {
		if (n && r.current) return n.addSource(r.current);
	}, [n]), /* @__PURE__ */ O("video", {
		...t,
		ref: i
	});
}
//#endregion
export { On as GlassActionSheet, Nn as GlassActionSheetAction, jn as GlassActionSheetDescription, Mn as GlassActionSheetPopup, An as GlassActionSheetTitle, kn as GlassActionSheetTrigger, Ce as GlassButton, ot as GlassCallout, Yr as GlassColorPicker, Vn as GlassComposer, Jt as GlassContextMenu, Qt as GlassContextMenuTrigger, Mt as GlassDialog, zt as GlassDialogAction, Rt as GlassDialogActions, Bt as GlassDialogClose, Lt as GlassDialogDescription, Pt as GlassDialogPopup, It as GlassDialogTitle, Nt as GlassDialogTrigger, je as GlassGroup, Un as GlassHighlight, Xr as GlassIconButton, qt as GlassMenu, gn as GlassMenuActions, _n as GlassMenuHeading, hn as GlassMenuItem, dn as GlassMenuPopup, vn as GlassMenuSeparator, yn as GlassMenuSubmenu, xn as GlassMenuSubmenuPopup, bn as GlassMenuSubmenuTrigger, Yt as GlassMenuTrigger, Ne as GlassMorph, Hn as GlassNotice, Fe as GlassPageControl, Sn as GlassPopover, wn as GlassPopoverClose, En as GlassPopoverPopup, Tn as GlassPopoverTitle, Cn as GlassPopoverTrigger, xe as GlassScene, Bn as GlassSearchField, Zr as GlassSegmented, Xn as GlassSegmentedItem, Cr as GlassSelect, kr as GlassSelectGroup, Ar as GlassSelectLabel, Dr as GlassSelectOption, Er as GlassSelectPopup, jr as GlassSelectSeparator, Tr as GlassSelectTrigger, Qn as GlassSlider, $ as GlassSurface, Zn as GlassSwitch, br as GlassTab, yr as GlassTabBar, ar as GlassToolbar, or as GlassToolbarButton, sr as GlassToolbarSeparator, cr as GlassToolbarSpacer, Qr as GlassVideo, e as preloadGlass, ye as preloadGlassEngine, V as useGlassScene, re as useGlassSurface, H as useGlassSurfaceContext, U as useGlassTelemetry, q as useGlassTone, B as useHasGlassScene };
