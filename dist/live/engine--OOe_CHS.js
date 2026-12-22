import { C as e, D as t, S as n, T as r, _ as i, b as a, c as o, d as s, f as c, g as l, h as u, m as d, n as f, p, s as m, t as h, u as g, v as _, w as v, x as y, y as b } from "./rubber-band-DZPhxvKV.js";
import { n as x, t as S } from "./stacking-CzR2aiTz.js";
import { a as C, n as w, o as T, t as E } from "./segment-density-BzVzsIKi.js";
import { n as D, t as ee } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/core/adapt.ts
var O = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function k(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var A = {
	light: [.34, .48],
	dark: [.46, .63]
}, te = .35, ne = .25, re = 1.5, j = .5, ie = .29, ae = .55, oe = .06, se = 1, M = 88;
function ce(e) {
	return {
		target: null,
		heard: null,
		shown: null,
		tone: e,
		mix: +(e === "dark"),
		labels: +(e === "dark"),
		pending: null,
		pendingFor: 0
	};
}
function le(e, t, n) {
	return n ? !1 : Math.min(e, t) <= M;
}
function ue(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function de(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? fe(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return fe(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = e.automatic ? [.36, .52] : e.toolbar && e.appearance === "light" ? [.06, .16] : A[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function fe(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function pe(e, t, n, r) {
	if (!n || de(e, r, t) !== de(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = be(n), t = be(r);
		return Math.abs(t.dim - e.dim) >= oe || Math.abs(t.frost - e.frost) >= se;
	}
	return O.some((e) => Math.abs(r[e] - n[e]) > me);
}
var me = .03, he = .45;
function ge(e, t, n) {
	let r = t.kind === "clear" ? he : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of O) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function _e(e, t, n) {
	return pe(t, e.tone, e.target, n) ? {
		state: {
			...e,
			target: n
		},
		changed: !0
	} : {
		state: e,
		changed: !1
	};
}
function ve(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of O) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of O) n[e] /= t;
	return n;
}
var ye = (e) => F(.1, .4, e.detail);
function be(e) {
	let t = ye(e);
	return {
		dim: te * F(.3, .75, Math.max(e.luma, 2 * e.bright)) + ne * t * F(.03, .2, e.bright),
		frost: 3 * t
	};
}
function xe(e, t, n, i) {
	let a = Math.max(0, Math.min(n, .1)), o = e.target, s = e.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (t.kind === "clear" ? ae : ie)), n = s, r = { ...n };
		for (let t of O) r[t] = n[t] + (o[t] - n[t]) * e;
		O.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = de(t, o ?? s, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + a, !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, c = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = a / r, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = e.mix;
	i || !t.flips || !e.shown ? g = p : g !== p && (g = h(g, p), g !== p && (c = !0));
	let _ = +(u === "dark"), v = e.labels;
	return i || !e.shown ? v = _ : v !== _ && (v = h(v, _), v !== _ && (c = !0)), s === e.shown && u === e.tone && g === e.mix && v === e.labels && d === e.pending && f === e.pendingFor ? {
		state: e,
		moving: c
	} : {
		state: {
			...e,
			target: o,
			shown: s,
			tone: u,
			mix: g,
			labels: v,
			pending: d,
			pendingFor: f
		},
		moving: c
	};
}
function Se(e, t, n) {
	if (n <= 0) return e;
	if (n >= 1) return t;
	let r = n * n * (3 - 2 * n), i = (e, t) => e + (t - e) * r, a = e.shadow && t.shadow ? {
		x: i(e.shadow.x, t.shadow.x),
		y: i(e.shadow.y, t.shadow.y),
		blur: i(e.shadow.blur, t.shadow.blur),
		spread: i(e.shadow.spread, t.shadow.spread),
		color: [
			0,
			0,
			0,
			i(e.shadow.color[3], t.shadow.color[3])
		]
	} : r < .5 ? e.shadow : t.shadow;
	return {
		...r < .5 ? e : t,
		frost: i(e.frost, t.frost),
		bezel: i(e.bezel, t.bezel),
		pull: i(e.pull, t.pull),
		falloff: i(e.falloff, t.falloff),
		sharp: i(e.sharp, t.sharp),
		rimSharp: i(e.rimSharp, t.rimSharp),
		lift: i(e.lift, t.lift),
		gain: i(e.gain, t.gain),
		curve: i(e.curve, t.curve),
		saturation: i(e.saturation, t.saturation),
		shine: i(e.shine, t.shine),
		sheen: i(e.sheen, t.sheen),
		hairline: i(e.hairline, t.hairline),
		hairlineCap: i(e.hairlineCap, t.hairlineCap),
		dim: i(e.dim, t.dim),
		shadow: a
	};
}
function Ce(e, t, n, r = +(n === "dark"), i = !1) {
	if (!t) return e;
	let a = ye(t);
	if (e.kind === "clear") {
		let n = be(t), i = Math.max(e.frost, P(n.frost)), a = r * r * (3 - 2 * r);
		return N({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	if (i && n === "light") {
		let n = .135 * (1 - F(.2, .94, t.luma));
		return N({
			...e,
			dim: n
		});
	}
	let o = Math.round(a * 12) / 64, s = o === 0 ? e : {
		...e,
		lift: e.lift * (1 - o) + (1 - r) * o,
		gain: e.gain * (1 - o),
		curve: e.curve * (1 - o),
		saturation: e.saturation * (1 - o)
	}, c = s.shadow;
	if (!c) return N(s);
	let l = t.luma * (1 - a) * (1 - F(.1, .4, t.contrast)), u = (1 + re * a) * (1 - j * F(.6, .95, l));
	return N({
		...s,
		shadow: {
			...c,
			color: [
				0,
				0,
				0,
				Math.min(1, c.color[3] * u)
			]
		}
	});
}
function N(e) {
	let t = (e, t) => Math.round(e / t) * t, n = e.shadow;
	return {
		...e,
		dim: t(e.dim, 1 / 128),
		shadow: n ? {
			...n,
			color: [
				0,
				0,
				0,
				t(n.color[3], 1 / 128)
			]
		} : null
	};
}
function P(e) {
	return Math.round(e / 1.5) * 1.5;
}
function F(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var I = (e) => Math.min(1, Math.max(0, e)), L = (e, t, n) => e + (t - e) * n;
function we(e) {
	return I((e - 64) / 96);
}
var Te = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, Ee = {
	light: {
		shine: .165,
		sheen: .099,
		hairline: .34,
		hairlineCap: .3
	},
	dark: {
		shine: .22,
		sheen: .0825,
		hairline: .34,
		hairlineCap: 0
	}
}, De = {
	light: {
		frost: 10,
		lift: 128 / 255,
		gain: .55,
		curve: .06,
		saturation: 1.08
	},
	dark: {
		frost: 10,
		lift: 20 / 255,
		gain: .86,
		curve: .42,
		saturation: 1.28
	}
};
function Oe(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), s = e.floating ? 1 : we(a), c = Ee[n], l = I(e.shadowLift ?? 0), u = e.floating ? Ae(i) : l > 0 ? ke(R(s), Ae(i), l) : R(s), d = e.preset?.startsWith("ios-");
	if (t === "clear") {
		let i = d && e.clearStyle === "system";
		return {
			kind: t,
			appearance: n,
			frost: e.floating ? 3 : 0,
			...Te,
			sharp: 0,
			rimSharp: 0,
			lift: i ? 32 / 255 : 0,
			gain: i ? 1.035 : 1,
			curve: i ? .16 : 0,
			saturation: 1,
			...c,
			tint: r,
			dim: 0,
			shadow: u
		};
	}
	let f = g(e.tintAmount), p = d ? o(i, f, a) : De[n], h = d ? 0 : f - .5, _ = 1 - (i ? .3 : .5) * h;
	return {
		kind: t,
		appearance: n,
		frost: p.frost * (1 + .8 * h),
		...Te,
		dispersion: 0,
		sharp: d ? m(f) : 0,
		rimSharp: 0,
		lift: i ? p.lift : I(p.lift * (1 + .5 * h)),
		gain: p.gain * _,
		curve: p.curve * _,
		saturation: p.saturation * (1 - .4 * h),
		...c,
		shine: d ? .17 : i ? .275 : .198,
		sheen: d ? .048 : c.sheen,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: u
	};
}
function R(e) {
	let t = L(2.2, 12, e);
	return {
		x: 0,
		y: L(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			L(.012, .06, e)
		]
	};
}
function ke(e, t, n) {
	return {
		x: L(e.x, t.x, n),
		y: L(e.y, t.y, n),
		blur: L(e.blur, t.blur, n),
		spread: L(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			L(e.color[3], t.color[3], n)
		]
	};
}
function Ae(e) {
	return {
		x: 0,
		y: 8,
		blur: 48,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .18 : .12
		]
	};
}
function je(e, t = 0) {
	let n = 2, r = e.shadow;
	if (r && r.color[3] > 0) {
		let e = r.blur / 2;
		n = Math.max(n, 2.5 * e + Math.max(Math.abs(r.x), Math.abs(r.y)) + Math.max(0, r.spread));
	}
	if (t > 0) {
		let e = Math.min(1.5, Math.max(.25, t / 2 / 42));
		n = Math.max(n, 2.5 * 9 * e + 6 * e);
	}
	return Math.ceil(n);
}
//#endregion
//#region vendor/moerat/src/core/geometry.ts
var z = (e, t, n) => Math.min(n, Math.max(t, e)), Me = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function Ne(e, t, n = t, r = {
	x: e.x + e.width / 2,
	y: e.y + e.height / 2
}) {
	return {
		x: r.x + (e.x - r.x) * t,
		y: r.y + (e.y - r.y) * n,
		width: e.width * t,
		height: e.height * n
	};
}
var Pe = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Fe = (e) => [
	e,
	e,
	e,
	e
], Ie = (e) => Fe(Math.max(0, Math.min(e.width, e.height) / 2));
function Le(e, t) {
	let n = Math.max(0, e[0]), r = Math.max(0, e[1]), i = Math.max(0, e[2]), a = Math.max(0, e[3]), o = [
		n + r,
		r + i,
		i + a,
		a + n
	], s = [
		t.width,
		t.height,
		t.width,
		t.height
	], c = 1;
	for (let e = 0; e < 4; e += 1) {
		let t = o[e] ?? 0, n = s[e] ?? 0;
		t > n && (c = Math.min(c, t > 0 ? n / t : 0));
	}
	return c < 1 ? [
		n * c,
		r * c,
		i * c,
		a * c
	] : [
		n,
		r,
		i,
		a
	];
}
var Re = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function ze(e, t) {
	return e === "capsule" ? Ie(t) : Le(typeof e == "number" ? Fe(e) : e, t);
}
function Be(e, t, n, r) {
	let i = e.x, a = e.y, o = t.width - e.x - e.width, s = t.height - e.y - e.height, c = (e, t, n) => Math.max(0, e - Math.max(t, n, 0)), l = [
		c(n[0], a, i),
		c(n[1], a, o),
		c(n[2], s, o),
		c(n[3], s, i)
	], u = l.map((e, t) => Math.max(e, r[t] ?? 0)), d = (e, t, n) => {
		let i = u[e] ?? 0, a = u[t] ?? 0;
		if (i + a <= n) return;
		let o = (l[e] ?? 0) >= i && i > (r[e] ?? 0), s = (l[t] ?? 0) >= a && a > (r[t] ?? 0);
		if (o && !s) u[t] = Math.max(0, n - Math.min(i, n));
		else if (s && !o) u[e] = Math.max(0, n - Math.min(a, n));
		else {
			let r = n / (i + a);
			u[e] = i * r, u[t] = a * r;
		}
		u[e] = Math.min(u[e] ?? 0, n), u[t] = Math.min(u[t] ?? 0, n);
	};
	return d(0, 3, e.height), d(1, 2, e.height), d(0, 1, e.width), d(3, 2, e.width), [
		u[0] ?? 0,
		u[1] ?? 0,
		u[2] ?? 0,
		u[3] ?? 0
	];
}
function Ve(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = [], a = /* @__PURE__ */ new WeakMap(), o = new AbortController(), s = {
		capture: !0,
		passive: !0,
		signal: o.signal
	}, c = -Infinity, l = -Infinity, u = !1, d = 0, f = (e) => !e.closest("[data-lg-ignore]") && (e.hasAttribute("data-lg-surface") || e.querySelector("[data-lg-surface]") !== null), p = (e, r) => {
		if (!(e instanceof Element) || !f(e)) return;
		let i = n.get(e);
		i || (i = /* @__PURE__ */ new Set(), n.set(e, i)), i.add(r), t();
	}, m = (e, r) => {
		if (!(e instanceof Element)) return;
		let i = n.get(e);
		i && (i.delete(r), i.size === 0 && n.delete(e), t());
	}, h = (e) => {
		r.delete(e) && t();
	}, g = () => {
		if (n.size > 0) for (let e of n.keys()) e.isConnected || n.delete(e);
		if (r.size > 0) for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			(e.playState !== "running" || !t?.isConnected) && r.delete(e);
		}
		return n.size > 0 || r.size > 0;
	}, _ = () => {
		if (c = performance.now(), u = !1, i = [], typeof e.getAnimations != "function") return r.clear(), !1;
		let t = !1;
		for (let n of e.getAnimations()) {
			if (n.playState !== "running" || ("animationName" in n || "transitionProperty" in n || i.push(n), r.has(n))) continue;
			let e = a.get(n);
			if (e === void 0) {
				let t = n.effect instanceof KeyframeEffect ? n.effect.target : null;
				if (e = t !== null && f(t), a.set(n, e), e) {
					let e = () => h(n);
					n.addEventListener("finish", e, { signal: o.signal }), n.addEventListener("cancel", e, { signal: o.signal }), n.addEventListener("remove", e, { signal: o.signal });
				}
			}
			e && (r.add(n), t = !0);
		}
		for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			(e.playState !== "running" || !t?.isConnected) && r.delete(e);
		}
		return t;
	}, v = (e) => {
		let t = e && !u ? 250 : 16;
		return (u || performance.now() - c >= t) && _(), g();
	};
	e.addEventListener("transitionrun", (e) => p(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitionend", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitioncancel", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("animationstart", (e) => p(e.target, `a:${e.animationName}`), s), e.addEventListener("animationend", (e) => m(e.target, `a:${e.animationName}`), s), e.addEventListener("animationcancel", (e) => m(e.target, `a:${e.animationName}`), s);
	let y = () => {
		u = !0, l = performance.now(), !d && (d = requestAnimationFrame(() => {
			d = 0, (u || c <= l) && _() && t();
		}));
	};
	for (let t of [
		"pointerdown",
		"pointerup",
		"click",
		"keydown"
	]) e.addEventListener(t, y, s);
	return {
		get active() {
			return v(!1);
		},
		peek() {
			return g();
		},
		check: v,
		hint() {
			u = !0;
		},
		scriptedAnimations() {
			if (u || performance.now() - c >= 16) _();
			else if (i.length > 0) {
				let e = 0;
				for (let t = 0; t < i.length; t += 1) {
					let n = i[t];
					n.playState === "running" && (e !== t && (i[e] = n), e += 1);
				}
				i.length = e;
			}
			return i;
		},
		destroy() {
			o.abort(), cancelAnimationFrame(d), d = 0, n.clear(), r.clear(), i = [];
		}
	};
}
function He(e = document.body) {
	let t = document.createElement("div");
	t.className = i, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", "");
	let n = document.createElement("div");
	n.className = b;
	let r = document.createElement("div");
	r.style.height = "400px", n.append(r), t.append(n), e.append(t);
	let a = document.createElement("span");
	a.className = _;
	let o = !0, s = -Infinity, c = !1;
	return {
		pace(e) {
			e - s < 250 || (s = e, n.scrollTo({
				top: o ? 200 : 0,
				behavior: "smooth"
			}), o = !o);
		},
		start() {
			c || (c = !0, t.append(a));
		},
		rest() {
			c = !1, s = -Infinity, a.remove();
		},
		remove() {
			a.remove(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/render/rect.ts
var Ue = [
	0,
	0,
	0,
	0
];
function We(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function Ge(e, t) {
	return We(e) ? t : We(t) ? e : [
		Math.min(e[0], t[0]),
		Math.min(e[1], t[1]),
		Math.max(e[2], t[2]),
		Math.max(e[3], t[3])
	];
}
function Ke(e, t, n, r) {
	return [
		e,
		t,
		e + n,
		t + r
	];
}
//#endregion
//#region vendor/moerat/src/render/read-bounds.ts
var qe = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function Je(e) {
	let t = Ue;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = Ge(t, Ke(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var Ye = 2.5;
function Xe(e) {
	let t = Math.min(4, Math.max(1, e / Ye));
	return Math.max(t, 2.5 * e / 16);
}
function B(e) {
	return Math.min(16, Math.ceil(2.5 * e / Xe(e)));
}
function Ze(e) {
	if (e <= 0) return 0;
	let t = Xe(e);
	return (B(e) + 2) * t + 2;
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var Qe = {
	frame: "page.frame",
	measure: "page.measure",
	capture: "page.capture",
	captureItems: "page.capture.items",
	gap: "page.gap",
	inFlight: "page.inflight",
	inputSample: "input.sample",
	inputUnique: "input.unique",
	workerPresent: "worker.present",
	workerVideo: "worker.video",
	workerUnderlay: "worker.underlay",
	workerFrost: "worker.frost",
	workerGlass: "worker.glass",
	workerCopy: "worker.copy"
}, V = "liquid-glass", $e = "worker.", et = /* @__PURE__ */ new Set();
function tt(e) {
	let t = e.reportEveryMs ?? 1e3, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = e.enabled, s, c = 0, l = () => o || r.size > 0, u = (e) => {
		let t = l();
		e();
		let n = l();
		if (n !== t) for (let e of i) e(n);
	}, d = (e, t, n) => {
		let r = a.get(e);
		r ? (r.count += t, r.ms += n) : a.set(e, {
			count: t,
			ms: n
		});
	}, f = () => {
		let e = performance.now(), t = {};
		for (let [e, n] of a) t[e] = n;
		a = /* @__PURE__ */ new Map();
		let r = {
			at: e,
			intervalMs: e - c,
			counters: t
		};
		c = e;
		for (let e of n) e(r);
	}, p = () => {
		let e = o && n.size > 0;
		e && s === void 0 ? (a = /* @__PURE__ */ new Map(), c = performance.now(), s = setInterval(f, t)) : !e && s !== void 0 && (clearInterval(s), s = void 0);
	};
	return {
		get enabled() {
			return o;
		},
		tick(e, t = 0) {
			o && d(e, 1, t);
		},
		time(e, t) {
			if (!o) return t();
			let n = performance.now();
			try {
				return t();
			} finally {
				d(e, 1, performance.now() - n);
			}
		},
		mark(e) {
			if (!et.has(e)) {
				et.add(e);
				try {
					performance.mark(e, { detail: { source: V } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith($e) ? t : $e + t, n.count, n.ms);
			}
		},
		subscribeWorker(e) {
			return u(() => r.add(e)), () => u(() => r.delete(e));
		},
		get workerWanted() {
			return l();
		},
		watchWorkerWanted(e) {
			return i.add(e), () => i.delete(e);
		},
		subscribe(e) {
			return n.add(e), p(), () => {
				n.delete(e), p();
			};
		},
		setEnabled(e) {
			e !== o && (u(() => o = e), a = /* @__PURE__ */ new Map(), p());
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/ios/drag-pad.ts
var H = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1,
	slop: 10,
	join: .25
};
function nt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function rt(t, r, i) {
	let a = document.createElement("div");
	a.className = n, a.setAttribute("aria-hidden", "true"), a.setAttribute("data-lg-ignore", "");
	let o = document.createElement("div");
	o.className = e;
	let s = r.sideways === !0;
	o.toggleAttribute("data-sideways", s);
	let c = document.createElement("div");
	c.style.width = `${H.extent}px`, c.style.height = s ? "100%" : `${H.extent}px`, o.append(c), a.append(o), t.append(a);
	let l = H.extent / 2 - H.extent / 2 % H.period, u = new AbortController(), d = {
		passive: !0,
		signal: u.signal
	}, f = 1, p = 0, m = 0, h = null, g = !1, _ = 0, v = {
		x: 0,
		y: 0,
		along: 0,
		scale: 1
	}, y = !1, b = null, x = (e) => Array.from(e).find((e) => e.identifier === b), S = 0, C = {
		left: 0,
		top: 0
	}, w = null, T = !1, E = () => o.scrollLeft + p, D = () => o.scrollTop + m, ee = () => h ? {
		x: h.x - (E() - h.left) / f,
		y: h.y - (D() - h.top) / f
	} : null, O = () => {
		f = Math.max(1, window.devicePixelRatio || 1), o.style.width = `${t.clientWidth * f}px`, o.style.height = `${t.clientHeight * f}px`, o.style.transform = `scale(${1 / f})`;
	}, k = (e = !1) => {
		if (!e && (_ > 0 || h || g)) return;
		let t = (e) => {
			let t = e - l;
			return t - t % H.period;
		}, n = t(o.scrollLeft), r = s ? 0 : t(o.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: o.scrollLeft,
			top: o.scrollTop
		};
		o.scrollLeft = i.left - n, o.scrollTop = i.top - r, p += i.left - o.scrollLeft, m += i.top - o.scrollTop;
	}, A = () => {
		window.clearTimeout(S), S = window.setTimeout(() => {
			g && (g = !1, w?.(), w = null, h = null, r.rest?.()), k();
		}, H.idleMs);
	}, te = () => {
		let e = ee();
		if (i.telemetry.tick(Qe.inputSample), !e) return;
		let t = {
			left: E(),
			top: D()
		};
		t.left === C.left && t.top === C.top || (C = t, i.telemetry.tick(Qe.inputUnique), g ? r.coast?.(e) : r.move(e));
	}, ne = (e) => {
		window.clearTimeout(S), g = !1, h || k(!0), h = {
			x: e.x,
			y: e.y,
			left: E(),
			top: D()
		}, C = {
			left: h.left,
			top: h.top
		}, w ??= i.addSampler(te), i.wake();
	}, re = (e) => {
		if (T) {
			if (T = !1, r.up(e), e && r.coast) {
				g = !0, A();
				return;
			}
			h = null, w?.(), w = null, nt(o, H.haltFrames), A();
		}
	}, j = (e) => {
		let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
		return {
			x: (e.clientX - n.left) * r,
			y: (e.clientY - n.top) * i
		};
	};
	o.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || T) return;
		let n = j(e);
		if (!r.down(n)) return;
		T = !0;
		let { width: i } = t.getBoundingClientRect();
		v = {
			x: e.clientX,
			y: e.clientY,
			along: n.x,
			scale: t.offsetWidth / (i || 1)
		}, y = !1, b = null, ne(n);
	}, { signal: u.signal });
	let ie = (e, t) => {
		let n = ee();
		if (!s || !T || !h || !n || !e || E() === h.left) return !1;
		let r = v.along + (e.clientX - v.x) * v.scale;
		return h = {
			...h,
			x: h.x + (r - n.x) * t
		}, !0;
	}, ae = (e) => {
		if (_ = e.targetTouches.length, _ === 0) {
			let t = h !== null && E() !== h.left, n = ie(x(e.changedTouches), 1) ? ee() : null;
			n && r.move(n), re(e.type === "touchend" && (t || !y)), A();
		}
	};
	o.addEventListener("touchstart", (e) => {
		_ = e.targetTouches.length, T && (b ??= e.changedTouches[0]?.identifier ?? null), i.wake();
	}, d), o.addEventListener("touchmove", (e) => {
		let t = x(e.targetTouches);
		if (!s || !T || !t || ie(t, H.join)) return;
		let n = Math.abs(t.clientY - v.y);
		n > H.slop && n > Math.abs(t.clientX - v.x) && (y = !0);
	}, d), o.addEventListener("touchend", ae, d), o.addEventListener("touchcancel", ae, d), o.addEventListener("scroll", () => {
		A(), i.wake();
	}, d), o.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: u.signal });
	let oe = typeof ResizeObserver < "u" ? new ResizeObserver(O) : null;
	oe?.observe(t);
	let se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, M = () => {
		se?.removeEventListener?.("change", M), se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, se?.addEventListener?.("change", M), O();
	};
	return se?.addEventListener?.("change", M), O(), k(!0), {
		element: a,
		get active() {
			return T;
		},
		destroy() {
			u.abort(), oe?.disconnect(), se?.removeEventListener?.("change", M), window.clearTimeout(S), w?.(), a.remove();
		}
	};
}
function it(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var at = 4, ot = [.05, .95];
function st(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = v, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (ot[0] ?? 0) || e.intersectionRatio >= (ot[1] ?? 1)) && (n = !1, e());
	}, { threshold: ot });
	return r.observe(t), {
		arm() {
			let e = at / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/pacer.ts
var U = {
	displayHz: 120,
	samplesPerFrame: 2,
	leadMs: 1,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, ct = 1e3 / U.displayHz - 500 / U.displayHz / U.samplesPerFrame - .5, lt = 1e3 / U.displayHz / U.samplesPerFrame;
function ut(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = 0, d = 0, f = -Infinity, p = performance.now(), m = -Infinity, h = !1, g = !1, _ = {
		active: !1,
		pinned: !1,
		frame: 0,
		at: 0,
		hold: 0
	}, v = (e) => {
		!_.active || a || (_.at = e, n?.pace(e), _.frame = requestAnimationFrame(v));
	}, y = () => {
		window.clearTimeout(_.hold), cancelAnimationFrame(_.frame), n?.rest(), _.active = !1;
	}, b = () => {
		!t || a || (window.clearTimeout(_.hold), !_.active && (_.active = !0, n?.start(), n?.pace(performance.now()), _.frame = requestAnimationFrame(v)));
	}, x = () => {
		!_.active || _.pinned || (window.clearTimeout(_.hold), _.hold = window.setTimeout(y, U.holdMs));
	}, S = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), T?.arm(), x();
	}, C = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (h && i - f < ct && i - p < ct) {
				w();
				return;
			}
			if (!h && !g && i - m < ct && i - d <= U.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, U.stepCapFrames / U.displayHz);
		if (c && (n || i - f >= ct) && e.inFlight() < U.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick(Qe.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick(Qe.gap, i - t)), d = i;
		} else c && i - p >= ct ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > U.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + U.leadMs) / lt) * lt - U.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + lt / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = st(() => D.wake()), E = () => {
		document.visibilityState === "visible" ? D.wake() : o && (s && cancelAnimationFrame(s), s = 0, l(), o = !1, y());
	};
	document.addEventListener("visibilitychange", E);
	let D = {
		get running() {
			return o;
		},
		drawNow() {
			a || document.visibilityState === "hidden" || (s && cancelAnimationFrame(s), s = 0, l(), d = performance.now(), g = !0, b(), o = !0, C(void 0, !0));
		},
		wake() {
			a || document.visibilityState === "hidden" || (d = performance.now(), g = !0, b(), !o && (p = performance.now(), h = !1, o = !0, w()));
		},
		pin(e) {
			_.pinned = e, e ? b() : o || x();
		},
		destroy() {
			a = !0, o = !1, s && cancelAnimationFrame(s), s = 0, l(), y(), i?.port1.close(), i?.port2.close(), T?.destroy(), document.removeEventListener("visibilitychange", E);
		}
	};
	return D;
}
//#endregion
//#region vendor/moerat/src/scene/surface.ts
function dt(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function ft(e, t, n) {
	return Le([
		dt(e.borderTopLeftRadius, t, n),
		dt(e.borderTopRightRadius, t, n),
		dt(e.borderBottomRightRadius, t, n),
		dt(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function pt(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var W = /* @__PURE__ */ new WeakMap();
function G(e) {
	let t = W.get(e);
	return t || (t = getComputedStyle(e), W.set(e, t)), t;
}
var mt = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function ht(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * mt(n ?? G(e));
		return t.set(e, r), r;
	}
	let o = [], s = 1;
	for (let n = e; n; n = n.parentElement) {
		let e = t.get(n);
		if (e !== void 0) {
			s = e;
			break;
		}
		o.push(n);
	}
	for (let e = o.length - 1; e >= 0; --e) {
		let r = o[e];
		s *= mt(e === 0 && n ? n : G(r)), t.set(r, s);
	}
	return s;
}
function gt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function _t(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function vt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function yt(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var bt = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function xt(e) {
	for (let t of bt) e.style[t] = "";
}
function St(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function Ct(e, t, n) {
	let r = [], i = e.translate;
	if (i && i !== "none") {
		let [e = "0px", n = "0px", a = "0px"] = i.split(/\s+/), o = (e, t) => e.endsWith("%") ? `${parseFloat(e) / 100 * t}px` : e;
		r.push(`translate3d(${o(e, t.width)}, ${o(n, t.height)}, ${a})`);
	}
	let a = e.rotate;
	if (a && a !== "none") {
		let e = a.split(/\s+/), t = {
			x: "1, 0, 0",
			y: "0, 1, 0",
			z: "0, 0, 1"
		}[e[0] ?? ""];
		e.length === 1 ? r.push(`rotate(${e[0]})`) : t ? r.push(`rotate3d(${t}, ${e[1]})`) : r.push(`rotate3d(${e.join(", ")})`);
	}
	let o = e.scale;
	o && o !== "none" && r.push(`scale3d(${[
		...o.split(/\s+/),
		"1",
		"1"
	].slice(0, 3).join(", ")})`), e.transform && e.transform !== "none" && r.push(e.transform);
	let [s = "0px", c = "0px", l = "0px"] = e.transformOrigin.split(/\s+/), [u, , , d] = n;
	return {
		position: e.position === "fixed" ? "fixed" : "absolute",
		zIndex: e.zIndex,
		transform: r.join(" "),
		transformOrigin: `${parseFloat(s) + d}px ${parseFloat(c) + u}px ${l}`,
		opacity: e.opacity,
		visibility: e.visibility
	};
}
//#endregion
//#region vendor/moerat/src/scene/light.ts
var wt = /* @__PURE__ */ new WeakMap();
function Tt(e, t) {
	let n = wt.get(e);
	if (!n) {
		let t = {}, r = /* @__PURE__ */ new Set(), i = () => r.forEach((e) => e()), a = (e) => {
			e.pointerType === "touch" && e.type === "pointermove" && !e.buttons || (t.pointer = {
				x: e.clientX,
				y: e.clientY
			}, i());
		}, o = () => {
			t.pointer = void 0, i();
		}, s = (e) => {
			e.pointerType === "touch" && o();
		}, c = (e) => {
			e.relatedTarget || o();
		}, l, u = (e) => {
			e.beta === null || e.gamma === null || (l ??= {
				beta: e.beta,
				gamma: e.gamma
			}, l.beta += (e.beta - l.beta) * .02, l.gamma += (e.gamma - l.gamma) * .02, t.tilt = {
				x: e.gamma - l.gamma,
				y: e.beta - l.beta
			}, i());
		}, d = {
			capture: !0,
			passive: !0
		};
		e.addEventListener("pointermove", a, d), e.addEventListener("pointerdown", a, d), e.addEventListener("pointerup", s, d), e.addEventListener("pointercancel", s, d), e.document.addEventListener("mouseout", c, d), e.addEventListener("blur", o);
		let f = typeof e.DeviceOrientationEvent?.requestPermission != "function" && "DeviceOrientationEvent" in e;
		f && e.addEventListener("deviceorientation", u, { passive: !0 }), n = {
			light: t,
			wakes: r,
			dispose() {
				e.removeEventListener("pointermove", a, d), e.removeEventListener("pointerdown", a, d), e.removeEventListener("pointerup", s, d), e.removeEventListener("pointercancel", s, d), e.document.removeEventListener("mouseout", c, d), e.removeEventListener("blur", o), f && e.removeEventListener("deviceorientation", u);
			}
		}, wt.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), wt.delete(e));
		}
	};
}
var Et = -3 * Math.PI / 4;
function Dt(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return Et;
}
function Ot(e, t, n, r = .09) {
	let i = (t - e) % Math.PI;
	return i > Math.PI / 2 && (i -= Math.PI), i < -Math.PI / 2 && (i += Math.PI), Math.abs(i) < .002 ? {
		angle: e + i,
		moving: !1
	} : {
		angle: e + i * (1 - Math.exp(-Math.max(0, n) / r)),
		moving: !0
	};
}
//#endregion
//#region vendor/moerat/src/scene/scene.ts
var kt = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), At = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], jt = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, Mt = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, Nt = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, Pt = {}, Ft = 300, It = 24, Lt = 120, Rt = (e) => !e || e[3] === 0, zt = /var\(|currentcolor|light-dark\(|color-mix\(/i, Bt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Vt = (e, t) => t && !e.matches(Bt), Ht = { matches: !1 }, Ut = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? Ht : Ht, Wt = (e, t, n) => e ? k(T(e, t, n ?? void 0)) : null, Gt = null;
function Kt(e, t) {
	Gt = {
		createRenderClient: e,
		createCapture: t
	};
}
function qt(e = {}) {
	let t = e.root ?? document.body, n = t.ownerDocument;
	y(n);
	let r = ee(), i = tt({ enabled: e.telemetry ?? !1 });
	i.mark("liquid-glass:scene");
	let o = Ut("(prefers-color-scheme: dark)"), s = Ut("(prefers-reduced-motion: reduce)"), c = Ut("(pointer: coarse)"), l = e.appearance ?? "auto", u = e.material ?? "regular", d = e.preset, f = e.tintAmount, p = e.clearStyle, m = e.backdrop, h = e.adaptive ?? !0, g = e.specular ?? !1, _ = (e) => e.options.specular ?? g, v = () => l === "auto" ? o.matches ? "dark" : "light" : l, b = (e) => e.options.appearance ?? v(), O = (e) => e.options.adaptive ?? h, A = (e) => (e.options.material ?? u) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && (d === "ios-auto" || le(e.size.width, e.size.height, e.options.floating)), te = 0, ne = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === te)) return n;
		let r = zt.test(t), i = T(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = k(i), n.frame = te, n;
	}, re = (e) => ({
		kind: e.options.material ?? u,
		appearance: b(e),
		flips: A(e),
		automatic: d === "ios-auto",
		toolbar: e.element.dataset.lgTrack === "toolbar",
		tintTone: ne(e).tone
	}), j = null, ie = (e = !1) => {
		if (F || P || !V || !$e) return;
		let n = se();
		j && n.every((e, t) => e === j?.[t]) && !e || (j = n, V.destroy(), V = $e(t, ot, { backdrop: n }));
	}, ae = [], oe = null, se = () => {
		let e = null;
		if (m && oe?.option === m ? e = oe.color : m && (e = T(m, t), zt.test(m) || (oe = {
			option: m,
			color: e
		})), e) return e;
		let n = 0;
		for (let e = t; e; e = e.parentElement, n += 1) {
			let t = ae[n];
			t?.node !== e && (ae.length = n, t = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, ae.push(t));
			let r = t.style.backgroundColor;
			r !== t.text && (t.text = r, t.color = C(r));
			let i = t.color;
			if (i && !Rt(i)) return i;
		}
		return v() === "dark" ? [
			0,
			0,
			0,
			1
		] : [
			1,
			1,
			1,
			1
		];
	}, M = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), fe = [], pe = [], me = (e) => {
		let t = fe;
		t.length = 0;
		for (let n of M.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !O(n) || e(n) || d === "ios-auto" && (n.options.appearance || n.options.tint) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (de.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = de, r = pe, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= It && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= It, a = (e, t) => (e.options.material ?? u) === (t.options.material ?? u) && b(e) === b(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > It) break;
				if (!a(o, e) || !i(o.screen, e.screen)) continue;
				let c = n.get(o), l = n.get(e);
				if (c && l) {
					if (c === l) continue;
					for (let e of l) c.push(e), n.set(e, c);
					l.length = 0;
				} else if (c) c.push(e), n.set(e, c);
				else if (l) l.push(o), n.set(o, l);
				else {
					let t = [o, e];
					r.push(t), n.set(o, t), n.set(e, t);
				}
			}
		}
		let o = (e) => e.screen.width * e.screen.height;
		for (let e of r) e.sort((e, t) => o(t) - o(e) || e.id - t.id);
		r.length = 0, t.length = 0;
	}, he = /* @__PURE__ */ new Map(), ye = /* @__PURE__ */ new Set(), be = 1, N = 0, P = !1, F = null, I = !0, L = !0, we = !0, Te = !0, Ee = !0, De = "", R = !1, ke = !1, Ae = !1, z = 0, Me = window.innerWidth, Ne = window.innerHeight, Fe = w(window.devicePixelRatio || 1, window.visualViewport?.scale ?? 1), Le = !1, Re = -Infinity, Be = -Infinity, Ue = new Float32Array(), We = !1, Ge = [], Ke = 0, Ye = 0, Xe = () => {
		Ke = 0, !P && !F && i.mark("liquid-glass:drawn");
		let e = Ge.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, B = null, V = null, $e = null, et = /* @__PURE__ */ new Set(), H = null, nt = null, at = /* @__PURE__ */ new Map(), ot = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => M.keys(),
		surfaceRect(e) {
			if (!Ae) return null;
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : Nt : null;
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = Je({ shapes: cn(t) }), u = Ze(qe(sn(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => t.getRootNode() === n ? W.scriptedAnimations() : null,
		onScrolled() {
			Re = performance.now(), L = !0, $.requestFrame();
		},
		send(e, t) {
			if (B) B.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => R || ke || W.active,
		telemetry: i
	}, st = (e, n) => {
		if (!(P || F)) {
			i.mark("liquid-glass:engine"), $e = n, B = e({
				desynchronized: D(),
				telemetry: i,
				onError: (e) => queueMicrotask(() => yn(e)),
				onLost: () => {
					bt(), Ke = 0;
					for (let e of M.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Vt(e.element, e.options.body));
				},
				onReady: () => {
					P || F || (I = !0, G.drawNow());
				}
			}), H = B.onPresented(Zt), nt = B.onBackdrop((e) => {
				i.mark("liquid-glass:first-reading"), te += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = at.get(t.id);
					e && (e.adapt = ge(e.adapt, re(e), ue(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = de.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : ve(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = _e(e.adapt, re(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of M.values()) B.attach(e.id, e.canvas);
			j = se(), V = $e(t, ot, { backdrop: j });
			for (let e of et) e.stop = V.addSource(e.element);
			I = !0, L = !0, we = !0, Ee = !0, De = "", B.inFlight() < 2 && G.drawNow();
		}
	}, U = !1, ct = () => {
		U || P || F || (U = !0, queueMicrotask(() => {
			U = !1, !(P || F || !I || !B || !V) && B.inFlight() < 2 && G.drawNow();
		}));
	}, lt = r ? He(n.body) : null, dt = r ? n.createElement("div") : null;
	dt && (dt.className = a, dt.setAttribute("aria-hidden", "true"), dt.setAttribute("data-lg-ignore", ""), n.body.append(dt));
	let W = Ve(n, () => {
		L = !0, $.requestFrame();
	}), G = ut({
		gesture: r,
		boost: lt,
		telemetry: i,
		sample() {
			for (let e of ye) e();
		},
		wants(e) {
			if (F) return {
				draw: I || R,
				awake: Le
			};
			let t = W.peek();
			(I || R || t) && (L || ke || t) ? We = !0 : r || Le || e - Be >= 80 ? (Be = e, We = !1, V?.scrolledFrom(Ue) && (I = !0, L = !0, Re = e)) : We = !0;
			let n = I || R || t || W.check(!0);
			return {
				draw: n,
				awake: n || Le || e - Re < Lt
			};
		},
		inFlight: () => B?.inFlight() ?? 0,
		draw: (e, t) => _n(e, t),
		step(e, t) {
			pn(e, t), I = !0;
		},
		park() {
			R = !1, ke = !1;
		}
	}), mt = 0, bt = () => {
		mt &&= (cancelAnimationFrame(mt), 0);
	}, wt = () => {
		if (mt = 0, P || F) return;
		let e = !1, t = c.matches ? 40 : 12;
		for (let n of M.values()) {
			n.enterFrom > 0 && Ye >= n.enterFrom && (n.enterPolls += 1, !qt(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (Mt(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? mt = requestAnimationFrame(wt) : Ke !== 0 && Ye >= Ke && Xe();
	}, Ht = () => {
		if (!B || !V || R || W.active || !V.settled()) return !1;
		for (let e of M.values()) if (e.pendingGeometry) return !1;
		for (let e of M.values()) if (e.visible && !e.culled && O(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function qt(e) {
		if (e.enterFrom > 0 && Ye >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && V?.invalidate(e.element);
		}
		if (!e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && Ye >= e.labelsFrom) {
			e.labelsShown = !0;
			let { element: t, labelsFrom: n } = e, r = () => {
				P || F || M.get(t) !== e || e.labelsFrom !== n || !e.options.labelsInGlass || (t.setAttribute("data-lg-labels", ""), t.hasAttribute("data-lg-ink") && (t.removeAttribute("data-lg-ink"), V?.invalidate(t)));
			};
			e.options.steady && t.hasAttribute("data-lg-ink") ? requestAnimationFrame(() => requestAnimationFrame(r)) : r();
		}
		return !0;
	}
	function Zt(e) {
		i.mark("liquid-glass:first-present"), Ye = e;
		for (let e of M.values()) !qt(e) && e.enterPolls < 12 && !mt && (mt = requestAnimationFrame(wt));
		Ke !== 0 && e >= Ke && !mt && Xe();
	}
	let Qt = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), K = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Qt(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") z += 1, we = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && x(r.oldValue, e.getAttribute("style"))) continue;
				z += 1;
				let t = M.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (we = !0, n = !0);
			} else z += 1;
		}
		if (t) {
			if (W.hint(), n) for (let e of M.values()) e.styleDirty = !0;
			L = !0, $.requestFrame();
		}
	});
	K.observe(t, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let q = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		z += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? M.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, on(e, (e) => e()));
		}
		L = !0, $.requestFrame();
	}) : null, J = new AbortController(), Y = {
		passive: !0,
		capture: !0,
		signal: J.signal
	}, $t = () => {
		z += 1, Re = performance.now(), L = !0, $.requestFrame();
	};
	window.addEventListener("scroll", $t, Y);
	let en = () => {
		z += 1;
	};
	for (let e of [
		"contentvisibilityautostatechange",
		"change",
		"focusin",
		"focusout",
		"hashchange",
		"toggle",
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) window.addEventListener(e, en, Y);
	window.addEventListener("resize", $t, Y), window.visualViewport?.addEventListener("resize", $t, Y), window.visualViewport?.addEventListener("scroll", $t, Y), window.addEventListener("touchstart", () => {
		Le = !0, G.pin(!0), G.wake();
	}, Y);
	let tn = (e) => {
		e.touches.length > 0 || (Le = !1, G.pin(!1), G.wake());
	};
	window.addEventListener("touchend", tn, Y), window.addEventListener("touchcancel", tn, Y);
	let nn = () => {
		if (l === "auto") {
			for (let e of M.values()) e.element.setAttribute("data-lg-appearance", b(e));
			Te = !0, $.requestFrame();
		}
	};
	o.addEventListener?.("change", nn);
	let rn = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ft(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : ze(e.options.radius, n);
	}, an = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== z;
		if (o && (e.visibilityChecked = z), !pt(o ? n : Pt, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let l = r !== e.size.width || i !== e.size.height;
		if (l) {
			if (e.options.steady && e.placed) {
				let [t, n, a, o] = e.room ?? e.placedBleed;
				e.room = [
					t,
					n + e.size.width - r,
					a + e.size.height - i,
					o
				];
			}
			e.size = {
				width: r,
				height: i
			}, e.cssRadii = null, e.styleDirty = !0;
		}
		let u = e.border;
		(u.left !== n.clientLeft || u.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		}), e.screen = Pe(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = vt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !c.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (c.matches || e.options.steady) && (l && on(e, (e) => X.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = Ft + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > Me + f || d.y > Ne + f ? NaN : ht(n, t, a), l || !s || e.options.radius === null) {
			let t = rn(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, on = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!c.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
		let a = r.offsetLeft - i.left, o = r.offsetTop - i.top;
		if (!(!a && !o)) {
			if (e.offset = {
				left: i.left + a,
				top: i.top + o
			}, e.options.steady) {
				let [t, n, r, i] = e.room ?? e.placedBleed;
				e.room = [
					t + o,
					n - a,
					r - o,
					i + a
				];
			}
			e.placed = {
				...e.placed,
				left: NaN
			}, t(() => {
				for (let t of e.pendingGeometry?.boxes ?? []) t.left -= a, t.top -= o;
				n.style.left = `${parseFloat(n.style.left) - a}px`, n.style.top = `${parseFloat(n.style.top) - o}px`;
			});
		}
	}, sn = (e) => {
		let t = e.options.material ?? u, n = e.options.tintAmount ?? f, r = b(e), i = Math.round(e.size.width), a = Math.round(e.size.height), o = ne(e).rgba, { floating: s, overhang: c, lensHeight: l, shadowLift: m } = e.options, h = s && e.element.hasAttribute("inert") && e.element.matches(Bt), g = O(e), { mix: _, shown: v, tone: y, labels: x } = e.adapt, S = g ? v : null, C = g && A(e.adaptParent ?? e), w = e.materialInputs, T = w.kind === t && w.tintAmount === n && w.look === r && w.width === i && w.height === a && At(w.tint, o) && w.floating === s && w.exiting === h && w.flipping === C && w.mix === _ && (w.levels === S || w.levels !== null && S !== null && w.levels.luma === S.luma && w.levels.contrast === S.contrast && w.levels.bright === S.bright && w.levels.detail === S.detail) && w.tone === y && w.adapts === g && w.labels === x && w.shadowLift === m;
		if (e.material && T) return e.material;
		w.kind = t, w.tintAmount = n, w.look = r, w.width = i, w.height = a, w.tint = o, w.floating = s, w.exiting = h, w.flipping = C, w.mix = _, w.levels = S, w.tone = y, w.adapts = g, w.labels = x, w.shadowLift = m;
		let E = S ? `${S.luma.toFixed(3)},${S.contrast.toFixed(3)},${S.bright.toFixed(3)},${S.detail.toFixed(3)}` : "", D = `${d}|${t}|${p}|${String(n)}|${r}|${i}|${a}|${o?.join(",") ?? ""}|${s}|${h}|${C ? _.toFixed(3) : ""}|${E}|${y}|${g ? x.toFixed(3) : ""}|${m.toFixed(3)}`;
		if (!e.material || D !== e.materialKey) {
			let u = (e) => Oe({
				kind: t,
				preset: d,
				clearStyle: p,
				appearance: e,
				width: i,
				height: a,
				tint: o,
				floating: s,
				tintAmount: n,
				shadowLift: m
			}), f = C ? Se(u("light"), u("dark"), _) : u(r), v = Ce(f, S, y, g ? x : void 0, e.element.dataset.lgTrack === "toolbar" && !!e.options.body && (r === "light" || d === "ios-auto"));
			e.material = h ? {
				...v,
				shadow: null
			} : v, e.materialKey = D, e.options.shadowLift > 0 && (e.lifted = !0);
			let b = e.lifted ? Oe({
				kind: t,
				preset: d,
				clearStyle: p,
				appearance: r,
				width: i,
				height: a,
				tint: o,
				floating: !0,
				tintAmount: n
			}) : f, w = g ? Ce(b, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, y) : b;
			e.reach = e.options.bleed ?? je(w, l) + Math.ceil(c);
		}
		return e.material;
	}, cn = (e) => {
		if (e.shapes) return e.shapes;
		let t = [];
		for (let n of e.layers.values()) t.push(...n);
		let n = t.some((e) => e.role === "body"), r = e.options.smoothing;
		return e.shapes = [...e.options.body && !n ? [{
			role: "body",
			nativeTrack: e.options.compositeBackdrop && !e.options.labelsInGlass && !t.length,
			rect: {
				x: 0,
				y: 0,
				width: e.size.width,
				height: e.size.height
			},
			radii: e.radii,
			smoothing: r,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		}] : [], ...t.map((e) => e.smoothing === void 0 ? {
			...e,
			smoothing: r
		} : e)], e.shapes;
	}, X = [], Z = 0, ln = 0, un = null, dn = !1, fn = 1 / 60, Q = () => {
		let e = !1;
		for (let t of M.values()) if (_(t)) {
			e = !0;
			break;
		}
		e && !un ? un = Tt(window, () => $.requestFrame()) : !e && un && (un.release(), un = null);
	}, pn = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of he) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, ke = !0));
		} catch (e) {
			console.error(e);
		}
		return R = n, ke = r, {
			moving: n,
			layoutMoving: r
		};
	}, mn = /* @__PURE__ */ new Map(), hn = /* @__PURE__ */ new Set(), gn = [
		0,
		0,
		0,
		0
	], _n = (e, t) => {
		fn = t, te += 1, dn = !1;
		let r = !1;
		for (let e of M.values()) if (!e.measured) {
			r = !0;
			break;
		}
		if (r) {
			mn.clear();
			for (let e of M.values()) e.measured || an(e, mn);
			mn.clear();
		}
		let a = ke, o = pn(e, t);
		if (I = !1, F || P || !B || !V) return !1;
		if (we) {
			we = !1, Te = !0;
			let e = S([...M.keys()].filter((e) => e.isConnected));
			for (let t of M.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? M.get(n) : void 0) ?? null;
			}
		}
		if (Ee) {
			Ee = !1;
			let e = Yt(M.values()), t = e.join();
			t !== De && (De = t, B.prepare(e));
		}
		let c = W.peek() || !(L || a || o.layoutMoving) && W.active;
		c && (z += 1);
		let l = L || a || o.layoutMoving || c;
		L = !1;
		let u = mn;
		u.clear();
		let d = !1;
		i.time(Qe.measure, () => {
			for (let e of M.values()) !l && e.measured || (an(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && O(t) ? t : null;
		};
		(d || Te) && (Te = !1, me(f));
		let p = hn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = de.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = re(e), i = r.tintTone ?? r.appearance;
			if (!O(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ce(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = xe(e.adapt, r, t, s.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (R = !0);
			}
			let a = O(e) ? e.adapt.tone : i, o = O(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, X.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), V?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, X.push(() => {
				e.element.setAttribute("data-lg-tone", a), V?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of M.values()) e.visible && m(e);
		ie();
		let h = window.devicePixelRatio || 1, g = w(h, window.visualViewport?.scale ?? 1);
		if (g !== Fe) {
			Fe = g;
			for (let e of M.values()) e.options.labelsInGlass && e.element.hasAttribute("data-lg-segmented") && V.invalidate(e.element);
		}
		Ae = !0;
		try {
			V.flush();
		} catch (e) {
			return X.length = 0, yn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			Ae = !1;
		}
		i.mark("liquid-glass:first-capture");
		let v = V.scrollDeltas();
		Be = e, We && !Xt(v, Ue) && (Re = e, l || (L = !0, $.requestFrame())), We = !1, Ue = v;
		let y = [], b = [], x = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: h
		};
		if (x.width !== Me) for (let e of M.values()) e.room = null;
		Me = x.width, Ne = x.height;
		let C = n.documentElement, T = C.scrollWidth - C.clientWidth <= Z + 1, D = C.scrollHeight - C.clientHeight <= ln + 1, ee = 0, k = 0;
		for (let e of M.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = sn(e);
			if (_(e)) {
				let t = e.screen, r = Ot(e.lightAngle, Dt(un?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), fn);
				e.lightAngle = r.angle, r.moving && (dn = !0);
				let i = Math.round(r.angle * 1e3) / 1e3, a = e.specular;
				(!a || a.base !== n || a.material.lightAngle !== i) && (a = e.specular = {
					base: n,
					material: {
						...n,
						lightAngle: i
					}
				}), n = a.material;
			}
			let r = e.reach;
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(x.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = it(r, e.lensRoom, e.size, cn(e), n.shadow), r = Math.min(r, e.lensRoom));
			let i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (C.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				T && (o = Math.min(r, Math.max(0, Math.floor(t)))), ee = Math.max(ee, (r - Math.max(0, t)) * i);
				let n = (C.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				D && (s = Math.min(r, Math.max(0, Math.floor(n)))), k = Math.max(k, (r - Math.max(0, n)) * a);
			}
			let c = [
				r,
				o,
				s,
				r
			];
			e.room && (e.room.every((e, t) => e >= c[t] - 1) ? c = e.room : e.room = null);
			let l = e.bleed;
			c.some((e, t) => e !== l[t]) && (e.bleed = c);
			let d = e.placedBleed;
			if (gn[0] = Math.max(e.bleed[0], d[0]), gn[1] = Math.max(e.bleed[1], d[1]), gn[2] = Math.max(e.bleed[2], d[2]), gn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !_t(e.screen, e.size, gn, cn(e), n.frost, x), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null), b.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = N + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = N + 1), Number.isNaN(e.opacity) && (e.opacity = ht(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = cn(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), y.push(f);
			let { canvas: m, element: v, host: S } = e, w = St(e.size, e.border, e.bleed, S, e.offset);
			g !== h && v.hasAttribute("data-lg-segmented") && (f.rasterDpr = E(g, h, w.width, w.height));
			let O = e.style ? Ct(e.style, e.size, e.bleed) : null, A = e.placed, te = A === null || A.left !== w.left || A.top !== w.top || A.width !== w.width || A.height !== w.height, ne = S === "child" ? m.parentNode !== v || v.firstChild !== m : m.nextSibling !== v;
			if (te || A.host !== S || !jt(A.mirrored, O) || ne) {
				let t = A !== null && !ne && m.style.display !== "none";
				e.placed = {
					host: S,
					...w,
					mirrored: O
				}, X.push(() => {
					if (ne && (yt(m, v, S), S === "child" && xt(m)), O && Object.assign(m.style, O), m.style.display = "", t && te) {
						let t = f.rasterDpr ?? h, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...w,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(w.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(w.height * t)))
							}
						}), mt ||= requestAnimationFrame(wt);
					} else e.pendingGeometry = null, Mt(m, w);
				});
			}
		}
		Z = ee, ln = k, N += 1, B.frame({
			sequence: N,
			time: e,
			viewport: x,
			scroll: v,
			surfaces: y,
			offscreen: b
		});
		for (let e of X.splice(0)) e();
		return u.clear(), p.clear(), dn && (R = !0), Ge.length && Ht() && (Ke = N), !0;
	}, vn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function yn(e) {
		if (!(F || P)) {
			F = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), bt(), V?.destroy(), V = null, H?.(), nt?.(), B?.dispose(), B = null;
			for (let e of M.values()) vn(e);
			$.requestFrame(), Xe();
		}
	}
	let $ = {
		root: t,
		telemetry: i,
		get material() {
			return u;
		},
		get appearance() {
			return v();
		},
		get reducedMotion() {
			return s.matches;
		},
		controllers: r,
		get error() {
			return F;
		},
		addSurface: (e, t = {}) => {
			let n = M.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = be++, i = !Jt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = gt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? v());
			let s = Wt(t.tint ?? null, e) ?? t.appearance ?? v();
			e.setAttribute("data-lg-tone", s);
			let l = {
				id: r,
				element: e,
				get size() {
					return u.size;
				},
				get radii() {
					return u.radii;
				},
				get smoothing() {
					return u.options.smoothing;
				},
				get tone() {
					return u.tone;
				},
				onTone(e) {
					return u.toneListeners.add(e), () => {
						u.toneListeners.delete(e);
					};
				},
				setShapes(e, t = "") {
					e.length === 0 ? u.layers.delete(t) : u.layers.set(t, e), u.shapes = null, $.requestFrame();
				},
				update(t) {
					let n = u.options;
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = kt(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tintAmount" in t && (n.tintAmount = t.tintAmount), "tint" in t && (n.tint = t.tint ?? null), "compositeBackdrop" in t && (n.compositeBackdrop = t.compositeBackdrop ?? !1), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, Ee = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", b(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, Ee = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!F || u.enterFrom !== -1 && Vt(e, !0))), V?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, Q()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (c.matches || n.steady)), V?.invalidate(e)), u.material = null, u.shapes = null, Te = !0, $.requestFrame();
				},
				remove() {
					if (M.has(e)) {
						M.delete(e), Ee = !0, Q(), at.delete(r), u.toneListeners.clear(), u.computedStyle = null, q?.unobserve(e), !F && !P && B?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
						for (let t of [
							"data-lg-surface",
							"data-lg-labels",
							"data-lg-ink",
							"data-lg-entered",
							"data-lg-fallback",
							"data-lg-appearance",
							"data-lg-tone",
							"data-lg-fading"
						]) e.removeAttribute(t);
						we = !0, P || V?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: kt(t.smoothing),
					material: t.material ?? null,
					tintAmount: t.tintAmount,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
					compositeBackdrop: t.compositeBackdrop ?? !1,
					bleed: t.bleed ?? null,
					overhang: t.overhang ?? 0,
					lensHeight: t.lensHeight ?? 0,
					floating: t.floating ?? !1,
					appearance: t.appearance ?? null,
					body: t.body ?? !0,
					adaptive: t.adaptive ?? null,
					shadowLift: t.shadowLift ?? 0,
					steady: t.steady ?? !1,
					specular: t.specular ?? null
				},
				lightAngle: Et,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ce(t.appearance ?? v()),
					tone: s,
					labels: +(s === "dark")
				},
				tone: s,
				adaptParent: null,
				fading: !1,
				toneListeners: /* @__PURE__ */ new Set(),
				layers: /* @__PURE__ */ new Map(),
				shapes: null,
				cssRadii: null,
				styleDirty: !0,
				surfaceParent: null,
				radii: Ie({
					width: 0,
					height: 0
				}),
				size: {
					width: 0,
					height: 0
				},
				border: {
					left: 0,
					top: 0
				},
				screen: {
					x: 0,
					y: 0,
					width: 0,
					height: 0
				},
				opacity: 1,
				visible: !1,
				culled: !1,
				measured: !1,
				material: null,
				materialKey: "",
				materialInputs: {
					kind: null,
					tintAmount: void 0,
					look: null,
					width: NaN,
					height: NaN,
					tint: null,
					floating: !1,
					exiting: !1,
					flipping: !1,
					mix: NaN,
					levels: null,
					tone: null,
					adapts: !1,
					labels: NaN,
					shadowLift: NaN
				},
				tintCache: {
					raw: null,
					dynamic: !1,
					rgba: null,
					tone: null,
					frame: -1
				},
				reach: 0,
				bleed: [
					0,
					0,
					0,
					0
				],
				placedBleed: [
					0,
					0,
					0,
					0
				],
				room: null,
				host: "child",
				offset: {
					left: 0,
					top: 0
				},
				style: null,
				computedStyle: null,
				visibilityChecked: -1,
				placed: null,
				pendingGeometry: null,
				enterFrom: 0,
				enterPolls: 0,
				labelsShown: !1,
				labelsFrom: 0,
				rank: 0,
				handle: l
			};
			return M.set(e, u), Q(), at.set(r, u), q?.observe(e, { box: "border-box" }), we = !0, Ee = !0, F ? vn(u) : (Vt(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), B?.attach(r, o), V?.invalidate(e)), $.requestFrame(), B && V && ct(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? M.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return he.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				he.delete(e);
			};
		},
		addSource(e) {
			if (V) return V.addSource(e);
			if (P || F) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return et.add(t), () => {
				et.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			V?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			P || (I = !0, G.wake());
		},
		get layoutChanged() {
			return L || ke || W.peek();
		},
		frameOf(e) {
			let t = M.get(e)?.pendingGeometry;
			return {
				next: N + 1,
				shown: t ? -1 : Ye
			};
		},
		drawn() {
			return P || F ? Promise.resolve() : new Promise((e) => {
				Ge.push(e), N > 0 && Ye >= N && Ht() ? Xe() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (u = e.material), "preset" in e && (d = e.preset), "tintAmount" in e && (f = e.tintAmount), "clearStyle" in e && (p = e.clearStyle), e.appearance !== void 0 && (l = e.appearance), e.telemetry !== void 0 && i.setEnabled(e.telemetry), e.adaptive !== void 0 && (h = e.adaptive), e.specular !== void 0 && (g = e.specular, Q());
			for (let e of M.values()) e.material = null, e.element.setAttribute("data-lg-appearance", b(e));
			Te = !0, e.backdrop !== m && "backdrop" in e && (m = e.backdrop, ie(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return r ? rt(e, t, {
				addSampler(e) {
					return ye.add(e), () => ye.delete(e);
				},
				wake: () => G.wake(),
				telemetry: i
			}) : null;
		},
		destroy() {
			if (!P) {
				P = !0, bt(), Xe();
				for (let e of M.values()) e.handle.remove();
				G.destroy(), F || V?.destroy(), H?.(), nt?.(), B?.dispose(), K.disconnect(), q?.disconnect(), W.destroy(), J.abort(), o.removeEventListener?.("change", nn), lt?.remove(), dt?.remove(), he.clear(), ye.clear(), et.clear(), ae.length = 0, de.clear(), X.length = 0, mn.clear(), hn.clear(), at.clear();
			}
		}
	};
	return G.wake(), Gt ? st(Gt.createRenderClient, Gt.createCapture) : Promise.all([import("./client-CEQW0X51.js"), import("./capture-HPzVpKBU.js")]).then(([e, t]) => {
		Kt(e.createRenderClient, t.createCapture), st(e.createRenderClient, t.createCapture);
	}, (e) => yn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Jt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Yt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function Xt(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var Zt = .99, Qt = {
	rise: {
		dampingRatio: .8,
		response: .18
	},
	fall: {
		dampingRatio: 1,
		response: .44
	},
	slice: 1 / 120,
	gone: .001,
	restValue: 5e-4,
	restRate: .005
}, K = {
	limit: 32,
	crossLimit: 12,
	drift: 1.1,
	resistance: .12,
	squeeze: .38,
	segmentLimit: 6
}, q = {
	lift: {
		rise: {
			dampingRatio: .54,
			response: .18
		},
		fall: {
			dampingRatio: .45,
			response: .3
		},
		fallsIfPeakedOnRelease: !0
	},
	scale: 1.1777777777777778,
	measuredSize: 90,
	pullLimit: 32,
	actionLimit: 4,
	drift: 1.1,
	minimumGrow: 5.5,
	follow: {
		dampingRatio: .82,
		response: .14
	},
	settle: {
		dampingRatio: .62,
		response: .33
	}
}, J = {
	lift: {
		rise: s({
			dampingRatio: .61,
			response: .315
		}),
		fall: s({
			dampingRatio: .78,
			response: .37
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: s({
		dampingRatio: .95,
		response: .36
	}),
	snap: s({
		dampingRatio: .9,
		response: .32
	}),
	follow: {
		dampingRatio: .84,
		response: .235
	},
	growRise: {
		dampingRatio: .74,
		response: .235
	},
	growFall: {
		dampingRatio: .78,
		response: .265
	},
	recoil: {
		dampingRatio: .62,
		response: .33
	},
	pressWidth: 1.047,
	pressHeight: 1.06,
	outsetAlong: .2,
	outsetAcross: .2,
	magnify: 1.12,
	followSlopPx: 2,
	minLiftMs: 190,
	landing: {
		spring: {
			dampingRatio: .58,
			response: 1.14
		},
		lag: .023,
		maxOffset: 8,
		compress: 1.5
	}
}, Y = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, $t = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, en = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: $t.narrowest,
	widest: $t.widest
}, tn = {
	lift: {
		rise: {
			dampingRatio: .82,
			response: .18
		},
		fall: s({
			dampingRatio: .9,
			response: .245
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: {
		dampingRatio: .84,
		response: .34
	},
	snap: {
		dampingRatio: .86,
		response: .32
	},
	follow: {
		dampingRatio: .82,
		response: .14
	},
	outsetAlong: .4,
	outsetAcross: .34,
	followSlopPx: 3,
	magnify: 1.19,
	minLiftMs: 180
}, nn = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, rn = {
	...tn,
	lift: {
		...tn.lift,
		rise: s({
			dampingRatio: .96,
			response: .255
		}),
		fall: s({
			dampingRatio: .92,
			response: .25
		})
	},
	follow: {
		dampingRatio: .92,
		response: .174
	},
	pullLimit: 22,
	resistance: .44,
	recoil: {
		dampingRatio: .9,
		response: .45
	},
	fillFade: s({
		dampingRatio: .98,
		response: .26
	}),
	fillReturn: s({
		dampingRatio: .98,
		response: .38
	}),
	endCompression: .065,
	outsetAlong: .43,
	outsetAcross: 2 / 7,
	magnify: 1.035,
	followSlopPx: 1,
	minLiftMs: 110
}, an = {
	spring: {
		dampingRatio: .71,
		response: .245
	},
	fastAt: 550,
	fastest: .104,
	jolt: 1.35,
	narrowest: -.025,
	widest: .11
}, on = 1.19, sn = 2.4, cn = {
	fade: {
		dampingRatio: 1,
		response: .28
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	leadSeconds: .012,
	maxLead: .18
}, X = {
	growX: 10.5 / 37,
	growY: 7 / 24,
	lift: {
		rise: {
			dampingRatio: .8,
			response: .18
		},
		fall: {
			dampingRatio: 1,
			response: .39
		},
		fallsIfPeakedOnRelease: !0
	},
	follow: {
		dampingRatio: 1,
		response: .315
	},
	edge: {
		dampingRatio: .78,
		response: .24
	},
	pullLimit: 12,
	pullStretch: .2,
	trackSqueeze: .4,
	deform: {
		spring: {
			dampingRatio: .5,
			response: .415
		},
		fastAt: 520,
		fastest: .1,
		jolt: 7.4,
		lag: .011,
		maxOffset: 4.5,
		narrowest: -.135,
		widest: .13
	}
}, Z = {
	travel: {
		dampingRatio: .84,
		response: .31
	},
	follow: {
		dampingRatio: .82,
		response: .23
	},
	pullLimit: .4,
	lift: {
		rise: s({
			dampingRatio: .78,
			response: .16
		}),
		fall: s({
			dampingRatio: .87,
			response: .28
		}),
		fallsIfPeakedOnRelease: !0
	},
	minLiftMs: 200,
	growX: .45,
	growY: .325,
	stretchMax: .075,
	stretchPerSpeed: 55e-5,
	stretchSpring: {
		dampingRatio: .48,
		response: .2
	},
	dragCommit: .4,
	dragSlop: 3
}, ln = () => ({
	phase: "resting",
	value: c(0)
}), un = (e, t) => {
	e.phase = "falling", d(e.value, 0, t.fall);
};
function dn(e, t) {
	e.phase = "rising", d(e.value, 1, t.rise);
}
function fn(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : un(e, t);
}
function Q(e, t, n) {
	l(e.value, t);
	let r = e.value.value >= Zt;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? un(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var pn = (e) => e.value.active || e.phase === "waiting", mn = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), hn = (e) => e.state.phase === "rising" || e.state.phase === "full";
function gn(e) {
	e.state = { phase: "rising" };
}
function _n(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function vn(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > Qt.restValue || Math.abs(e.rate) > Qt.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var yn = (e, t) => {
	let n = u(e.value, e.rate, 1, Qt.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function $(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			yn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			yn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			yn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			yn(e, t);
			let r = u(n.wait, n.waitRate, 1, Qt.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = u(e.value, e.rate, 0, Qt.fall, t), r = n.value <= Qt.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function bn(e, t) {
	for (let n = t; n > 0; n -= Qt.slice) $(e, Math.min(Qt.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var xn = (e, t, n, r = {}) => ({
	role: e,
	rect: t,
	radii: n,
	lift: r.lift ?? 0,
	magnify: r.magnify ?? 1,
	alpha: r.alpha ?? 1,
	merge: r.merge ?? 0,
	tint: r.tint ?? null,
	light: r.light ?? 0,
	...r.stretchLabels && { stretchLabels: !0 },
	...r.selectionColor && { selectionColor: r.selectionColor },
	...r.nativeTrack && { nativeTrack: !0 },
	...r.tabLens && { tabLens: !0 },
	...r.smoothing === void 0 ? {} : { smoothing: r.smoothing }
});
function Sn(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.nativeTrack !== a.nativeTrack || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var Cn = () => ({
	x: c(0),
	y: c(0)
});
function wn(e, t, n, r, i = K.limit, a = i, o = K.resistance) {
	let s = f(t, n, i, o, a);
	(s.x !== e.x.target || e.x.active) && d(e.x, s.x, r), (s.y !== e.y.target || e.y.active) && d(e.y, s.y, r);
}
function Tn(e, t) {
	d(e.x, 0, t), d(e.y, 0, t);
}
function En(e, t) {
	l(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && p(e, e.target);
}
function Dn(e, t) {
	En(e.x, t), En(e.y, t);
}
var On = (e) => e.x.active || e.y.active;
function kn(e, t, n, r, i = .5, a = .5) {
	let o = t.x.value, s = t.y.value, c = 1 / (1 + Math.abs(s) / Math.max(e.height, 1e-6) * K.squeeze), l = 1 / (1 + Math.abs(o) / Math.max(e.width, 1e-6) * K.squeeze);
	return {
		x: e.x + e.width / 2 + o * i,
		y: e.y + e.height / 2 + s * a,
		width: (e.width * n + Math.abs(o)) * c,
		height: (e.height * r + Math.abs(s)) * l
	};
}
//#endregion
//#region vendor/moerat/src/motion/press.ts
function An(e) {
	return e > 0 ? 1 + z(e * (q.scale - 1), q.minimumGrow, q.measuredSize * (q.scale - 1)) / e : 1;
}
function jn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = ln(), r = mn(), i = Cn(), a = e.pullLimit ?? q.pullLimit, o = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return hn(r);
		},
		size(e, n) {
			t = {
				x: 0,
				y: 0,
				width: e,
				height: n
			};
		},
		press() {
			gn(r), o() || dn(n, q.lift);
		},
		move(e) {
			hn(r) && !o() && wn(i, e, t, q.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			hn(r) && (fn(n, q.lift), Tn(i, q.settle)), _n(r);
		},
		advance(a) {
			bn(r, a), o() ? (p(i.x, 0), p(i.y, 0), p(n.value, 0), n.phase = "resting") : (Q(n, a, q.lift), Dn(i, a));
			let s = 1 + ((e.scale ?? An(t.width)) - 1) * n.value.value;
			return {
				body: Me(kn(t, i, s, s, q.drift, q.drift)),
				scale: s,
				light: r.value,
				moving: vn(r) || pn(n) || On(i)
			};
		}
	};
}
var Mn = (e, t) => [xn("body", e.body, Le(Re(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], Nn = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Pn(e, n, r, i) {
	if (i <= 0) return;
	let a = t(e, n, r, i) ?? Fn(e, n, r, i);
	e.stretch = z(a.value, r.narrowest, r.widest), e.rate = a.rate, e.pace = a.pace, a.pace === 0 && !In(e) && (e.rate = 0, e.stretch = 0);
}
function Fn(e, t, n, r) {
	let i = Math.min(1, Math.abs(t) / n.fastAt), a = n.jolt * Math.min(0, i - e.pace);
	return {
		...u(e.stretch, e.rate + a, i * n.fastest, n.spring, r),
		pace: i
	};
}
var In = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005, Ln = {
	...rn,
	outsetAlong: .31,
	outsetAcross: .215
};
function Rn(e) {
	return e === "iosToolbar" ? Ln : e === "ios" ? rn : null;
}
function zn(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = Rn(n.profile), o = !!a || n.profile === "segmented", s = a ?? (o ? tn : J), { minLiftMs: u, magnify: f, outsetAlong: m, outsetAcross: h } = s, g = (e, t) => {
		i() ? p(C.x, e) : d(C.x, e, t);
	}, _ = (e) => {
		let t = r.segments[z(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, v = () => _(0) > _(r.segments.length - 1), y = () => _(v() ? r.segments.length - 1 : 0), b = () => _(v() ? 0 : r.segments.length - 1), x = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = v(), a = (e) => {
			let n = t[i ? t.length - 1 - e : e] ?? t[0];
			return {
				c: n.x + n.width / 2,
				width: n.width,
				height: n.height,
				y: n.y + n.height / 2
			};
		}, o = a(0);
		if (e <= o.c || t.length === 1) return o;
		for (let n = 1; n < t.length; n += 1) {
			let t = a(n);
			if (e <= t.c) {
				let n = t.c > o.c ? (e - o.c) / (t.c - o.c) : 0;
				return {
					width: o.width + (t.width - o.width) * n,
					height: o.height + (t.height - o.height) * n,
					y: o.y + (t.y - o.y) * n
				};
			}
			o = t;
		}
		return o;
	}, S = (e) => {
		let t = C.selected, n = Infinity;
		return r.segments.forEach((i, a) => {
			if (r.disabled?.[a]) return;
			let o = Math.abs(_(a) - e);
			o < n && (n = o, t = a);
		}), t;
	}, C = {
		selected: t,
		touch: { phase: "idle" },
		finger: {
			originX: 0,
			drag: 0,
			pointerY: null
		},
		x: c(_(t)),
		lift: ln(),
		bar: {
			grow: c(0),
			pull: Cn(),
			light: mn()
		},
		deform: Nn(),
		landing: c(),
		hover: {
			index: null,
			alpha: c(0),
			x: c(_(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, w = a ? c(1) : null, T = () => C.touch.phase === "pressed" || C.touch.phase === "dragging", E = () => {
		C.liftHoldUntil = null, fn(C.lift, s.lift);
	}, D = (e, t) => {
		let { landing: n } = C, { lag: r, spring: i } = J.landing;
		if ((e !== 0 || n.target !== 0) && d(n, e * r, i), !n.active) return;
		let a = n.value;
		if (l(n, t), e !== 0) return;
		let o = a * n.value < 0, s = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(o || s) && p(n, 0);
	}, ee = (e, t) => {
		if (C.liftHoldUntil !== null && t + e * 1e3 >= C.liftHoldUntil) {
			let n = Math.max(0, (C.liftHoldUntil - t) / 1e3);
			Q(C.lift, n, J.lift), E(), Q(C.lift, e - n, J.lift);
		} else Q(C.lift, e, J.lift);
		l(C.x, e);
		let n = C.lift.value.value > 0 ? C.x.velocity : 0;
		if (D(n, e), C.lift.phase === "resting") {
			C.deform.stretch = C.deform.rate = C.deform.pace = 0;
			return;
		}
		let r = C.touch.phase === "pressed" && t >= C.pressedAt + u, i = C.x.params === J.tap && !r;
		Pn(C.deform, n, i ? en : $t, e);
	}, O = () => {
		if (i()) return;
		let { finger: e } = C, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? r.bar.y + r.bar.height / 2
		};
		a && C.touch.phase === "dragging" ? wn(C.bar.pull, {
			x: _(C.touch.index) + e.drag,
			y: t.y
		}, {
			...r.bar,
			x: y(),
			width: b() - y()
		}, s.follow, rn.pullLimit, 0, rn.resistance) : o ? wn(C.bar.pull, t, r.bar, s.follow, K.segmentLimit, 0) : wn(C.bar.pull, t, r.bar, s.follow, K.limit, K.crossLimit);
	}, k = (e, t) => {
		C.touch.phase === "idle" && (C.touch = { phase: "settling" }), C.selected = e, g(_(e), t);
	}, A = () => {
		let e = C.hover.index;
		return !o || e === null || T() || C.lift.value.value > .001 || e === C.selected || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, te = (e) => {
		let { alpha: t, x: n } = C.hover, r = A();
		if (r !== null) {
			let e = _(r);
			i() || t.value <= .001 ? p(n, e) : n.target !== e && d(n, e, Y.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? p(t, a) : t.target !== a && d(t, a, Y.fade), l(t, e), l(n, e);
	};
	return {
		get selected() {
			return C.selected;
		},
		get touching() {
			return T();
		},
		get dragging() {
			return C.touch.phase === "dragging";
		},
		layout(e) {
			r = e, C.selected = z(C.selected, 0, Math.max(0, e.segments.length - 1)), !T() && !C.x.active ? p(C.x, _(C.selected)) : T() || d(C.x, _(C.selected), C.x.params ?? s.tap);
		},
		hover(e) {
			C.hover.index = e;
		},
		press(e, t, n = performance.now()) {
			C.touch = {
				phase: "pressed",
				index: e
			}, C.pressedAt = n, C.liftHoldUntil = null, C.finger = {
				originX: t.x,
				drag: 0,
				pointerY: null
			};
			let r = _(e);
			C.x.target !== r && g(r, s.tap), !i() && (p(C.hover.alpha, 0), dn(C.lift, s.lift), w && d(w, 0, rn.fillFade), !o && (gn(C.bar.light), d(C.bar.grow, 1, J.growRise)));
		},
		move(e) {
			let t = C.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			C.finger.pointerY = e.y;
			let n = t.index, r = e.x - C.finger.originX, i = s.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				O();
				return;
			}
			C.touch = {
				phase: "dragging",
				index: n
			}, C.finger.drag = r, g(z(_(n) + r, y(), b()), s.follow), O();
		},
		release(e, t = performance.now()) {
			let n = C.touch, c = n.phase === "dragging", l = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, f = C.selected;
			C.touch = { phase: "settling" }, o || (_n(C.bar.light), C.bar.grow.target !== 0 && d(C.bar.grow, 0, J.growFall)), i() || Tn(C.bar.pull, a ? rn.recoil : J.recoil), e && l !== null && c ? k(S(_(l) + C.finger.drag), s.snap) : e && l !== null && !r.disabled?.[l] ? k(l, s.tap) : g(_(C.selected), s.tap);
			let p = C.selected !== f && !i() ? C.pressedAt + u : 0;
			return t < p ? C.liftHoldUntil = p : C.lift.phase !== "resting" && E(), C.selected;
		},
		select(e, t = !0) {
			if (!T()) {
				if (!t || i()) {
					C.selected = e, p(C.x, _(e)), p(C.landing, 0);
					return;
				}
				e === C.selected && C.x.target === _(e) || (k(e, s.tap), E());
			}
		},
		advance(e, t) {
			i() && (C.liftHoldUntil = null, C.lift.phase = "resting", p(C.lift.value, 0), p(C.x, C.x.target), p(C.landing, 0), p(C.bar.grow, 0), p(C.bar.pull.x, 0), p(C.bar.pull.y, 0), C.deform.stretch = C.deform.rate = C.deform.pace = 0), o && (C.liftHoldUntil !== null && t >= C.liftHoldUntil && E(), Q(C.lift, e, s.lift)), w && (i() ? p(w, 1) : (w.target === 0 && (C.lift.phase === "falling" || C.lift.phase === "resting") && d(w, 1, rn.fillReturn), l(w, e)));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (o) {
					l(C.x, e);
					let t = C.lift.value.value > 0 ? C.x.velocity : 0;
					Pn(C.deform, t, a ? an : nn, e);
				} else ee(e, t - n * 1e3);
			}
			let n = z(C.lift.value.value, 0, 1);
			C.touch.phase === "settling" && !C.x.active && (C.touch = { phase: "idle" }), bn(C.bar.light, e), te(e);
			let c = C.deform.stretch * n, u = a ? on : o ? sn : 2, g = C.x.value, _ = x(g), v = _.width + 2 * m * _.height * n, y = _.height * (1 + 2 * h * n), b = z((n - (o ? 0 : .1)) / .32, 0, 1), S = z(w ? w.value : 1 - n / .55, 0, 1);
			l(C.bar.grow, e);
			let T = 1 + (J.pressWidth - 1) * C.bar.grow.value, D = 1 + (J.pressHeight - 1) * C.bar.grow.value;
			Dn(C.bar.pull, e);
			let O = r.bar, k = o ? {
				x: O.x + O.width / 2,
				y: O.y + O.height / 2,
				width: O.width,
				height: O.height
			} : kn(O, C.bar.pull, T, D, K.drift), A = O.x + O.width / 2, ne = O.y + O.height / 2, re = k.width / Math.max(O.width, 1e-6), j = k.height / Math.max(O.height, 1e-6), ie = o ? C.bar.pull.x.value : 0, { maxOffset: ae, compress: oe } = J.landing, se = Math.min(ae, _.width * .1, _.height * .16), M = z(C.landing.value, -se, se) * (1 - n), ce = Math.abs(M), le = a ? Math.abs(ie) * rn.endCompression : 0, ue = Me({
				x: k.x + (g - A + M) * re + ie * (a ? .83 : .5),
				y: k.y + (_.y - ne) * j,
				width: (v * (1 + c) - ce * oe) * (re / T) + (a ? -le : Math.abs(ie)),
				height: (y * (1 - u * c) + ce + le) * (j / D)
			}), de = C.hover.x.value, fe = x(de), pe = z(C.hover.alpha.value, 0, 1), me = {
				x: k.x + (de - A) * re,
				y: k.y + (fe.y - ne) * j,
				width: fe.width * re,
				height: fe.height * j
			}, he = !!w?.active || On(C.bar.pull) || C.bar.grow.active || pn(C.lift) || C.x.active || C.landing.active || vn(C.bar.light) || In(C.deform) || C.liftHoldUntil !== null || C.hover.alpha.active || C.hover.x.active;
			return {
				bar: Me(k),
				barLight: C.bar.light.value,
				pill: ue,
				pillAlpha: S,
				lens: ue,
				lensAlpha: b,
				lift: n,
				magnify: 1 + (f - 1) * n,
				hoverPill: pe > .001 ? Me(me) : null,
				hoverAlpha: pe,
				selected: C.selected,
				moving: he
			};
		}
	};
}
function Bn(e, t) {
	let n = t.bar === "capsule" ? ze("capsule", e.bar) : Re(ze(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [xn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(xn("pill", e.hoverPill, Vn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * Y.ink })), e.pillAlpha > .001 && r.push(xn("pill", e.pill, Vn(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint
	})), e.lensAlpha > .001 && r.push(xn("lens", e.lens, ze("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Vn(e, t, n, r) {
	if (r !== null) return ze(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Hn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = Rn(t), { outsetAcross: o, outsetAlong: s } = a ?? (i ? J : tn), c = a ? an : i ? $t : nn, l = a ? on : i ? 2 : sn, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), f = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		f = Math.max(f, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (f += r.width * (J.pressWidth - 1) / 2 + K.limit * (K.drift + .5), f = Math.max(f, (d - r.height) / 2 + K.crossLimit)) : f += a ? rn.pullLimit : K.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, f) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function Un(e = {}) {
	let t = c(), n = c(), r = c(), i = c(), a = c(0), o = [
		t,
		n,
		r,
		i
	], s, u = !1, f = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		o.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? d(e, i, cn.slide) : p(e, i);
		});
	};
	return {
		target(o, c) {
			if (!o) {
				u && d(a, 0, cn.fade), u = !1, s = void 0;
				return;
			}
			let l = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !u) f(o, !1);
			else if (c !== void 0 && c === s) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || p(t, o.x), n.active || p(n, o.y), d(r, o.width, cn.slide), d(i, o.height, cn.slide), l && f(o, !1));
			} else f(o, !l);
			s = c, u || d(a, 1, cn.fade), u = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = l(t, e) || s;
			s = l(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * cn.leadSeconds, t * cn.maxLead);
			}, u = c(t, r.value), d = c(n, i.value);
			return {
				rect: {
					x: t.value + Math.min(u, 0),
					y: n.value + Math.min(d, 0),
					width: r.value + Math.abs(u),
					height: i.value + Math.abs(d)
				},
				alpha: Math.max(0, Math.min(1, a.value)),
				moving: s
			};
		}
	};
}
var Wn = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = ze(t, e.rect), a = r ? Be(e.rect, r.size, r.radii, i) : i;
	return [xn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Gn(e = {}) {
	let t = ln(), n = c(), r = !1, i = 0, a = null, o = null;
	return {
		get pressed() {
			return r;
		},
		press(e) {
			r || (r = !0, i = e, a = e + Z.minLiftMs, dn(t, Z.lift));
		},
		release(e) {
			r && (r = !1, a = Math.max(e, a ?? e));
		},
		advance(s, c, u) {
			let f = e.reducedMotion?.() ?? !1;
			f ? (p(t.value, +!!r), t.phase = r ? "peaked" : "resting", p(n, 0), a = null) : (!r && a !== null && c >= a && (Q(t, Math.max(0, a - i) / 1e3, Z.lift), fn(t, Z.lift), i = a, a = null), Q(t, Math.max(0, c - i) / 1e3, Z.lift)), i = c;
			let m = z(t.value.value, 0, 1), h = o !== null && s > 0 ? Math.abs(u - o) / s : 0;
			o = u;
			let g = Math.min(Z.stretchMax, h * Z.stretchPerSpeed) * m;
			return !f && m > 0 ? (g !== n.target && d(n, g, Z.stretchSpring), l(n, s)) : (n.active || n.value !== 0) && p(n, 0), {
				progress: m,
				stretch: z(n.value, -Z.stretchMax, Z.stretchMax) * m,
				moving: pn(t) || !r && a !== null || n.active
			};
		}
	};
}
function Kn(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, s = (r === "slider" ? X.growX * i : Z.growX * a) * t.progress, c = (r === "slider" ? X.growY : Z.growY) * a * t.progress, l = n ? {
		x: -c,
		y: o - s,
		width: e.width + c * 2,
		height: e.height + s * 2
	} : {
		x: o - s,
		y: -c,
		width: e.width + s * 2,
		height: e.height + c * 2
	}, u = 1 + t.stretch, d = 1 / u;
	return n ? Ne(l, d, u) : Ne(l, u, d);
}
function qn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Kn(e, t, n, r);
	return [xn(r === "slider" ? "slider" : "thumb", i, ze("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function Jn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = c(+!!e), a = Gn(t), o = null, s = () => t.reducedMotion?.() ?? !1, u = (e, t = !1) => {
		s() ? p(i, e) : (i.active || e !== i.value) && d(i, e, t ? Z.follow : Z.travel);
	}, f = (e) => {
		if (!o) return r;
		if (!o.oppositeHalf) return e >= n.width / 2 !== n.rtl;
		let t = (e - o.x) * (n.rtl ? -1 : 1);
		return o.start ? t >= -n.width * Z.dragCommit : t > n.width * Z.dragCommit;
	};
	return {
		get pressed() {
			return a.pressed;
		},
		layout(e) {
			n = e;
		},
		setChecked(e, t = !0) {
			r = e, !o && (t ? u(Number(e)) : p(i, +!!e));
		},
		press(e, t) {
			if (o) return;
			let s = e >= n.width / 2 !== n.rtl;
			o = {
				x: e,
				origin: i.value,
				start: r,
				oppositeHalf: s !== r,
				moved: !1,
				landing: r
			}, a.press(t);
		},
		drag(e) {
			if (!o || (o.moved ||= Math.abs(e - o.x) > Z.dragSlop, !o.moved) || (o.landing = f(e), n.travel <= 0)) return;
			let t = (e - o.x) * (n.rtl ? -1 : 1), r = o.origin + t / n.travel, i = z(r, 0, 1);
			u(i + (s() ? 0 : h(r - i, Z.pullLimit)), !0);
		},
		release(e, t) {
			let n = o;
			if (!n) return null;
			if (o = null, a.release(t), !e) return u(Number(r)), null;
			let i = n.moved ? n.landing : !r;
			return u(Number(i)), i;
		},
		advance(e, t) {
			s() && i.active && p(i, i.target);
			let c = n.travel * (n.rtl ? -1 : 1), u = Math.min(e, .1), d;
			do {
				let e = Math.min(u, 1 / 120);
				l(i, e), u -= e, d = a.advance(e, t - u * 1e3, i.value * c);
			} while (u > 0);
			let f = i.value - z(i.value, 0, 1), m = Math.min(1, Math.abs(f) / Z.pullLimit), h = i.value * c;
			return {
				...d,
				stretch: Math.min(Z.stretchMax, d.stretch + m * d.progress * Z.stretchMax),
				position: i.value,
				offset: h,
				on: o?.moved ? o.landing : r,
				moving: i.active || d.moving
			};
		}
	};
}
//#endregion
//#region vendor/moerat/src/motion/slider.ts
function Yn(e = {}) {
	let t = ln(), n = c(), r = c(), { deform: i } = X, a = {
		value: 0,
		rate: 0
	}, o = a, s = Nn(), f = 1, m = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return m;
		},
		press(e, n = !1) {
			m || (m = !0, f = n ? -1 : 1, _ = e, dn(t, X.lift));
		},
		release(e) {
			m && (m = !1, Q(t, Math.max(0, e - _) / 1e3, X.lift), _ = e, fn(t, X.lift));
		},
		advance(c, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) p(t.value, +!!m), t.phase = m ? "peaked" : "resting", p(r, 0);
			else {
				Q(t, Math.max(0, v - _) / 1e3, X.lift), _ = Math.max(_, v);
				let e = m ? h(b, X.pullLimit) : 0;
				e !== r.target && d(r, e, X.edge), l(r, c);
			}
			let S = z(t.value.value, 0, 1);
			if (!g || x || !m && !n.active && !pn(t) ? p(n, y) : y !== n.target && d(n, y, X.follow), g = !0, x || S === 0) l(n, c), o = a, s.stretch = s.rate = s.pace = 0;
			else {
				let e = Math.min(c, .1), t = n.velocity;
				l(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let a = Math.min(r, 1 / 120), c = n.velocity + (t - n.velocity) * (r / e);
					o = u(o.value, o.rate, c * f, i.spring, a), Pn(s, c, i, a);
				}
				!n.active && Math.abs(o.value * i.lag) < .01 && Math.abs(o.rate * i.lag) < .1 && (o = a);
			}
			let C = n.velocity * f, w = z((o.value - C) * i.lag, -i.maxOffset, i.maxOffset), T = Math.abs(r.value) / X.pullLimit, E = z(s.stretch + T * X.pullStretch, i.narrowest, i.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: r.value,
				stretch: E * S,
				moving: pn(t) || n.active || r.active || In(s) || o !== a
			};
		}
	};
}
//#endregion
export { ft as computedRadii, qt as createGlassScene, Un as createHighlightMachine, zn as createLensMachine, jn as createPressMachine, Yn as createSliderMachine, Jn as createSwitchMachine, Wn as highlightShapes, Hn as lensRoom, Bn as lensShapes, q as press, Mn as pressShapes, Kt as primeEngineModules, T as resolveColor, ze as resolveRadii, Sn as sameShapes, X as slider, Z as thumb, qn as thumbShapes };
