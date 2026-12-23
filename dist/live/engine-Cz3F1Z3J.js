import { S as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, s as p, t as m, u as h, v as g, w as _, x as v, y } from "./rubber-band-khj6MVpM.js";
import { n as b, t as x } from "./stacking-CzR2aiTz.js";
import { a as S, n as C, o as w, t as T } from "./segment-density-BzVzsIKi.js";
import { n as E, t as ee } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/core/system.ts
var D = [
	"panel",
	"darken",
	"lighten",
	"haze",
	"white",
	"black",
	"saturation",
	"fill",
	"shade",
	"bleed",
	"inset",
	"cover",
	"dark"
], O = (e, t, n) => e + (t - e) * n;
function k(e, t, n) {
	let r = Math.max(0, n * 2 - 1), i = r * (1.35 - .35 * r), a = Math.max(0, 1 - n * 2), o = a > 0 ? .5 * (1 - a) : O(.5, 1, i), s = .375 * t;
	return e ? {
		panel: t,
		darken: O(.9, .58, a),
		lighten: 0,
		haze: o,
		white: 1.125,
		black: .125,
		saturation: 1.3 + .1 * Math.max(i, a),
		fill: 0,
		shade: 1 - Math.max(.35 + .1 * a, .6 * (1 - t)),
		bleed: s,
		inset: .06 * (1 - t),
		cover: .46 * i,
		dark: 1
	} : {
		panel: t,
		darken: 0,
		lighten: O(.9, .68, a),
		haze: o,
		white: 1.03,
		black: .4,
		saturation: 1.2,
		fill: .2 * (1 - a),
		shade: .06,
		bleed: s,
		inset: .06,
		cover: .37 * i,
		dark: 0
	};
}
function A(e, t, n) {
	let r = { ...e };
	for (let i of D) r[i] = O(e[i], t[i], n);
	return r;
}
function te(e, t, n) {
	let r = 1 - t, i = (e) => e * r + n * t;
	return {
		...e,
		white: i(e.white),
		black: i(e.black),
		saturation: e.saturation * r
	};
}
//#endregion
//#region vendor/moerat/src/core/adapt.ts
var j = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function ne(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var re = {
	light: [.34, .48],
	dark: [.46, .63]
}, ie = .35, ae = .25, oe = 1.5, se = .5, M = .29, ce = .55, le = .06, ue = 1, de = 88;
function fe(e) {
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
function pe(e, t, n) {
	return n ? !1 : Math.min(e, t) <= de;
}
function me(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function he(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? ge(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return ge(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = e.automatic ? [.36, .52] : e.toolbar && e.appearance === "light" ? [.06, .16] : re[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function ge(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function _e(e, t, n, r) {
	if (!n || he(e, r, t) !== he(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = F(n), t = F(r);
		return Math.abs(t.dim - e.dim) >= le || Math.abs(t.frost - e.frost) >= ue;
	}
	return j.some((e) => Math.abs(r[e] - n[e]) > ve);
}
var ve = .03, N = .45;
function ye(e, t, n) {
	let r = t.kind === "clear" ? N : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of j) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function be(e, t, n) {
	return _e(t, e.tone, e.target, n) ? {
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
function xe(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of j) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of j) n[e] /= t;
	return n;
}
var P = (e) => L(.1, .4, e.detail);
function F(e) {
	let t = P(e);
	return {
		dim: ie * L(.3, .75, Math.max(e.luma, 2 * e.bright)) + ae * t * L(.03, .2, e.bright),
		frost: 3 * t
	};
}
function Se(t, n, r, i) {
	let a = Math.max(0, Math.min(r, .1)), o = t.target, s = t.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (n.kind === "clear" ? ce : M)), t = s, r = { ...t };
		for (let n of j) r[n] = t[n] + (o[n] - t[n]) * e;
		j.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = he(n, o ?? s, t.tone), u = t.tone, d = null, f = 0;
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
function Ce(e, t, n) {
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
		shadow: a,
		system: e.system && t.system ? A(e.system, t.system, r) : (r < .5 ? e : t).system
	};
}
function we(e, t, n, r = +(n === "dark"), i = !1) {
	if (!t) return e;
	let a = P(t);
	if (e.kind === "clear") {
		let n = F(t), i = Math.max(e.frost, Te(n.frost)), a = r * r * (3 - 2 * r);
		return I({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	if (i && n === "light") {
		let n = .135 * (1 - L(.2, .94, t.luma));
		return I({
			...e,
			dim: n
		});
	}
	let o = Math.round(a * 12) / 64, s = o === 0 ? e : {
		...e,
		lift: e.lift * (1 - o) + (1 - r) * o,
		gain: e.gain * (1 - o),
		curve: e.curve * (1 - o),
		saturation: e.saturation * (1 - o),
		system: e.system && te(e.system, o, 1 - r)
	}, c = s.shadow;
	if (!c) return I(s);
	let l = t.luma * (1 - a) * (1 - L(.1, .4, t.contrast)), u = (1 + oe * a) * (1 - se * L(.6, .95, l));
	return I({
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
function I(e) {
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
function Te(e) {
	return Math.round(e / 1.5) * 1.5;
}
function L(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var Ee = (e) => Math.min(1, Math.max(0, e)), R = (e, t, n) => e + (t - e) * n;
function z(e) {
	return Ee((e - 64) / 96);
}
var De = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, Oe = {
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
}, ke = {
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
function Ae(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : z(a), s = Oe[n], c = Ee(e.shadowLift ?? 0), l = e.floating ? Ne(i) : c > 0 ? Me(je(o), Ne(i), c) : je(o), u = e.preset?.startsWith("ios-");
	if (t === "clear") {
		let i = u && e.clearStyle === "system";
		return {
			kind: t,
			appearance: n,
			frost: e.floating ? 3 : 0,
			...De,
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
	let f = d(e.tintAmount), p = ke[n], m = f - .5, h = 1 - (i ? .3 : .5) * m;
	return {
		kind: t,
		appearance: n,
		frost: u ? 16 : p.frost * (1 + .8 * m),
		...De,
		dispersion: 0,
		sharp: 0,
		rimSharp: 0,
		lift: i ? p.lift : Ee(p.lift * (1 + .5 * m)),
		gain: p.gain * h,
		curve: p.curve * h,
		saturation: p.saturation * (1 - .4 * m),
		...s,
		shine: u ? .17 : i ? .275 : .198,
		sheen: u ? .048 : s.sheen,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: l,
		system: u ? k(i, z(a), f) : null
	};
}
function je(e) {
	let t = R(2.2, 12, e);
	return {
		x: 0,
		y: R(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			R(.012, .06, e)
		]
	};
}
function Me(e, t, n) {
	return {
		x: R(e.x, t.x, n),
		y: R(e.y, t.y, n),
		blur: R(e.blur, t.blur, n),
		spread: R(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			R(e.color[3], t.color[3], n)
		]
	};
}
function Ne(e) {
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
function Pe(e, t = 0) {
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
var B = (e, t, n) => Math.min(n, Math.max(t, e)), Fe = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function Ie(e, t, n = t, r = {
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
var Le = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Re = (e) => [
	e,
	e,
	e,
	e
], ze = (e) => Re(Math.max(0, Math.min(e.width, e.height) / 2));
function Be(e, t) {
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
var Ve = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function He(e, t) {
	return e === "capsule" ? ze(t) : Be(typeof e == "number" ? Re(e) : e, t);
}
function Ue(e, t, n, r) {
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
function We(e, t) {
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
function Ge(e = document.body) {
	let t = document.createElement("div");
	t.className = f, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", "");
	let n = t.attachShadow({ mode: "closed" }), r = document.createElement("style");
	r.textContent = l, n.append(r);
	let i = document.createElement("div");
	i.className = o;
	let a = document.createElement("div");
	a.style.height = "400px", i.append(a), n.append(i), e.append(t);
	let c = document.createElement("span");
	c.className = s;
	let u = !0, d = -Infinity, p = !1;
	return {
		pace(e) {
			e - d < 250 || (d = e, i.scrollTo({
				top: u ? 200 : 0,
				behavior: "smooth"
			}), u = !u);
		},
		start() {
			p || (p = !0, n.append(c));
		},
		rest() {
			p = !1, d = -Infinity, c.remove();
		},
		remove() {
			c.remove(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/render/rect.ts
var Ke = [
	0,
	0,
	0,
	0
];
function qe(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function Je(e, t) {
	return qe(e) ? t : qe(t) ? e : [
		Math.min(e[0], t[0]),
		Math.min(e[1], t[1]),
		Math.max(e[2], t[2]),
		Math.max(e[3], t[3])
	];
}
function V(e, t, n, r) {
	return [
		e,
		t,
		e + n,
		t + r
	];
}
//#endregion
//#region vendor/moerat/src/render/read-bounds.ts
var Ye = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function Xe(e) {
	let t = Ke;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = Je(t, V(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var H = 2.5;
function Ze(e) {
	let t = Math.min(4, Math.max(1, e / H));
	return Math.max(t, 2.5 * e / 16);
}
function Qe(e) {
	return Math.min(16, Math.ceil(2.5 * e / Ze(e)));
}
function $e(e) {
	if (e <= 0) return 0;
	let t = Ze(e);
	return (Qe(e) + 2) * t + 2;
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var et = {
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
}, tt = "liquid-glass", nt = "worker.", rt = /* @__PURE__ */ new Set();
function it(e) {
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
			if (!rt.has(e)) {
				rt.add(e);
				try {
					performance.mark(e, { detail: { source: tt } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(nt) ? t : nt + t, n.count, n.ms);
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
var U = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1,
	slop: 10,
	join: .25
};
function at(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function ot(e, t, r) {
	let i = document.createElement("div");
	i.className = y, i.setAttribute("aria-hidden", "true"), i.setAttribute("data-lg-ignore", "");
	let a = document.createElement("div");
	a.className = n;
	let o = t.sideways === !0;
	a.toggleAttribute("data-sideways", o);
	let s = document.createElement("div");
	s.style.width = `${U.extent}px`, s.style.height = o ? "100%" : `${U.extent}px`, a.append(s), i.append(a), e.append(i);
	let c = U.extent / 2 - U.extent / 2 % U.period, l = new AbortController(), u = {
		passive: !0,
		signal: l.signal
	}, d = 1, f = 0, p = 0, m = null, h = !1, g = 0, _ = {
		x: 0,
		y: 0,
		along: 0,
		scale: 1
	}, v = !1, b = null, x = (e) => Array.from(e).find((e) => e.identifier === b), S = 0, C = {
		left: 0,
		top: 0
	}, w = null, T = !1, E = () => a.scrollLeft + f, ee = () => a.scrollTop + p, D = () => m ? {
		x: m.x - (E() - m.left) / d,
		y: m.y - (ee() - m.top) / d
	} : null, O = () => {
		d = Math.max(1, window.devicePixelRatio || 1), a.style.width = `${e.clientWidth * d}px`, a.style.height = `${e.clientHeight * d}px`, a.style.transform = `scale(${1 / d})`;
	}, k = (e = !1) => {
		if (!e && (g > 0 || m || h)) return;
		let t = (e) => {
			let t = e - c;
			return t - t % U.period;
		}, n = t(a.scrollLeft), r = o ? 0 : t(a.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: a.scrollLeft,
			top: a.scrollTop
		};
		a.scrollLeft = i.left - n, a.scrollTop = i.top - r, f += i.left - a.scrollLeft, p += i.top - a.scrollTop;
	}, A = () => {
		window.clearTimeout(S), S = window.setTimeout(() => {
			h && (h = !1, w?.(), w = null, m = null, t.rest?.()), k();
		}, U.idleMs);
	}, te = () => {
		let e = D();
		if (r.telemetry.tick(et.inputSample), !e) return;
		let n = {
			left: E(),
			top: ee()
		};
		n.left === C.left && n.top === C.top || (C = n, r.telemetry.tick(et.inputUnique), h ? t.coast?.(e) : t.move(e));
	}, j = (e) => {
		window.clearTimeout(S), h = !1, m || k(!0), m = {
			x: e.x,
			y: e.y,
			left: E(),
			top: ee()
		}, C = {
			left: m.left,
			top: m.top
		}, w ??= r.addSampler(te), r.wake();
	}, ne = (e) => {
		if (!T) return;
		if (T = !1, t.up(e), e && t.coast) {
			h = !0, A();
			return;
		}
		let n = !!m && (E() !== m.left || ee() !== m.top);
		m = null, w?.(), w = null, n && at(a, U.haltFrames), A();
	}, re = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (n) => {
		if (n.pointerType !== "touch" || T) return;
		let r = re(n);
		if (!t.down(r)) return;
		T = !0;
		let { width: i } = e.getBoundingClientRect();
		_ = {
			x: n.clientX,
			y: n.clientY,
			along: r.x,
			scale: e.offsetWidth / (i || 1)
		}, v = !1, b = null, j(r);
	}, { signal: l.signal });
	let ie = (e, t) => {
		let n = D();
		if (!o || !T || !m || !n || !e || E() === m.left) return !1;
		let r = _.along + (e.clientX - _.x) * _.scale;
		return m = {
			...m,
			x: m.x + (r - n.x) * t
		}, !0;
	}, ae = (e) => {
		if (g = e.targetTouches.length, g === 0) {
			let n = m !== null && E() !== m.left, r = ie(x(e.changedTouches), 1) ? D() : null;
			r && t.move(r), ne(e.type === "touchend" && (n || !v)), A();
		}
	};
	a.addEventListener("touchstart", (e) => {
		g = e.targetTouches.length, T && (b ??= e.changedTouches[0]?.identifier ?? null), r.wake();
	}, u), a.addEventListener("touchmove", (e) => {
		let t = x(e.targetTouches);
		if (!o || !T || !t || ie(t, U.join)) return;
		let n = Math.abs(t.clientY - _.y);
		n > U.slop && n > Math.abs(t.clientX - _.x) && (v = !0);
	}, u), a.addEventListener("touchend", ae, u), a.addEventListener("touchcancel", ae, u), a.addEventListener("scroll", () => {
		A(), r.wake();
	}, u), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: l.signal });
	let oe = typeof ResizeObserver < "u" ? new ResizeObserver(O) : null;
	oe?.observe(e);
	let se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, M = () => {
		se?.removeEventListener?.("change", M), se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, se?.addEventListener?.("change", M), O();
	};
	return se?.addEventListener?.("change", M), O(), k(!0), {
		element: i,
		get active() {
			return T;
		},
		destroy() {
			l.abort(), oe?.disconnect(), se?.removeEventListener?.("change", M), window.clearTimeout(S), w?.(), i.remove();
		}
	};
}
function st(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var ct = 4, lt = [.05, .95];
function ut(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = v, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (lt[0] ?? 0) || e.intersectionRatio >= (lt[1] ?? 1)) && (n = !1, e());
	}, { threshold: lt });
	return r.observe(t), {
		arm() {
			let e = ct / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/pacer.ts
var W = {
	displayHz: 120,
	samplesPerFrame: 2,
	leadMs: 1,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	refreshHz: 30,
	stepCapFrames: 12
}, dt = 1e3 / W.displayHz - 500 / W.displayHz / W.samplesPerFrame - .5, G = 1e3 / W.displayHz / W.samplesPerFrame;
function ft(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = 0, u = () => {
		l &&= (window.clearTimeout(l), 0);
	}, d = 0, f = 0, p = -Infinity, m = performance.now(), h = -Infinity, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		at: 0,
		hold: 0
	}, y = (e) => {
		!v.active || a || (v.at = e, n?.pace(e), v.frame = requestAnimationFrame(y));
	}, b = () => {
		window.clearTimeout(v.hold), cancelAnimationFrame(v.frame), n?.rest(), v.active = !1;
	}, x = () => {
		!t || a || (window.clearTimeout(v.hold), !v.active && (v.active = !0, n?.start(), n?.pace(performance.now()), v.frame = requestAnimationFrame(y)));
	}, S = () => {
		!v.active || v.pinned || (window.clearTimeout(v.hold), v.hold = window.setTimeout(b, W.holdMs));
	}, C = () => {
		s && cancelAnimationFrame(s), s = 0, u(), o = !1, e.park(), ee?.arm(), S();
	}, w = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (g && i - p < dt && i - m < dt) {
				E();
				return;
			}
			if (!g && !_ && i - h < dt && i - f <= W.parkAfterMs) {
				m = i, E();
				return;
			}
		}
		_ = !1, h = i;
		let { draw: c, motion: l, awake: u } = e.wants(i), d = Math.min(Math.max(0, i - m) / 1e3, W.stepCapFrames / W.displayHz);
		if (c && (n || i - p >= dt) && e.inFlight() < W.framesInFlight) {
			m = i;
			let t = p;
			p = i, e.draw(i, d) && (r.tick(et.frame), g && i - t >= 20 && Number.isFinite(t) && r.tick(et.gap, i - t)), l && (f = i);
		} else c && i - m >= dt ? (m = i, e.step(i, d), l && (f = i)) : !c && !u && (m = i);
		if (g = c, l || u || i - f <= W.parkAfterMs) {
			E();
			return;
		}
		let v = e.wants(i);
		if (v.motion) {
			f = i, E();
			return;
		}
		C(), v.draw && O.refresh();
	}, T = (t) => {
		if (c = 0, a || o || document.visibilityState === "hidden") return;
		if (e.touchDevice && t - p < 1e3 / W.refreshHz - 500 / W.displayHz || e.inFlight() >= W.framesInFlight) {
			c = requestAnimationFrame(T);
			return;
		}
		let { draw: n, motion: i, awake: s } = e.wants(t);
		if (i || s) {
			O.wake();
			return;
		}
		n && (m = t, p = t, e.draw(t, 1 / 60) && r.tick(et.frame), e.wants(t).motion && O.wake());
	}, E = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(w));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + W.leadMs) / G) * G - W.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			d = e(v.at, Math.max(t, d + G / 2)), u(), l = window.setTimeout(() => {
				l = 0, w();
			}, Math.max(0, d - t));
		}), i.port1.start();
	}
	let ee = ut(() => O.wake()), D = () => {
		document.visibilityState === "visible" ? O.wake() : o && (s && cancelAnimationFrame(s), s = 0, u(), o = !1, b());
	};
	document.addEventListener("visibilitychange", D);
	let O = {
		get running() {
			return o;
		},
		refresh() {
			a || o || c || document.visibilityState === "hidden" || (c = requestAnimationFrame(T));
		},
		drawNow() {
			a || document.visibilityState === "hidden" || (s && cancelAnimationFrame(s), s = 0, u(), f = performance.now(), _ = !0, x(), o = !0, w(void 0, !0));
		},
		wake() {
			a || document.visibilityState === "hidden" || (f = performance.now(), _ = !0, x(), !o && (m = performance.now(), g = !1, o = !0, E()));
		},
		pin(e) {
			v.pinned = e, e ? x() : o || S();
		},
		destroy() {
			a = !0, o = !1, cancelAnimationFrame(c), s && cancelAnimationFrame(s), s = 0, u(), b(), i?.port1.close(), i?.port2.close(), ee?.destroy(), document.removeEventListener("visibilitychange", D);
		}
	};
	return O;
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
function pt(e, t, n) {
	return Be([
		K(e.borderTopLeftRadius, t, n),
		K(e.borderTopRightRadius, t, n),
		K(e.borderBottomRightRadius, t, n),
		K(e.borderBottomLeftRadius, t, n)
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
var ht = /* @__PURE__ */ new WeakMap();
function gt(e) {
	let t = ht.get(e);
	return t || (t = getComputedStyle(e), ht.set(e, t)), t;
}
var _t = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function vt(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * _t(n ?? gt(e));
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
		s *= _t(e === 0 && n ? n : gt(r)), t.set(r, s);
	}
	return s;
}
function yt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function bt(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function xt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function St(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var Ct = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function wt(e) {
	for (let t of Ct) e.style[t] = "";
}
function Tt(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function Et(e, t, n) {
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
var Dt = /* @__PURE__ */ new WeakMap();
function Ot(e, t) {
	let n = Dt.get(e);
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
		}, Dt.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), Dt.delete(e));
		}
	};
}
var kt = -3 * Math.PI / 4;
function At(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return kt;
}
function jt(e, t, n, r = .09) {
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
var Mt = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), Nt = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], Pt = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, Ft = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, It = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, Lt = {}, Rt = 300, zt = 24, Bt = 120, Vt = (e) => !e || e[3] === 0, Ht = /var\(|currentcolor|light-dark\(|color-mix\(/i, Ut = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Wt = (e, t) => t && !e.matches(Ut), Gt = { matches: !1 }, Kt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? Gt : Gt, qt = (e, t, n) => e ? ne(w(e, t, n ?? void 0)) : null, Jt = null;
function Yt(e, t) {
	Jt = {
		createRenderClient: e,
		createCapture: t
	};
}
function Xt(e = {}) {
	let n = e.root ?? document.body, r = n.ownerDocument;
	g(r);
	let i = ee(), a = it({ enabled: e.telemetry ?? !1 });
	a.mark("liquid-glass:scene");
	let o = Kt("(prefers-color-scheme: dark)"), s = Kt("(prefers-reduced-motion: reduce)"), c = Kt("(pointer: coarse)"), l = e.appearance ?? "auto", u = e.material ?? "regular", d = e.preset, f = e.tintAmount, p = e.clearStyle, m = e.backdrop, h = e.adaptive ?? !0, _ = e.specular ?? !1, v = (e) => e.options.specular ?? _, y = () => l === "auto" ? o.matches ? "dark" : "light" : l, D = (e) => e.options.appearance ?? y(), O = (e) => e.options.adaptive ?? h, k = (e) => (e.options.material ?? u) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && (d === "ios-auto" || pe(e.size.width, e.size.height, e.options.floating)), A = 0, te = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === A)) return n;
		let r = Ht.test(t), i = w(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = ne(i), n.frame = A, n;
	}, j = (e) => ({
		kind: e.options.material ?? u,
		appearance: D(e),
		flips: k(e),
		automatic: d === "ios-auto",
		toolbar: e.element.dataset.lgTrack === "toolbar",
		tintTone: te(e).tone
	}), re = null, ie = (e = !1) => {
		if (P || N || !H || !Ze) return;
		let t = se();
		re && t.every((e, t) => e === re?.[t]) && !e || (re = t, H.destroy(), H = Ze(n, U, { backdrop: t }));
	}, ae = [], oe = null, se = () => {
		let e = null;
		if (m && oe?.option === m ? e = oe.color : m && (e = w(m, n), Ht.test(m) || (oe = {
			option: m,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = n; e; e = e.parentElement, t += 1) {
			let n = ae[t];
			n?.node !== e && (ae.length = t, n = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, ae.push(n));
			let r = n.style.backgroundColor;
			r !== n.text && (n.text = r, n.color = S(r));
			let i = n.color;
			if (i && !Vt(i)) return i;
		}
		return y() === "dark" ? [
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
			!n.visible || !r || i || !O(n) || e(n) || d === "ios-auto" && (n.options.appearance || n.options.tint) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (ce.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ce, r = ue, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= zt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= zt, a = (e, t) => (e.options.material ?? u) === (t.options.material ?? u) && D(e) === D(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > zt) break;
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
	}, he = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ new Set(), _e = 1, ve = 0, N = !1, P = null, F = !0, I = !0, Te = !0, L = !0, Ee = !0, R = "", z = !1, De = !1, Oe = !1, ke = 0, je = window.innerWidth, Me = window.innerHeight, Ne = C(window.devicePixelRatio || 1, window.visualViewport?.scale ?? 1), B = !1, Fe = -Infinity, Ie = -Infinity, Re = -Infinity, Be = new Float32Array(), Ve = !1, Ue = [], Ke = 0, qe = 0, Je = () => {
		Ke = 0, !N && !P && a.mark("liquid-glass:drawn");
		let e = Ue.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, V = null, H = null, Ze = null, Qe = /* @__PURE__ */ new Set(), tt = null, nt = null, rt = /* @__PURE__ */ new Map(), U = {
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
			if (!Oe) return null;
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : It : null;
		},
		surfacePlace(e) {
			let t = rt.get(e);
			return !t?.measured || !t.visible ? null : {
				id: e,
				screen: Le(t.element.getBoundingClientRect()),
				size: t.size
			};
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? M.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = Xe({ shapes: un(t) }), u = $e(Ye(ln(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => n.getRootNode() === r ? G.scriptedAnimations() : null,
		onScrolled() {
			Fe = performance.now(), I = !0, $.requestFrame();
		},
		send(e, t) {
			if (V) V.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		refresh() {
			F = !0, K.refresh();
		},
		busy: () => z || De || G.active,
		telemetry: a
	}, at = (e, t) => {
		if (!(N || P)) {
			a.mark("liquid-glass:engine"), Ze = t, V = e({
				desynchronized: E(),
				telemetry: a,
				onError: (e) => queueMicrotask(() => xn(e)),
				onLost: () => {
					gt(), Ke = 0;
					for (let e of M.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Wt(e.element, e.options.body));
				},
				onReady: () => {
					N || P || (F = !0, K.drawNow());
				}
			}), tt = V.onPresented(Gt), nt = V.onBackdrop((e) => {
				a.mark("liquid-glass:first-reading"), A += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = rt.get(t.id);
					e && (e.adapt = ye(e.adapt, j(e), me(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ce.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : xe(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = be(e.adapt, j(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && (F = !0, K.refresh());
			});
			for (let e of M.values()) V.attach(e.id, e.canvas);
			re = se(), H = Ze(n, U, { backdrop: re });
			for (let e of Qe) e.stop = H.addSource(e.element);
			F = !0, I = !0, Te = !0, Ee = !0, R = "", V.inFlight() < 2 && K.drawNow();
		}
	}, ct = !1, lt = () => {
		ct || N || P || (ct = !0, queueMicrotask(() => {
			ct = !1, !(N || P || !F || !V || !H) && V.inFlight() < 2 && K.drawNow();
		}));
	}, ut = i ? Ge(r.body) : null, dt = i ? r.createElement("div") : null;
	dt && (dt.className = t, dt.setAttribute("aria-hidden", "true"), dt.setAttribute("data-lg-ignore", ""), r.body.append(dt));
	let G = We(r, () => {
		I = !0, $.requestFrame();
	}), K = ft({
		gesture: i,
		touchDevice: E(),
		boost: ut,
		telemetry: a,
		sample() {
			for (let e of ge) e();
		},
		wants(e) {
			if (P) return {
				draw: F || z,
				motion: z,
				awake: B
			};
			let t = G.peek();
			(F || z || t) && (I || De || t) ? Ve = !0 : i || B || e - Re >= 80 ? (Re = e, Ve = !1, H?.scrolledFrom(Be) && (F = !0, I = !0, Fe = e)) : Ve = !0;
			let n = z || t || G.check(!0), r = i && e - Fe < Bt && e - Ie < 1e3 / W.refreshHz && window.innerHeight === Me && !H?.scrolledFrom(Be);
			return {
				draw: F && !r || n,
				motion: n,
				awake: B || e - Fe < Bt
			};
		},
		inFlight: () => V?.inFlight() ?? 0,
		draw: (e, t) => yn(e, t),
		step(e, t) {
			gn(e, t), F = !0;
		},
		park() {
			z = !1, De = !1;
		}
	}), ht = 0, gt = () => {
		ht &&= (cancelAnimationFrame(ht), 0);
	}, _t = () => {
		if (ht = 0, N || P) return;
		let e = !1, t = c.matches ? 40 : 12;
		for (let n of M.values()) {
			n.enterFrom > 0 && qe >= n.enterFrom && (n.enterPolls += 1, !Dt(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (Ft(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? ht = requestAnimationFrame(_t) : Ke !== 0 && qe >= Ke && Je();
	}, Ct = () => {
		if (!V || !H || z || G.active || !H.settled()) return !1;
		for (let e of M.values()) if (e.pendingGeometry) return !1;
		for (let e of M.values()) if (e.visible && !e.culled && O(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function Dt(e) {
		if (e.enterFrom > 0 && qe >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && H?.invalidate(e.element);
		}
		if (!e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && qe >= e.labelsFrom) {
			e.labelsShown = !0;
			let { element: t, labelsFrom: n } = e, r = () => {
				N || P || M.get(t) !== e || e.labelsFrom !== n || !e.options.labelsInGlass || (t.setAttribute("data-lg-labels", ""), t.hasAttribute("data-lg-ink") && (t.removeAttribute("data-lg-ink"), H?.invalidate(t)));
			};
			e.options.steady && t.hasAttribute("data-lg-ink") ? requestAnimationFrame(() => requestAnimationFrame(r)) : r();
		}
		return !0;
	}
	function Gt(e) {
		a.mark("liquid-glass:first-present"), qe = e;
		for (let e of M.values()) !Dt(e) && e.enterPolls < 12 && !ht && (ht = requestAnimationFrame(_t));
		Ke !== 0 && e >= Ke && !ht && Je();
	}
	let Xt = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), en = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Xt(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") ke += 1, Te = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && b(r.oldValue, e.getAttribute("style"))) continue;
				ke += 1;
				let t = M.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (Te = !0, n = !0);
			} else ke += 1;
		}
		if (t) {
			if (G.hint(), n) for (let e of M.values()) e.styleDirty = !0;
			I = !0, $.requestFrame();
		}
	});
	en.observe(n, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let tn = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		ke += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? M.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, cn(e, (e) => e()));
		}
		I = !0, $.requestFrame();
	}) : null, q = new AbortController(), J = {
		passive: !0,
		capture: !0,
		signal: q.signal
	}, Y = () => {
		ke += 1, Fe = performance.now(), I = !0, $.requestFrame();
	};
	window.addEventListener("scroll", Y, J);
	let nn = () => {
		ke += 1;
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
	]) window.addEventListener(e, nn, J);
	window.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("scroll", Y, J), window.addEventListener("touchstart", () => {
		B = !0, K.pin(!0), K.wake();
	}, J);
	let rn = (e) => {
		e.touches.length > 0 || (B = !1, K.pin(!1), K.wake());
	};
	window.addEventListener("touchend", rn, J), window.addEventListener("touchcancel", rn, J);
	let an = () => {
		if (l === "auto") {
			for (let e of M.values()) e.element.setAttribute("data-lg-appearance", D(e));
			L = !0, $.requestFrame();
		}
	};
	o.addEventListener?.("change", an);
	let on = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= pt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : He(e.options.radius, n);
	}, sn = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== ke;
		if (o && (e.visibilityChecked = ke), !mt(o ? n : Lt, a)) {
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
		}), e.screen = Le(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = xt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !c.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (c.matches || e.options.steady) && (l && cn(e, (e) => dn.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = Rt + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > je + f || d.y > Me + f ? NaN : vt(n, t, a), l || !s || e.options.radius === null) {
			let t = on(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, cn = (e, t) => {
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
	}, ln = (e) => {
		let t = e.options.material ?? u, n = e.options.tintAmount ?? f, r = D(e), i = Math.round(e.size.width), a = Math.round(e.size.height), o = te(e).rgba, { floating: s, overhang: c, lensHeight: l, shadowLift: m } = e.options, h = s && e.element.hasAttribute("inert") && e.element.matches(Ut), g = O(e), { mix: _, shown: v, tone: y, labels: b } = e.adapt, x = g ? v : null, S = g && k(e.adaptParent ?? e), C = e.materialInputs, w = C.kind === t && C.tintAmount === n && C.look === r && C.width === i && C.height === a && Nt(C.tint, o) && C.floating === s && C.exiting === h && C.flipping === S && C.mix === _ && (C.levels === x || C.levels !== null && x !== null && C.levels.luma === x.luma && C.levels.contrast === x.contrast && C.levels.bright === x.bright && C.levels.detail === x.detail) && C.tone === y && C.adapts === g && C.labels === b && C.shadowLift === m;
		if (e.material && w) return e.material;
		C.kind = t, C.tintAmount = n, C.look = r, C.width = i, C.height = a, C.tint = o, C.floating = s, C.exiting = h, C.flipping = S, C.mix = _, C.levels = x, C.tone = y, C.adapts = g, C.labels = b, C.shadowLift = m;
		let T = x ? `${x.luma.toFixed(3)},${x.contrast.toFixed(3)},${x.bright.toFixed(3)},${x.detail.toFixed(3)}` : "", E = `${d}|${t}|${p}|${String(n)}|${r}|${i}|${a}|${o?.join(",") ?? ""}|${s}|${h}|${S ? _.toFixed(3) : ""}|${T}|${y}|${g ? b.toFixed(3) : ""}|${m.toFixed(3)}`;
		if (!e.material || E !== e.materialKey) {
			let u = (e) => Ae({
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
			}), f = S ? Ce(u("light"), u("dark"), _) : u(r), v = we(f, x, y, g ? b : void 0, e.element.dataset.lgTrack === "toolbar" && !!e.options.body && (r === "light" || d === "ios-auto"));
			e.material = h ? {
				...v,
				shadow: null
			} : v, e.materialKey = E, e.options.shadowLift > 0 && (e.lifted = !0);
			let C = e.lifted ? Ae({
				kind: t,
				preset: d,
				clearStyle: p,
				appearance: r,
				width: i,
				height: a,
				tint: o,
				floating: !0,
				tintAmount: n
			}) : f, w = g ? we(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, y) : C;
			e.reach = e.options.bleed ?? Pe(w, l) + Math.ceil(c);
		}
		return e.material;
	}, un = (e) => {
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
	}, dn = [], fn = 0, X = 0, Z = null, pn = !1, mn = 1 / 60, hn = () => {
		let e = !1;
		for (let t of M.values()) if (v(t)) {
			e = !0;
			break;
		}
		e && !Z ? Z = Ot(window, () => $.requestFrame()) : !e && Z && (Z.release(), Z = null);
	}, gn = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of he) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, De = !0));
		} catch (e) {
			console.error(e);
		}
		return z = n, De = r, {
			moving: n,
			layoutMoving: r
		};
	}, Q = /* @__PURE__ */ new Map(), _n = /* @__PURE__ */ new Set(), vn = [
		0,
		0,
		0,
		0
	], yn = (e, t) => {
		mn = t, A += 1, pn = !1;
		let n = !1;
		for (let e of M.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			Q.clear();
			for (let e of M.values()) e.measured || sn(e, Q);
			Q.clear();
		}
		let i = De, o = gn(e, t);
		if (F = !1, Ie = e, P || N || !V || !H) return !1;
		if (Te) {
			Te = !1, L = !0;
			let e = x([...M.keys()].filter((e) => e.isConnected));
			for (let t of M.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? M.get(n) : void 0) ?? null;
			}
		}
		if (Ee) {
			Ee = !1;
			let e = Qt(M.values()), t = e.join();
			t !== R && (R = t, V.prepare(e));
		}
		let c = G.peek() || !(I || i || o.layoutMoving) && G.active;
		c && (ke += 1);
		let l = I || i || o.layoutMoving || c;
		I = !1;
		let u = Q;
		u.clear();
		let d = !1;
		a.time(et.measure, () => {
			for (let e of M.values()) !l && e.measured || (sn(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && O(t) ? t : null;
		};
		(d || L) && (L = !1, de(f));
		let p = _n;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = ce.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = j(e), i = r.tintTone ?? r.appearance;
			if (!O(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...fe(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = Se(e.adapt, r, t, s.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (z = !0);
			}
			let a = O(e) ? e.adapt.tone : i, o = O(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, dn.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), H?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, dn.push(() => {
				e.element.setAttribute("data-lg-tone", a), H?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of M.values()) e.visible && m(e);
		ie();
		let h = window.devicePixelRatio || 1, g = C(h, window.visualViewport?.scale ?? 1);
		if (g !== Ne) {
			Ne = g;
			for (let e of M.values()) e.options.labelsInGlass && e.element.hasAttribute("data-lg-segmented") && H.invalidate(e.element);
		}
		Oe = !0;
		try {
			H.flush();
		} catch (e) {
			return dn.length = 0, xn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			Oe = !1;
		}
		a.mark("liquid-glass:first-capture");
		let _ = H.scrollDeltas();
		Re = e, Ve && !$t(_, Be) && (Fe = e, l || (I = !0, $.requestFrame())), Ve = !1, Be = _;
		let y = [], b = [], S = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: h
		};
		if (S.width !== je) for (let e of M.values()) e.room = null;
		je = S.width, Me = S.height;
		let w = r.documentElement, E = w.scrollWidth - w.clientWidth <= fn + 1, ee = w.scrollHeight - w.clientHeight <= X + 1, D = 0, k = 0;
		for (let e of M.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (dn.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = ln(e);
			if (v(e)) {
				let t = e.screen, r = jt(e.lightAngle, At(Z?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), mn);
				e.lightAngle = r.angle, r.moving && (pn = !0);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(S.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = st(r, e.lensRoom, e.size, un(e), n.shadow), r = Math.min(r, e.lensRoom));
			let i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (w.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				E && (o = Math.min(r, Math.max(0, Math.floor(t)))), D = Math.max(D, (r - Math.max(0, t)) * i);
				let n = (w.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				ee && (s = Math.min(r, Math.max(0, Math.floor(n)))), k = Math.max(k, (r - Math.max(0, n)) * a);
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
			if (vn[0] = Math.max(e.bleed[0], d[0]), vn[1] = Math.max(e.bleed[1], d[1]), vn[2] = Math.max(e.bleed[2], d[2]), vn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !bt(e.screen, e.size, vn, un(e), n.frost, S), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (dn.push(() => e.canvas.style.display = "none"), e.placed = null), b.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = ve + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = ve + 1), Number.isNaN(e.opacity) && (e.opacity = vt(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = un(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), y.push(f);
			let { canvas: m, element: _, host: x } = e, C = Tt(e.size, e.border, e.bleed, x, e.offset);
			g !== h && _.hasAttribute("data-lg-segmented") && (f.rasterDpr = T(g, h, C.width, C.height));
			let O = e.style ? Et(e.style, e.size, e.bleed) : null, A = e.placed, te = A === null || A.left !== C.left || A.top !== C.top || A.width !== C.width || A.height !== C.height, j = x === "child" ? m.parentNode !== _ || _.firstChild !== m : m.nextSibling !== _;
			if (te || A.host !== x || !Pt(A.mirrored, O) || j) {
				let t = A !== null && !j && m.style.display !== "none";
				e.placed = {
					host: x,
					...C,
					mirrored: O
				}, dn.push(() => {
					if (j && (St(m, _, x), x === "child" && wt(m)), O && Object.assign(m.style, O), m.style.display = "", t && te) {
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
						}), ht ||= requestAnimationFrame(_t);
					} else e.pendingGeometry = null, Ft(m, C);
				});
			}
		}
		fn = D, X = k, ve += 1, V.frame({
			sequence: ve,
			time: e,
			viewport: S,
			scroll: _,
			surfaces: y,
			offscreen: b
		});
		for (let e of dn.splice(0)) e();
		return u.clear(), p.clear(), pn && (z = !0), Ue.length && Ct() && (Ke = ve), !0;
	}, bn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function xn(e) {
		if (!(P || N)) {
			P = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), gt(), H?.destroy(), H = null, tt?.(), nt?.(), V?.dispose(), V = null;
			for (let e of M.values()) bn(e);
			$.requestFrame(), Je();
		}
	}
	let $ = {
		root: n,
		telemetry: a,
		get material() {
			return u;
		},
		get appearance() {
			return y();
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
			let r = _e++, i = !Zt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = yt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? y());
			let s = qt(t.tint ?? null, e) ?? t.appearance ?? y();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = Mt(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tintAmount" in t && (n.tintAmount = t.tintAmount), "tint" in t && (n.tint = t.tint ?? null), "compositeBackdrop" in t && (n.compositeBackdrop = t.compositeBackdrop ?? !1), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, Ee = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", D(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, Ee = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!P || u.enterFrom !== -1 && Wt(e, !0))), H?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, hn()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (c.matches || n.steady)), H?.invalidate(e)), u.material = null, u.shapes = null, L = !0, $.requestFrame();
				},
				remove() {
					if (M.has(e)) {
						M.delete(e), Ee = !0, hn(), rt.delete(r), u.toneListeners.clear(), u.computedStyle = null, tn?.unobserve(e), !P && !N && V?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						Te = !0, N || H?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: Mt(t.smoothing),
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
				lightAngle: kt,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...fe(t.appearance ?? y()),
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
				radii: ze({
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
			return M.set(e, u), hn(), rt.set(r, u), tn?.observe(e, { box: "border-box" }), Te = !0, Ee = !0, P ? bn(u) : (Wt(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), V?.attach(r, o), H?.invalidate(e)), $.requestFrame(), V && H && lt(), l;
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
			if (H) return H.addSource(e);
			if (N || P) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Qe.add(t), () => {
				Qe.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			H?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			N || (F = !0, K.wake());
		},
		get layoutChanged() {
			return I || De || G.peek();
		},
		frameOf(e) {
			let t = M.get(e)?.pendingGeometry;
			return {
				next: ve + 1,
				shown: t ? -1 : qe
			};
		},
		drawn() {
			return N || P ? Promise.resolve() : new Promise((e) => {
				Ue.push(e), ve > 0 && qe >= ve && Ct() ? Je() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (u = e.material), "preset" in e && (d = e.preset), "tintAmount" in e && (f = e.tintAmount), "clearStyle" in e && (p = e.clearStyle), e.appearance !== void 0 && (l = e.appearance), e.telemetry !== void 0 && a.setEnabled(e.telemetry), e.adaptive !== void 0 && (h = e.adaptive), e.specular !== void 0 && (_ = e.specular, hn());
			for (let e of M.values()) e.material = null, e.element.setAttribute("data-lg-appearance", D(e));
			L = !0, e.backdrop !== m && "backdrop" in e && (m = e.backdrop, ie(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return i ? ot(e, t, {
				addSampler(e) {
					return ge.add(e), () => ge.delete(e);
				},
				wake: () => K.wake(),
				telemetry: a
			}) : null;
		},
		destroy() {
			if (!N) {
				N = !0, gt(), Je();
				for (let e of M.values()) e.handle.remove();
				K.destroy(), P || H?.destroy(), tt?.(), nt?.(), V?.dispose(), en.disconnect(), tn?.disconnect(), G.destroy(), q.abort(), o.removeEventListener?.("change", an), ut?.remove(), dt?.remove(), he.clear(), ge.clear(), Qe.clear(), ae.length = 0, ce.clear(), dn.length = 0, Q.clear(), _n.clear(), rt.clear();
			}
		}
	};
	return K.wake(), Jt ? at(Jt.createRenderClient, Jt.createCapture) : Promise.all([import("./client-BIkWxZwZ.js"), import("./capture-D5dowLPp.js")]).then(([e, t]) => {
		Yt(e.createRenderClient, t.createCapture), at(e.createRenderClient, t.createCapture);
	}, (e) => xn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Zt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Qt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function $t(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var en = .99, tn = {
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
		rise: p({
			dampingRatio: .61,
			response: .315
		}),
		fall: p({
			dampingRatio: .78,
			response: .37
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: p({
		dampingRatio: .95,
		response: .36
	}),
	snap: p({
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
}, nn = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, rn = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, an = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: rn.narrowest,
	widest: rn.widest
}, on = {
	lift: {
		rise: {
			dampingRatio: .82,
			response: .18
		},
		fall: p({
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
}, sn = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, cn = {
	...on,
	lift: {
		...on.lift,
		rise: p({
			dampingRatio: 1,
			response: .25
		}),
		fall: p({
			dampingRatio: 1,
			response: .4
		})
	},
	tap: {
		dampingRatio: .85,
		response: .4
	},
	snap: {
		dampingRatio: .85,
		response: .4
	},
	follow: {
		dampingRatio: .85,
		response: .2
	},
	pullLimit: 22,
	resistance: .44,
	recoil: {
		dampingRatio: .9,
		response: .45
	},
	fillFade: p({
		dampingRatio: .98,
		response: .26
	}),
	fillReturn: p({
		dampingRatio: .98,
		response: .38
	}),
	endCompression: .065,
	outsetAlong: .43,
	outsetAcross: 2 / 7,
	magnify: 1.035,
	followSlopPx: 1,
	minLiftMs: 220
}, ln = {
	spring: {
		dampingRatio: .71,
		response: .245
	},
	fastAt: 550,
	fastest: .104,
	jolt: 1.35,
	narrowest: -.025,
	widest: .11
}, un = 1.19, dn = 2.4, fn = {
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
		rise: p({
			dampingRatio: .78,
			response: .16
		}),
		fall: p({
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
}, pn = () => ({
	phase: "resting",
	value: r(0)
}), mn = (e, t) => {
	e.phase = "falling", h(e.value, 0, t.fall);
};
function hn(e, t) {
	e.phase = "rising", h(e.value, 1, t.rise);
}
function gn(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : mn(e, t);
}
function Q(e, t, n) {
	a(e.value, t);
	let r = e.value.value >= en;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? mn(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var _n = (e) => e.value.active || e.phase === "waiting", vn = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), yn = (e) => e.state.phase === "rising" || e.state.phase === "full";
function bn(e) {
	e.state = { phase: "rising" };
}
function xn(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function $(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > tn.restValue || Math.abs(e.rate) > tn.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var Sn = (e, t) => {
	let n = i(e.value, e.rate, 1, tn.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function Cn(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			Sn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			Sn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			Sn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			Sn(e, t);
			let r = i(n.wait, n.waitRate, 1, tn.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = i(e.value, e.rate, 0, tn.fall, t), r = n.value <= tn.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function wn(e, t) {
	for (let n = t; n > 0; n -= tn.slice) Cn(e, Math.min(tn.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var Tn = (e, t, n, r = {}) => ({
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
function En(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.nativeTrack !== a.nativeTrack || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var Dn = () => ({
	x: r(0),
	y: r(0)
});
function On(e, t, n, r, i = q.limit, a = i, o = q.resistance) {
	let s = u(t, n, i, o, a);
	(s.x !== e.x.target || e.x.active) && h(e.x, s.x, r), (s.y !== e.y.target || e.y.active) && h(e.y, s.y, r);
}
function kn(e, t) {
	h(e.x, 0, t), h(e.y, 0, t);
}
function An(e, t) {
	a(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && c(e, e.target);
}
function jn(e, t) {
	An(e.x, t), An(e.y, t);
}
var Mn = (e) => e.x.active || e.y.active;
function Nn(e, t, n, r, i = .5, a = .5) {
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
function Pn(e) {
	return e > 0 ? 1 + B(e * (J.scale - 1), J.minimumGrow, J.measuredSize * (J.scale - 1)) / e : 1;
}
function Fn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = pn(), r = vn(), i = Dn(), a = e.pullLimit ?? J.pullLimit, o = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return yn(r);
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
			bn(r), o() || hn(n, J.lift);
		},
		move(e) {
			yn(r) && !o() && On(i, e, t, J.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			yn(r) && (gn(n, J.lift), kn(i, J.settle)), xn(r);
		},
		advance(a) {
			wn(r, a), o() ? (c(i.x, 0), c(i.y, 0), c(n.value, 0), n.phase = "resting") : (Q(n, a, J.lift), jn(i, a));
			let s = 1 + ((e.scale ?? Pn(t.width)) - 1) * n.value.value;
			return {
				body: Fe(Nn(t, i, s, s, J.drift, J.drift)),
				scale: s,
				light: r.value,
				moving: $(r) || _n(n) || Mn(i)
			};
		}
	};
}
var In = (e, t) => [Tn("body", e.body, Be(Ve(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], Ln = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Rn(e, t, n, r) {
	if (r <= 0) return;
	let i = _(e, t, n, r) ?? zn(e, t, n, r);
	e.stretch = B(i.value, n.narrowest, n.widest), e.rate = i.rate, e.pace = i.pace, i.pace === 0 && !Bn(e) && (e.rate = 0, e.stretch = 0);
}
function zn(e, t, n, r) {
	let a = Math.min(1, Math.abs(t) / n.fastAt), o = n.jolt * Math.min(0, a - e.pace);
	return {
		...i(e.stretch, e.rate + o, a * n.fastest, n.spring, r),
		pace: a
	};
}
var Bn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005, Vn = {
	...cn,
	outsetAlong: .31,
	outsetAcross: .215
};
function Hn(e) {
	return e === "iosToolbar" ? Vn : e === "ios" ? cn : null;
}
function Un(e, t, n = {}) {
	let i = e, o = () => n.reducedMotion?.() ?? !1, s = Hn(n.profile), l = !!s || n.profile === "segmented", u = s ?? (l ? on : Y), { minLiftMs: d, magnify: f, outsetAlong: p, outsetAcross: m } = u, g = (e, t) => {
		o() ? c(C.x, e) : h(C.x, e, t);
	}, _ = (e) => {
		let t = i.segments[B(e, 0, Math.max(0, i.segments.length - 1))];
		return t ? t.x + t.width / 2 : i.bar.x + i.bar.width / 2;
	}, v = () => _(0) > _(i.segments.length - 1), y = () => _(v() ? i.segments.length - 1 : 0), b = () => _(v() ? 0 : i.segments.length - 1), x = (e) => {
		let t = i.segments, n = {
			width: i.bar.height,
			height: i.bar.height,
			y: i.bar.y + i.bar.height / 2
		};
		if (t.length === 0) return n;
		let r = v(), a = (e) => {
			let n = t[r ? t.length - 1 - e : e] ?? t[0];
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
		return i.segments.forEach((r, a) => {
			if (i.disabled?.[a]) return;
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
		x: r(_(t)),
		lift: pn(),
		bar: {
			grow: r(0),
			pull: Dn(),
			light: vn()
		},
		deform: Ln(),
		landing: r(),
		hover: {
			index: null,
			alpha: r(0),
			x: r(_(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, w = s ? r(1) : null, T = () => C.touch.phase === "pressed" || C.touch.phase === "dragging", E = () => {
		C.liftHoldUntil = null, gn(C.lift, u.lift);
	}, ee = (e, t) => {
		let { landing: n } = C, { lag: r, spring: i } = Y.landing;
		if ((e !== 0 || n.target !== 0) && h(n, e * r, i), !n.active) return;
		let o = n.value;
		if (a(n, t), e !== 0) return;
		let s = o * n.value < 0, l = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(s || l) && c(n, 0);
	}, D = (e, t) => {
		if (C.liftHoldUntil !== null && t + e * 1e3 >= C.liftHoldUntil) {
			let n = Math.max(0, (C.liftHoldUntil - t) / 1e3);
			Q(C.lift, n, Y.lift), E(), Q(C.lift, e - n, Y.lift);
		} else Q(C.lift, e, Y.lift);
		a(C.x, e);
		let n = C.lift.value.value > 0 ? C.x.velocity : 0;
		if (ee(n, e), C.lift.phase === "resting") {
			C.deform.stretch = C.deform.rate = C.deform.pace = 0;
			return;
		}
		let r = C.touch.phase === "pressed" && t >= C.pressedAt + d, i = C.x.params === Y.tap && !r;
		Rn(C.deform, n, i ? an : rn, e);
	}, O = () => {
		if (o()) return;
		let { finger: e } = C, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? i.bar.y + i.bar.height / 2
		};
		s && C.touch.phase === "dragging" ? On(C.bar.pull, {
			x: _(C.touch.index) + e.drag,
			y: t.y
		}, {
			...i.bar,
			x: y(),
			width: b() - y()
		}, u.follow, cn.pullLimit, 0, cn.resistance) : l ? On(C.bar.pull, t, i.bar, u.follow, q.segmentLimit, 0) : On(C.bar.pull, t, i.bar, u.follow, q.limit, q.crossLimit);
	}, k = (e, t) => {
		C.touch.phase === "idle" && (C.touch = { phase: "settling" }), C.selected = e, g(_(e), t);
	}, A = () => {
		let e = C.hover.index;
		return !l || e === null || T() || C.lift.value.value > .001 || e === C.selected || e < 0 || e >= i.segments.length || i.disabled?.[e] ? null : e;
	}, te = (e) => {
		let { alpha: t, x: n } = C.hover, r = A();
		if (r !== null) {
			let e = _(r);
			o() || t.value <= .001 ? c(n, e) : n.target !== e && h(n, e, nn.slide);
		}
		let i = r === null ? 0 : 1;
		o() ? c(t, i) : t.target !== i && h(t, i, nn.fade), a(t, e), a(n, e);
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
			i = e, C.selected = B(C.selected, 0, Math.max(0, e.segments.length - 1)), !T() && !C.x.active ? c(C.x, _(C.selected)) : T() || h(C.x, _(C.selected), C.x.params ?? u.tap);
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
			C.x.target !== r && g(r, u.tap), !o() && (c(C.hover.alpha, 0), hn(C.lift, u.lift), w && h(w, 0, cn.fillFade), !l && (bn(C.bar.light), h(C.bar.grow, 1, Y.growRise)));
		},
		move(e) {
			let t = C.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			C.finger.pointerY = e.y;
			let n = t.index, r = e.x - C.finger.originX, i = u.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				O();
				return;
			}
			C.touch = {
				phase: "dragging",
				index: n
			}, C.finger.drag = r, g(B(_(n) + r, y(), b()), u.follow), O();
		},
		release(e, t = performance.now()) {
			let n = C.touch, r = n.phase === "dragging", a = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, c = C.selected;
			C.touch = { phase: "settling" }, l || (xn(C.bar.light), C.bar.grow.target !== 0 && h(C.bar.grow, 0, Y.growFall)), o() || kn(C.bar.pull, s ? cn.recoil : Y.recoil), e && a !== null && r ? k(S(_(a) + C.finger.drag), u.snap) : e && a !== null && !i.disabled?.[a] ? k(a, u.tap) : g(_(C.selected), u.tap);
			let f = C.selected !== c && !o() ? C.pressedAt + d : 0;
			return t < f ? C.liftHoldUntil = f : C.lift.phase !== "resting" && E(), C.selected;
		},
		select(e, t = !0) {
			if (!T()) {
				if (!t || o()) {
					C.selected = e, c(C.x, _(e)), c(C.landing, 0);
					return;
				}
				e === C.selected && C.x.target === _(e) || (k(e, u.tap), E());
			}
		},
		advance(e, t) {
			o() && (C.liftHoldUntil = null, C.lift.phase = "resting", c(C.lift.value, 0), c(C.x, C.x.target), c(C.landing, 0), c(C.bar.grow, 0), c(C.bar.pull.x, 0), c(C.bar.pull.y, 0), C.deform.stretch = C.deform.rate = C.deform.pace = 0), l && (C.liftHoldUntil !== null && t >= C.liftHoldUntil && E(), Q(C.lift, e, u.lift)), w && (o() ? c(w, 1) : (w.target === 0 && (C.lift.phase === "falling" || C.lift.phase === "resting") && h(w, 1, cn.fillReturn), a(w, e)));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (l) {
					a(C.x, e);
					let t = C.lift.value.value > 0 ? C.x.velocity : 0;
					Rn(C.deform, t, s ? ln : sn, e);
				} else D(e, t - n * 1e3);
			}
			let n = B(C.lift.value.value, 0, 1);
			C.touch.phase === "settling" && !C.x.active && (C.touch = { phase: "idle" }), wn(C.bar.light, e), te(e);
			let r = C.deform.stretch * n, d = s ? un : l ? dn : 2, g = C.x.value, _ = x(g), v = _.width + 2 * p * _.height * n, y = _.height * (1 + 2 * m * n), b = B((n - (l ? 0 : .1)) / .32, 0, 1), S = B(w ? w.value : 1 - n / .55, 0, 1);
			a(C.bar.grow, e);
			let T = 1 + (Y.pressWidth - 1) * C.bar.grow.value, ee = 1 + (Y.pressHeight - 1) * C.bar.grow.value;
			jn(C.bar.pull, e);
			let O = i.bar, k = l ? {
				x: O.x + O.width / 2,
				y: O.y + O.height / 2,
				width: O.width,
				height: O.height
			} : Nn(O, C.bar.pull, T, ee, q.drift), A = O.x + O.width / 2, j = O.y + O.height / 2, ne = k.width / Math.max(O.width, 1e-6), re = k.height / Math.max(O.height, 1e-6), ie = l ? C.bar.pull.x.value : 0, { maxOffset: ae, compress: oe } = Y.landing, se = Math.min(ae, _.width * .1, _.height * .16), M = B(C.landing.value, -se, se) * (1 - n), ce = Math.abs(M), le = s ? Math.abs(ie) * cn.endCompression : 0, ue = Fe({
				x: k.x + (g - A + M) * ne + ie * (s ? .83 : .5),
				y: k.y + (_.y - j) * re,
				width: (v * (1 + r) - ce * oe) * (ne / T) + (s ? -le : Math.abs(ie)),
				height: (y * (1 - d * r) + ce + le) * (re / ee)
			}), de = C.hover.x.value, fe = x(de), pe = B(C.hover.alpha.value, 0, 1), me = {
				x: k.x + (de - A) * ne,
				y: k.y + (fe.y - j) * re,
				width: fe.width * ne,
				height: fe.height * re
			}, he = !!w?.active || Mn(C.bar.pull) || C.bar.grow.active || _n(C.lift) || C.x.active || C.landing.active || $(C.bar.light) || Bn(C.deform) || C.liftHoldUntil !== null || C.hover.alpha.active || C.hover.x.active;
			return {
				bar: Fe(k),
				barLight: C.bar.light.value,
				pill: ue,
				pillAlpha: S,
				lens: ue,
				lensAlpha: b,
				lift: n,
				magnify: 1 + (f - 1) * n,
				hoverPill: pe > .001 ? Fe(me) : null,
				hoverAlpha: pe,
				selected: C.selected,
				moving: he
			};
		}
	};
}
function Wn(e, t) {
	let n = t.bar === "capsule" ? He("capsule", e.bar) : Ve(He(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [Tn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(Tn("pill", e.hoverPill, Gn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * nn.ink })), e.pillAlpha > .001 && r.push(Tn("pill", e.pill, Gn(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint
	})), e.lensAlpha > .001 && r.push(Tn("lens", e.lens, He("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Gn(e, t, n, r) {
	if (r !== null) return He(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Kn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = Hn(t), { outsetAcross: o, outsetAlong: s } = a ?? (i ? Y : on), c = a ? ln : i ? rn : sn, l = a ? un : i ? 2 : dn, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), f = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		f = Math.max(f, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (f += r.width * (Y.pressWidth - 1) / 2 + q.limit * (q.drift + .5), f = Math.max(f, (d - r.height) / 2 + q.crossLimit)) : f += a ? cn.pullLimit : q.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, f) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function qn(e = {}) {
	let t = r(), n = r(), i = r(), o = r(), s = r(0), l = [
		t,
		n,
		i,
		o
	], u, d = !1, f = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		l.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? h(e, i, fn.slide) : c(e, i);
		});
	};
	return {
		target(r, a) {
			if (!r) {
				d && h(s, 0, fn.fade), d = !1, u = void 0;
				return;
			}
			let l = e.reducedMotion?.() ?? !1;
			if (s.value < .01 && !d) f(r, !1);
			else if (a !== void 0 && a === u) {
				let e = r.x - t.target, a = r.y - n.target;
				(e !== 0 || a !== 0 || r.width !== i.target || r.height !== o.target) && (t.value += e, n.value += a, t.target = r.x, n.target = r.y, t.active || c(t, r.x), n.active || c(n, r.y), h(i, r.width, fn.slide), h(o, r.height, fn.slide), l && f(r, !1));
			} else f(r, !l);
			u = a, d || h(s, 1, fn.fade), d = !0;
		},
		advance(e) {
			let r = !1;
			for (let t of l) r = a(t, e) || r;
			r = a(s, e) || r;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * fn.leadSeconds, t * fn.maxLead);
			}, u = c(t, i.value), d = c(n, o.value);
			return {
				rect: {
					x: t.value + Math.min(u, 0),
					y: n.value + Math.min(d, 0),
					width: i.value + Math.abs(u),
					height: o.value + Math.abs(d)
				},
				alpha: Math.max(0, Math.min(1, s.value)),
				moving: r
			};
		}
	};
}
var Jn = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = He(t, e.rect), a = r ? Ue(e.rect, r.size, r.radii, i) : i;
	return [Tn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Yn(e = {}) {
	let t = pn(), n = r(), i = !1, o = 0, s = null, l = null;
	return {
		get pressed() {
			return i;
		},
		press(e) {
			i || (i = !0, o = e, s = e + Z.minLiftMs, hn(t, Z.lift));
		},
		release(e) {
			i && (i = !1, s = Math.max(e, s ?? e));
		},
		advance(r, u, d) {
			let f = e.reducedMotion?.() ?? !1;
			f ? (c(t.value, +!!i), t.phase = i ? "peaked" : "resting", c(n, 0), s = null) : (!i && s !== null && u >= s && (Q(t, Math.max(0, s - o) / 1e3, Z.lift), gn(t, Z.lift), o = s, s = null), Q(t, Math.max(0, u - o) / 1e3, Z.lift)), o = u;
			let p = B(t.value.value, 0, 1), m = l !== null && r > 0 ? Math.abs(d - l) / r : 0;
			l = d;
			let g = Math.min(Z.stretchMax, m * Z.stretchPerSpeed) * p;
			return !f && p > 0 ? (g !== n.target && h(n, g, Z.stretchSpring), a(n, r)) : (n.active || n.value !== 0) && c(n, 0), {
				progress: p,
				stretch: B(n.value, -Z.stretchMax, Z.stretchMax) * p,
				moving: _n(t) || !i && s !== null || n.active
			};
		}
	};
}
function Xn(e, t, n = !1, r = "switch") {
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
	return n ? Ie(l, d, u) : Ie(l, u, d);
}
function Zn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Xn(e, t, n, r);
	return [Tn(r === "slider" ? "slider" : "thumb", i, He("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function Qn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, i = e, o = r(+!!e), s = Yn(t), l = null, u = () => t.reducedMotion?.() ?? !1, d = (e, t = !1) => {
		u() ? c(o, e) : (o.active || e !== o.value) && h(o, e, t ? Z.follow : Z.travel);
	}, f = (e) => {
		if (!l) return i;
		if (!l.oppositeHalf) return e >= n.width / 2 !== n.rtl;
		let t = (e - l.x) * (n.rtl ? -1 : 1);
		return l.start ? t >= -n.width * Z.dragCommit : t > n.width * Z.dragCommit;
	};
	return {
		get pressed() {
			return s.pressed;
		},
		layout(e) {
			n = e;
		},
		setChecked(e, t = !0) {
			i = e, !l && (t ? d(Number(e)) : c(o, +!!e));
		},
		press(e, t) {
			if (l) return;
			let r = e >= n.width / 2 !== n.rtl;
			l = {
				x: e,
				origin: o.value,
				start: i,
				oppositeHalf: r !== i,
				moved: !1,
				landing: i
			}, s.press(t);
		},
		drag(e) {
			if (!l || (l.moved ||= Math.abs(e - l.x) > Z.dragSlop, !l.moved) || (l.landing = f(e), n.travel <= 0)) return;
			let t = (e - l.x) * (n.rtl ? -1 : 1), r = l.origin + t / n.travel, i = B(r, 0, 1);
			d(i + (u() ? 0 : m(r - i, Z.pullLimit)), !0);
		},
		release(e, t) {
			let n = l;
			if (!n) return null;
			if (l = null, s.release(t), !e) return d(Number(i)), null;
			let r = n.moved ? n.landing : !i;
			return d(Number(r)), r;
		},
		advance(e, t) {
			u() && o.active && c(o, o.target);
			let r = n.travel * (n.rtl ? -1 : 1), d = Math.min(e, .1), f;
			do {
				let e = Math.min(d, 1 / 120);
				a(o, e), d -= e, f = s.advance(e, t - d * 1e3, o.value * r);
			} while (d > 0);
			let p = o.value - B(o.value, 0, 1), m = Math.min(1, Math.abs(p) / Z.pullLimit), h = o.value * r;
			return {
				...f,
				stretch: Math.min(Z.stretchMax, f.stretch + m * f.progress * Z.stretchMax),
				position: o.value,
				offset: h,
				on: l?.moved ? l.landing : i,
				moving: o.active || f.moving
			};
		}
	};
}
//#endregion
//#region vendor/moerat/src/motion/slider.ts
function $n(e = {}) {
	let t = pn(), n = r(), o = r(), { deform: s } = X, l = {
		value: 0,
		rate: 0
	}, u = l, d = Ln(), f = 1, p = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return p;
		},
		press(e, n = !1) {
			p || (p = !0, f = n ? -1 : 1, _ = e, hn(t, X.lift));
		},
		release(e) {
			p && (p = !1, Q(t, Math.max(0, e - _) / 1e3, X.lift), _ = e, gn(t, X.lift));
		},
		advance(r, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) c(t.value, +!!p), t.phase = p ? "peaked" : "resting", c(o, 0);
			else {
				Q(t, Math.max(0, v - _) / 1e3, X.lift), _ = Math.max(_, v);
				let e = p ? m(b, X.pullLimit) : 0;
				e !== o.target && h(o, e, X.edge), a(o, r);
			}
			let S = B(t.value.value, 0, 1);
			if (!g || x || !p && !n.active && !_n(t) ? c(n, y) : y !== n.target && h(n, y, X.follow), g = !0, x || S === 0) a(n, r), u = l, d.stretch = d.rate = d.pace = 0;
			else {
				let e = Math.min(r, .1), t = n.velocity;
				a(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let a = Math.min(r, 1 / 120), o = n.velocity + (t - n.velocity) * (r / e);
					u = i(u.value, u.rate, o * f, s.spring, a), Rn(d, o, s, a);
				}
				!n.active && Math.abs(u.value * s.lag) < .01 && Math.abs(u.rate * s.lag) < .1 && (u = l);
			}
			let C = n.velocity * f, w = B((u.value - C) * s.lag, -s.maxOffset, s.maxOffset), T = Math.abs(o.value) / X.pullLimit, E = B(d.stretch + T * X.pullStretch, s.narrowest, s.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: o.value,
				stretch: E * S,
				moving: _n(t) || n.active || o.active || Bn(d) || u !== l
			};
		}
	};
}
//#endregion
export { pt as computedRadii, Xt as createGlassScene, qn as createHighlightMachine, Un as createLensMachine, Fn as createPressMachine, $n as createSliderMachine, Qn as createSwitchMachine, Jn as highlightShapes, Kn as lensRoom, Wn as lensShapes, J as press, In as pressShapes, Yt as primeEngineModules, w as resolveColor, He as resolveRadii, En as sameShapes, X as slider, Z as thumb, Zn as thumbShapes };
