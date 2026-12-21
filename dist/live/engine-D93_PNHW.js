import { S as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, t as p, u as m, v as h, w as g, x as _, y as v } from "./rubber-band-C0HyEUaB.js";
import { a as y, c as b, n as x, o as S, s as C, t as w } from "./segment-density-BC1mi86t.js";
import { n as T, t as E } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/core/adapt.ts
var D = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function ee(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var O = {
	light: [.34, .48],
	dark: [.46, .63]
}, k = .35, A = .25, j = 1.5, M = .5, te = .29, ne = .55, re = .06, ie = 1, ae = 88;
function oe(e) {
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
function se(e, t, n) {
	return n ? !1 : Math.min(e, t) <= ae;
}
function ce(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function le(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? N(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return N(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = O[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function N(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function ue(e, t, n, r) {
	if (!n || le(e, r, t) !== le(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = _e(n), t = _e(r);
		return Math.abs(t.dim - e.dim) >= re || Math.abs(t.frost - e.frost) >= ie;
	}
	return D.some((e) => Math.abs(r[e] - n[e]) > de);
}
var de = .03, fe = .45;
function pe(e, t, n) {
	let r = t.kind === "clear" ? fe : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of D) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function me(e, t, n) {
	return ue(t, e.tone, e.target, n) ? {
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
function he(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of D) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of D) n[e] /= t;
	return n;
}
var ge = (e) => P(.1, .4, e.detail);
function _e(e) {
	let t = ge(e);
	return {
		dim: k * P(.3, .75, Math.max(e.luma, 2 * e.bright)) + A * t * P(.03, .2, e.bright),
		frost: 3 * t
	};
}
function ve(t, n, r, i) {
	let a = Math.max(0, Math.min(r, .1)), o = t.target, s = t.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (n.kind === "clear" ? ne : te)), t = s, r = { ...t };
		for (let n of D) r[n] = t[n] + (o[n] - t[n]) * e;
		D.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = le(n, o ?? s, t.tone), u = t.tone, d = null, f = 0;
	l !== t.tone && (f = (t.pending === l ? t.pendingFor : 0) + a, !t.shown || n.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, c = !0));
	let p = +((n.kind === "clear" || !n.flips ? n.appearance : u) === "dark"), m = a / e, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = t.mix;
	i || !n.flips || !t.shown ? g = p : g !== p && (g = h(g, p), g !== p && (c = !0));
	let _ = +(u === "dark"), v = t.labels;
	return i || !t.shown ? v = _ : v !== _ && (v = h(v, _), v !== _ && (c = !0)), s === t.shown && u === t.tone && g === t.mix && v === t.labels && d === t.pending && f === t.pendingFor ? {
		state: t,
		moving: c
	} : {
		state: {
			...t,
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
function ye(e, t, n) {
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
function be(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = ge(t);
	if (e.kind === "clear") {
		let n = _e(t), i = Math.max(e.frost, Se(n.frost)), a = r * r * (3 - 2 * r);
		return xe({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	let a = Math.round(i * 12) / 64, o = a === 0 ? e : {
		...e,
		lift: e.lift * (1 - a) + (1 - r) * a,
		gain: e.gain * (1 - a),
		curve: e.curve * (1 - a),
		saturation: e.saturation * (1 - a)
	}, s = o.shadow;
	if (!s) return xe(o);
	let c = t.luma * (1 - i) * (1 - P(.1, .4, t.contrast)), l = (1 + j * i) * (1 - M * P(.6, .95, c));
	return xe({
		...o,
		shadow: {
			...s,
			color: [
				0,
				0,
				0,
				Math.min(1, s.color[3] * l)
			]
		}
	});
}
function xe(e) {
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
function Se(e) {
	return Math.round(e / 1.5) * 1.5;
}
function P(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var F = (e) => Math.min(1, Math.max(0, e)), I = (e, t, n) => e + (t - e) * n;
function Ce(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : F(e);
}
function L(e) {
	return F((e - 64) / 96);
}
var we = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, Te = {
	light: {
		sharp: 0,
		rimSharp: 0
	},
	dark: {
		sharp: 0,
		rimSharp: 0
	}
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
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : L(a), s = Ee[n], c = F(e.shadowLift ?? 0), l = e.floating ? je(i) : c > 0 ? Ae(ke(o), je(i), c) : ke(o), u = e.preset === "ios-dark" || e.preset === "ios-light";
	if (t === "clear") {
		let i = u && e.clearStyle === "system";
		return {
			kind: t,
			appearance: n,
			frost: e.floating ? 3 : 0,
			...we,
			sharp: 0,
			rimSharp: 0,
			lift: i ? 32 / 255 : 0,
			gain: i ? 1.035 : 1,
			curve: i ? .16 : 0,
			saturation: 1,
			...s,
			tint: r,
			dim: 0,
			shadow: l
		};
	}
	let f = Ce(e.tintAmount), p = u ? d(i, f, a) : De[n], m = u ? 0 : f - .5, h = 1 - (i ? .3 : .5) * m;
	return {
		kind: t,
		appearance: n,
		frost: p.frost * (1 + .8 * m),
		...we,
		dispersion: 0,
		...Te[n],
		lift: i ? p.lift : F(p.lift * (1 + .5 * m)),
		gain: p.gain * h,
		curve: p.curve * h,
		saturation: p.saturation * (1 - .4 * m),
		...s,
		shine: u ? .17 : i ? .275 : .198,
		sheen: u ? .048 : s.sheen,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: l
	};
}
function ke(e) {
	let t = I(2.2, 12, e);
	return {
		x: 0,
		y: I(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			I(.012, .06, e)
		]
	};
}
function Ae(e, t, n) {
	return {
		x: I(e.x, t.x, n),
		y: I(e.y, t.y, n),
		blur: I(e.blur, t.blur, n),
		spread: I(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			I(e.color[3], t.color[3], n)
		]
	};
}
function je(e) {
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
function Me(e, t = 0) {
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
var R = (e, t, n) => Math.min(n, Math.max(t, e)), Ne = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function Pe(e, t, n = t, r = {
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
var Fe = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Ie = (e) => [
	e,
	e,
	e,
	e
], Le = (e) => Ie(Math.max(0, Math.min(e.width, e.height) / 2));
function Re(e, t) {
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
var ze = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function Be(e, t) {
	return e === "capsule" ? Le(t) : Re(typeof e == "number" ? Ie(e) : e, t);
}
function Ve(e, t, n, r) {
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
function He(e, t) {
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
function Ue(e = document.body) {
	let t = document.createElement("div");
	t.className = l, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", "");
	let n = document.createElement("div");
	n.className = o;
	let r = document.createElement("div");
	r.style.height = "400px", n.append(r), t.append(n), e.append(t);
	let i = document.createElement("span");
	i.className = s;
	let a = !0, c = -Infinity, u = !1;
	return {
		pace(e) {
			e - c < 250 || (c = e, n.scrollTo({
				top: a ? 200 : 0,
				behavior: "smooth"
			}), a = !a);
		},
		start() {
			u || (u = !0, t.append(i));
		},
		rest() {
			u = !1, c = -Infinity, i.remove();
		},
		remove() {
			i.remove(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/render/rect.ts
var We = [
	0,
	0,
	0,
	0
];
function Ge(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function Ke(e, t) {
	return Ge(e) ? t : Ge(t) ? e : [
		Math.min(e[0], t[0]),
		Math.min(e[1], t[1]),
		Math.max(e[2], t[2]),
		Math.max(e[3], t[3])
	];
}
function qe(e, t, n, r) {
	return [
		e,
		t,
		e + n,
		t + r
	];
}
//#endregion
//#region vendor/moerat/src/render/read-bounds.ts
var Je = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function Ye(e) {
	let t = We;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = Ke(t, qe(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var Xe = 2.5;
function Ze(e) {
	let t = Math.min(4, Math.max(1, e / Xe));
	return Math.max(t, 2.5 * e / 16);
}
function z(e) {
	return Math.min(16, Math.ceil(2.5 * e / Ze(e)));
}
function Qe(e) {
	if (e <= 0) return 0;
	let t = Ze(e);
	return (z(e) + 2) * t + 2;
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var $e = {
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
}, B = "liquid-glass", et = "worker.", tt = /* @__PURE__ */ new Set();
function nt(e) {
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
			if (!tt.has(e)) {
				tt.add(e);
				try {
					performance.mark(e, { detail: { source: B } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(et) ? t : et + t, n.count, n.ms);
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
var V = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function rt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function it(e, t, r) {
	let i = document.createElement("div");
	i.className = v, i.setAttribute("aria-hidden", "true"), i.setAttribute("data-lg-ignore", "");
	let a = document.createElement("div");
	a.className = n;
	let o = document.createElement("div");
	o.style.width = `${V.extent}px`, o.style.height = `${V.extent}px`, a.append(o), i.append(a), e.append(i);
	let s = V.extent / 2 - V.extent / 2 % V.period, c = new AbortController(), l = {
		passive: !0,
		signal: c.signal
	}, u = 1, d = 0, f = 0, p = null, m = !1, h = 0, g = 0, _ = {
		left: 0,
		top: 0
	}, y = null, b = !1, x = () => a.scrollLeft + d, S = () => a.scrollTop + f, C = () => p ? {
		x: p.x - (x() - p.left) / u,
		y: p.y - (S() - p.top) / u
	} : null, w = () => {
		u = Math.max(1, window.devicePixelRatio || 1), a.style.width = `${e.clientWidth * u}px`, a.style.height = `${e.clientHeight * u}px`, a.style.transform = `scale(${1 / u})`;
	}, T = (e = !1) => {
		if (!e && (h > 0 || p || m)) return;
		let t = (e) => {
			let t = e - s;
			return t - t % V.period;
		}, n = t(a.scrollLeft), r = t(a.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: a.scrollLeft,
			top: a.scrollTop
		};
		a.scrollLeft = i.left - n, a.scrollTop = i.top - r, d += i.left - a.scrollLeft, f += i.top - a.scrollTop;
	}, E = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			m && (m = !1, y?.(), y = null, p = null, t.rest?.()), T();
		}, V.idleMs);
	}, D = () => {
		let e = C();
		if (r.telemetry.tick($e.inputSample), !e) return;
		let n = {
			left: x(),
			top: S()
		};
		n.left === _.left && n.top === _.top || (_ = n, r.telemetry.tick($e.inputUnique), m ? t.coast?.(e) : t.move(e));
	}, ee = (e) => {
		window.clearTimeout(g), m = !1, p || T(!0), p = {
			x: e.x,
			y: e.y,
			left: x(),
			top: S()
		}, _ = {
			left: p.left,
			top: p.top
		}, y ??= r.addSampler(D), r.wake();
	}, O = (e) => {
		if (b) {
			if (b = !1, t.up(e), e && t.coast) {
				m = !0, E();
				return;
			}
			p = null, y?.(), y = null, rt(a, V.haltFrames), E();
		}
	}, k = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || b) return;
		let n = k(e);
		t.down(n) && (b = !0, ee(n));
	}, { signal: c.signal });
	let A = (e) => {
		h = e.targetTouches.length, h === 0 && (O(e.type === "touchend"), E());
	};
	a.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, r.wake();
	}, l), a.addEventListener("touchend", A, l), a.addEventListener("touchcancel", A, l), a.addEventListener("scroll", () => {
		E(), r.wake();
	}, l), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let j = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	j?.observe(e);
	let M = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, te = () => {
		M?.removeEventListener?.("change", te), M = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, M?.addEventListener?.("change", te), w();
	};
	return M?.addEventListener?.("change", te), w(), T(!0), {
		element: i,
		get active() {
			return b;
		},
		destroy() {
			c.abort(), j?.disconnect(), M?.removeEventListener?.("change", te), window.clearTimeout(g), y?.(), i.remove();
		}
	};
}
function at(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var ot = 4, st = [.05, .95];
function ct(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = _, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (st[0] ?? 0) || e.intersectionRatio >= (st[1] ?? 1)) && (n = !1, e());
	}, { threshold: st });
	return r.observe(t), {
		arm() {
			let e = ot / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/pacer.ts
var H = {
	displayHz: 120,
	samplesPerFrame: 2,
	leadMs: 1,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, lt = 1e3 / H.displayHz - 500 / H.displayHz / H.samplesPerFrame - .5, ut = 1e3 / H.displayHz / H.samplesPerFrame;
function dt(e) {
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
		!_.active || _.pinned || (window.clearTimeout(_.hold), _.hold = window.setTimeout(y, H.holdMs));
	}, S = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), T?.arm(), x();
	}, C = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (h && i - f < lt && i - p < lt) {
				w();
				return;
			}
			if (!h && !g && i - m < lt && i - d <= H.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, H.stepCapFrames / H.displayHz);
		if (c && (n || i - f >= lt) && e.inFlight() < H.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick($e.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick($e.gap, i - t)), d = i;
		} else c && i - p >= lt ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > H.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + H.leadMs) / ut) * ut - H.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + ut / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = ct(() => D.wake()), E = () => {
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
function ft(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function pt(e, t, n) {
	return Re([
		ft(e.borderTopLeftRadius, t, n),
		ft(e.borderTopRightRadius, t, n),
		ft(e.borderBottomRightRadius, t, n),
		ft(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function mt(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var U = /* @__PURE__ */ new WeakMap();
function W(e) {
	let t = U.get(e);
	return t || (t = getComputedStyle(e), U.set(e, t)), t;
}
var ht = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function gt(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * ht(n ?? W(e));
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
		s *= ht(e === 0 && n ? n : W(r)), t.set(r, s);
	}
	return s;
}
function _t(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function vt(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function yt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function bt(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var xt = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function St(e) {
	for (let t of xt) e.style[t] = "";
}
function Ct(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function wt(e, t, n) {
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
var Tt = /* @__PURE__ */ new WeakMap();
function Et(e, t) {
	let n = Tt.get(e);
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
		}, Tt.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), Tt.delete(e));
		}
	};
}
var Dt = -3 * Math.PI / 4;
function Ot(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return Dt;
}
function kt(e, t, n, r = .09) {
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
var At = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), jt = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], Mt = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, Nt = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, Pt = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, Ft = {}, It = 300, Lt = 24, Rt = 120, zt = (e) => !e || e[3] === 0, Bt = /var\(|currentcolor|light-dark\(|color-mix\(/i, Vt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Ht = (e, t) => t && !e.matches(Vt), Ut = { matches: !1 }, Wt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? Ut : Ut, Gt = (e, t, n) => e ? ee(S(e, t, n ?? void 0)) : null, Kt = null;
function qt(e, t) {
	Kt = {
		createRenderClient: e,
		createCapture: t
	};
}
function Jt(e = {}) {
	let n = e.root ?? document.body, r = n.ownerDocument;
	h(r);
	let i = E(), a = nt({ enabled: e.telemetry ?? !1 });
	a.mark("liquid-glass:scene");
	let o = Wt("(prefers-color-scheme: dark)"), s = Wt("(prefers-reduced-motion: reduce)"), c = Wt("(pointer: coarse)"), l = e.appearance ?? "auto", u = e.material ?? "regular", d = e.preset, f = e.tintAmount, p = e.clearStyle, m = e.backdrop, g = e.adaptive ?? !0, _ = e.specular ?? !1, v = (e) => e.options.specular ?? _, D = () => l === "auto" ? o.matches ? "dark" : "light" : l, O = (e) => e.options.appearance ?? D(), k = (e) => e.options.adaptive ?? g, A = (e) => (e.options.material ?? u) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && se(e.size.width, e.size.height, e.options.floating), j = 0, M = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === j)) return n;
		let r = Bt.test(t), i = S(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = ee(i), n.frame = j, n;
	}, te = (e) => ({
		kind: e.options.material ?? u,
		appearance: O(e),
		flips: A(e),
		tintTone: M(e).tone
	}), ne = null, re = (e = !1) => {
		if (I || F || !B || !et) return;
		let t = le();
		ne && t.every((e, t) => e === ne?.[t]) && !e || (ne = t, B.destroy(), B = et(n, st, { backdrop: t }));
	}, ie = [], ae = null, le = () => {
		let e = null;
		if (m && ae?.option === m ? e = ae.color : m && (e = S(m, n), Bt.test(m) || (ae = {
			option: m,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = n; e; e = e.parentElement, t += 1) {
			let n = ie[t];
			n?.node !== e && (ie.length = t, n = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, ie.push(n));
			let r = n.style.backgroundColor;
			r !== n.text && (n.text = r, n.color = y(r));
			let i = n.color;
			if (i && !zt(i)) return i;
		}
		return D() === "dark" ? [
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
	}, N = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Map(), de = [], fe = [], ge = (e) => {
		let t = de;
		t.length = 0;
		for (let n of N.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !k(n) || e(n) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (ue.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ue, r = fe, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= Lt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= Lt, a = (e, t) => (e.options.material ?? u) === (t.options.material ?? u) && O(e) === O(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > Lt) break;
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
	}, _e = /* @__PURE__ */ new Map(), xe = /* @__PURE__ */ new Set(), Se = 1, P = 0, F = !1, I = null, Ce = !0, L = !0, we = !0, Te = !0, Ee = !0, De = "", ke = !1, Ae = !1, je = !1, R = 0, Ne = window.innerWidth, Pe = window.innerHeight, Ie = x(window.devicePixelRatio || 1, window.visualViewport?.scale ?? 1), Re = !1, ze = -Infinity, Ve = -Infinity, We = new Float32Array(), Ge = !1, Ke = [], qe = 0, Xe = 0, Ze = () => {
		qe = 0, !F && !I && a.mark("liquid-glass:drawn");
		let e = Ke.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, z = null, B = null, et = null, tt = /* @__PURE__ */ new Set(), V = null, rt = null, ot = /* @__PURE__ */ new Map(), st = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => N.keys(),
		surfaceRect(e) {
			if (!je) return null;
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : Pt : null;
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = Ye({ shapes: cn(t) }), u = Qe(Je(sn(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => n.getRootNode() === r ? U.scriptedAnimations() : null,
		onScrolled() {
			ze = performance.now(), L = !0, $.requestFrame();
		},
		send(e, t) {
			if (z) z.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => ke || Ae || U.active,
		telemetry: a
	}, ct = (e, t) => {
		if (!(F || I)) {
			a.mark("liquid-glass:engine"), et = t, z = e({
				desynchronized: T(),
				telemetry: a,
				onError: (e) => queueMicrotask(() => yn(e)),
				onLost: () => {
					xt(), qe = 0;
					for (let e of N.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Ht(e.element, e.options.body));
				},
				onReady: () => {
					F || I || (Ce = !0, W.drawNow());
				}
			}), V = z.onPresented(Qt), rt = z.onBackdrop((e) => {
				a.mark("liquid-glass:first-reading"), j += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = ot.get(t.id);
					e && (e.adapt = pe(e.adapt, te(e), ce(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ue.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : he(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = me(e.adapt, te(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of N.values()) z.attach(e.id, e.canvas);
			ne = le(), B = et(n, st, { backdrop: ne });
			for (let e of tt) e.stop = B.addSource(e.element);
			Ce = !0, L = !0, we = !0, Ee = !0, De = "", z.inFlight() < 2 && W.drawNow();
		}
	}, H = !1, lt = () => {
		H || F || I || (H = !0, queueMicrotask(() => {
			H = !1, !(F || I || !Ce || !z || !B) && z.inFlight() < 2 && W.drawNow();
		}));
	}, ut = i ? Ue(r.body) : null, ft = i ? r.createElement("div") : null;
	ft && (ft.className = t, ft.setAttribute("aria-hidden", "true"), ft.setAttribute("data-lg-ignore", ""), r.body.append(ft));
	let U = He(r, () => {
		L = !0, $.requestFrame();
	}), W = dt({
		gesture: i,
		boost: ut,
		telemetry: a,
		sample() {
			for (let e of xe) e();
		},
		wants(e) {
			if (I) return {
				draw: Ce || ke,
				awake: Re
			};
			let t = U.peek();
			(Ce || ke || t) && (L || Ae || t) ? Ge = !0 : i || Re || e - Ve >= 80 ? (Ve = e, Ge = !1, B?.scrolledFrom(We) && (Ce = !0, L = !0, ze = e)) : Ge = !0;
			let n = Ce || ke || t || U.check(!0);
			return {
				draw: n,
				awake: n || Re || e - ze < Rt
			};
		},
		inFlight: () => z?.inFlight() ?? 0,
		draw: (e, t) => _n(e, t),
		step(e, t) {
			pn(e, t), Ce = !0;
		},
		park() {
			ke = !1, Ae = !1;
		}
	}), ht = 0, xt = () => {
		ht &&= (cancelAnimationFrame(ht), 0);
	}, Tt = () => {
		if (ht = 0, F || I) return;
		let e = !1, t = c.matches ? 40 : 12;
		for (let n of N.values()) {
			n.enterFrom > 0 && Xe >= n.enterFrom && (n.enterPolls += 1, !Jt(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (Nt(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? ht = requestAnimationFrame(Tt) : qe !== 0 && Xe >= qe && Ze();
	}, Ut = () => {
		if (!z || !B || ke || U.active || !B.settled()) return !1;
		for (let e of N.values()) if (e.pendingGeometry) return !1;
		for (let e of N.values()) if (e.visible && !e.culled && k(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function Jt(e) {
		if (e.enterFrom > 0 && Xe >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && B?.invalidate(e.element);
		}
		return !e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && Xe >= e.labelsFrom && (e.labelsShown = !0, e.element.setAttribute("data-lg-labels", ""), e.element.hasAttribute("data-lg-ink") && (e.element.removeAttribute("data-lg-ink"), B?.invalidate(e.element))), !0;
	}
	function Qt(e) {
		a.mark("liquid-glass:first-present"), Xe = e;
		for (let e of N.values()) !Jt(e) && e.enterPolls < 12 && !ht && (ht = requestAnimationFrame(Tt));
		qe !== 0 && e >= qe && !ht && Ze();
	}
	let $t = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), G = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if ($t(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") R += 1, we = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && b(r.oldValue, e.getAttribute("style"))) continue;
				R += 1;
				let t = N.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (we = !0, n = !0);
			} else R += 1;
		}
		if (t) {
			if (U.hint(), n) for (let e of N.values()) e.styleDirty = !0;
			L = !0, $.requestFrame();
		}
	});
	G.observe(n, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let K = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		R += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? N.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, on(e, (e) => e()));
		}
		L = !0, $.requestFrame();
	}) : null, q = new AbortController(), J = {
		passive: !0,
		capture: !0,
		signal: q.signal
	}, en = () => {
		R += 1, ze = performance.now(), L = !0, $.requestFrame();
	};
	window.addEventListener("scroll", en, J);
	let tn = () => {
		R += 1;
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
	]) window.addEventListener(e, tn, J);
	window.addEventListener("resize", en, J), window.visualViewport?.addEventListener("resize", en, J), window.visualViewport?.addEventListener("scroll", en, J), window.addEventListener("touchstart", () => {
		Re = !0, W.pin(!0), W.wake();
	}, J);
	let nn = (e) => {
		e.touches.length > 0 || (Re = !1, W.pin(!1), W.wake());
	};
	window.addEventListener("touchend", nn, J), window.addEventListener("touchcancel", nn, J);
	let rn = () => {
		if (l === "auto") {
			for (let e of N.values()) e.element.setAttribute("data-lg-appearance", O(e));
			Te = !0, $.requestFrame();
		}
	};
	o.addEventListener?.("change", rn);
	let Y = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= pt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : Be(e.options.radius, n);
	}, an = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== R;
		if (o && (e.visibilityChecked = R), !mt(o ? n : Ft, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let l = r !== e.size.width || i !== e.size.height;
		if (l) {
			if (e.options.steady && c.matches && e.placed) {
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
		}), e.screen = Fe(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = yt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, c.matches || (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), c.matches && (l && on(e, (e) => X.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = It + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > Ne + f || d.y > Pe + f ? NaN : gt(n, t, a), l || !s || e.options.radius === null) {
			let t = Y(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, on = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!c.matches || e.host !== "child" || !e.placed) return;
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
		let t = e.options.material ?? u, n = O(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = M(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: l } = e.options, m = o && e.element.hasAttribute("inert") && e.element.matches(Vt), h = k(e), { mix: g, shown: _, tone: v, labels: y } = e.adapt, b = h ? _ : null, x = h && A(e.adaptParent ?? e), S = e.materialInputs, C = S.kind === t && S.tintAmount === f && S.look === n && S.width === r && S.height === i && jt(S.tint, a) && S.floating === o && S.exiting === m && S.flipping === x && S.mix === g && (S.levels === b || S.levels !== null && b !== null && S.levels.luma === b.luma && S.levels.contrast === b.contrast && S.levels.bright === b.bright && S.levels.detail === b.detail) && S.tone === v && S.adapts === h && S.labels === y && S.shadowLift === l;
		if (e.material && C) return e.material;
		S.kind = t, S.tintAmount = f, S.look = n, S.width = r, S.height = i, S.tint = a, S.floating = o, S.exiting = m, S.flipping = x, S.mix = g, S.levels = b, S.tone = v, S.adapts = h, S.labels = y, S.shadowLift = l;
		let w = b ? `${b.luma.toFixed(3)},${b.contrast.toFixed(3)},${b.bright.toFixed(3)},${b.detail.toFixed(3)}` : "", T = `${d}|${t}|${p}|${String(f)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${m}|${x ? g.toFixed(3) : ""}|${w}|${v}|${h ? y.toFixed(3) : ""}|${l.toFixed(3)}`;
		if (!e.material || T !== e.materialKey) {
			let u = (e) => Oe({
				kind: t,
				preset: d,
				clearStyle: p,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: f,
				shadowLift: l
			}), _ = x ? ye(u("light"), u("dark"), g) : u(n), S = be(_, b, v, h ? y : void 0);
			e.material = m ? {
				...S,
				shadow: null
			} : S, e.materialKey = T, e.options.shadowLift > 0 && (e.lifted = !0);
			let C = e.lifted ? Oe({
				kind: t,
				preset: d,
				clearStyle: p,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: f
			}) : _, w = h ? be(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, v) : C;
			e.reach = e.options.bleed ?? Me(w, c) + Math.ceil(s);
		}
		return e.material;
	}, cn = (e) => {
		if (e.shapes) return e.shapes;
		let t = [];
		for (let n of e.layers.values()) t.push(...n);
		let n = t.some((e) => e.role === "body"), r = e.options.smoothing;
		return e.shapes = [...e.options.body && !n ? [{
			role: "body",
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
		for (let t of N.values()) if (v(t)) {
			e = !0;
			break;
		}
		e && !un ? un = Et(window, () => $.requestFrame()) : !e && un && (un.release(), un = null);
	}, pn = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of _e) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, Ae = !0));
		} catch (e) {
			console.error(e);
		}
		return ke = n, Ae = r, {
			moving: n,
			layoutMoving: r
		};
	}, mn = /* @__PURE__ */ new Map(), hn = /* @__PURE__ */ new Set(), gn = [
		0,
		0,
		0,
		0
	], _n = (e, t) => {
		fn = t, j += 1, dn = !1;
		let n = !1;
		for (let e of N.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			mn.clear();
			for (let e of N.values()) e.measured || an(e, mn);
			mn.clear();
		}
		let i = Ae, o = pn(e, t);
		if (Ce = !1, I || F || !z || !B) return !1;
		if (we) {
			we = !1, Te = !0;
			let e = C([...N.keys()].filter((e) => e.isConnected));
			for (let t of N.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? N.get(n) : void 0) ?? null;
			}
		}
		if (Ee) {
			Ee = !1;
			let e = Xt(N.values()), t = e.join();
			t !== De && (De = t, z.prepare(e));
		}
		let c = U.peek() || !(L || i || o.layoutMoving) && U.active;
		c && (R += 1);
		let l = L || i || o.layoutMoving || c;
		L = !1;
		let u = mn;
		u.clear();
		let d = !1;
		a.time($e.measure, () => {
			for (let e of N.values()) !l && e.measured || (an(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && k(t) ? t : null;
		};
		(d || Te) && (Te = !1, ge(f));
		let p = hn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = ue.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = te(e), i = r.tintTone ?? r.appearance;
			if (!k(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...oe(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = ve(e.adapt, r, t, s.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (ke = !0);
			}
			let a = k(e) ? e.adapt.tone : i, o = k(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, X.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), B?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, X.push(() => {
				e.element.setAttribute("data-lg-tone", a), B?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of N.values()) e.visible && m(e);
		re();
		let h = window.devicePixelRatio || 1, g = x(h, window.visualViewport?.scale ?? 1);
		if (g !== Ie) {
			Ie = g;
			for (let e of N.values()) e.options.labelsInGlass && e.element.hasAttribute("data-lg-segmented") && B.invalidate(e.element);
		}
		je = !0;
		try {
			B.flush();
		} catch (e) {
			return X.length = 0, yn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			je = !1;
		}
		a.mark("liquid-glass:first-capture");
		let _ = B.scrollDeltas();
		Ve = e, Ge && !Zt(_, We) && (ze = e, l || (L = !0, $.requestFrame())), Ge = !1, We = _;
		let y = [], b = [], S = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: h
		};
		if (S.width !== Ne) for (let e of N.values()) e.room = null;
		Ne = S.width, Pe = S.height;
		let T = r.documentElement, E = T.scrollWidth - T.clientWidth <= Z + 1, D = T.scrollHeight - T.clientHeight <= ln + 1, ee = 0, O = 0;
		for (let e of N.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = sn(e);
			if (v(e)) {
				let t = e.screen, r = kt(e.lightAngle, Ot(un?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), fn);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(S.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = at(r, e.lensRoom, e.size, cn(e), n.shadow), r = Math.min(r, e.lensRoom));
			let i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (T.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				E && (o = Math.min(r, Math.max(0, Math.floor(t)))), ee = Math.max(ee, (r - Math.max(0, t)) * i);
				let n = (T.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				D && (s = Math.min(r, Math.max(0, Math.floor(n)))), O = Math.max(O, (r - Math.max(0, n)) * a);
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
			if (gn[0] = Math.max(e.bleed[0], d[0]), gn[1] = Math.max(e.bleed[1], d[1]), gn[2] = Math.max(e.bleed[2], d[2]), gn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !vt(e.screen, e.size, gn, cn(e), n.frost, S), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null), b.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = P + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = P + 1), Number.isNaN(e.opacity) && (e.opacity = gt(e.element, u)), e.placedBleed = e.bleed;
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
			let { canvas: m, element: _, host: x } = e, C = Ct(e.size, e.border, e.bleed, x, e.offset);
			g !== h && _.hasAttribute("data-lg-segmented") && (f.rasterDpr = w(g, h, C.width, C.height));
			let k = e.style ? wt(e.style, e.size, e.bleed) : null, A = e.placed, j = A === null || A.left !== C.left || A.top !== C.top || A.width !== C.width || A.height !== C.height, M = x === "child" ? m.parentNode !== _ || _.firstChild !== m : m.nextSibling !== _;
			if (j || A.host !== x || !Mt(A.mirrored, k) || M) {
				let t = A !== null && !M && m.style.display !== "none";
				e.placed = {
					host: x,
					...C,
					mirrored: k
				}, X.push(() => {
					if (M && (bt(m, _, x), x === "child" && St(m)), k && Object.assign(m.style, k), m.style.display = "", t && j) {
						let t = f.rasterDpr ?? h, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...C,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(C.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(C.height * t)))
							}
						}), ht ||= requestAnimationFrame(Tt);
					} else e.pendingGeometry = null, Nt(m, C);
				});
			}
		}
		Z = ee, ln = O, P += 1, z.frame({
			sequence: P,
			time: e,
			viewport: S,
			scroll: _,
			surfaces: y,
			offscreen: b
		});
		for (let e of X.splice(0)) e();
		return u.clear(), p.clear(), dn && (ke = !0), Ke.length && Ut() && (qe = P), !0;
	}, vn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function yn(e) {
		if (!(I || F)) {
			I = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), xt(), B?.destroy(), B = null, V?.(), rt?.(), z?.dispose(), z = null;
			for (let e of N.values()) vn(e);
			$.requestFrame(), Ze();
		}
	}
	let $ = {
		root: n,
		telemetry: a,
		get material() {
			return u;
		},
		get appearance() {
			return D();
		},
		get reducedMotion() {
			return s.matches;
		},
		controllers: i,
		get error() {
			return I;
		},
		addSurface: (e, t = {}) => {
			let n = N.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = Se++, i = !Yt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = _t(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? D());
			let s = Gt(t.tint ?? null, e) ?? t.appearance ?? D();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = At(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, Ee = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", O(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, Ee = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!I || u.enterFrom !== -1 && Ht(e, !0))), B?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, Q()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && c.matches), B?.invalidate(e)), u.material = null, u.shapes = null, Te = !0, $.requestFrame();
				},
				remove() {
					if (N.has(e)) {
						N.delete(e), Ee = !0, Q(), ot.delete(r), u.toneListeners.clear(), u.computedStyle = null, K?.unobserve(e), !I && !F && z?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						we = !0, F || B?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: At(t.smoothing),
					material: t.material ?? null,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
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
				lightAngle: Dt,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...oe(t.appearance ?? D()),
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
				radii: Le({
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
			return N.set(e, u), Q(), ot.set(r, u), K?.observe(e, { box: "border-box" }), we = !0, Ee = !0, I ? vn(u) : (Ht(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), z?.attach(r, o), B?.invalidate(e)), $.requestFrame(), z && B && lt(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? N.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return _e.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				_e.delete(e);
			};
		},
		addSource(e) {
			if (B) return B.addSource(e);
			if (F || I) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return tt.add(t), () => {
				tt.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			B?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			F || (Ce = !0, W.wake());
		},
		get layoutChanged() {
			return L || Ae || U.peek();
		},
		frameOf(e) {
			let t = N.get(e)?.pendingGeometry;
			return {
				next: P + 1,
				shown: t ? -1 : Xe
			};
		},
		drawn() {
			return F || I ? Promise.resolve() : new Promise((e) => {
				Ke.push(e), P > 0 && Xe >= P && Ut() ? Ze() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (u = e.material), "preset" in e && (d = e.preset), "tintAmount" in e && (f = e.tintAmount), "clearStyle" in e && (p = e.clearStyle), e.appearance !== void 0 && (l = e.appearance), e.telemetry !== void 0 && a.setEnabled(e.telemetry), e.adaptive !== void 0 && (g = e.adaptive), e.specular !== void 0 && (_ = e.specular, Q());
			for (let e of N.values()) e.material = null, e.element.setAttribute("data-lg-appearance", O(e));
			Te = !0, e.backdrop !== m && "backdrop" in e && (m = e.backdrop, re(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return i ? it(e, t, {
				addSampler(e) {
					return xe.add(e), () => xe.delete(e);
				},
				wake: () => W.wake(),
				telemetry: a
			}) : null;
		},
		destroy() {
			if (!F) {
				F = !0, xt(), Ze();
				for (let e of N.values()) e.handle.remove();
				W.destroy(), I || B?.destroy(), V?.(), rt?.(), z?.dispose(), G.disconnect(), K?.disconnect(), U.destroy(), q.abort(), o.removeEventListener?.("change", rn), ut?.remove(), ft?.remove(), _e.clear(), xe.clear(), tt.clear(), ie.length = 0, ue.clear(), X.length = 0, mn.clear(), hn.clear(), ot.clear();
			}
		}
	};
	return W.wake(), Kt ? ct(Kt.createRenderClient, Kt.createCapture) : Promise.all([import("./client-B1CK-VPp.js"), import("./capture-BeJddvGL.js")]).then(([e, t]) => {
		qt(e.createRenderClient, t.createCapture), ct(e.createRenderClient, t.createCapture);
	}, (e) => yn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Yt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Xt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function Zt(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var Qt = .99, $t = {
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
}, G = {
	limit: 32,
	crossLimit: 12,
	drift: 1.1,
	resistance: .12,
	squeeze: .38,
	segmentLimit: 6
}, K = {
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
}, q = {
	lift: {
		rise: r({
			dampingRatio: .61,
			response: .315
		}),
		fall: r({
			dampingRatio: .78,
			response: .37
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: r({
		dampingRatio: .95,
		response: .36
	}),
	snap: r({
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
}, J = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, en = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, tn = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: en.narrowest,
	widest: en.widest
}, nn = {
	lift: {
		rise: {
			dampingRatio: .82,
			response: .18
		},
		fall: r({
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
}, rn = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, Y = {
	...nn,
	lift: {
		...nn.lift,
		rise: r({
			dampingRatio: .96,
			response: .255
		}),
		fall: r({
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
	fillFade: r({
		dampingRatio: .98,
		response: .26
	}),
	fillReturn: r({
		dampingRatio: .98,
		response: .38
	}),
	settle: {
		start: .15,
		peak: .222,
		end: .43,
		fillDip: .26,
		labelDim: .145
	},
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
		rise: r({
			dampingRatio: .78,
			response: .16
		}),
		fall: r({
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
	e.phase = "falling", i(e.value, 0, t.fall);
};
function dn(e, t) {
	e.phase = "rising", i(e.value, 1, t.rise);
}
function fn(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : un(e, t);
}
function Q(e, t, n) {
	f(e.value, t);
	let r = e.value.value >= Qt;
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
		case "full": return Math.abs(e.value - 1) > $t.restValue || Math.abs(e.rate) > $t.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var yn = (e, t) => {
	let n = a(e.value, e.rate, 1, $t.rise, t);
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
			let r = a(n.wait, n.waitRate, 1, $t.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = a(e.value, e.rate, 0, $t.fall, t), r = n.value <= $t.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function bn(e, t) {
	for (let n = t; n > 0; n -= $t.slice) $(e, Math.min($t.slice, n));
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
function wn(e, t, n, r, a = G.limit, o = a, s = G.resistance) {
	let c = u(t, n, a, s, o);
	(c.x !== e.x.target || e.x.active) && i(e.x, c.x, r), (c.y !== e.y.target || e.y.active) && i(e.y, c.y, r);
}
function Tn(e, t) {
	i(e.x, 0, t), i(e.y, 0, t);
}
function En(e, t) {
	f(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && m(e, e.target);
}
function Dn(e, t) {
	En(e.x, t), En(e.y, t);
}
var On = (e) => e.x.active || e.y.active;
function kn(e, t, n, r, i = .5, a = .5) {
	let o = t.x.value, s = t.y.value, c = 1 / (1 + Math.abs(s) / Math.max(e.height, 1e-6) * G.squeeze), l = 1 / (1 + Math.abs(o) / Math.max(e.width, 1e-6) * G.squeeze);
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
	return e > 0 ? 1 + R(e * (K.scale - 1), K.minimumGrow, K.measuredSize * (K.scale - 1)) / e : 1;
}
function jn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = ln(), r = mn(), i = Cn(), a = e.pullLimit ?? K.pullLimit, o = () => e.reducedMotion?.() ?? !1;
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
			gn(r), o() || dn(n, K.lift);
		},
		move(e) {
			hn(r) && !o() && wn(i, e, t, K.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			hn(r) && (fn(n, K.lift), Tn(i, K.settle)), _n(r);
		},
		advance(a) {
			bn(r, a), o() ? (m(i.x, 0), m(i.y, 0), m(n.value, 0), n.phase = "resting") : (Q(n, a, K.lift), Dn(i, a));
			let s = 1 + ((e.scale ?? An(t.width)) - 1) * n.value.value;
			return {
				body: Ne(kn(t, i, s, s, K.drift, K.drift)),
				scale: s,
				light: r.value,
				moving: vn(r) || pn(n) || On(i)
			};
		}
	};
}
var Mn = (e, t) => [xn("body", e.body, Re(ze(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], Nn = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Pn(e, t, n, r) {
	if (r <= 0) return;
	let i = g(e, t, n, r) ?? Fn(e, t, n, r);
	e.stretch = R(i.value, n.narrowest, n.widest), e.rate = i.rate, e.pace = i.pace, i.pace === 0 && !In(e) && (e.rate = 0, e.stretch = 0);
}
function Fn(e, t, n, r) {
	let i = Math.min(1, Math.abs(t) / n.fastAt), o = n.jolt * Math.min(0, i - e.pace);
	return {
		...a(e.stretch, e.rate + o, i * n.fastest, n.spring, r),
		pace: i
	};
}
var In = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005;
//#endregion
//#region vendor/moerat/src/motion/lens.ts
function Ln(e) {
	let { start: t, peak: n, end: r } = Y.settle;
	if (e <= t || e >= r) return 0;
	let i = e < n ? (e - t) / (n - t) : (r - e) / (r - n);
	return i * i * (3 - 2 * i);
}
function Rn(e, t, n = {}) {
	let r = e, a = () => n.reducedMotion?.() ?? !1, o = n.profile === "ios", s = o || n.profile === "segmented", l = o ? Y : s ? nn : q, { minLiftMs: u, magnify: d, outsetAlong: p, outsetAcross: h } = l, g = (e, t) => {
		a() ? m(C.x, e) : i(C.x, e, t);
	}, _ = (e) => {
		let t = r.segments[R(e, 0, Math.max(0, r.segments.length - 1))];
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
	}, w = o ? c(1) : null, T = Infinity, E = () => C.touch.phase === "pressed" || C.touch.phase === "dragging", D = () => {
		C.liftHoldUntil = null, fn(C.lift, l.lift);
	}, ee = (e, t) => {
		let { landing: n } = C, { lag: r, spring: a } = q.landing;
		if ((e !== 0 || n.target !== 0) && i(n, e * r, a), !n.active) return;
		let o = n.value;
		if (f(n, t), e !== 0) return;
		let s = o * n.value < 0, c = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(s || c) && m(n, 0);
	}, O = (e, t) => {
		if (C.liftHoldUntil !== null && t + e * 1e3 >= C.liftHoldUntil) {
			let n = Math.max(0, (C.liftHoldUntil - t) / 1e3);
			Q(C.lift, n, q.lift), D(), Q(C.lift, e - n, q.lift);
		} else Q(C.lift, e, q.lift);
		f(C.x, e);
		let n = C.lift.value.value > 0 ? C.x.velocity : 0;
		if (ee(n, e), C.lift.phase === "resting") {
			C.deform.stretch = C.deform.rate = C.deform.pace = 0;
			return;
		}
		let r = C.touch.phase === "pressed" && t >= C.pressedAt + u, i = C.x.params === q.tap && !r;
		Pn(C.deform, n, i ? tn : en, e);
	}, k = () => {
		if (a()) return;
		let { finger: e } = C, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? r.bar.y + r.bar.height / 2
		};
		o && C.touch.phase === "dragging" ? wn(C.bar.pull, {
			x: _(C.touch.index) + e.drag,
			y: t.y
		}, {
			...r.bar,
			x: y(),
			width: b() - y()
		}, l.follow, Y.pullLimit, 0, Y.resistance) : s ? wn(C.bar.pull, t, r.bar, l.follow, G.segmentLimit, 0) : wn(C.bar.pull, t, r.bar, l.follow, G.limit, G.crossLimit);
	}, A = (e, t) => {
		C.touch.phase === "idle" && (C.touch = { phase: "settling" }), C.selected = e, g(_(e), t);
	}, j = () => {
		let e = C.hover.index;
		return !s || e === null || E() || C.lift.value.value > .001 || e === C.selected || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, M = (e) => {
		let { alpha: t, x: n } = C.hover, r = j();
		if (r !== null) {
			let e = _(r);
			a() || t.value <= .001 ? m(n, e) : n.target !== e && i(n, e, J.slide);
		}
		let o = r === null ? 0 : 1;
		a() ? m(t, o) : t.target !== o && i(t, o, J.fade), f(t, e), f(n, e);
	};
	return {
		get selected() {
			return C.selected;
		},
		get touching() {
			return E();
		},
		get dragging() {
			return C.touch.phase === "dragging";
		},
		layout(e) {
			r = e, C.selected = R(C.selected, 0, Math.max(0, e.segments.length - 1)), !E() && !C.x.active ? m(C.x, _(C.selected)) : E() || i(C.x, _(C.selected), C.x.params ?? l.tap);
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
			C.x.target !== r && g(r, l.tap), !a() && (m(C.hover.alpha, 0), dn(C.lift, l.lift), w && i(w, 0, Y.fillFade), !s && (gn(C.bar.light), i(C.bar.grow, 1, q.growRise)));
		},
		move(e) {
			let t = C.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			C.finger.pointerY = e.y;
			let n = t.index, r = e.x - C.finger.originX, i = l.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				k();
				return;
			}
			C.touch = {
				phase: "dragging",
				index: n
			}, C.finger.drag = r, g(R(_(n) + r, y(), b()), l.follow), k();
		},
		release(e, t = performance.now()) {
			let n = C.touch, c = n.phase === "dragging", d = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, f = C.selected;
			C.touch = { phase: "settling" }, s || (_n(C.bar.light), C.bar.grow.target !== 0 && i(C.bar.grow, 0, q.growFall)), a() || Tn(C.bar.pull, o ? Y.recoil : q.recoil), e && d !== null && c ? A(S(_(d) + C.finger.drag), l.snap) : e && d !== null && !r.disabled?.[d] ? A(d, l.tap) : g(_(C.selected), l.tap);
			let p = C.selected !== f && !a() ? C.pressedAt + u : 0;
			return t < p ? C.liftHoldUntil = p : C.lift.phase !== "resting" && D(), C.selected;
		},
		select(e, t = !0) {
			if (!E()) {
				if (!t || a()) {
					C.selected = e, m(C.x, _(e)), m(C.landing, 0);
					return;
				}
				e === C.selected && C.x.target === _(e) || (A(e, l.tap), D());
			}
		},
		advance(e, t) {
			a() && (C.liftHoldUntil = null, C.lift.phase = "resting", m(C.lift.value, 0), m(C.x, C.x.target), m(C.landing, 0), m(C.bar.grow, 0), m(C.bar.pull.x, 0), m(C.bar.pull.y, 0), C.deform.stretch = C.deform.rate = C.deform.pace = 0), s && (C.liftHoldUntil !== null && t >= C.liftHoldUntil && D(), Q(C.lift, e, l.lift)), w && (a() ? (m(w, 1), T = Infinity) : (w.target === 0 && (C.lift.phase === "falling" || C.lift.phase === "resting") && (i(w, 1, Y.fillReturn), T = 0), w.target === 1 && (T += e), f(w, e)));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (s) {
					f(C.x, e);
					let t = C.lift.value.value > 0 ? C.x.velocity : 0;
					Pn(C.deform, t, o ? an : rn, e);
				} else O(e, t - n * 1e3);
			}
			let n = R(C.lift.value.value, 0, 1);
			C.touch.phase === "settling" && !C.x.active && (C.touch = { phase: "idle" }), bn(C.bar.light, e), M(e);
			let c = C.deform.stretch * n, u = o ? on : s ? sn : 2, g = C.x.value, _ = x(g), v = _.width + 2 * p * _.height * n, y = _.height * (1 + 2 * h * n), b = R((n - (s ? 0 : .1)) / .32, 0, 1), S = w ? Ln(T) * (1 - n) : 0, E = R(w ? w.value * (1 - Y.settle.fillDip * S) : 1 - n / .55, 0, 1);
			f(C.bar.grow, e);
			let ee = 1 + (q.pressWidth - 1) * C.bar.grow.value, k = 1 + (q.pressHeight - 1) * C.bar.grow.value;
			Dn(C.bar.pull, e);
			let A = r.bar, j = s ? {
				x: A.x + A.width / 2,
				y: A.y + A.height / 2,
				width: A.width,
				height: A.height
			} : kn(A, C.bar.pull, ee, k, G.drift), te = A.x + A.width / 2, ne = A.y + A.height / 2, re = j.width / Math.max(A.width, 1e-6), ie = j.height / Math.max(A.height, 1e-6), ae = s ? C.bar.pull.x.value : 0, { maxOffset: oe, compress: se } = q.landing, ce = Math.min(oe, _.width * .1, _.height * .16), le = R(C.landing.value, -ce, ce) * (1 - n), N = Math.abs(le), ue = o ? Math.abs(ae) * Y.endCompression : 0, de = Ne({
				x: j.x + (g - te + le) * re + ae * (o ? .83 : .5),
				y: j.y + (_.y - ne) * ie,
				width: (v * (1 + c) - N * se) * (re / ee) + (o ? -ue : Math.abs(ae)),
				height: (y * (1 - u * c) + N + ue) * (ie / k)
			}), fe = C.hover.x.value, pe = x(fe), me = R(C.hover.alpha.value, 0, 1), he = {
				x: j.x + (fe - te) * re,
				y: j.y + (pe.y - ne) * ie,
				width: pe.width * re,
				height: pe.height * ie
			}, ge = !!w?.active || w?.target === 1 && T < Y.settle.end || On(C.bar.pull) || C.bar.grow.active || pn(C.lift) || C.x.active || C.landing.active || vn(C.bar.light) || In(C.deform) || C.liftHoldUntil !== null || C.hover.alpha.active || C.hover.x.active;
			return {
				bar: Ne(j),
				barLight: C.bar.light.value,
				pill: de,
				pillAlpha: E,
				labelDim: Y.settle.labelDim * S,
				lens: de,
				lensAlpha: b,
				lift: n,
				magnify: 1 + (d - 1) * n,
				hoverPill: me > .001 ? Ne(he) : null,
				hoverAlpha: me,
				selected: C.selected,
				moving: ge
			};
		}
	};
}
function zn(e, t) {
	let n = t.bar === "capsule" ? Be("capsule", e.bar) : ze(Be(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [xn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(xn("pill", e.hoverPill, Bn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * J.ink })), e.pillAlpha > .001 && r.push(xn("pill", e.pill, Bn(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint,
		light: t.nativeTrack ? e.labelDim : 0
	})), e.lensAlpha > .001 && r.push(xn("lens", e.lens, Be("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Bn(e, t, n, r) {
	if (r !== null) return Be(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Vn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = t === "ios", { outsetAcross: o, outsetAlong: s } = a ? Y : i ? q : nn, c = a ? an : i ? en : rn, l = a ? on : i ? 2 : sn, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), f = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		f = Math.max(f, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (f += r.width * (q.pressWidth - 1) / 2 + G.limit * (G.drift + .5), f = Math.max(f, (d - r.height) / 2 + G.crossLimit)) : f += a ? Y.pullLimit : G.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, f) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function Hn(e = {}) {
	let t = c(), n = c(), r = c(), a = c(), o = c(0), s = [
		t,
		n,
		r,
		a
	], l, u = !1, d = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		s.forEach((e, r) => {
			let a = n[r] ?? 0;
			t ? i(e, a, cn.slide) : m(e, a);
		});
	};
	return {
		target(s, c) {
			if (!s) {
				u && i(o, 0, cn.fade), u = !1, l = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (o.value < .01 && !u) d(s, !1);
			else if (c !== void 0 && c === l) {
				let e = s.x - t.target, o = s.y - n.target;
				(e !== 0 || o !== 0 || s.width !== r.target || s.height !== a.target) && (t.value += e, n.value += o, t.target = s.x, n.target = s.y, t.active || m(t, s.x), n.active || m(n, s.y), i(r, s.width, cn.slide), i(a, s.height, cn.slide), f && d(s, !1));
			} else d(s, !f);
			l = c, u || i(o, 1, cn.fade), u = !0;
		},
		advance(e) {
			let i = !1;
			for (let t of s) i = f(t, e) || i;
			i = f(o, e) || i;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * cn.leadSeconds, t * cn.maxLead);
			}, l = c(t, r.value), u = c(n, a.value);
			return {
				rect: {
					x: t.value + Math.min(l, 0),
					y: n.value + Math.min(u, 0),
					width: r.value + Math.abs(l),
					height: a.value + Math.abs(u)
				},
				alpha: Math.max(0, Math.min(1, o.value)),
				moving: i
			};
		}
	};
}
var Un = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = Be(t, e.rect), a = r ? Ve(e.rect, r.size, r.radii, i) : i;
	return [xn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Wn(e = {}) {
	let t = ln(), n = c(), r = !1, a = 0, o = null, s = null;
	return {
		get pressed() {
			return r;
		},
		press(e) {
			r || (r = !0, a = e, o = e + Z.minLiftMs, dn(t, Z.lift));
		},
		release(e) {
			r && (r = !1, o = Math.max(e, o ?? e));
		},
		advance(c, l, u) {
			let d = e.reducedMotion?.() ?? !1;
			d ? (m(t.value, +!!r), t.phase = r ? "peaked" : "resting", m(n, 0), o = null) : (!r && o !== null && l >= o && (Q(t, Math.max(0, o - a) / 1e3, Z.lift), fn(t, Z.lift), a = o, o = null), Q(t, Math.max(0, l - a) / 1e3, Z.lift)), a = l;
			let p = R(t.value.value, 0, 1), h = s !== null && c > 0 ? Math.abs(u - s) / c : 0;
			s = u;
			let g = Math.min(Z.stretchMax, h * Z.stretchPerSpeed) * p;
			return !d && p > 0 ? (g !== n.target && i(n, g, Z.stretchSpring), f(n, c)) : (n.active || n.value !== 0) && m(n, 0), {
				progress: p,
				stretch: R(n.value, -Z.stretchMax, Z.stretchMax) * p,
				moving: pn(t) || !r && o !== null || n.active
			};
		}
	};
}
function Gn(e, t, n = !1, r = "switch") {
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
	return n ? Pe(l, d, u) : Pe(l, u, d);
}
function Kn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Gn(e, t, n, r);
	return [xn(r === "slider" ? "slider" : "thumb", i, Be("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function qn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, a = c(+!!e), o = Wn(t), s = null, l = () => t.reducedMotion?.() ?? !1, u = (e, t = !1) => {
		l() ? m(a, e) : (a.active || e !== a.value) && i(a, e, t ? Z.follow : Z.travel);
	}, d = (e) => {
		if (!s) return r;
		if (!s.oppositeHalf) return e >= n.width / 2 !== n.rtl;
		let t = (e - s.x) * (n.rtl ? -1 : 1);
		return s.start ? t >= -n.width * Z.dragCommit : t > n.width * Z.dragCommit;
	};
	return {
		get pressed() {
			return o.pressed;
		},
		layout(e) {
			n = e;
		},
		setChecked(e, t = !0) {
			r = e, !s && (t ? u(Number(e)) : m(a, +!!e));
		},
		press(e, t) {
			if (s) return;
			let i = e >= n.width / 2 !== n.rtl;
			s = {
				x: e,
				origin: a.value,
				start: r,
				oppositeHalf: i !== r,
				moved: !1,
				landing: r
			}, o.press(t);
		},
		drag(e) {
			if (!s || (s.moved ||= Math.abs(e - s.x) > Z.dragSlop, !s.moved) || (s.landing = d(e), n.travel <= 0)) return;
			let t = (e - s.x) * (n.rtl ? -1 : 1), r = s.origin + t / n.travel, i = R(r, 0, 1);
			u(i + (l() ? 0 : p(r - i, Z.pullLimit)), !0);
		},
		release(e, t) {
			let n = s;
			if (!n) return null;
			if (s = null, o.release(t), !e) return u(Number(r)), null;
			let i = n.moved ? n.landing : !r;
			return u(Number(i)), i;
		},
		advance(e, t) {
			l() && a.active && m(a, a.target);
			let i = n.travel * (n.rtl ? -1 : 1), c = Math.min(e, .1), u;
			do {
				let e = Math.min(c, 1 / 120);
				f(a, e), c -= e, u = o.advance(e, t - c * 1e3, a.value * i);
			} while (c > 0);
			let d = a.value - R(a.value, 0, 1), p = Math.min(1, Math.abs(d) / Z.pullLimit), h = a.value * i;
			return {
				...u,
				stretch: Math.min(Z.stretchMax, u.stretch + p * u.progress * Z.stretchMax),
				position: a.value,
				offset: h,
				on: s?.moved ? s.landing : r,
				moving: a.active || u.moving
			};
		}
	};
}
//#endregion
//#region vendor/moerat/src/motion/slider.ts
function Jn(e = {}) {
	let t = ln(), n = c(), r = c(), { deform: o } = X, s = {
		value: 0,
		rate: 0
	}, l = s, u = Nn(), d = 1, h = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return h;
		},
		press(e, n = !1) {
			h || (h = !0, d = n ? -1 : 1, _ = e, dn(t, X.lift));
		},
		release(e) {
			h && (h = !1, Q(t, Math.max(0, e - _) / 1e3, X.lift), _ = e, fn(t, X.lift));
		},
		advance(c, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) m(t.value, +!!h), t.phase = h ? "peaked" : "resting", m(r, 0);
			else {
				Q(t, Math.max(0, v - _) / 1e3, X.lift), _ = Math.max(_, v);
				let e = h ? p(b, X.pullLimit) : 0;
				e !== r.target && i(r, e, X.edge), f(r, c);
			}
			let S = R(t.value.value, 0, 1);
			if (!g || x || !h && !n.active && !pn(t) ? m(n, y) : y !== n.target && i(n, y, X.follow), g = !0, x || S === 0) f(n, c), l = s, u.stretch = u.rate = u.pace = 0;
			else {
				let e = Math.min(c, .1), t = n.velocity;
				f(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let i = Math.min(r, 1 / 120), s = n.velocity + (t - n.velocity) * (r / e);
					l = a(l.value, l.rate, s * d, o.spring, i), Pn(u, s, o, i);
				}
				!n.active && Math.abs(l.value * o.lag) < .01 && Math.abs(l.rate * o.lag) < .1 && (l = s);
			}
			let C = n.velocity * d, w = R((l.value - C) * o.lag, -o.maxOffset, o.maxOffset), T = Math.abs(r.value) / X.pullLimit, E = R(u.stretch + T * X.pullStretch, o.narrowest, o.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: r.value,
				stretch: E * S,
				moving: pn(t) || n.active || r.active || In(u) || l !== s
			};
		}
	};
}
//#endregion
export { pt as computedRadii, Jt as createGlassScene, Hn as createHighlightMachine, Rn as createLensMachine, jn as createPressMachine, Jn as createSliderMachine, qn as createSwitchMachine, Un as highlightShapes, Vn as lensRoom, zn as lensShapes, K as press, Mn as pressShapes, qt as primeEngineModules, S as resolveColor, Be as resolveRadii, Sn as sameShapes, X as slider, Z as thumb, Kn as thumbShapes };
