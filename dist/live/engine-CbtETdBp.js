import { S as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, t as p, u as m, v as h, w as g, x as _, y as v } from "./rubber-band-Bgxop0lL.js";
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
}, O = .35, k = .25, ee = 1.5, te = .5, A = .29, j = .55, ne = .06, re = 1, ie = 88;
function ae(e) {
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
function oe(e, t, n) {
	return n ? !1 : Math.min(e, t) <= ie;
}
function se(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function M(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? ce(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return ce(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = D[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function ce(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function le(e, t, n, r) {
	if (!n || M(e, r, t) !== M(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = ge(n), t = ge(r);
		return Math.abs(t.dim - e.dim) >= ne || Math.abs(t.frost - e.frost) >= re;
	}
	return T.some((e) => Math.abs(r[e] - n[e]) > ue);
}
var ue = .03, de = .45;
function fe(e, t, n) {
	let r = t.kind === "clear" ? de : 1;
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
function pe(e, t, n) {
	return le(t, e.tone, e.target, n) ? {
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
function me(e) {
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
var he = (e) => N(.1, .4, e.detail);
function ge(e) {
	let t = he(e);
	return {
		dim: O * N(.3, .75, Math.max(e.luma, 2 * e.bright)) + k * t * N(.03, .2, e.bright),
		frost: 3 * t
	};
}
function _e(t, n, r, i) {
	let a = Math.max(0, Math.min(r, .1)), o = t.target, s = t.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (n.kind === "clear" ? j : A)), t = s, r = { ...t };
		for (let n of T) r[n] = t[n] + (o[n] - t[n]) * e;
		T.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = M(n, o ?? s, t.tone), u = t.tone, d = null, f = 0;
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
function ve(e, t, n) {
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
function ye(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = he(t);
	if (e.kind === "clear") {
		let n = ge(t), i = Math.max(e.frost, xe(n.frost)), a = r * r * (3 - 2 * r);
		return be({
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
	if (!s) return be(o);
	let c = t.luma * (1 - i) * (1 - N(.1, .4, t.contrast)), l = (1 + ee * i) * (1 - te * N(.6, .95, c));
	return be({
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
function be(e) {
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
function xe(e) {
	return Math.round(e / 1.5) * 1.5;
}
function N(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var P = (e) => Math.min(1, Math.max(0, e)), F = (e, t, n) => e + (t - e) * n;
function I(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : P(e);
}
function Se(e) {
	return P((e - 64) / 96);
}
var Ce = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, we = {
	light: {
		sharp: 0,
		rimSharp: 0
	},
	dark: {
		sharp: 0,
		rimSharp: 0
	}
}, Te = {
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
}, Ee = {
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
function De(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : Se(a), s = Te[n], c = P(e.shadowLift ?? 0), l = e.floating ? L(i) : c > 0 ? ke(Oe(o), L(i), c) : Oe(o), u = e.preset === "ios-dark" || e.preset === "ios-light";
	if (t === "clear") return {
		kind: t,
		appearance: n,
		frost: e.floating ? 3 : 0,
		...Ce,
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
	let f = I(e.tintAmount), p = u ? d(i, f, a) : Ee[n], m = u ? 0 : f - .5, h = 1 - (i ? .3 : .5) * m;
	return {
		kind: t,
		appearance: n,
		frost: p.frost * (1 + .8 * m),
		...Ce,
		dispersion: 0,
		...we[n],
		lift: i ? p.lift : P(p.lift * (1 + .5 * m)),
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
function Oe(e) {
	let t = F(2.2, 12, e);
	return {
		x: 0,
		y: F(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			F(.012, .06, e)
		]
	};
}
function ke(e, t, n) {
	return {
		x: F(e.x, t.x, n),
		y: F(e.y, t.y, n),
		blur: F(e.blur, t.blur, n),
		spread: F(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			F(e.color[3], t.color[3], n)
		]
	};
}
function L(e) {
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
function Ae(e, t = 0) {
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
var R = (e, t, n) => Math.min(n, Math.max(t, e)), je = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function Me(e, t, n = t, r = {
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
var Ne = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Pe = (e) => [
	e,
	e,
	e,
	e
], Fe = (e) => Pe(Math.max(0, Math.min(e.width, e.height) / 2));
function Ie(e, t) {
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
var Le = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function Re(e, t) {
	return e === "capsule" ? Fe(t) : Ie(typeof e == "number" ? Pe(e) : e, t);
}
function ze(e, t, n, r) {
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
function Be(e, t) {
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
function Ve(e = document.body) {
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
var He = [
	0,
	0,
	0,
	0
];
function Ue(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function We(e, t) {
	return Ue(e) ? t : Ue(t) ? e : [
		Math.min(e[0], t[0]),
		Math.min(e[1], t[1]),
		Math.max(e[2], t[2]),
		Math.max(e[3], t[3])
	];
}
function Ge(e, t, n, r) {
	return [
		e,
		t,
		e + n,
		t + r
	];
}
//#endregion
//#region vendor/moerat/src/render/read-bounds.ts
var Ke = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function qe(e) {
	let t = He;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = We(t, Ge(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var z = 2.5;
function B(e) {
	let t = Math.min(4, Math.max(1, e / z));
	return Math.max(t, 2.5 * e / 16);
}
function Je(e) {
	return Math.min(16, Math.ceil(2.5 * e / B(e)));
}
function Ye(e) {
	if (e <= 0) return 0;
	let t = B(e);
	return (Je(e) + 2) * t + 2;
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var Xe = {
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
}, Ze = "liquid-glass", Qe = "worker.", $e = /* @__PURE__ */ new Set();
function et(e) {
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
			if (!$e.has(e)) {
				$e.add(e);
				try {
					performance.mark(e, { detail: { source: Ze } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(Qe) ? t : Qe + t, n.count, n.ms);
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
function tt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function nt(e, t, r) {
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
		if (r.telemetry.tick(Xe.inputSample), !e) return;
		let n = {
			left: x(),
			top: S()
		};
		n.left === _.left && n.top === _.top || (_ = n, r.telemetry.tick(Xe.inputUnique), m ? t.coast?.(e) : t.move(e));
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
			p = null, y?.(), y = null, tt(a, V.haltFrames), E();
		}
	}, ee = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || b) return;
		let n = ee(e);
		t.down(n) && (b = !0, O(n));
	}, { signal: c.signal });
	let te = (e) => {
		h = e.targetTouches.length, h === 0 && (k(e.type === "touchend"), E());
	};
	a.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, r.wake();
	}, l), a.addEventListener("touchend", te, l), a.addEventListener("touchcancel", te, l), a.addEventListener("scroll", () => {
		E(), r.wake();
	}, l), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let A = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	A?.observe(e);
	let j = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ne = () => {
		j?.removeEventListener?.("change", ne), j = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, j?.addEventListener?.("change", ne), w();
	};
	return j?.addEventListener?.("change", ne), w(), T(!0), {
		element: i,
		get active() {
			return b;
		},
		destroy() {
			c.abort(), A?.disconnect(), j?.removeEventListener?.("change", ne), window.clearTimeout(g), y?.(), i.remove();
		}
	};
}
function rt(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var it = 4, at = [.05, .95];
function ot(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = _, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (at[0] ?? 0) || e.intersectionRatio >= (at[1] ?? 1)) && (n = !1, e());
	}, { threshold: at });
	return r.observe(t), {
		arm() {
			let e = it / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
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
}, U = 1e3 / H.displayHz - 500 / H.displayHz / H.samplesPerFrame - .5, W = 1e3 / H.displayHz / H.samplesPerFrame;
function st(e) {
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
			if (h && i - f < U && i - p < U) {
				w();
				return;
			}
			if (!h && !g && i - m < U && i - d <= H.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, H.stepCapFrames / H.displayHz);
		if (c && (n || i - f >= U) && e.inFlight() < H.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick(Xe.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick(Xe.gap, i - t)), d = i;
		} else c && i - p >= U ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > H.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + H.leadMs) / W) * W - H.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + W / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = ot(() => D.wake()), E = () => {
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
function G(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function ct(e, t, n) {
	return Ie([
		G(e.borderTopLeftRadius, t, n),
		G(e.borderTopRightRadius, t, n),
		G(e.borderBottomRightRadius, t, n),
		G(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function lt(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var ut = /* @__PURE__ */ new WeakMap();
function dt(e) {
	let t = ut.get(e);
	return t || (t = getComputedStyle(e), ut.set(e, t)), t;
}
var ft = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function pt(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * ft(n ?? dt(e));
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
		s *= ft(e === 0 && n ? n : dt(r)), t.set(r, s);
	}
	return s;
}
function mt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function ht(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function gt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function _t(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var vt = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function yt(e) {
	for (let t of vt) e.style[t] = "";
}
function bt(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function xt(e, t, n) {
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
var St = /* @__PURE__ */ new WeakMap();
function Ct(e, t) {
	let n = St.get(e);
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
		}, St.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), St.delete(e));
		}
	};
}
var wt = -3 * Math.PI / 4;
function Tt(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return wt;
}
function Et(e, t, n, r = .09) {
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
var Dt = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), Ot = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], kt = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, At = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, jt = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, Mt = {}, Nt = 300, Pt = 24, Ft = 120, It = (e) => !e || e[3] === 0, Lt = /var\(|currentcolor|light-dark\(|color-mix\(/i, Rt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", zt = (e, t) => t && !e.matches(Rt), Bt = { matches: !1 }, Vt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? Bt : Bt, Ht = (e, t, n) => e ? E(b(e, t, n ?? void 0)) : null, Ut = null;
function Wt(e, t) {
	Ut = {
		createRenderClient: e,
		createCapture: t
	};
}
function Gt(e = {}) {
	let n = e.root ?? document.body, r = n.ownerDocument;
	h(r);
	let i = w(), a = et({ enabled: e.telemetry ?? !1 });
	a.mark("liquid-glass:scene");
	let o = Vt("(prefers-color-scheme: dark)"), s = Vt("(prefers-reduced-motion: reduce)"), c = Vt("(pointer: coarse)"), l = e.appearance ?? "auto", u = e.material ?? "regular", d = e.preset, f = e.tintAmount, p = e.backdrop, m = e.adaptive ?? !0, g = e.specular ?? !1, _ = (e) => e.options.specular ?? g, v = () => l === "auto" ? o.matches ? "dark" : "light" : l, T = (e) => e.options.appearance ?? v(), D = (e) => e.options.adaptive ?? m, O = (e) => (e.options.material ?? u) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && oe(e.size.width, e.size.height, e.options.floating), k = 0, ee = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === k)) return n;
		let r = Lt.test(t), i = b(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = E(i), n.frame = k, n;
	}, te = (e) => ({
		kind: e.options.material ?? u,
		appearance: T(e),
		flips: O(e),
		tintTone: ee(e).tone
	}), A = null, j = (e = !1) => {
		if (P || N || !B || !Je) return;
		let t = ie();
		A && t.every((e, t) => e === A?.[t]) && !e || (A = t, B.destroy(), B = Je(n, tt, { backdrop: t }));
	}, ne = [], re = null, ie = () => {
		let e = null;
		if (p && re?.option === p ? e = re.color : p && (e = b(p, n), Lt.test(p) || (re = {
			option: p,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = n; e; e = e.parentElement, t += 1) {
			let n = ne[t];
			n?.node !== e && (ne.length = t, n = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, ne.push(n));
			let r = n.style.backgroundColor;
			r !== n.text && (n.text = r, n.color = S(r));
			let i = n.color;
			if (i && !It(i)) return i;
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
	}, M = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map(), le = [], ue = [], de = (e) => {
		let t = le;
		t.length = 0;
		for (let n of M.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !D(n) || e(n) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (ce.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ce, r = ue, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= Pt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= Pt, a = (e, t) => (e.options.material ?? u) === (t.options.material ?? u) && T(e) === T(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > Pt) break;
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
	}, he = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ new Set(), be = 1, xe = 0, N = !1, P = null, F = !0, I = !0, Se = !0, Ce = !0, we = !0, Te = "", Ee = !1, Oe = !1, ke = !1, L = 0, R = window.innerWidth, je = window.innerHeight, Me = !1, Pe = -Infinity, Ie = -Infinity, Le = new Float32Array(), ze = !1, He = [], Ue = 0, We = 0, Ge = () => {
		Ue = 0, !N && !P && a.mark("liquid-glass:drawn");
		let e = He.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, z = null, B = null, Je = null, Ze = /* @__PURE__ */ new Set(), Qe = null, $e = null, V = /* @__PURE__ */ new Map(), tt = {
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
			if (!ke) return null;
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : jt : null;
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = qe({ shapes: X(t) }), u = Ye(Ke(nn(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => n.getRootNode() === r ? W.scriptedAnimations() : null,
		onScrolled() {
			Pe = performance.now(), I = !0, $.requestFrame();
		},
		send(e, t) {
			if (z) z.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => Ee || Oe || W.active,
		telemetry: a
	}, it = (e, t) => {
		if (!(N || P)) {
			a.mark("liquid-glass:engine"), Je = t, z = e({
				desynchronized: C(),
				telemetry: a,
				onError: (e) => queueMicrotask(() => hn(e)),
				onLost: () => {
					dt(), Ue = 0;
					for (let e of M.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", zt(e.element, e.options.body));
				},
				onReady: () => {
					N || P || (F = !0, G.drawNow());
				}
			}), Qe = z.onPresented(Bt), $e = z.onBackdrop((e) => {
				a.mark("liquid-glass:first-reading"), k += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = V.get(t.id);
					e && (e.adapt = fe(e.adapt, te(e), se(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ce.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : me(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = pe(e.adapt, te(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of M.values()) z.attach(e.id, e.canvas);
			A = ie(), B = Je(n, tt, { backdrop: A });
			for (let e of Ze) e.stop = B.addSource(e.element);
			F = !0, I = !0, Se = !0, we = !0, Te = "", z.inFlight() < 2 && G.drawNow();
		}
	}, at = !1, ot = () => {
		at || N || P || (at = !0, queueMicrotask(() => {
			at = !1, !(N || P || !F || !z || !B) && z.inFlight() < 2 && G.drawNow();
		}));
	}, H = i ? Ve(r.body) : null, U = i ? r.createElement("div") : null;
	U && (U.className = t, U.setAttribute("aria-hidden", "true"), U.setAttribute("data-lg-ignore", ""), r.body.append(U));
	let W = Be(r, () => {
		I = !0, $.requestFrame();
	}), G = st({
		gesture: i,
		boost: H,
		telemetry: a,
		sample() {
			for (let e of ge) e();
		},
		wants(e) {
			if (P) return {
				draw: F || Ee,
				awake: Me
			};
			let t = W.peek();
			(F || Ee || t) && (I || Oe || t) ? ze = !0 : i || Me || e - Ie >= 80 ? (Ie = e, ze = !1, B?.scrolledFrom(Le) && (F = !0, I = !0, Pe = e)) : ze = !0;
			let n = F || Ee || t || W.check(!0);
			return {
				draw: n,
				awake: n || Me || e - Pe < Ft
			};
		},
		inFlight: () => z?.inFlight() ?? 0,
		draw: (e, t) => pn(e, t),
		step(e, t) {
			ln(e, t), F = !0;
		},
		park() {
			Ee = !1, Oe = !1;
		}
	}), ut = 0, dt = () => {
		ut &&= (cancelAnimationFrame(ut), 0);
	}, ft = () => {
		if (ut = 0, N || P) return;
		let e = !1, t = c.matches ? 40 : 12;
		for (let n of M.values()) {
			n.enterFrom > 0 && We >= n.enterFrom && (n.enterPolls += 1, !St(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (At(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? ut = requestAnimationFrame(ft) : Ue !== 0 && We >= Ue && Ge();
	}, vt = () => {
		if (!z || !B || Ee || W.active || !B.settled()) return !1;
		for (let e of M.values()) if (e.pendingGeometry) return !1;
		for (let e of M.values()) if (e.visible && !e.culled && D(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function St(e) {
		if (e.enterFrom > 0 && We >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && B?.invalidate(e.element);
		}
		return !e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && We >= e.labelsFrom && (e.labelsShown = !0, e.element.setAttribute("data-lg-labels", ""), e.element.hasAttribute("data-lg-ink") && (e.element.removeAttribute("data-lg-ink"), B?.invalidate(e.element))), !0;
	}
	function Bt(e) {
		a.mark("liquid-glass:first-present"), We = e;
		for (let e of M.values()) !St(e) && e.enterPolls < 12 && !ut && (ut = requestAnimationFrame(ft));
		Ue !== 0 && e >= Ue && !ut && Ge();
	}
	let Gt = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), Yt = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Gt(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") L += 1, Se = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && x(r.oldValue, e.getAttribute("style"))) continue;
				L += 1;
				let t = M.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (Se = !0, n = !0);
			} else L += 1;
		}
		if (t) {
			if (W.hint(), n) for (let e of M.values()) e.styleDirty = !0;
			I = !0, $.requestFrame();
		}
	});
	Yt.observe(n, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let K = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		L += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? M.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, tn(e, (e) => e()));
		}
		I = !0, $.requestFrame();
	}) : null, q = new AbortController(), J = {
		passive: !0,
		capture: !0,
		signal: q.signal
	}, Y = () => {
		L += 1, Pe = performance.now(), I = !0, $.requestFrame();
	};
	window.addEventListener("scroll", Y, J);
	let Xt = () => {
		L += 1;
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
		Me = !0, G.pin(!0), G.wake();
	}, J);
	let Zt = (e) => {
		e.touches.length > 0 || (Me = !1, G.pin(!1), G.wake());
	};
	window.addEventListener("touchend", Zt, J), window.addEventListener("touchcancel", Zt, J);
	let Qt = () => {
		if (l === "auto") {
			for (let e of M.values()) e.element.setAttribute("data-lg-appearance", T(e));
			Ce = !0, $.requestFrame();
		}
	};
	o.addEventListener?.("change", Qt);
	let $t = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ct(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : Re(e.options.radius, n);
	}, en = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== L;
		if (o && (e.visibilityChecked = L), !lt(o ? n : Mt, a)) {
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
		}), e.screen = Ne(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = gt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, c.matches || (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), c.matches && (l && tn(e, (e) => Z.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = Nt + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > R + f || d.y > je + f ? NaN : pt(n, t, a), l || !s || e.options.radius === null) {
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
		let t = e.options.material ?? u, n = T(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = ee(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: l } = e.options, p = o && e.element.hasAttribute("inert") && e.element.matches(Rt), m = D(e), { mix: h, shown: g, tone: _, labels: v } = e.adapt, y = m ? g : null, b = m && O(e.adaptParent ?? e), x = e.materialInputs, S = x.kind === t && x.tintAmount === f && x.look === n && x.width === r && x.height === i && Ot(x.tint, a) && x.floating === o && x.exiting === p && x.flipping === b && x.mix === h && (x.levels === y || x.levels !== null && y !== null && x.levels.luma === y.luma && x.levels.contrast === y.contrast && x.levels.bright === y.bright && x.levels.detail === y.detail) && x.tone === _ && x.adapts === m && x.labels === v && x.shadowLift === l;
		if (e.material && S) return e.material;
		x.kind = t, x.tintAmount = f, x.look = n, x.width = r, x.height = i, x.tint = a, x.floating = o, x.exiting = p, x.flipping = b, x.mix = h, x.levels = y, x.tone = _, x.adapts = m, x.labels = v, x.shadowLift = l;
		let C = y ? `${y.luma.toFixed(3)},${y.contrast.toFixed(3)},${y.bright.toFixed(3)},${y.detail.toFixed(3)}` : "", w = `${d}|${t}|${String(f)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${p}|${b ? h.toFixed(3) : ""}|${C}|${_}|${m ? v.toFixed(3) : ""}|${l.toFixed(3)}`;
		if (!e.material || w !== e.materialKey) {
			let u = (e) => De({
				kind: t,
				preset: d,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: f,
				shadowLift: l
			}), g = b ? ve(u("light"), u("dark"), h) : u(n), x = ye(g, y, _, m ? v : void 0);
			e.material = p ? {
				...x,
				shadow: null
			} : x, e.materialKey = w, e.options.shadowLift > 0 && (e.lifted = !0);
			let S = e.lifted ? De({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: f
			}) : g, C = m ? ye(S, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, _) : S;
			e.reach = e.options.bleed ?? Ae(C, c) + Math.ceil(s);
		}
		return e.material;
	}, X = (e) => {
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
	}, Z = [], rn = 0, an = 0, on = null, sn = !1, Q = 1 / 60, cn = () => {
		let e = !1;
		for (let t of M.values()) if (_(t)) {
			e = !0;
			break;
		}
		e && !on ? on = Ct(window, () => $.requestFrame()) : !e && on && (on.release(), on = null);
	}, ln = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of he) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, Oe = !0));
		} catch (e) {
			console.error(e);
		}
		return Ee = n, Oe = r, {
			moving: n,
			layoutMoving: r
		};
	}, un = /* @__PURE__ */ new Map(), dn = /* @__PURE__ */ new Set(), fn = [
		0,
		0,
		0,
		0
	], pn = (e, t) => {
		Q = t, k += 1, sn = !1;
		let n = !1;
		for (let e of M.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			un.clear();
			for (let e of M.values()) e.measured || en(e, un);
			un.clear();
		}
		let i = Oe, o = ln(e, t);
		if (F = !1, P || N || !z || !B) return !1;
		if (Se) {
			Se = !1, Ce = !0;
			let e = y([...M.keys()].filter((e) => e.isConnected));
			for (let t of M.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? M.get(n) : void 0) ?? null;
			}
		}
		if (we) {
			we = !1;
			let e = qt(M.values()), t = e.join();
			t !== Te && (Te = t, z.prepare(e));
		}
		let c = W.peek() || !(I || i || o.layoutMoving) && W.active;
		c && (L += 1);
		let l = I || i || o.layoutMoving || c;
		I = !1;
		let u = un;
		u.clear();
		let d = !1;
		a.time(Xe.measure, () => {
			for (let e of M.values()) !l && e.measured || (en(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && D(t) ? t : null;
		};
		(d || Ce) && (Ce = !1, de(f));
		let p = dn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = ce.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = te(e), i = r.tintTone ?? r.appearance;
			if (!D(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ae(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = _e(e.adapt, r, t, s.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (Ee = !0);
			}
			let a = D(e) ? e.adapt.tone : i, o = D(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, Z.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), B?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, Z.push(() => {
				e.element.setAttribute("data-lg-tone", a), B?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of M.values()) e.visible && m(e);
		j(), ke = !0;
		try {
			B.flush();
		} catch (e) {
			return Z.length = 0, hn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			ke = !1;
		}
		a.mark("liquid-glass:first-capture");
		let h = B.scrollDeltas();
		Ie = e, ze && !Jt(h, Le) && (Pe = e, l || (I = !0, $.requestFrame())), ze = !1, Le = h;
		let g = [], v = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== R) for (let e of M.values()) e.room = null;
		R = b.width, je = b.height;
		let x = r.documentElement, S = x.scrollWidth - x.clientWidth <= rn + 1, C = x.scrollHeight - x.clientHeight <= an + 1, w = 0, T = 0;
		for (let e of M.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (Z.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = nn(e);
			if (_(e)) {
				let t = e.screen, r = Et(e.lightAngle, Tt(on?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), Q);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(b.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = rt(r, e.lensRoom, e.size, X(e), n.shadow), r = Math.min(r, e.lensRoom));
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
			if (fn[0] = Math.max(e.bleed[0], d[0]), fn[1] = Math.max(e.bleed[1], d[1]), fn[2] = Math.max(e.bleed[2], d[2]), fn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !ht(e.screen, e.size, fn, X(e), n.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (Z.push(() => e.canvas.style.display = "none"), e.placed = null), v.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = xe + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = xe + 1), Number.isNaN(e.opacity) && (e.opacity = pt(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = X(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), g.push(f);
			let { canvas: m, element: h, host: y } = e, E = bt(e.size, e.border, e.bleed, y, e.offset), D = e.style ? xt(e.style, e.size, e.bleed) : null, O = e.placed, k = O === null || O.left !== E.left || O.top !== E.top || O.width !== E.width || O.height !== E.height, ee = y === "child" ? m.parentNode !== h || h.firstChild !== m : m.nextSibling !== h;
			if (k || O.host !== y || !kt(O.mirrored, D) || ee) {
				let t = O !== null && !ee && m.style.display !== "none";
				e.placed = {
					host: y,
					...E,
					mirrored: D
				}, Z.push(() => {
					if (ee && (_t(m, h, y), y === "child" && yt(m)), D && Object.assign(m.style, D), m.style.display = "", t && k) {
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
						}), ut ||= requestAnimationFrame(ft);
					} else e.pendingGeometry = null, At(m, E);
				});
			}
		}
		rn = w, an = T, xe += 1, z.frame({
			sequence: xe,
			time: e,
			viewport: b,
			scroll: h,
			surfaces: g,
			offscreen: v
		});
		for (let e of Z.splice(0)) e();
		return u.clear(), p.clear(), sn && (Ee = !0), He.length && vt() && (Ue = xe), !0;
	}, mn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function hn(e) {
		if (!(P || N)) {
			P = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), dt(), B?.destroy(), B = null, Qe?.(), $e?.(), z?.dispose(), z = null;
			for (let e of M.values()) mn(e);
			$.requestFrame(), Ge();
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
			return P;
		},
		addSurface: (e, t = {}) => {
			let n = M.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = be++, i = !Kt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = mt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? v());
			let s = Ht(t.tint ?? null, e) ?? t.appearance ?? v();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = Dt(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, we = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", T(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, we = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!P || u.enterFrom !== -1 && zt(e, !0))), B?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, cn()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && c.matches), B?.invalidate(e)), u.material = null, u.shapes = null, Ce = !0, $.requestFrame();
				},
				remove() {
					if (M.has(e)) {
						M.delete(e), we = !0, cn(), V.delete(r), u.toneListeners.clear(), u.computedStyle = null, K?.unobserve(e), !P && !N && z?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						Se = !0, N || B?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: Dt(t.smoothing),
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
				lightAngle: wt,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ae(t.appearance ?? v()),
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
				radii: Fe({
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
			return M.set(e, u), cn(), V.set(r, u), K?.observe(e, { box: "border-box" }), Se = !0, we = !0, P ? mn(u) : (zt(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), z?.attach(r, o), B?.invalidate(e)), $.requestFrame(), z && B && ot(), l;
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
			if (B) return B.addSource(e);
			if (N || P) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Ze.add(t), () => {
				Ze.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			B?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			N || (F = !0, G.wake());
		},
		get layoutChanged() {
			return I || Oe || W.peek();
		},
		frameOf(e) {
			let t = M.get(e)?.pendingGeometry;
			return {
				next: xe + 1,
				shown: t ? -1 : We
			};
		},
		drawn() {
			return N || P ? Promise.resolve() : new Promise((e) => {
				He.push(e), xe > 0 && We >= xe && vt() ? Ge() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (u = e.material), "preset" in e && (d = e.preset), "tintAmount" in e && (f = e.tintAmount), e.appearance !== void 0 && (l = e.appearance), e.telemetry !== void 0 && a.setEnabled(e.telemetry), e.adaptive !== void 0 && (m = e.adaptive), e.specular !== void 0 && (g = e.specular, cn());
			for (let e of M.values()) e.material = null, e.element.setAttribute("data-lg-appearance", T(e));
			Ce = !0, e.backdrop !== p && "backdrop" in e && (p = e.backdrop, j(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return i ? nt(e, t, {
				addSampler(e) {
					return ge.add(e), () => ge.delete(e);
				},
				wake: () => G.wake(),
				telemetry: a
			}) : null;
		},
		destroy() {
			if (!N) {
				N = !0, dt(), Ge();
				for (let e of M.values()) e.handle.remove();
				G.destroy(), P || B?.destroy(), Qe?.(), $e?.(), z?.dispose(), Yt.disconnect(), K?.disconnect(), W.destroy(), q.abort(), o.removeEventListener?.("change", Qt), H?.remove(), U?.remove(), he.clear(), ge.clear(), Ze.clear(), ne.length = 0, ce.clear(), Z.length = 0, un.clear(), dn.clear(), V.clear();
			}
		}
	};
	return G.wake(), Ut ? it(Ut.createRenderClient, Ut.createCapture) : Promise.all([import("./client-BIUotBz1.js"), import("./capture-yX8YpLWU.js")]).then(([e, t]) => {
		Wt(e.createRenderClient, t.createCapture), it(e.createRenderClient, t.createCapture);
	}, (e) => hn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Kt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function qt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function Jt(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var Yt = .99, K = {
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
}, tn = 2.4, nn = {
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
}, rn = () => ({
	phase: "resting",
	value: c(0)
}), an = (e, t) => {
	e.phase = "falling", i(e.value, 0, t.fall);
};
function on(e, t) {
	e.phase = "rising", i(e.value, 1, t.rise);
}
function sn(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : an(e, t);
}
function Q(e, t, n) {
	f(e.value, t);
	let r = e.value.value >= Yt;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? an(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var cn = (e) => e.value.active || e.phase === "waiting", ln = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), un = (e) => e.state.phase === "rising" || e.state.phase === "full";
function dn(e) {
	e.state = { phase: "rising" };
}
function fn(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function pn(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > K.restValue || Math.abs(e.rate) > K.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var mn = (e, t) => {
	let n = a(e.value, e.rate, 1, K.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function hn(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			mn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			mn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			mn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			mn(e, t);
			let r = a(n.wait, n.waitRate, 1, K.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = a(e.value, e.rate, 0, K.fall, t), r = n.value <= K.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function $(e, t) {
	for (let n = t; n > 0; n -= K.slice) hn(e, Math.min(K.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var gn = (e, t, n, r = {}) => ({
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
function _n(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.nativeTrack !== a.nativeTrack || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var vn = () => ({
	x: c(0),
	y: c(0)
});
function yn(e, t, n, r, a = q.limit, o = a) {
	let s = u(t, n, a, q.resistance, o);
	(s.x !== e.x.target || e.x.active) && i(e.x, s.x, r), (s.y !== e.y.target || e.y.active) && i(e.y, s.y, r);
}
function bn(e, t) {
	i(e.x, 0, t), i(e.y, 0, t);
}
function xn(e, t) {
	f(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && m(e, e.target);
}
function Sn(e, t) {
	xn(e.x, t), xn(e.y, t);
}
var Cn = (e) => e.x.active || e.y.active;
function wn(e, t, n, r, i = .5, a = .5) {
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
function Tn(e) {
	return e > 0 ? 1 + R(e * (J.scale - 1), J.minimumGrow, J.measuredSize * (J.scale - 1)) / e : 1;
}
function En(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = rn(), r = ln(), i = vn(), a = e.pullLimit ?? J.pullLimit, o = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return un(r);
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
			dn(r), o() || on(n, J.lift);
		},
		move(e) {
			un(r) && !o() && yn(i, e, t, J.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			un(r) && (sn(n, J.lift), bn(i, J.settle)), fn(r);
		},
		advance(a) {
			$(r, a), o() ? (m(i.x, 0), m(i.y, 0), m(n.value, 0), n.phase = "resting") : (Q(n, a, J.lift), Sn(i, a));
			let s = 1 + ((e.scale ?? Tn(t.width)) - 1) * n.value.value;
			return {
				body: je(wn(t, i, s, s, J.drift, J.drift)),
				scale: s,
				light: r.value,
				moving: pn(r) || cn(n) || Cn(i)
			};
		}
	};
}
var Dn = (e, t) => [gn("body", e.body, Ie(Le(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], On = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function kn(e, t, n, r) {
	if (r <= 0) return;
	let i = g(e, t, n, r) ?? An(e, t, n, r);
	e.stretch = R(i.value, n.narrowest, n.widest), e.rate = i.rate, e.pace = i.pace, i.pace === 0 && !jn(e) && (e.rate = 0, e.stretch = 0);
}
function An(e, t, n, r) {
	let i = Math.min(1, Math.abs(t) / n.fastAt), o = n.jolt * Math.min(0, i - e.pace);
	return {
		...a(e.stretch, e.rate + o, i * n.fastest, n.spring, r),
		pace: i
	};
}
var jn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005;
//#endregion
//#region vendor/moerat/src/motion/lens.ts
function Mn(e, t, n = {}) {
	let r = e, a = () => n.reducedMotion?.() ?? !1, o = n.profile === "segmented", s = o ? $t : Y, { minLiftMs: l, magnify: u, outsetAlong: d, outsetAcross: p } = s, h = (e, t) => {
		a() ? m(S.x, e) : i(S.x, e, t);
	}, g = (e) => {
		let t = r.segments[R(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, _ = () => g(0) > g(r.segments.length - 1), v = () => g(_() ? r.segments.length - 1 : 0), y = () => g(_() ? 0 : r.segments.length - 1), b = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = _(), a = (e) => {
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
	}, x = (e) => {
		let t = S.selected, n = Infinity;
		return r.segments.forEach((i, a) => {
			if (r.disabled?.[a]) return;
			let o = Math.abs(g(a) - e);
			o < n && (n = o, t = a);
		}), t;
	}, S = {
		selected: t,
		touch: { phase: "idle" },
		finger: {
			originX: 0,
			drag: 0,
			pointerY: null
		},
		x: c(g(t)),
		lift: rn(),
		bar: {
			grow: c(0),
			pull: vn(),
			light: ln()
		},
		deform: On(),
		landing: c(),
		hover: {
			index: null,
			alpha: c(0),
			x: c(g(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, C = () => S.touch.phase === "pressed" || S.touch.phase === "dragging", w = () => {
		S.liftHoldUntil = null, sn(S.lift, s.lift);
	}, T = (e, t) => {
		let { landing: n } = S, { lag: r, spring: a } = Y.landing;
		if ((e !== 0 || n.target !== 0) && i(n, e * r, a), !n.active) return;
		let o = n.value;
		if (f(n, t), e !== 0) return;
		let s = o * n.value < 0, c = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(s || c) && m(n, 0);
	}, E = (e, t) => {
		if (S.liftHoldUntil !== null && t + e * 1e3 >= S.liftHoldUntil) {
			let n = Math.max(0, (S.liftHoldUntil - t) / 1e3);
			Q(S.lift, n, Y.lift), w(), Q(S.lift, e - n, Y.lift);
		} else Q(S.lift, e, Y.lift);
		f(S.x, e);
		let n = S.lift.value.value > 0 ? S.x.velocity : 0;
		if (T(n, e), S.lift.phase === "resting") {
			S.deform.stretch = S.deform.rate = S.deform.pace = 0;
			return;
		}
		let r = S.touch.phase === "pressed" && t >= S.pressedAt + l, i = S.x.params === Y.tap && !r;
		kn(S.deform, n, i ? Qt : Zt, e);
	}, D = () => {
		if (a()) return;
		let { finger: e } = S, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? r.bar.y + r.bar.height / 2
		};
		o ? yn(S.bar.pull, t, r.bar, s.follow, q.segmentLimit, 0) : yn(S.bar.pull, t, r.bar, s.follow, q.limit, q.crossLimit);
	}, O = (e, t) => {
		S.touch.phase === "idle" && (S.touch = { phase: "settling" }), S.selected = e, h(g(e), t);
	}, k = () => {
		let e = S.hover.index;
		return !o || e === null || C() || S.lift.value.value > .001 || e === S.selected || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, ee = (e) => {
		let { alpha: t, x: n } = S.hover, r = k();
		if (r !== null) {
			let e = g(r);
			a() || t.value <= .001 ? m(n, e) : n.target !== e && i(n, e, Xt.slide);
		}
		let o = r === null ? 0 : 1;
		a() ? m(t, o) : t.target !== o && i(t, o, Xt.fade), f(t, e), f(n, e);
	};
	return {
		get selected() {
			return S.selected;
		},
		get touching() {
			return C();
		},
		get dragging() {
			return S.touch.phase === "dragging";
		},
		layout(e) {
			r = e, S.selected = R(S.selected, 0, Math.max(0, e.segments.length - 1)), !C() && !S.x.active ? m(S.x, g(S.selected)) : C() || i(S.x, g(S.selected), S.x.params ?? s.tap);
		},
		hover(e) {
			S.hover.index = e;
		},
		press(e, t, n = performance.now()) {
			S.touch = {
				phase: "pressed",
				index: e
			}, S.pressedAt = n, S.liftHoldUntil = null, S.finger = {
				originX: t.x,
				drag: 0,
				pointerY: null
			};
			let r = g(e);
			S.x.target !== r && h(r, s.tap), !a() && (m(S.hover.alpha, 0), on(S.lift, s.lift), !o && (dn(S.bar.light), i(S.bar.grow, 1, Y.growRise)));
		},
		move(e) {
			let t = S.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			S.finger.pointerY = e.y;
			let n = t.index, r = e.x - S.finger.originX, i = s.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				D();
				return;
			}
			S.touch = {
				phase: "dragging",
				index: n
			}, S.finger.drag = r, h(R(g(n) + r, v(), y()), s.follow), D();
		},
		release(e, t = performance.now()) {
			let n = S.touch, c = n.phase === "dragging", u = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, d = S.selected;
			S.touch = { phase: "settling" }, o || (fn(S.bar.light), S.bar.grow.target !== 0 && i(S.bar.grow, 0, Y.growFall)), a() || bn(S.bar.pull, Y.recoil), e && u !== null && c ? O(x(g(u) + S.finger.drag), s.snap) : e && u !== null && !r.disabled?.[u] ? O(u, s.tap) : h(g(S.selected), s.tap);
			let f = S.selected !== d && !a() ? S.pressedAt + l : 0;
			return t < f ? S.liftHoldUntil = f : S.lift.phase !== "resting" && w(), S.selected;
		},
		select(e, t = !0) {
			if (!C()) {
				if (!t || a()) {
					S.selected = e, m(S.x, g(e)), m(S.landing, 0);
					return;
				}
				e === S.selected && S.x.target === g(e) || (O(e, s.tap), w());
			}
		},
		advance(e, t) {
			a() && (S.liftHoldUntil = null, S.lift.phase = "resting", m(S.lift.value, 0), m(S.x, S.x.target), m(S.landing, 0), m(S.bar.grow, 0), m(S.bar.pull.x, 0), m(S.bar.pull.y, 0), S.deform.stretch = S.deform.rate = S.deform.pace = 0), o && (S.liftHoldUntil !== null && t >= S.liftHoldUntil && w(), Q(S.lift, e, s.lift));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (o) {
					f(S.x, e);
					let t = S.lift.value.value > 0 ? S.x.velocity : 0;
					kn(S.deform, t, en, e);
				} else E(e, t - n * 1e3);
			}
			let n = R(S.lift.value.value, 0, 1);
			S.touch.phase === "settling" && !S.x.active && (S.touch = { phase: "idle" }), $(S.bar.light, e), ee(e);
			let i = S.deform.stretch * n, c = o ? tn : 2, l = S.x.value, h = b(l), g = h.width + 2 * d * h.height * n, _ = h.height * (1 + 2 * p * n), v = R((n - (o ? 0 : .1)) / .32, 0, 1), y = R(1 - n / .55, 0, 1);
			f(S.bar.grow, e);
			let x = 1 + (Y.pressWidth - 1) * S.bar.grow.value, C = 1 + (Y.pressHeight - 1) * S.bar.grow.value;
			Sn(S.bar.pull, e);
			let T = r.bar, D = o ? {
				x: T.x + T.width / 2,
				y: T.y + T.height / 2,
				width: T.width,
				height: T.height
			} : wn(T, S.bar.pull, x, C, q.drift), O = T.x + T.width / 2, k = T.y + T.height / 2, te = D.width / Math.max(T.width, 1e-6), A = D.height / Math.max(T.height, 1e-6), j = o ? S.bar.pull.x.value : 0, { maxOffset: ne, compress: re } = Y.landing, ie = Math.min(ne, h.width * .1, h.height * .16), ae = R(S.landing.value, -ie, ie) * (1 - n), oe = Math.abs(ae), se = je({
				x: D.x + (l - O + ae) * te + j / 2,
				y: D.y + (h.y - k) * A,
				width: (g * (1 + i) - oe * re) * (te / x) + Math.abs(j),
				height: (_ * (1 - c * i) + oe) * (A / C)
			}), M = S.hover.x.value, ce = b(M), le = R(S.hover.alpha.value, 0, 1), ue = {
				x: D.x + (M - O) * te,
				y: D.y + (ce.y - k) * A,
				width: ce.width * te,
				height: ce.height * A
			}, de = Cn(S.bar.pull) || S.bar.grow.active || cn(S.lift) || S.x.active || S.landing.active || pn(S.bar.light) || jn(S.deform) || S.liftHoldUntil !== null || S.hover.alpha.active || S.hover.x.active;
			return {
				bar: je(D),
				barLight: S.bar.light.value,
				pill: se,
				pillAlpha: y,
				lens: se,
				lensAlpha: v,
				lift: n,
				magnify: 1 + (u - 1) * n,
				hoverPill: le > .001 ? je(ue) : null,
				hoverAlpha: le,
				selected: S.selected,
				moving: de
			};
		}
	};
}
function Nn(e, t) {
	let n = t.bar === "capsule" ? Re("capsule", e.bar) : Le(Re(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [gn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(gn("pill", e.hoverPill, Pn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * Xt.ink })), e.pillAlpha > .001 && r.push(gn("pill", e.pill, Pn(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint
	})), e.lensAlpha > .001 && r.push(gn("lens", e.lens, Re("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Pn(e, t, n, r) {
	if (r !== null) return Re(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Fn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", { outsetAcross: a, outsetAlong: o } = i ? Y : $t, s = i ? Zt : en, c = i ? 2 : tn, l = n * (1 + 2 * a), u = l * (1 - c * s.narrowest), d = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * o * t.height) * (1 + s.widest) / 2, n = t.x + t.width / 2;
		d = Math.max(d, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (d += r.width * (Y.pressWidth - 1) / 2 + q.limit * (q.drift + .5), d = Math.max(d, (u - r.height) / 2 + q.crossLimit)) : d += q.segmentLimit, {
		lensHeight: Math.ceil(l),
		overhang: Math.ceil(Math.max(0, (u - r.height) / 2, d) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function In(e = {}) {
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
			t ? i(e, a, nn.slide) : m(e, a);
		});
	};
	return {
		target(s, c) {
			if (!s) {
				u && i(o, 0, nn.fade), u = !1, l = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (o.value < .01 && !u) d(s, !1);
			else if (c !== void 0 && c === l) {
				let e = s.x - t.target, o = s.y - n.target;
				(e !== 0 || o !== 0 || s.width !== r.target || s.height !== a.target) && (t.value += e, n.value += o, t.target = s.x, n.target = s.y, t.active || m(t, s.x), n.active || m(n, s.y), i(r, s.width, nn.slide), i(a, s.height, nn.slide), f && d(s, !1));
			} else d(s, !f);
			l = c, u || i(o, 1, nn.fade), u = !0;
		},
		advance(e) {
			let i = !1;
			for (let t of s) i = f(t, e) || i;
			i = f(o, e) || i;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * nn.leadSeconds, t * nn.maxLead);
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
var Ln = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = Re(t, e.rect), a = r ? ze(e.rect, r.size, r.radii, i) : i;
	return [gn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Rn(e = {}) {
	let t = rn(), n = c(), r = !1, a = 0, o = null, s = null;
	return {
		get pressed() {
			return r;
		},
		press(e) {
			r || (r = !0, a = e, o = e + Z.minLiftMs, on(t, Z.lift));
		},
		release(e) {
			r && (r = !1, o = Math.max(e, o ?? e));
		},
		advance(c, l, u) {
			let d = e.reducedMotion?.() ?? !1;
			d ? (m(t.value, +!!r), t.phase = r ? "peaked" : "resting", m(n, 0), o = null) : (!r && o !== null && l >= o && (Q(t, Math.max(0, o - a) / 1e3, Z.lift), sn(t, Z.lift), a = o, o = null), Q(t, Math.max(0, l - a) / 1e3, Z.lift)), a = l;
			let p = R(t.value.value, 0, 1), h = s !== null && c > 0 ? Math.abs(u - s) / c : 0;
			s = u;
			let g = Math.min(Z.stretchMax, h * Z.stretchPerSpeed) * p;
			return !d && p > 0 ? (g !== n.target && i(n, g, Z.stretchSpring), f(n, c)) : (n.active || n.value !== 0) && m(n, 0), {
				progress: p,
				stretch: R(n.value, -Z.stretchMax, Z.stretchMax) * p,
				moving: cn(t) || !r && o !== null || n.active
			};
		}
	};
}
function zn(e, t, n = !1, r = "switch") {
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
	return n ? Me(l, d, u) : Me(l, u, d);
}
function Bn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = zn(e, t, n, r);
	return [gn(r === "slider" ? "slider" : "thumb", i, Re("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function Vn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, a = c(+!!e), o = Rn(t), s = null, l = () => t.reducedMotion?.() ?? !1, u = (e, t = !1) => {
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
function Hn(e = {}) {
	let t = rn(), n = c(), r = c(), { deform: o } = X, s = {
		value: 0,
		rate: 0
	}, l = s, u = On(), d = 1, h = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return h;
		},
		press(e, n = !1) {
			h || (h = !0, d = n ? -1 : 1, _ = e, on(t, X.lift));
		},
		release(e) {
			h && (h = !1, Q(t, Math.max(0, e - _) / 1e3, X.lift), _ = e, sn(t, X.lift));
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
			if (!g || x || !h && !n.active && !cn(t) ? m(n, y) : y !== n.target && i(n, y, X.follow), g = !0, x || S === 0) f(n, c), l = s, u.stretch = u.rate = u.pace = 0;
			else {
				let e = Math.min(c, .1), t = n.velocity;
				f(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let i = Math.min(r, 1 / 120), s = n.velocity + (t - n.velocity) * (r / e);
					l = a(l.value, l.rate, s * d, o.spring, i), kn(u, s, o, i);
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
				moving: cn(t) || n.active || r.active || jn(u) || l !== s
			};
		}
	};
}
//#endregion
export { ct as computedRadii, Gt as createGlassScene, In as createHighlightMachine, Mn as createLensMachine, En as createPressMachine, Hn as createSliderMachine, Vn as createSwitchMachine, Ln as highlightShapes, Fn as lensRoom, Nn as lensShapes, J as press, Dn as pressShapes, Wt as primeEngineModules, b as resolveColor, Re as resolveRadii, _n as sameShapes, X as slider, Z as thumb, Bn as thumbShapes };
