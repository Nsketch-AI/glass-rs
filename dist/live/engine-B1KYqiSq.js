import { S as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, t as p, u as m, v as h, w as g, x as _, y as v } from "./rubber-band-DyubS8bq.js";
import { a as y, i as b, o as x, r as S } from "./color-2-uedEp3.js";
import { n as C, t as w } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/core/adapt.ts
var T = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function E(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var D = {
	light: [.34, .48],
	dark: [.46, .63]
}, O = .35, k = .25, A = 1.5, j = .5, ee = .29, te = .55, M = .06, ne = 1, re = 88;
function ie(e) {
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
function ae(e, t, n) {
	return n ? !1 : Math.min(e, t) <= re;
}
function oe(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function N(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? se(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return se(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = D[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function se(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function ce(e, t, n, r) {
	if (!n || N(e, r, t) !== N(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = he(n), t = he(r);
		return Math.abs(t.dim - e.dim) >= M || Math.abs(t.frost - e.frost) >= ne;
	}
	return T.some((e) => Math.abs(r[e] - n[e]) > le);
}
var le = .03, ue = .45;
function de(e, t, n) {
	let r = t.kind === "clear" ? ue : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of T) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function fe(e, t, n) {
	return ce(t, e.tone, e.target, n) ? {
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
function pe(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of T) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of T) n[e] /= t;
	return n;
}
var me = (e) => P(.1, .4, e.detail);
function he(e) {
	let t = me(e);
	return {
		dim: O * P(.3, .75, Math.max(e.luma, 2 * e.bright)) + k * t * P(.03, .2, e.bright),
		frost: 3 * t
	};
}
function ge(t, n, r, i) {
	let a = Math.max(0, Math.min(r, .1)), o = t.target, s = t.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (n.kind === "clear" ? te : ee)), t = s, r = { ...t };
		for (let n of T) r[n] = t[n] + (o[n] - t[n]) * e;
		T.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = N(n, o ?? s, t.tone), u = t.tone, d = null, f = 0;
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
function _e(e, t, n) {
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
function ve(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = me(t);
	if (e.kind === "clear") {
		let n = he(t), i = Math.max(e.frost, be(n.frost)), a = r * r * (3 - 2 * r);
		return ye({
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
	if (!s) return ye(o);
	let c = t.luma * (1 - i) * (1 - P(.1, .4, t.contrast)), l = (1 + A * i) * (1 - j * P(.6, .95, c));
	return ye({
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
function ye(e) {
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
function be(e) {
	return Math.round(e / 1.5) * 1.5;
}
function P(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var F = (e) => Math.min(1, Math.max(0, e)), I = (e, t, n) => e + (t - e) * n;
function L(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : F(e);
}
function xe(e) {
	return F((e - 64) / 96);
}
var Se = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, Ce = {
	light: {
		sharp: 0,
		rimSharp: 0
	},
	dark: {
		sharp: 0,
		rimSharp: 0
	}
}, we = {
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
}, Te = {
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
function Ee(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : xe(a), s = we[n], c = F(e.shadowLift ?? 0), l = e.floating ? R(i) : c > 0 ? Oe(De(o), R(i), c) : De(o), u = e.preset === "ios-dark" || e.preset === "ios-light";
	if (t === "clear") return {
		kind: t,
		appearance: n,
		frost: e.floating ? 3 : 0,
		...Se,
		sharp: 0,
		rimSharp: 0,
		lift: u ? 32 / 255 : 0,
		gain: u ? 1.035 : 1,
		curve: u ? .16 : 0,
		saturation: 1,
		...s,
		tint: r,
		dim: 0,
		shadow: l
	};
	let f = L(e.tintAmount), p = u ? d(i, f, a) : Te[n], m = u ? 0 : f - .5, h = 1 - (i ? .3 : .5) * m;
	return {
		kind: t,
		appearance: n,
		frost: p.frost * (1 + .8 * m),
		...Se,
		dispersion: 0,
		...Ce[n],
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
function De(e) {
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
function Oe(e, t, n) {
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
function R(e) {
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
function ke(e, t = 0) {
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
var z = (e, t, n) => Math.min(n, Math.max(t, e)), Ae = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function je(e, t, n = t, r = {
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
var Me = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Ne = (e) => [
	e,
	e,
	e,
	e
], Pe = (e) => Ne(Math.max(0, Math.min(e.width, e.height) / 2));
function Fe(e, t) {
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
var Ie = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function Le(e, t) {
	return e === "capsule" ? Pe(t) : Fe(typeof e == "number" ? Ne(e) : e, t);
}
function Re(e, t, n, r) {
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
function ze(e, t) {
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
function Be(e = document.body) {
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
var Ve = [
	0,
	0,
	0,
	0
];
function He(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function Ue(e, t) {
	return He(e) ? t : He(t) ? e : [
		Math.min(e[0], t[0]),
		Math.min(e[1], t[1]),
		Math.max(e[2], t[2]),
		Math.max(e[3], t[3])
	];
}
function We(e, t, n, r) {
	return [
		e,
		t,
		e + n,
		t + r
	];
}
//#endregion
//#region vendor/moerat/src/render/read-bounds.ts
var Ge = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function Ke(e) {
	let t = Ve;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = Ue(t, We(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var B = 2.5;
function V(e) {
	let t = Math.min(4, Math.max(1, e / B));
	return Math.max(t, 2.5 * e / 16);
}
function qe(e) {
	return Math.min(16, Math.ceil(2.5 * e / V(e)));
}
function Je(e) {
	if (e <= 0) return 0;
	let t = V(e);
	return (qe(e) + 2) * t + 2;
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var Ye = {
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
}, Xe = "liquid-glass", Ze = "worker.", Qe = /* @__PURE__ */ new Set();
function $e(e) {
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
			if (!Qe.has(e)) {
				Qe.add(e);
				try {
					performance.mark(e, { detail: { source: Xe } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(Ze) ? t : Ze + t, n.count, n.ms);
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
	haltFrames: 1
};
function et(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function tt(e, t, r) {
	let i = document.createElement("div");
	i.className = v, i.setAttribute("aria-hidden", "true"), i.setAttribute("data-lg-ignore", "");
	let a = document.createElement("div");
	a.className = n;
	let o = document.createElement("div");
	o.style.width = `${H.extent}px`, o.style.height = `${H.extent}px`, a.append(o), i.append(a), e.append(i);
	let s = H.extent / 2 - H.extent / 2 % H.period, c = new AbortController(), l = {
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
			return t - t % H.period;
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
		}, H.idleMs);
	}, D = () => {
		let e = C();
		if (r.telemetry.tick(Ye.inputSample), !e) return;
		let n = {
			left: x(),
			top: S()
		};
		n.left === _.left && n.top === _.top || (_ = n, r.telemetry.tick(Ye.inputUnique), m ? t.coast?.(e) : t.move(e));
	}, O = (e) => {
		window.clearTimeout(g), m = !1, p || T(!0), p = {
			x: e.x,
			y: e.y,
			left: x(),
			top: S()
		}, _ = {
			left: p.left,
			top: p.top
		}, y ??= r.addSampler(D), r.wake();
	}, k = (e) => {
		if (b) {
			if (b = !1, t.up(e), e && t.coast) {
				m = !0, E();
				return;
			}
			p = null, y?.(), y = null, et(a, H.haltFrames), E();
		}
	}, A = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || b) return;
		let n = A(e);
		t.down(n) && (b = !0, O(n));
	}, { signal: c.signal });
	let j = (e) => {
		h = e.targetTouches.length, h === 0 && (k(e.type === "touchend"), E());
	};
	a.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, r.wake();
	}, l), a.addEventListener("touchend", j, l), a.addEventListener("touchcancel", j, l), a.addEventListener("scroll", () => {
		E(), r.wake();
	}, l), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let ee = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	ee?.observe(e);
	let te = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, M = () => {
		te?.removeEventListener?.("change", M), te = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, te?.addEventListener?.("change", M), w();
	};
	return te?.addEventListener?.("change", M), w(), T(!0), {
		element: i,
		get active() {
			return b;
		},
		destroy() {
			c.abort(), ee?.disconnect(), te?.removeEventListener?.("change", M), window.clearTimeout(g), y?.(), i.remove();
		}
	};
}
function nt(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var rt = 4, it = [.05, .95];
function at(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = _, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (it[0] ?? 0) || e.intersectionRatio >= (it[1] ?? 1)) && (n = !1, e());
	}, { threshold: it });
	return r.observe(t), {
		arm() {
			let e = rt / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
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
}, W = 1e3 / U.displayHz - 500 / U.displayHz / U.samplesPerFrame - .5, G = 1e3 / U.displayHz / U.samplesPerFrame;
function ot(e) {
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
			if (h && i - f < W && i - p < W) {
				w();
				return;
			}
			if (!h && !g && i - m < W && i - d <= U.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, U.stepCapFrames / U.displayHz);
		if (c && (n || i - f >= W) && e.inFlight() < U.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick(Ye.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick(Ye.gap, i - t)), d = i;
		} else c && i - p >= W ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > U.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + U.leadMs) / G) * G - U.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + G / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = at(() => D.wake()), E = () => {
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
function K(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function st(e, t, n) {
	return Fe([
		K(e.borderTopLeftRadius, t, n),
		K(e.borderTopRightRadius, t, n),
		K(e.borderBottomRightRadius, t, n),
		K(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function ct(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var lt = /* @__PURE__ */ new WeakMap();
function ut(e) {
	let t = lt.get(e);
	return t || (t = getComputedStyle(e), lt.set(e, t)), t;
}
var dt = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function ft(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * dt(n ?? ut(e));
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
		s *= dt(e === 0 && n ? n : ut(r)), t.set(r, s);
	}
	return s;
}
function pt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function mt(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function ht(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function gt(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var _t = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function vt(e) {
	for (let t of _t) e.style[t] = "";
}
function yt(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function bt(e, t, n) {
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
var xt = /* @__PURE__ */ new WeakMap();
function St(e, t) {
	let n = xt.get(e);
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
		}, xt.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), xt.delete(e));
		}
	};
}
var Ct = -3 * Math.PI / 4;
function wt(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return Ct;
}
function Tt(e, t, n, r = .09) {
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
var Et = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), Dt = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], Ot = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, kt = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, At = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, jt = {}, Mt = 300, Nt = 24, Pt = 120, Ft = (e) => !e || e[3] === 0, It = /var\(|currentcolor|light-dark\(|color-mix\(/i, Lt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Rt = (e, t) => t && !e.matches(Lt), zt = { matches: !1 }, Bt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? zt : zt, Vt = (e, t, n) => e ? E(b(e, t, n ?? void 0)) : null, Ht = null;
function Ut(e, t) {
	Ht = {
		createRenderClient: e,
		createCapture: t
	};
}
function Wt(e = {}) {
	let n = e.root ?? document.body, r = n.ownerDocument;
	h(r);
	let i = w(), a = $e({ enabled: e.telemetry ?? !1 });
	a.mark("liquid-glass:scene");
	let o = Bt("(prefers-color-scheme: dark)"), s = Bt("(prefers-reduced-motion: reduce)"), c = Bt("(pointer: coarse)"), l = e.appearance ?? "auto", u = e.material ?? "regular", d = e.preset, f = e.tintAmount, p = e.backdrop, m = e.adaptive ?? !0, g = e.specular ?? !1, _ = (e) => e.options.specular ?? g, v = () => l === "auto" ? o.matches ? "dark" : "light" : l, T = (e) => e.options.appearance ?? v(), D = (e) => e.options.adaptive ?? m, O = (e) => (e.options.material ?? u) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && ae(e.size.width, e.size.height, e.options.floating), k = 0, A = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === k)) return n;
		let r = It.test(t), i = b(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = E(i), n.frame = k, n;
	}, j = (e) => ({
		kind: e.options.material ?? u,
		appearance: T(e),
		flips: O(e),
		tintTone: A(e).tone
	}), ee = null, te = (e = !1) => {
		if (F || P || !V || !qe) return;
		let t = re();
		ee && t.every((e, t) => e === ee?.[t]) && !e || (ee = t, V.destroy(), V = qe(n, et, { backdrop: t }));
	}, M = [], ne = null, re = () => {
		let e = null;
		if (p && ne?.option === p ? e = ne.color : p && (e = b(p, n), It.test(p) || (ne = {
			option: p,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = n; e; e = e.parentElement, t += 1) {
			let n = M[t];
			n?.node !== e && (M.length = t, n = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, M.push(n));
			let r = n.style.backgroundColor;
			r !== n.text && (n.text = r, n.color = S(r));
			let i = n.color;
			if (i && !Ft(i)) return i;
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
	}, N = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Map(), ce = [], le = [], ue = (e) => {
		let t = ce;
		t.length = 0;
		for (let n of N.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !D(n) || e(n) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (se.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = se, r = le, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= Nt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= Nt, a = (e, t) => (e.options.material ?? u) === (t.options.material ?? u) && T(e) === T(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > Nt) break;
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
	}, me = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Set(), ye = 1, be = 0, P = !1, F = null, I = !0, L = !0, xe = !0, Se = !0, Ce = !0, we = "", Te = !1, De = !1, Oe = !1, R = 0, z = window.innerWidth, Ae = window.innerHeight, je = !1, Ne = -Infinity, Fe = -Infinity, Ie = new Float32Array(), Re = !1, Ve = [], He = 0, Ue = 0, We = () => {
		He = 0, !P && !F && a.mark("liquid-glass:drawn");
		let e = Ve.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, B = null, V = null, qe = null, Xe = /* @__PURE__ */ new Set(), Ze = null, Qe = null, H = /* @__PURE__ */ new Map(), et = {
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
			if (!Oe) return null;
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : At : null;
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = Ke({ shapes: rn(t) }), u = Je(Ge(nn(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => n.getRootNode() === r ? G.scriptedAnimations() : null,
		onScrolled() {
			Ne = performance.now(), L = !0, $.requestFrame();
		},
		send(e, t) {
			if (B) B.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => Te || De || G.active,
		telemetry: a
	}, rt = (e, t) => {
		if (!(P || F)) {
			a.mark("liquid-glass:engine"), qe = t, B = e({
				desynchronized: C(),
				telemetry: a,
				onError: (e) => queueMicrotask(() => hn(e)),
				onLost: () => {
					ut(), He = 0;
					for (let e of N.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Rt(e.element, e.options.body));
				},
				onReady: () => {
					P || F || (I = !0, K.drawNow());
				}
			}), Ze = B.onPresented(zt), Qe = B.onBackdrop((e) => {
				a.mark("liquid-glass:first-reading"), k += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = H.get(t.id);
					e && (e.adapt = de(e.adapt, j(e), oe(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = se.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : pe(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = fe(e.adapt, j(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of N.values()) B.attach(e.id, e.canvas);
			ee = re(), V = qe(n, et, { backdrop: ee });
			for (let e of Xe) e.stop = V.addSource(e.element);
			I = !0, L = !0, xe = !0, Ce = !0, we = "", B.inFlight() < 2 && K.drawNow();
		}
	}, it = !1, at = () => {
		it || P || F || (it = !0, queueMicrotask(() => {
			it = !1, !(P || F || !I || !B || !V) && B.inFlight() < 2 && K.drawNow();
		}));
	}, U = i ? Be(r.body) : null, W = i ? r.createElement("div") : null;
	W && (W.className = t, W.setAttribute("aria-hidden", "true"), W.setAttribute("data-lg-ignore", ""), r.body.append(W));
	let G = ze(r, () => {
		L = !0, $.requestFrame();
	}), K = ot({
		gesture: i,
		boost: U,
		telemetry: a,
		sample() {
			for (let e of he) e();
		},
		wants(e) {
			if (F) return {
				draw: I || Te,
				awake: je
			};
			let t = G.peek();
			(I || Te || t) && (L || De || t) ? Re = !0 : i || je || e - Fe >= 80 ? (Fe = e, Re = !1, V?.scrolledFrom(Ie) && (I = !0, L = !0, Ne = e)) : Re = !0;
			let n = I || Te || t || G.check(!0);
			return {
				draw: n,
				awake: n || je || e - Ne < Pt
			};
		},
		inFlight: () => B?.inFlight() ?? 0,
		draw: (e, t) => pn(e, t),
		step(e, t) {
			un(e, t), I = !0;
		},
		park() {
			Te = !1, De = !1;
		}
	}), lt = 0, ut = () => {
		lt &&= (cancelAnimationFrame(lt), 0);
	}, dt = () => {
		if (lt = 0, P || F) return;
		let e = !1, t = c.matches ? 40 : 12;
		for (let n of N.values()) {
			n.enterFrom > 0 && Ue >= n.enterFrom && (n.enterPolls += 1, !xt(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (kt(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? lt = requestAnimationFrame(dt) : He !== 0 && Ue >= He && We();
	}, _t = () => {
		if (!B || !V || Te || G.active || !V.settled()) return !1;
		for (let e of N.values()) if (e.pendingGeometry) return !1;
		for (let e of N.values()) if (e.visible && !e.culled && D(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function xt(e) {
		if (e.enterFrom > 0 && Ue >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && V?.invalidate(e.element);
		}
		return !e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && Ue >= e.labelsFrom && (e.labelsShown = !0, e.element.setAttribute("data-lg-labels", ""), e.element.hasAttribute("data-lg-ink") && (e.element.removeAttribute("data-lg-ink"), V?.invalidate(e.element))), !0;
	}
	function zt(e) {
		a.mark("liquid-glass:first-present"), Ue = e;
		for (let e of N.values()) !xt(e) && e.enterPolls < 12 && !lt && (lt = requestAnimationFrame(dt));
		He !== 0 && e >= He && !lt && We();
	}
	let Wt = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), Jt = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Wt(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") R += 1, xe = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && x(r.oldValue, e.getAttribute("style"))) continue;
				R += 1;
				let t = N.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (xe = !0, n = !0);
			} else R += 1;
		}
		if (t) {
			if (G.hint(), n) for (let e of N.values()) e.styleDirty = !0;
			L = !0, $.requestFrame();
		}
	});
	Jt.observe(n, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let Yt = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		R += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? N.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, tn(e, (e) => e()));
		}
		L = !0, $.requestFrame();
	}) : null, q = new AbortController(), J = {
		passive: !0,
		capture: !0,
		signal: q.signal
	}, Y = () => {
		R += 1, Ne = performance.now(), L = !0, $.requestFrame();
	};
	window.addEventListener("scroll", Y, J);
	let Xt = () => {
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
	]) window.addEventListener(e, Xt, J);
	window.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("scroll", Y, J), window.addEventListener("touchstart", () => {
		je = !0, K.pin(!0), K.wake();
	}, J);
	let Zt = (e) => {
		e.touches.length > 0 || (je = !1, K.pin(!1), K.wake());
	};
	window.addEventListener("touchend", Zt, J), window.addEventListener("touchcancel", Zt, J);
	let Qt = () => {
		if (l === "auto") {
			for (let e of N.values()) e.element.setAttribute("data-lg-appearance", T(e));
			Se = !0, $.requestFrame();
		}
	};
	o.addEventListener?.("change", Qt);
	let $t = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= st(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : Le(e.options.radius, n);
	}, en = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== R;
		if (o && (e.visibilityChecked = R), !ct(o ? n : jt, a)) {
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
		}), e.screen = Me(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = ht(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, c.matches || (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), c.matches && (l && tn(e, (e) => an.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = Mt + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > z + f || d.y > Ae + f ? NaN : ft(n, t, a), l || !s || e.options.radius === null) {
			let t = $t(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, tn = (e, t) => {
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
	}, nn = (e) => {
		let t = e.options.material ?? u, n = T(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = A(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: l } = e.options, p = o && e.element.hasAttribute("inert") && e.element.matches(Lt), m = D(e), { mix: h, shown: g, tone: _, labels: v } = e.adapt, y = m ? g : null, b = m && O(e.adaptParent ?? e), x = e.materialInputs, S = x.kind === t && x.tintAmount === f && x.look === n && x.width === r && x.height === i && Dt(x.tint, a) && x.floating === o && x.exiting === p && x.flipping === b && x.mix === h && (x.levels === y || x.levels !== null && y !== null && x.levels.luma === y.luma && x.levels.contrast === y.contrast && x.levels.bright === y.bright && x.levels.detail === y.detail) && x.tone === _ && x.adapts === m && x.labels === v && x.shadowLift === l;
		if (e.material && S) return e.material;
		x.kind = t, x.tintAmount = f, x.look = n, x.width = r, x.height = i, x.tint = a, x.floating = o, x.exiting = p, x.flipping = b, x.mix = h, x.levels = y, x.tone = _, x.adapts = m, x.labels = v, x.shadowLift = l;
		let C = y ? `${y.luma.toFixed(3)},${y.contrast.toFixed(3)},${y.bright.toFixed(3)},${y.detail.toFixed(3)}` : "", w = `${d}|${t}|${String(f)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${p}|${b ? h.toFixed(3) : ""}|${C}|${_}|${m ? v.toFixed(3) : ""}|${l.toFixed(3)}`;
		if (!e.material || w !== e.materialKey) {
			let u = (e) => Ee({
				kind: t,
				preset: d,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: f,
				shadowLift: l
			}), g = b ? _e(u("light"), u("dark"), h) : u(n), x = ve(g, y, _, m ? v : void 0);
			e.material = p ? {
				...x,
				shadow: null
			} : x, e.materialKey = w, e.options.shadowLift > 0 && (e.lifted = !0);
			let S = e.lifted ? Ee({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: f
			}) : g, C = m ? ve(S, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, _) : S;
			e.reach = e.options.bleed ?? ke(C, c) + Math.ceil(s);
		}
		return e.material;
	}, rn = (e) => {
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
	}, an = [], on = 0, X = 0, Z = null, sn = !1, cn = 1 / 60, ln = () => {
		let e = !1;
		for (let t of N.values()) if (_(t)) {
			e = !0;
			break;
		}
		e && !Z ? Z = St(window, () => $.requestFrame()) : !e && Z && (Z.release(), Z = null);
	}, un = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of me) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, De = !0));
		} catch (e) {
			console.error(e);
		}
		return Te = n, De = r, {
			moving: n,
			layoutMoving: r
		};
	}, Q = /* @__PURE__ */ new Map(), dn = /* @__PURE__ */ new Set(), fn = [
		0,
		0,
		0,
		0
	], pn = (e, t) => {
		cn = t, k += 1, sn = !1;
		let n = !1;
		for (let e of N.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			Q.clear();
			for (let e of N.values()) e.measured || en(e, Q);
			Q.clear();
		}
		let i = De, o = un(e, t);
		if (I = !1, F || P || !B || !V) return !1;
		if (xe) {
			xe = !1, Se = !0;
			let e = y([...N.keys()].filter((e) => e.isConnected));
			for (let t of N.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? N.get(n) : void 0) ?? null;
			}
		}
		if (Ce) {
			Ce = !1;
			let e = Kt(N.values()), t = e.join();
			t !== we && (we = t, B.prepare(e));
		}
		let c = G.peek() || !(L || i || o.layoutMoving) && G.active;
		c && (R += 1);
		let l = L || i || o.layoutMoving || c;
		L = !1;
		let u = Q;
		u.clear();
		let d = !1;
		a.time(Ye.measure, () => {
			for (let e of N.values()) !l && e.measured || (en(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && D(t) ? t : null;
		};
		(d || Se) && (Se = !1, ue(f));
		let p = dn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = se.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = j(e), i = r.tintTone ?? r.appearance;
			if (!D(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ie(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = ge(e.adapt, r, t, s.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (Te = !0);
			}
			let a = D(e) ? e.adapt.tone : i, o = D(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, an.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), V?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, an.push(() => {
				e.element.setAttribute("data-lg-tone", a), V?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of N.values()) e.visible && m(e);
		te(), Oe = !0;
		try {
			V.flush();
		} catch (e) {
			return an.length = 0, hn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			Oe = !1;
		}
		a.mark("liquid-glass:first-capture");
		let h = V.scrollDeltas();
		Fe = e, Re && !qt(h, Ie) && (Ne = e, l || (L = !0, $.requestFrame())), Re = !1, Ie = h;
		let g = [], v = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== z) for (let e of N.values()) e.room = null;
		z = b.width, Ae = b.height;
		let x = r.documentElement, S = x.scrollWidth - x.clientWidth <= on + 1, C = x.scrollHeight - x.clientHeight <= X + 1, w = 0, T = 0;
		for (let e of N.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (an.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = nn(e);
			if (_(e)) {
				let t = e.screen, r = Tt(e.lightAngle, wt(Z?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), cn);
				e.lightAngle = r.angle, r.moving && (sn = !0);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(b.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = nt(r, e.lensRoom, e.size, rn(e), n.shadow), r = Math.min(r, e.lensRoom));
			let i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (x.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				S && (o = Math.min(r, Math.max(0, Math.floor(t)))), w = Math.max(w, (r - Math.max(0, t)) * i);
				let n = (x.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				C && (s = Math.min(r, Math.max(0, Math.floor(n)))), T = Math.max(T, (r - Math.max(0, n)) * a);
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
			if (fn[0] = Math.max(e.bleed[0], d[0]), fn[1] = Math.max(e.bleed[1], d[1]), fn[2] = Math.max(e.bleed[2], d[2]), fn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !mt(e.screen, e.size, fn, rn(e), n.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (an.push(() => e.canvas.style.display = "none"), e.placed = null), v.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = be + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = be + 1), Number.isNaN(e.opacity) && (e.opacity = ft(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = rn(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), g.push(f);
			let { canvas: m, element: h, host: y } = e, E = yt(e.size, e.border, e.bleed, y, e.offset), D = e.style ? bt(e.style, e.size, e.bleed) : null, O = e.placed, k = O === null || O.left !== E.left || O.top !== E.top || O.width !== E.width || O.height !== E.height, A = y === "child" ? m.parentNode !== h || h.firstChild !== m : m.nextSibling !== h;
			if (k || O.host !== y || !Ot(O.mirrored, D) || A) {
				let t = O !== null && !A && m.style.display !== "none";
				e.placed = {
					host: y,
					...E,
					mirrored: D
				}, an.push(() => {
					if (A && (gt(m, h, y), y === "child" && vt(m)), D && Object.assign(m.style, D), m.style.display = "", t && k) {
						let t = window.devicePixelRatio || 1, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...E,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(E.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(E.height * t)))
							}
						}), lt ||= requestAnimationFrame(dt);
					} else e.pendingGeometry = null, kt(m, E);
				});
			}
		}
		on = w, X = T, be += 1, B.frame({
			sequence: be,
			time: e,
			viewport: b,
			scroll: h,
			surfaces: g,
			offscreen: v
		});
		for (let e of an.splice(0)) e();
		return u.clear(), p.clear(), sn && (Te = !0), Ve.length && _t() && (He = be), !0;
	}, mn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function hn(e) {
		if (!(F || P)) {
			F = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), ut(), V?.destroy(), V = null, Ze?.(), Qe?.(), B?.dispose(), B = null;
			for (let e of N.values()) mn(e);
			$.requestFrame(), We();
		}
	}
	let $ = {
		root: n,
		telemetry: a,
		get material() {
			return u;
		},
		get appearance() {
			return v();
		},
		get reducedMotion() {
			return s.matches;
		},
		controllers: i,
		get error() {
			return F;
		},
		addSurface: (e, t = {}) => {
			let n = N.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = ye++, i = !Gt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = pt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? v());
			let s = Vt(t.tint ?? null, e) ?? t.appearance ?? v();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = Et(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, Ce = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", T(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, Ce = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!F || u.enterFrom !== -1 && Rt(e, !0))), V?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, ln()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && c.matches), V?.invalidate(e)), u.material = null, u.shapes = null, Se = !0, $.requestFrame();
				},
				remove() {
					if (N.has(e)) {
						N.delete(e), Ce = !0, ln(), H.delete(r), u.toneListeners.clear(), u.computedStyle = null, Yt?.unobserve(e), !F && !P && B?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						xe = !0, P || V?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: Et(t.smoothing),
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
				lightAngle: Ct,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ie(t.appearance ?? v()),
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
				radii: Pe({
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
			return N.set(e, u), ln(), H.set(r, u), Yt?.observe(e, { box: "border-box" }), xe = !0, Ce = !0, F ? mn(u) : (Rt(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), B?.attach(r, o), V?.invalidate(e)), $.requestFrame(), B && V && at(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? N.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return me.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				me.delete(e);
			};
		},
		addSource(e) {
			if (V) return V.addSource(e);
			if (P || F) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Xe.add(t), () => {
				Xe.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			V?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			P || (I = !0, K.wake());
		},
		get layoutChanged() {
			return L || De || G.peek();
		},
		frameOf(e) {
			let t = N.get(e)?.pendingGeometry;
			return {
				next: be + 1,
				shown: t ? -1 : Ue
			};
		},
		drawn() {
			return P || F ? Promise.resolve() : new Promise((e) => {
				Ve.push(e), be > 0 && Ue >= be && _t() ? We() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (u = e.material), "preset" in e && (d = e.preset), "tintAmount" in e && (f = e.tintAmount), e.appearance !== void 0 && (l = e.appearance), e.telemetry !== void 0 && a.setEnabled(e.telemetry), e.adaptive !== void 0 && (m = e.adaptive), e.specular !== void 0 && (g = e.specular, ln());
			for (let e of N.values()) e.material = null, e.element.setAttribute("data-lg-appearance", T(e));
			Se = !0, e.backdrop !== p && "backdrop" in e && (p = e.backdrop, te(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return i ? tt(e, t, {
				addSampler(e) {
					return he.add(e), () => he.delete(e);
				},
				wake: () => K.wake(),
				telemetry: a
			}) : null;
		},
		destroy() {
			if (!P) {
				P = !0, ut(), We();
				for (let e of N.values()) e.handle.remove();
				K.destroy(), F || V?.destroy(), Ze?.(), Qe?.(), B?.dispose(), Jt.disconnect(), Yt?.disconnect(), G.destroy(), q.abort(), o.removeEventListener?.("change", Qt), U?.remove(), W?.remove(), me.clear(), he.clear(), Xe.clear(), M.length = 0, se.clear(), an.length = 0, Q.clear(), dn.clear(), H.clear();
			}
		}
	};
	return K.wake(), Ht ? rt(Ht.createRenderClient, Ht.createCapture) : Promise.all([import("./client-DVnkJwRP.js"), import("./capture-yX8YpLWU.js")]).then(([e, t]) => {
		Ut(e.createRenderClient, t.createCapture), rt(e.createRenderClient, t.createCapture);
	}, (e) => hn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Gt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Kt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function qt(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var Jt = .99, Yt = {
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
}, q = {
	limit: 32,
	crossLimit: 12,
	drift: 1.1,
	resistance: .12,
	squeeze: .38,
	segmentLimit: 6
}, J = {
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
}, Y = {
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
}, Xt = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, Zt = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, Qt = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: Zt.narrowest,
	widest: Zt.widest
}, $t = {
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
}, en = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, tn = {
	...$t,
	lift: {
		...$t.lift,
		rise: {
			dampingRatio: .87,
			response: .19
		},
		fall: r({
			dampingRatio: .88,
			response: .28
		})
	},
	follow: {
		dampingRatio: .92,
		response: .19
	},
	pullLimit: 22,
	resistance: .44,
	recoil: {
		dampingRatio: .85,
		response: .42
	},
	fillReturn: r({
		dampingRatio: .9,
		response: .54
	}),
	outsetAlong: .43,
	outsetAcross: 2 / 7,
	magnify: 1.035,
	followSlopPx: 1,
	minLiftMs: 110
}, nn = {
	spring: {
		dampingRatio: .65,
		response: .19
	},
	fastAt: 620,
	fastest: .081,
	jolt: 1.6,
	narrowest: -.025,
	widest: .092
}, rn = .84, an = 2.4, on = {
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
}, sn = () => ({
	phase: "resting",
	value: c(0)
}), cn = (e, t) => {
	e.phase = "falling", i(e.value, 0, t.fall);
};
function ln(e, t) {
	e.phase = "rising", i(e.value, 1, t.rise);
}
function un(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : cn(e, t);
}
function Q(e, t, n) {
	f(e.value, t);
	let r = e.value.value >= Jt;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? cn(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var dn = (e) => e.value.active || e.phase === "waiting", fn = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), pn = (e) => e.state.phase === "rising" || e.state.phase === "full";
function mn(e) {
	e.state = { phase: "rising" };
}
function hn(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function $(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > Yt.restValue || Math.abs(e.rate) > Yt.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var gn = (e, t) => {
	let n = a(e.value, e.rate, 1, Yt.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function _n(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			gn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			gn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			gn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			gn(e, t);
			let r = a(n.wait, n.waitRate, 1, Yt.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = a(e.value, e.rate, 0, Yt.fall, t), r = n.value <= Yt.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function vn(e, t) {
	for (let n = t; n > 0; n -= Yt.slice) _n(e, Math.min(Yt.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var yn = (e, t, n, r = {}) => ({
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
function bn(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.nativeTrack !== a.nativeTrack || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var xn = () => ({
	x: c(0),
	y: c(0)
});
function Sn(e, t, n, r, a = q.limit, o = a, s = q.resistance) {
	let c = u(t, n, a, s, o);
	(c.x !== e.x.target || e.x.active) && i(e.x, c.x, r), (c.y !== e.y.target || e.y.active) && i(e.y, c.y, r);
}
function Cn(e, t) {
	i(e.x, 0, t), i(e.y, 0, t);
}
function wn(e, t) {
	f(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && m(e, e.target);
}
function Tn(e, t) {
	wn(e.x, t), wn(e.y, t);
}
var En = (e) => e.x.active || e.y.active;
function Dn(e, t, n, r, i = .5, a = .5) {
	let o = t.x.value, s = t.y.value, c = 1 / (1 + Math.abs(s) / Math.max(e.height, 1e-6) * q.squeeze), l = 1 / (1 + Math.abs(o) / Math.max(e.width, 1e-6) * q.squeeze);
	return {
		x: e.x + e.width / 2 + o * i,
		y: e.y + e.height / 2 + s * a,
		width: (e.width * n + Math.abs(o)) * c,
		height: (e.height * r + Math.abs(s)) * l
	};
}
//#endregion
//#region vendor/moerat/src/motion/press.ts
function On(e) {
	return e > 0 ? 1 + z(e * (J.scale - 1), J.minimumGrow, J.measuredSize * (J.scale - 1)) / e : 1;
}
function kn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = sn(), r = fn(), i = xn(), a = e.pullLimit ?? J.pullLimit, o = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return pn(r);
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
			mn(r), o() || ln(n, J.lift);
		},
		move(e) {
			pn(r) && !o() && Sn(i, e, t, J.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			pn(r) && (un(n, J.lift), Cn(i, J.settle)), hn(r);
		},
		advance(a) {
			vn(r, a), o() ? (m(i.x, 0), m(i.y, 0), m(n.value, 0), n.phase = "resting") : (Q(n, a, J.lift), Tn(i, a));
			let s = 1 + ((e.scale ?? On(t.width)) - 1) * n.value.value;
			return {
				body: Ae(Dn(t, i, s, s, J.drift, J.drift)),
				scale: s,
				light: r.value,
				moving: $(r) || dn(n) || En(i)
			};
		}
	};
}
var An = (e, t) => [yn("body", e.body, Fe(Ie(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], jn = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Mn(e, t, n, r) {
	if (r <= 0) return;
	let i = g(e, t, n, r) ?? Nn(e, t, n, r);
	e.stretch = z(i.value, n.narrowest, n.widest), e.rate = i.rate, e.pace = i.pace, i.pace === 0 && !Pn(e) && (e.rate = 0, e.stretch = 0);
}
function Nn(e, t, n, r) {
	let i = Math.min(1, Math.abs(t) / n.fastAt), o = n.jolt * Math.min(0, i - e.pace);
	return {
		...a(e.stretch, e.rate + o, i * n.fastest, n.spring, r),
		pace: i
	};
}
var Pn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005;
//#endregion
//#region vendor/moerat/src/motion/lens.ts
function Fn(e, t, n = {}) {
	let r = e, a = () => n.reducedMotion?.() ?? !1, o = n.profile === "ios", s = o || n.profile === "segmented", l = o ? tn : s ? $t : Y, { minLiftMs: u, magnify: d, outsetAlong: p, outsetAcross: h } = l, g = (e, t) => {
		a() ? m(C.x, e) : i(C.x, e, t);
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
		lift: sn(),
		bar: {
			grow: c(0),
			pull: xn(),
			light: fn()
		},
		deform: jn(),
		landing: c(),
		hover: {
			index: null,
			alpha: c(0),
			x: c(_(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, w = o ? c(1) : null, T = () => C.touch.phase === "pressed" || C.touch.phase === "dragging", E = () => {
		C.liftHoldUntil = null, un(C.lift, l.lift);
	}, D = (e, t) => {
		let { landing: n } = C, { lag: r, spring: a } = Y.landing;
		if ((e !== 0 || n.target !== 0) && i(n, e * r, a), !n.active) return;
		let o = n.value;
		if (f(n, t), e !== 0) return;
		let s = o * n.value < 0, c = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(s || c) && m(n, 0);
	}, O = (e, t) => {
		if (C.liftHoldUntil !== null && t + e * 1e3 >= C.liftHoldUntil) {
			let n = Math.max(0, (C.liftHoldUntil - t) / 1e3);
			Q(C.lift, n, Y.lift), E(), Q(C.lift, e - n, Y.lift);
		} else Q(C.lift, e, Y.lift);
		f(C.x, e);
		let n = C.lift.value.value > 0 ? C.x.velocity : 0;
		if (D(n, e), C.lift.phase === "resting") {
			C.deform.stretch = C.deform.rate = C.deform.pace = 0;
			return;
		}
		let r = C.touch.phase === "pressed" && t >= C.pressedAt + u, i = C.x.params === Y.tap && !r;
		Mn(C.deform, n, i ? Qt : Zt, e);
	}, k = () => {
		if (a()) return;
		let { finger: e } = C, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? r.bar.y + r.bar.height / 2
		};
		o && C.touch.phase === "dragging" ? Sn(C.bar.pull, {
			x: _(C.touch.index) + e.drag,
			y: t.y
		}, {
			...r.bar,
			x: y(),
			width: b() - y()
		}, l.follow, tn.pullLimit, 0, tn.resistance) : s ? Sn(C.bar.pull, t, r.bar, l.follow, q.segmentLimit, 0) : Sn(C.bar.pull, t, r.bar, l.follow, q.limit, q.crossLimit);
	}, A = (e, t) => {
		C.touch.phase === "idle" && (C.touch = { phase: "settling" }), C.selected = e, g(_(e), t);
	}, j = () => {
		let e = C.hover.index;
		return !s || e === null || T() || C.lift.value.value > .001 || e === C.selected || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, ee = (e) => {
		let { alpha: t, x: n } = C.hover, r = j();
		if (r !== null) {
			let e = _(r);
			a() || t.value <= .001 ? m(n, e) : n.target !== e && i(n, e, Xt.slide);
		}
		let o = r === null ? 0 : 1;
		a() ? m(t, o) : t.target !== o && i(t, o, Xt.fade), f(t, e), f(n, e);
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
			r = e, C.selected = z(C.selected, 0, Math.max(0, e.segments.length - 1)), !T() && !C.x.active ? m(C.x, _(C.selected)) : T() || i(C.x, _(C.selected), C.x.params ?? l.tap);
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
			C.x.target !== r && g(r, l.tap), !a() && (m(C.hover.alpha, 0), ln(C.lift, l.lift), w && i(w, 0, tn.lift.rise), !s && (mn(C.bar.light), i(C.bar.grow, 1, Y.growRise)));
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
			}, C.finger.drag = r, g(z(_(n) + r, y(), b()), l.follow), k();
		},
		release(e, t = performance.now()) {
			let n = C.touch, c = n.phase === "dragging", d = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, f = C.selected;
			C.touch = { phase: "settling" }, s || (hn(C.bar.light), C.bar.grow.target !== 0 && i(C.bar.grow, 0, Y.growFall)), a() || Cn(C.bar.pull, o ? tn.recoil : Y.recoil), e && d !== null && c ? A(S(_(d) + C.finger.drag), l.snap) : e && d !== null && !r.disabled?.[d] ? A(d, l.tap) : g(_(C.selected), l.tap);
			let p = C.selected !== f && !a() ? C.pressedAt + u : 0;
			return t < p ? C.liftHoldUntil = p : C.lift.phase !== "resting" && E(), C.selected;
		},
		select(e, t = !0) {
			if (!T()) {
				if (!t || a()) {
					C.selected = e, m(C.x, _(e)), m(C.landing, 0);
					return;
				}
				e === C.selected && C.x.target === _(e) || (A(e, l.tap), E());
			}
		},
		advance(e, t) {
			a() && (C.liftHoldUntil = null, C.lift.phase = "resting", m(C.lift.value, 0), m(C.x, C.x.target), m(C.landing, 0), m(C.bar.grow, 0), m(C.bar.pull.x, 0), m(C.bar.pull.y, 0), C.deform.stretch = C.deform.rate = C.deform.pace = 0), w && (a() ? m(w, 1) : (!T() && w.target === 0 && i(w, 1, tn.fillReturn), f(w, e))), s && (C.liftHoldUntil !== null && t >= C.liftHoldUntil && E(), Q(C.lift, e, l.lift));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (s) {
					f(C.x, e);
					let t = C.lift.value.value > 0 ? C.x.velocity : 0;
					Mn(C.deform, t, o ? nn : en, e);
				} else O(e, t - n * 1e3);
			}
			let n = z(C.lift.value.value, 0, 1);
			C.touch.phase === "settling" && !C.x.active && (C.touch = { phase: "idle" }), vn(C.bar.light, e), ee(e);
			let c = C.deform.stretch * n, u = o ? rn : s ? an : 2, g = C.x.value, _ = x(g), v = _.width + 2 * p * _.height * n, y = _.height * (1 + 2 * h * n), b = z((n - (s ? 0 : .1)) / .32, 0, 1), S = z(w ? Math.min(w.value, 1 - n) : 1 - n / .55, 0, 1);
			f(C.bar.grow, e);
			let D = 1 + (Y.pressWidth - 1) * C.bar.grow.value, k = 1 + (Y.pressHeight - 1) * C.bar.grow.value;
			Tn(C.bar.pull, e);
			let A = r.bar, j = s ? {
				x: A.x + A.width / 2,
				y: A.y + A.height / 2,
				width: A.width,
				height: A.height
			} : Dn(A, C.bar.pull, D, k, q.drift), te = A.x + A.width / 2, M = A.y + A.height / 2, ne = j.width / Math.max(A.width, 1e-6), re = j.height / Math.max(A.height, 1e-6), ie = s ? C.bar.pull.x.value : 0, { maxOffset: ae, compress: oe } = Y.landing, N = Math.min(ae, _.width * .1, _.height * .16), se = z(C.landing.value, -N, N) * (1 - n), ce = Math.abs(se), le = Ae({
				x: j.x + (g - te + se) * ne + ie * (o ? .83 : .5),
				y: j.y + (_.y - M) * re,
				width: (v * (1 + c) - ce * oe) * (ne / D) + Math.abs(ie) * (o ? .34 : 1),
				height: (y * (1 - u * c) + ce) * (re / k)
			}), ue = C.hover.x.value, de = x(ue), fe = z(C.hover.alpha.value, 0, 1), pe = {
				x: j.x + (ue - te) * ne,
				y: j.y + (de.y - M) * re,
				width: de.width * ne,
				height: de.height * re
			}, me = !!w?.active || En(C.bar.pull) || C.bar.grow.active || dn(C.lift) || C.x.active || C.landing.active || $(C.bar.light) || Pn(C.deform) || C.liftHoldUntil !== null || C.hover.alpha.active || C.hover.x.active;
			return {
				bar: Ae(j),
				barLight: C.bar.light.value,
				pill: le,
				pillAlpha: S,
				lens: le,
				lensAlpha: b,
				lift: n,
				magnify: 1 + (d - 1) * n,
				hoverPill: fe > .001 ? Ae(pe) : null,
				hoverAlpha: fe,
				selected: C.selected,
				moving: me
			};
		}
	};
}
function In(e, t) {
	let n = t.bar === "capsule" ? Le("capsule", e.bar) : Ie(Le(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [yn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(yn("pill", e.hoverPill, Ln(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * Xt.ink })), e.pillAlpha > .001 && r.push(yn("pill", e.pill, Ln(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint
	})), e.lensAlpha > .001 && r.push(yn("lens", e.lens, Le("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Ln(e, t, n, r) {
	if (r !== null) return Le(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Rn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = t === "ios", { outsetAcross: o, outsetAlong: s } = a ? tn : i ? Y : $t, c = a ? nn : i ? Zt : en, l = a ? rn : i ? 2 : an, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), f = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		f = Math.max(f, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (f += r.width * (Y.pressWidth - 1) / 2 + q.limit * (q.drift + .5), f = Math.max(f, (d - r.height) / 2 + q.crossLimit)) : f += a ? tn.pullLimit : q.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, f) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function zn(e = {}) {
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
			t ? i(e, a, on.slide) : m(e, a);
		});
	};
	return {
		target(s, c) {
			if (!s) {
				u && i(o, 0, on.fade), u = !1, l = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (o.value < .01 && !u) d(s, !1);
			else if (c !== void 0 && c === l) {
				let e = s.x - t.target, o = s.y - n.target;
				(e !== 0 || o !== 0 || s.width !== r.target || s.height !== a.target) && (t.value += e, n.value += o, t.target = s.x, n.target = s.y, t.active || m(t, s.x), n.active || m(n, s.y), i(r, s.width, on.slide), i(a, s.height, on.slide), f && d(s, !1));
			} else d(s, !f);
			l = c, u || i(o, 1, on.fade), u = !0;
		},
		advance(e) {
			let i = !1;
			for (let t of s) i = f(t, e) || i;
			i = f(o, e) || i;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * on.leadSeconds, t * on.maxLead);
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
var Bn = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = Le(t, e.rect), a = r ? Re(e.rect, r.size, r.radii, i) : i;
	return [yn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Vn(e = {}) {
	let t = sn(), n = c(), r = !1, a = 0, o = null, s = null;
	return {
		get pressed() {
			return r;
		},
		press(e) {
			r || (r = !0, a = e, o = e + Z.minLiftMs, ln(t, Z.lift));
		},
		release(e) {
			r && (r = !1, o = Math.max(e, o ?? e));
		},
		advance(c, l, u) {
			let d = e.reducedMotion?.() ?? !1;
			d ? (m(t.value, +!!r), t.phase = r ? "peaked" : "resting", m(n, 0), o = null) : (!r && o !== null && l >= o && (Q(t, Math.max(0, o - a) / 1e3, Z.lift), un(t, Z.lift), a = o, o = null), Q(t, Math.max(0, l - a) / 1e3, Z.lift)), a = l;
			let p = z(t.value.value, 0, 1), h = s !== null && c > 0 ? Math.abs(u - s) / c : 0;
			s = u;
			let g = Math.min(Z.stretchMax, h * Z.stretchPerSpeed) * p;
			return !d && p > 0 ? (g !== n.target && i(n, g, Z.stretchSpring), f(n, c)) : (n.active || n.value !== 0) && m(n, 0), {
				progress: p,
				stretch: z(n.value, -Z.stretchMax, Z.stretchMax) * p,
				moving: dn(t) || !r && o !== null || n.active
			};
		}
	};
}
function Hn(e, t, n = !1, r = "switch") {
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
	return n ? je(l, d, u) : je(l, u, d);
}
function Un(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Hn(e, t, n, r);
	return [yn(r === "slider" ? "slider" : "thumb", i, Le("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function Wn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, a = c(+!!e), o = Vn(t), s = null, l = () => t.reducedMotion?.() ?? !1, u = (e, t = !1) => {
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
			let t = (e - s.x) * (n.rtl ? -1 : 1), r = s.origin + t / n.travel, i = z(r, 0, 1);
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
			let d = a.value - z(a.value, 0, 1), p = Math.min(1, Math.abs(d) / Z.pullLimit), h = a.value * i;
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
function Gn(e = {}) {
	let t = sn(), n = c(), r = c(), { deform: o } = X, s = {
		value: 0,
		rate: 0
	}, l = s, u = jn(), d = 1, h = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return h;
		},
		press(e, n = !1) {
			h || (h = !0, d = n ? -1 : 1, _ = e, ln(t, X.lift));
		},
		release(e) {
			h && (h = !1, Q(t, Math.max(0, e - _) / 1e3, X.lift), _ = e, un(t, X.lift));
		},
		advance(c, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) m(t.value, +!!h), t.phase = h ? "peaked" : "resting", m(r, 0);
			else {
				Q(t, Math.max(0, v - _) / 1e3, X.lift), _ = Math.max(_, v);
				let e = h ? p(b, X.pullLimit) : 0;
				e !== r.target && i(r, e, X.edge), f(r, c);
			}
			let S = z(t.value.value, 0, 1);
			if (!g || x || !h && !n.active && !dn(t) ? m(n, y) : y !== n.target && i(n, y, X.follow), g = !0, x || S === 0) f(n, c), l = s, u.stretch = u.rate = u.pace = 0;
			else {
				let e = Math.min(c, .1), t = n.velocity;
				f(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let i = Math.min(r, 1 / 120), s = n.velocity + (t - n.velocity) * (r / e);
					l = a(l.value, l.rate, s * d, o.spring, i), Mn(u, s, o, i);
				}
				!n.active && Math.abs(l.value * o.lag) < .01 && Math.abs(l.rate * o.lag) < .1 && (l = s);
			}
			let C = n.velocity * d, w = z((l.value - C) * o.lag, -o.maxOffset, o.maxOffset), T = Math.abs(r.value) / X.pullLimit, E = z(u.stretch + T * X.pullStretch, o.narrowest, o.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: r.value,
				stretch: E * S,
				moving: dn(t) || n.active || r.active || Pn(u) || l !== s
			};
		}
	};
}
//#endregion
export { st as computedRadii, Wt as createGlassScene, zn as createHighlightMachine, Fn as createLensMachine, kn as createPressMachine, Gn as createSliderMachine, Wn as createSwitchMachine, Bn as highlightShapes, Rn as lensRoom, In as lensShapes, J as press, An as pressShapes, Ut as primeEngineModules, b as resolveColor, Le as resolveRadii, bn as sameShapes, X as slider, Z as thumb, Un as thumbShapes };
