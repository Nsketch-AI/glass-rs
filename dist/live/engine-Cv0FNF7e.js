import { C as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, s as p, t as m, u as h, v as g, x as _, y as v } from "./rubber-band-BIj1qgfL.js";
import { n as y, t as b } from "./stacking-CzR2aiTz.js";
import { a as x, n as S, o as C, t as w } from "./segment-density-BzVzsIKi.js";
import { n as T, t as E } from "./detect-D6BpKY_x.js";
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
function j(e, t, n) {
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
var M = [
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
var te = {
	light: [.34, .48],
	dark: [.46, .63]
}, ne = .35, re = .25, ie = 1.5, ae = .5, oe = .29, N = .55, se = .06, ce = 1, le = 88;
function ue(e) {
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
function de(e, t, n) {
	return n ? !1 : Math.min(e, t) <= le;
}
function fe(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function pe(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? me(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return me(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = e.automatic ? [.36, .52] : e.toolbar && e.appearance === "light" ? [.06, .16] : te[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function me(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function he(e, t, n, r) {
	if (!n || pe(e, r, t) !== pe(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = F(n), t = F(r);
		return Math.abs(t.dim - e.dim) >= se || Math.abs(t.frost - e.frost) >= ce;
	}
	return M.some((e) => Math.abs(r[e] - n[e]) > ge);
}
var ge = .03, _e = .45;
function ve(e, t, n) {
	let r = t.kind === "clear" ? _e : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of M) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function ye(e, t, n) {
	return he(t, e.tone, e.target, n) ? {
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
function be(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of M) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of M) n[e] /= t;
	return n;
}
var P = (e) => R(.1, .4, e.detail);
function F(e) {
	let t = P(e);
	return {
		dim: ne * R(.3, .75, Math.max(e.luma, 2 * e.bright)) + re * t * R(.03, .2, e.bright),
		frost: 3 * t
	};
}
function xe(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) if (!o || r) o = a;
	else {
		let e = 1 - Math.exp(-i / (t.kind === "clear" ? N : oe)), n = o, r = { ...n };
		for (let t of M) r[t] = n[t] + (a[t] - n[t]) * e;
		M.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
	}
	let c = pe(t, a ?? o, e.tone), l = e.tone, u = null, d = 0;
	c !== e.tone && (d = (e.pending === c ? e.pendingFor : 0) + i, !e.shown || t.tintTone || d >= .35 ? (l = c, d = 0) : (u = c, s = !0));
	let f = +((t.kind === "clear" || !t.flips ? t.appearance : l) === "dark"), p = i / _, m = (e, t) => t > e ? Math.min(t, e + p) : Math.max(t, e - p), h = e.mix;
	r || !t.flips || !e.shown ? h = f : h !== f && (h = m(h, f), h !== f && (s = !0));
	let g = +(l === "dark"), v = e.labels;
	return r || !e.shown ? v = g : v !== g && (v = m(v, g), v !== g && (s = !0)), o === e.shown && l === e.tone && h === e.mix && v === e.labels && u === e.pending && d === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: l,
			mix: h,
			labels: v,
			pending: u,
			pendingFor: d
		},
		moving: s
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
		shadow: a,
		system: e.system && t.system ? A(e.system, t.system, r) : (r < .5 ? e : t).system
	};
}
function Ce(e, t, n, r = +(n === "dark"), i = !1) {
	if (!t) return e;
	let a = P(t);
	if (e.kind === "clear") {
		let n = F(t), i = Math.max(e.frost, L(n.frost)), a = r * r * (3 - 2 * r);
		return I({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	if (i && n === "light") {
		let n = .135 * (1 - R(.2, .94, t.luma));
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
		system: e.system && j(e.system, o, 1 - r)
	}, c = s.shadow;
	if (!c) return I(s);
	let l = t.luma * (1 - a) * (1 - R(.1, .4, t.contrast)), u = (1 + ie * a) * (1 - ae * R(.6, .95, l));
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
function L(e) {
	return Math.round(e / 1.5) * 1.5;
}
function R(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var we = (e) => Math.min(1, Math.max(0, e)), z = (e, t, n) => e + (t - e) * n;
function Te(e) {
	return we((e - 64) / 96);
}
var Ee = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, De = {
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
}, Oe = {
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
function ke(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : Te(a), s = De[n], c = we(e.shadowLift ?? 0), l = e.floating ? Me(i) : c > 0 ? je(Ae(o), Me(i), c) : Ae(o), u = e.preset?.startsWith("ios-");
	if (t === "clear") {
		let i = u && e.clearStyle === "system";
		return {
			kind: t,
			appearance: n,
			frost: e.floating ? 3 : 0,
			...Ee,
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
	let f = d(e.tintAmount), p = Oe[n], m = f - .5, h = 1 - (i ? .3 : .5) * m;
	return {
		kind: t,
		appearance: n,
		frost: u ? 16 : p.frost * (1 + .8 * m),
		...Ee,
		dispersion: 0,
		sharp: 0,
		rimSharp: 0,
		lift: i ? p.lift : we(p.lift * (1 + .5 * m)),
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
		system: u ? k(i, Te(a), f) : null
	};
}
function Ae(e) {
	let t = z(2.2, 12, e);
	return {
		x: 0,
		y: z(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			z(.012, .06, e)
		]
	};
}
function je(e, t, n) {
	return {
		x: z(e.x, t.x, n),
		y: z(e.y, t.y, n),
		blur: z(e.blur, t.blur, n),
		spread: z(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			z(e.color[3], t.color[3], n)
		]
	};
}
function Me(e) {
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
function Ne(e, t = 0) {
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
var B = (e, t, n) => Math.min(n, Math.max(t, e)), Pe = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function Fe(e, t, n = t, r = {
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
var Ie = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), Le = (e) => [
	e,
	e,
	e,
	e
], Re = (e) => Le(Math.max(0, Math.min(e.width, e.height) / 2));
function ze(e, t) {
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
var Be = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function Ve(e, t) {
	return e === "capsule" ? Re(t) : ze(typeof e == "number" ? Le(e) : e, t);
}
function He(e, t, n, r) {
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
function Ue(e, t) {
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
function We(e = document.body) {
	let t = document.createElement("div");
	t.className = f, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", "");
	let n = document.createElement("div");
	n.className = s;
	let r = document.createElement("div");
	r.style.height = "400px", n.append(r), t.append(n), e.append(t);
	let i = document.createElement("span");
	i.className = l;
	let a = !0, o = -Infinity, c = !1;
	return {
		pace(e) {
			e - o < 250 || (o = e, n.scrollTo({
				top: a ? 200 : 0,
				behavior: "smooth"
			}), a = !a);
		},
		start() {
			c || (c = !0, t.append(i));
		},
		rest() {
			c = !1, o = -Infinity, i.remove();
		},
		remove() {
			i.remove(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/render/rect.ts
var Ge = [
	0,
	0,
	0,
	0
];
function Ke(e) {
	return e[2] <= e[0] || e[3] <= e[1];
}
function qe(e, t) {
	return Ke(e) ? t : Ke(t) ? e : [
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
var Je = (e) => e >= .5 ? Math.round(e * 2) / 2 : 0;
function Ye(e) {
	let t = Ge;
	for (let n of e.shapes) {
		if (n.alpha <= 0 || n.role === "pill") continue;
		let e = n.rect, r = Math.max(n.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(e.width, e.height) * .5 : 0, a = n.role === "lens" ? .101 * Math.min(e.width, e.height) * n.lift : 0, o = 4 + i + a;
		t = qe(t, V(e.x - o, e.y - o, e.width + 2 * o, e.height + 2 * o));
	}
	return t;
}
var H = 2.5;
function Xe(e) {
	let t = Math.min(4, Math.max(1, e / H));
	return Math.max(t, 2.5 * e / 16);
}
function Ze(e) {
	return Math.min(16, Math.ceil(2.5 * e / Xe(e)));
}
function Qe(e) {
	if (e <= 0) return 0;
	let t = Xe(e);
	return (Ze(e) + 2) * t + 2;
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
}, et = "liquid-glass", tt = "worker.", nt = /* @__PURE__ */ new Set();
function rt(e) {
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
			if (!nt.has(e)) {
				nt.add(e);
				try {
					performance.mark(e, { detail: { source: et } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(tt) ? t : tt + t, n.count, n.ms);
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
function it(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function at(e, t, n) {
	let r = document.createElement("div");
	r.className = g, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = v;
	let a = t.sideways === !0;
	i.toggleAttribute("data-sideways", a);
	let o = document.createElement("div");
	o.style.width = `${U.extent}px`, o.style.height = a ? "100%" : `${U.extent}px`, i.append(o), r.append(i), e.append(r);
	let s = U.extent / 2 - U.extent / 2 % U.period, c = new AbortController(), l = {
		passive: !0,
		signal: c.signal
	}, u = 1, d = 0, f = 0, p = null, m = !1, h = 0, _ = {
		x: 0,
		y: 0,
		along: 0,
		scale: 1
	}, y = !1, b = null, x = (e) => Array.from(e).find((e) => e.identifier === b), S = 0, C = {
		left: 0,
		top: 0
	}, w = null, T = !1, E = () => i.scrollLeft + d, D = () => i.scrollTop + f, O = () => p ? {
		x: p.x - (E() - p.left) / u,
		y: p.y - (D() - p.top) / u
	} : null, k = () => {
		u = Math.max(1, window.devicePixelRatio || 1), i.style.width = `${e.clientWidth * u}px`, i.style.height = `${e.clientHeight * u}px`, i.style.transform = `scale(${1 / u})`;
	}, A = (e = !1) => {
		if (!e && (h > 0 || p || m)) return;
		let t = (e) => {
			let t = e - s;
			return t - t % U.period;
		}, n = t(i.scrollLeft), r = a ? 0 : t(i.scrollTop);
		if (n === 0 && r === 0) return;
		let o = {
			left: i.scrollLeft,
			top: i.scrollTop
		};
		i.scrollLeft = o.left - n, i.scrollTop = o.top - r, d += o.left - i.scrollLeft, f += o.top - i.scrollTop;
	}, j = () => {
		window.clearTimeout(S), S = window.setTimeout(() => {
			m && (m = !1, w?.(), w = null, p = null, t.rest?.()), A();
		}, U.idleMs);
	}, M = () => {
		let e = O();
		if (n.telemetry.tick($e.inputSample), !e) return;
		let r = {
			left: E(),
			top: D()
		};
		r.left === C.left && r.top === C.top || (C = r, n.telemetry.tick($e.inputUnique), m ? t.coast?.(e) : t.move(e));
	}, ee = (e) => {
		window.clearTimeout(S), m = !1, p || A(!0), p = {
			x: e.x,
			y: e.y,
			left: E(),
			top: D()
		}, C = {
			left: p.left,
			top: p.top
		}, w ??= n.addSampler(M), n.wake();
	}, te = (e) => {
		if (!T) return;
		if (T = !1, t.up(e), e && t.coast) {
			m = !0, j();
			return;
		}
		let n = !!p && (E() !== p.left || D() !== p.top);
		p = null, w?.(), w = null, n && it(i, U.haltFrames), j();
	}, ne = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	i.addEventListener("pointerdown", (n) => {
		if (n.pointerType !== "touch" || T) return;
		let r = ne(n);
		if (!t.down(r)) return;
		T = !0;
		let { width: i } = e.getBoundingClientRect();
		_ = {
			x: n.clientX,
			y: n.clientY,
			along: r.x,
			scale: e.offsetWidth / (i || 1)
		}, y = !1, b = null, ee(r);
	}, { signal: c.signal });
	let re = (e, t) => {
		let n = O();
		if (!a || !T || !p || !n || !e || E() === p.left) return !1;
		let r = _.along + (e.clientX - _.x) * _.scale;
		return p = {
			...p,
			x: p.x + (r - n.x) * t
		}, !0;
	}, ie = (e) => {
		if (h = e.targetTouches.length, h === 0) {
			let n = p !== null && E() !== p.left, r = re(x(e.changedTouches), 1) ? O() : null;
			r && t.move(r), te(e.type === "touchend" && (n || !y)), j();
		}
	};
	i.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, T && (b ??= e.changedTouches[0]?.identifier ?? null), n.wake();
	}, l), i.addEventListener("touchmove", (e) => {
		let t = x(e.targetTouches);
		if (!a || !T || !t || re(t, U.join)) return;
		let n = Math.abs(t.clientY - _.y);
		n > U.slop && n > Math.abs(t.clientX - _.x) && (y = !0);
	}, l), i.addEventListener("touchend", ie, l), i.addEventListener("touchcancel", ie, l), i.addEventListener("scroll", () => {
		j(), n.wake();
	}, l), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let ae = typeof ResizeObserver < "u" ? new ResizeObserver(k) : null;
	ae?.observe(e);
	let oe = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, N = () => {
		oe?.removeEventListener?.("change", N), oe = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, oe?.addEventListener?.("change", N), k();
	};
	return oe?.addEventListener?.("change", N), k(), A(!0), {
		element: r,
		get active() {
			return T;
		},
		destroy() {
			c.abort(), ae?.disconnect(), oe?.removeEventListener?.("change", N), window.clearTimeout(S), w?.(), r.remove();
		}
	};
}
function ot(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var st = 4, ct = [.05, .95];
function lt(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = n, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let r = !1, i = new IntersectionObserver((t) => {
		r && t.some((e) => e.intersectionRatio <= (ct[0] ?? 0) || e.intersectionRatio >= (ct[1] ?? 1)) && (r = !1, e());
	}, { threshold: ct });
	return i.observe(t), {
		arm() {
			let e = st / (window.devicePixelRatio || 1), n = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${n - i - e}px`, t.style.height = `${e * 2}px`, r = !0;
		},
		destroy() {
			i.disconnect(), t.remove();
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
	stepCapFrames: 12
}, G = 1e3 / W.displayHz - 500 / W.displayHz / W.samplesPerFrame - .5, K = 1e3 / W.displayHz / W.samplesPerFrame;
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
		!_.active || _.pinned || (window.clearTimeout(_.hold), _.hold = window.setTimeout(y, W.holdMs));
	}, S = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), T?.arm(), x();
	}, C = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (h && i - f < G && i - p < G) {
				w();
				return;
			}
			if (!h && !g && i - m < G && i - d <= W.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, W.stepCapFrames / W.displayHz);
		if (c && (n || i - f >= G) && e.inFlight() < W.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick($e.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick($e.gap, i - t)), d = i;
		} else c && i - p >= G ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > W.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + W.leadMs) / K) * K - W.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + K / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = lt(() => D.wake()), E = () => {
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
function q(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function dt(e, t, n) {
	return ze([
		q(e.borderTopLeftRadius, t, n),
		q(e.borderTopRightRadius, t, n),
		q(e.borderBottomRightRadius, t, n),
		q(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function ft(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var pt = /* @__PURE__ */ new WeakMap();
function mt(e) {
	let t = pt.get(e);
	return t || (t = getComputedStyle(e), pt.set(e, t)), t;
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
		let r = a * ht(n ?? mt(e));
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
		s *= ht(e === 0 && n ? n : mt(r)), t.set(r, s);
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
}, Ft = {}, It = 300, Lt = 24, Rt = 120, zt = (e) => !e || e[3] === 0, Bt = /var\(|currentcolor|light-dark\(|color-mix\(/i, Vt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Ht = (e, t) => t && !e.matches(Vt), Ut = { matches: !1 }, Wt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? Ut : Ut, Gt = (e, t, n) => e ? ee(C(e, t, n ?? void 0)) : null, Kt = null;
function qt(e, t) {
	Kt = {
		createRenderClient: e,
		createCapture: t
	};
}
function Jt(e = {}) {
	let n = e.root ?? document.body, r = n.ownerDocument;
	t(r);
	let i = E(), a = rt({ enabled: e.telemetry ?? !1 });
	a.mark("liquid-glass:scene");
	let s = Wt("(prefers-color-scheme: dark)"), c = Wt("(prefers-reduced-motion: reduce)"), l = Wt("(pointer: coarse)"), u = e.appearance ?? "auto", d = e.material ?? "regular", f = e.preset, p = e.tintAmount, m = e.clearStyle, h = e.backdrop, g = e.adaptive ?? !0, _ = e.specular ?? !1, v = (e) => e.options.specular ?? _, D = () => u === "auto" ? s.matches ? "dark" : "light" : u, O = (e) => e.options.appearance ?? D(), k = (e) => e.options.adaptive ?? g, A = (e) => (e.options.material ?? d) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && (f === "ios-auto" || de(e.size.width, e.size.height, e.options.floating)), j = 0, M = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === j)) return n;
		let r = Bt.test(t), i = C(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = ee(i), n.frame = j, n;
	}, te = (e) => ({
		kind: e.options.material ?? d,
		appearance: O(e),
		flips: A(e),
		automatic: f === "ios-auto",
		toolbar: e.element.dataset.lgTrack === "toolbar",
		tintTone: M(e).tone
	}), ne = null, re = (e = !1) => {
		if (F || P || !H || !Xe) return;
		let t = oe();
		ne && t.every((e, t) => e === ne?.[t]) && !e || (ne = t, H.destroy(), H = Xe(n, U, { backdrop: t }));
	}, ie = [], ae = null, oe = () => {
		let e = null;
		if (h && ae?.option === h ? e = ae.color : h && (e = C(h, n), Bt.test(h) || (ae = {
			option: h,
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
			r !== n.text && (n.text = r, n.color = x(r));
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
	}, N = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Map(), ce = [], le = [], pe = (e) => {
		let t = ce;
		t.length = 0;
		for (let n of N.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !k(n) || e(n) || f === "ios-auto" && (n.options.appearance || n.options.tint) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (se.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = se, r = le, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= Lt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= Lt, a = (e, t) => (e.options.material ?? d) === (t.options.material ?? d) && O(e) === O(t);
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
	}, me = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Set(), ge = 1, _e = 0, P = !1, F = null, I = !0, L = !0, R = !0, we = !0, z = !0, Te = "", Ee = !1, De = !1, Oe = !1, Ae = 0, je = window.innerWidth, Me = window.innerHeight, B = S(window.devicePixelRatio || 1, window.visualViewport?.scale ?? 1), Pe = !1, Fe = -Infinity, Le = -Infinity, ze = new Float32Array(), Be = !1, He = [], Ge = 0, Ke = 0, qe = () => {
		Ge = 0, !P && !F && a.mark("liquid-glass:drawn");
		let e = He.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, V = null, H = null, Xe = null, Ze = /* @__PURE__ */ new Set(), et = null, tt = null, nt = /* @__PURE__ */ new Map(), U = {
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
			return t ? t.visible ? t.measured ? t.screen : null : Pt : null;
		},
		sampleRect(e) {
			let t = e instanceof HTMLElement ? N.get(e) : void 0;
			if (!t?.measured || !t.visible) return null;
			let { screen: n, size: r } = t, i = r.width > 0 ? n.width / r.width : 1, a = r.height > 0 ? n.height / r.height : 1, [o, s, c, l] = Ye({ shapes: sn(t) }), u = Qe(Je(on(t).frost)) + 1;
			return {
				x: n.x + o * i - u,
				y: n.y + s * a - u,
				width: (c - o) * i + 2 * u,
				height: (l - s) * a + 2 * u
			};
		},
		scriptedAnimations: () => n.getRootNode() === r ? G.scriptedAnimations() : null,
		onScrolled() {
			Fe = performance.now(), L = !0, $.requestFrame();
		},
		send(e, t) {
			if (V) V.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => Ee || De || G.active,
		telemetry: a
	}, it = (e, t) => {
		if (!(P || F)) {
			a.mark("liquid-glass:engine"), Xe = t, V = e({
				desynchronized: T(),
				telemetry: a,
				onError: (e) => queueMicrotask(() => yn(e)),
				onLost: () => {
					pt(), Ge = 0;
					for (let e of N.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Ht(e.element, e.options.body));
				},
				onReady: () => {
					P || F || (I = !0, K.drawNow());
				}
			}), et = V.onPresented(Tt), tt = V.onBackdrop((e) => {
				a.mark("liquid-glass:first-reading"), j += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = nt.get(t.id);
					e && (e.adapt = ve(e.adapt, te(e), fe(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = se.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : be(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = ye(e.adapt, te(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of N.values()) V.attach(e.id, e.canvas);
			ne = oe(), H = Xe(n, U, { backdrop: ne });
			for (let e of Ze) e.stop = H.addSource(e.element);
			I = !0, L = !0, R = !0, z = !0, Te = "", V.inFlight() < 2 && K.drawNow();
		}
	}, st = !1, ct = () => {
		st || P || F || (st = !0, queueMicrotask(() => {
			st = !1, !(P || F || !I || !V || !H) && V.inFlight() < 2 && K.drawNow();
		}));
	}, lt = i ? We(r.body) : null, W = i ? r.createElement("div") : null;
	W && (W.className = o, W.setAttribute("aria-hidden", "true"), W.setAttribute("data-lg-ignore", ""), r.body.append(W));
	let G = Ue(r, () => {
		L = !0, $.requestFrame();
	}), K = ut({
		gesture: i,
		boost: lt,
		telemetry: a,
		sample() {
			for (let e of he) e();
		},
		wants(e) {
			if (F) return {
				draw: I || Ee,
				awake: Pe
			};
			let t = G.peek();
			(I || Ee || t) && (L || De || t) ? Be = !0 : i || Pe || e - Le >= 80 ? (Le = e, Be = !1, H?.scrolledFrom(ze) && (I = !0, L = !0, Fe = e)) : Be = !0;
			let n = I || Ee || t || G.check(!0);
			return {
				draw: n,
				awake: n || Pe || e - Fe < Rt
			};
		},
		inFlight: () => V?.inFlight() ?? 0,
		draw: (e, t) => _n(e, t),
		step(e, t) {
			pn(e, t), I = !0;
		},
		park() {
			Ee = !1, De = !1;
		}
	}), q = 0, pt = () => {
		q &&= (cancelAnimationFrame(q), 0);
	}, mt = () => {
		if (q = 0, P || F) return;
		let e = !1, t = l.matches ? 40 : 12;
		for (let n of N.values()) {
			n.enterFrom > 0 && Ke >= n.enterFrom && (n.enterPolls += 1, !xt(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (Nt(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? q = requestAnimationFrame(mt) : Ge !== 0 && Ke >= Ge && qe();
	}, ht = () => {
		if (!V || !H || Ee || G.active || !H.settled()) return !1;
		for (let e of N.values()) if (e.pendingGeometry) return !1;
		for (let e of N.values()) if (e.visible && !e.culled && k(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function xt(e) {
		if (e.enterFrom > 0 && Ke >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && H?.invalidate(e.element);
		}
		if (!e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && Ke >= e.labelsFrom) {
			e.labelsShown = !0;
			let { element: t, labelsFrom: n } = e, r = () => {
				P || F || N.get(t) !== e || e.labelsFrom !== n || !e.options.labelsInGlass || (t.setAttribute("data-lg-labels", ""), t.hasAttribute("data-lg-ink") && (t.removeAttribute("data-lg-ink"), H?.invalidate(t)));
			};
			e.options.steady && t.hasAttribute("data-lg-ink") ? requestAnimationFrame(() => requestAnimationFrame(r)) : r();
		}
		return !0;
	}
	function Tt(e) {
		a.mark("liquid-glass:first-present"), Ke = e;
		for (let e of N.values()) !xt(e) && e.enterPolls < 12 && !q && (q = requestAnimationFrame(mt));
		Ge !== 0 && e >= Ge && !q && qe();
	}
	let Ut = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), Jt = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Ut(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") Ae += 1, R = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && y(r.oldValue, e.getAttribute("style"))) continue;
				Ae += 1;
				let t = N.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (R = !0, n = !0);
			} else Ae += 1;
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
	let Qt = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		Ae += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? N.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, an(e, (e) => e()));
		}
		L = !0, $.requestFrame();
	}) : null, $t = new AbortController(), J = {
		passive: !0,
		capture: !0,
		signal: $t.signal
	}, Y = () => {
		Ae += 1, Fe = performance.now(), L = !0, $.requestFrame();
	};
	window.addEventListener("scroll", Y, J);
	let X = () => {
		Ae += 1;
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
	]) window.addEventListener(e, X, J);
	window.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("resize", Y, J), window.visualViewport?.addEventListener("scroll", Y, J), window.addEventListener("touchstart", () => {
		Pe = !0, K.pin(!0), K.wake();
	}, J);
	let en = (e) => {
		e.touches.length > 0 || (Pe = !1, K.pin(!1), K.wake());
	};
	window.addEventListener("touchend", en, J), window.addEventListener("touchcancel", en, J);
	let tn = () => {
		if (u === "auto") {
			for (let e of N.values()) e.element.setAttribute("data-lg-appearance", O(e));
			we = !0, $.requestFrame();
		}
	};
	s.addEventListener?.("change", tn);
	let nn = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= dt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : Ve(e.options.radius, n);
	}, rn = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== Ae;
		if (o && (e.visibilityChecked = Ae), !ft(o ? n : Ft, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let c = r !== e.size.width || i !== e.size.height;
		if (c) {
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
		}), e.screen = Ie(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = yt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !l.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (l.matches || e.options.steady) && (c && an(e, (e) => cn.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = It + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > je + f || d.y > Me + f ? NaN : gt(n, t, a), c || !s || e.options.radius === null) {
			let t = nn(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, an = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!l.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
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
	}, on = (e) => {
		let t = e.options.material ?? d, n = e.options.tintAmount ?? p, r = O(e), i = Math.round(e.size.width), a = Math.round(e.size.height), o = M(e).rgba, { floating: s, overhang: c, lensHeight: l, shadowLift: u } = e.options, h = s && e.element.hasAttribute("inert") && e.element.matches(Vt), g = k(e), { mix: _, shown: v, tone: y, labels: b } = e.adapt, x = g ? v : null, S = g && A(e.adaptParent ?? e), C = e.materialInputs, w = C.kind === t && C.tintAmount === n && C.look === r && C.width === i && C.height === a && jt(C.tint, o) && C.floating === s && C.exiting === h && C.flipping === S && C.mix === _ && (C.levels === x || C.levels !== null && x !== null && C.levels.luma === x.luma && C.levels.contrast === x.contrast && C.levels.bright === x.bright && C.levels.detail === x.detail) && C.tone === y && C.adapts === g && C.labels === b && C.shadowLift === u;
		if (e.material && w) return e.material;
		C.kind = t, C.tintAmount = n, C.look = r, C.width = i, C.height = a, C.tint = o, C.floating = s, C.exiting = h, C.flipping = S, C.mix = _, C.levels = x, C.tone = y, C.adapts = g, C.labels = b, C.shadowLift = u;
		let T = x ? `${x.luma.toFixed(3)},${x.contrast.toFixed(3)},${x.bright.toFixed(3)},${x.detail.toFixed(3)}` : "", E = `${f}|${t}|${m}|${String(n)}|${r}|${i}|${a}|${o?.join(",") ?? ""}|${s}|${h}|${S ? _.toFixed(3) : ""}|${T}|${y}|${g ? b.toFixed(3) : ""}|${u.toFixed(3)}`;
		if (!e.material || E !== e.materialKey) {
			let d = (e) => ke({
				kind: t,
				preset: f,
				clearStyle: m,
				appearance: e,
				width: i,
				height: a,
				tint: o,
				floating: s,
				tintAmount: n,
				shadowLift: u
			}), p = S ? Se(d("light"), d("dark"), _) : d(r), v = Ce(p, x, y, g ? b : void 0, e.element.dataset.lgTrack === "toolbar" && !!e.options.body && (r === "light" || f === "ios-auto"));
			e.material = h ? {
				...v,
				shadow: null
			} : v, e.materialKey = E, e.options.shadowLift > 0 && (e.lifted = !0);
			let C = e.lifted ? ke({
				kind: t,
				preset: f,
				clearStyle: m,
				appearance: r,
				width: i,
				height: a,
				tint: o,
				floating: !0,
				tintAmount: n
			}) : p, w = g ? Ce(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, y) : C;
			e.reach = e.options.bleed ?? Ne(w, l) + Math.ceil(c);
		}
		return e.material;
	}, sn = (e) => {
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
	}, cn = [], ln = 0, un = 0, Z = null, Q = !1, dn = 1 / 60, fn = () => {
		let e = !1;
		for (let t of N.values()) if (v(t)) {
			e = !0;
			break;
		}
		e && !Z ? Z = Et(window, () => $.requestFrame()) : !e && Z && (Z.release(), Z = null);
	}, pn = (e, t) => {
		let n = !1, r = !1;
		for (let i of [!0, !1]) for (let [a, o] of me) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, De = !0));
		} catch (e) {
			console.error(e);
		}
		return Ee = n, De = r, {
			moving: n,
			layoutMoving: r
		};
	}, mn = /* @__PURE__ */ new Map(), hn = /* @__PURE__ */ new Set(), gn = [
		0,
		0,
		0,
		0
	], _n = (e, t) => {
		dn = t, j += 1, Q = !1;
		let n = !1;
		for (let e of N.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			mn.clear();
			for (let e of N.values()) e.measured || rn(e, mn);
			mn.clear();
		}
		let i = De, o = pn(e, t);
		if (I = !1, F || P || !V || !H) return !1;
		if (R) {
			R = !1, we = !0;
			let e = b([...N.keys()].filter((e) => e.isConnected));
			for (let t of N.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? N.get(n) : void 0) ?? null;
			}
		}
		if (z) {
			z = !1;
			let e = Xt(N.values()), t = e.join();
			t !== Te && (Te = t, V.prepare(e));
		}
		let s = G.peek() || !(L || i || o.layoutMoving) && G.active;
		s && (Ae += 1);
		let l = L || i || o.layoutMoving || s;
		L = !1;
		let u = mn;
		u.clear();
		let d = !1;
		a.time($e.measure, () => {
			for (let e of N.values()) !l && e.measured || (rn(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && k(t) ? t : null;
		};
		(d || we) && (we = !1, pe(f));
		let p = hn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = se.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = te(e), i = r.tintTone ?? r.appearance;
			if (!k(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ue(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = xe(e.adapt, r, t, c.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (Ee = !0);
			}
			let a = k(e) ? e.adapt.tone : i, o = k(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, cn.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), H?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, cn.push(() => {
				e.element.setAttribute("data-lg-tone", a), H?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of N.values()) e.visible && m(e);
		re();
		let h = window.devicePixelRatio || 1, g = S(h, window.visualViewport?.scale ?? 1);
		if (g !== B) {
			B = g;
			for (let e of N.values()) e.options.labelsInGlass && e.element.hasAttribute("data-lg-segmented") && H.invalidate(e.element);
		}
		Oe = !0;
		try {
			H.flush();
		} catch (e) {
			return cn.length = 0, yn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			Oe = !1;
		}
		a.mark("liquid-glass:first-capture");
		let _ = H.scrollDeltas();
		Le = e, Be && !Zt(_, ze) && (Fe = e, l || (L = !0, $.requestFrame())), Be = !1, ze = _;
		let y = [], x = [], C = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: h
		};
		if (C.width !== je) for (let e of N.values()) e.room = null;
		je = C.width, Me = C.height;
		let T = r.documentElement, E = T.scrollWidth - T.clientWidth <= ln + 1, D = T.scrollHeight - T.clientHeight <= un + 1, O = 0, A = 0;
		for (let e of N.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (cn.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = on(e);
			if (v(e)) {
				let t = e.screen, r = kt(e.lightAngle, Ot(Z?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), dn);
				e.lightAngle = r.angle, r.moving && (Q = !0);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(C.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = ot(r, e.lensRoom, e.size, sn(e), n.shadow), r = Math.min(r, e.lensRoom));
			let i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (T.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				E && (o = Math.min(r, Math.max(0, Math.floor(t)))), O = Math.max(O, (r - Math.max(0, t)) * i);
				let n = (T.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				D && (s = Math.min(r, Math.max(0, Math.floor(n)))), A = Math.max(A, (r - Math.max(0, n)) * a);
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
			if (gn[0] = Math.max(e.bleed[0], d[0]), gn[1] = Math.max(e.bleed[1], d[1]), gn[2] = Math.max(e.bleed[2], d[2]), gn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !vt(e.screen, e.size, gn, sn(e), n.frost, C), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (cn.push(() => e.canvas.style.display = "none"), e.placed = null), x.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = _e + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = _e + 1), Number.isNaN(e.opacity) && (e.opacity = gt(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = sn(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), y.push(f);
			let { canvas: m, element: _, host: b } = e, S = Ct(e.size, e.border, e.bleed, b, e.offset);
			g !== h && _.hasAttribute("data-lg-segmented") && (f.rasterDpr = w(g, h, S.width, S.height));
			let k = e.style ? wt(e.style, e.size, e.bleed) : null, j = e.placed, M = j === null || j.left !== S.left || j.top !== S.top || j.width !== S.width || j.height !== S.height, ee = b === "child" ? m.parentNode !== _ || _.firstChild !== m : m.nextSibling !== _;
			if (M || j.host !== b || !Mt(j.mirrored, k) || ee) {
				let t = j !== null && !ee && m.style.display !== "none";
				e.placed = {
					host: b,
					...S,
					mirrored: k
				}, cn.push(() => {
					if (ee && (bt(m, _, b), b === "child" && St(m)), k && Object.assign(m.style, k), m.style.display = "", t && M) {
						let t = f.rasterDpr ?? h, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...S,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(S.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(S.height * t)))
							}
						}), q ||= requestAnimationFrame(mt);
					} else e.pendingGeometry = null, Nt(m, S);
				});
			}
		}
		ln = O, un = A, _e += 1, V.frame({
			sequence: _e,
			time: e,
			viewport: C,
			scroll: _,
			surfaces: y,
			offscreen: x
		});
		for (let e of cn.splice(0)) e();
		return u.clear(), p.clear(), Q && (Ee = !0), He.length && ht() && (Ge = _e), !0;
	}, vn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function yn(e) {
		if (!(F || P)) {
			F = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), pt(), H?.destroy(), H = null, et?.(), tt?.(), V?.dispose(), V = null;
			for (let e of N.values()) vn(e);
			$.requestFrame(), qe();
		}
	}
	let $ = {
		root: n,
		telemetry: a,
		get material() {
			return d;
		},
		get appearance() {
			return D();
		},
		get reducedMotion() {
			return c.matches;
		},
		controllers: i,
		get error() {
			return F;
		},
		addSurface: (e, t = {}) => {
			let n = N.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = ge++, i = !Yt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = _t(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? D());
			let s = Gt(t.tint ?? null, e) ?? t.appearance ?? D();
			e.setAttribute("data-lg-tone", s);
			let c = {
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = At(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tintAmount" in t && (n.tintAmount = t.tintAmount), "tint" in t && (n.tint = t.tint ?? null), "compositeBackdrop" in t && (n.compositeBackdrop = t.compositeBackdrop ?? !1), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, z = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", O(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, z = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!F || u.enterFrom !== -1 && Ht(e, !0))), H?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, fn()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (l.matches || n.steady)), H?.invalidate(e)), u.material = null, u.shapes = null, we = !0, $.requestFrame();
				},
				remove() {
					if (N.has(e)) {
						N.delete(e), z = !0, fn(), nt.delete(r), u.toneListeners.clear(), u.computedStyle = null, Qt?.unobserve(e), !F && !P && V?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						R = !0, P || H?.invalidate(e), $.requestFrame();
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
				lightAngle: Dt,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ue(t.appearance ?? D()),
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
				radii: Re({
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
				handle: c
			};
			return N.set(e, u), fn(), nt.set(r, u), Qt?.observe(e, { box: "border-box" }), R = !0, z = !0, F ? vn(u) : (Ht(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), V?.attach(r, o), H?.invalidate(e)), $.requestFrame(), V && H && ct(), c;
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
			if (H) return H.addSource(e);
			if (P || F) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Ze.add(t), () => {
				Ze.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			H?.invalidate(e), $.requestFrame();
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
				next: _e + 1,
				shown: t ? -1 : Ke
			};
		},
		drawn() {
			return P || F ? Promise.resolve() : new Promise((e) => {
				He.push(e), _e > 0 && Ke >= _e && ht() ? qe() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (d = e.material), "preset" in e && (f = e.preset), "tintAmount" in e && (p = e.tintAmount), "clearStyle" in e && (m = e.clearStyle), e.appearance !== void 0 && (u = e.appearance), e.telemetry !== void 0 && a.setEnabled(e.telemetry), e.adaptive !== void 0 && (g = e.adaptive), e.specular !== void 0 && (_ = e.specular, fn());
			for (let e of N.values()) e.material = null, e.element.setAttribute("data-lg-appearance", O(e));
			we = !0, e.backdrop !== h && "backdrop" in e && (h = e.backdrop, re(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return i ? at(e, t, {
				addSampler(e) {
					return he.add(e), () => he.delete(e);
				},
				wake: () => K.wake(),
				telemetry: a
			}) : null;
		},
		destroy() {
			if (!P) {
				P = !0, pt(), qe();
				for (let e of N.values()) e.handle.remove();
				K.destroy(), F || H?.destroy(), et?.(), tt?.(), V?.dispose(), Jt.disconnect(), Qt?.disconnect(), G.destroy(), $t.abort(), s.removeEventListener?.("change", tn), lt?.remove(), W?.remove(), me.clear(), he.clear(), Ze.clear(), ie.length = 0, se.clear(), cn.length = 0, mn.clear(), hn.clear(), nt.clear();
			}
		}
	};
	return K.wake(), Kt ? it(Kt.createRenderClient, Kt.createCapture) : Promise.all([import("./client-BMmyDBYG.js"), import("./capture-HPzVpKBU.js")]).then(([e, t]) => {
		qt(e.createRenderClient, t.createCapture), it(e.createRenderClient, t.createCapture);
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
}, J = {
	limit: 32,
	crossLimit: 12,
	drift: 1.1,
	resistance: .12,
	squeeze: .38,
	segmentLimit: 6
}, Y = {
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
}, X = {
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
}, en = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, tn = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, nn = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: tn.narrowest,
	widest: tn.widest
}, rn = {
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
}, an = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, on = {
	...rn,
	lift: {
		...rn.lift,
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
}, sn = {
	spring: {
		dampingRatio: .71,
		response: .245
	},
	fastAt: 550,
	fastest: .104,
	jolt: 1.35,
	narrowest: -.025,
	widest: .11
}, cn = 1.19, ln = 2.4, un = {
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
}, Z = {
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
}, Q = {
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
}, dn = () => ({
	phase: "resting",
	value: r(0)
}), fn = (e, t) => {
	e.phase = "falling", h(e.value, 0, t.fall);
};
function pn(e, t) {
	e.phase = "rising", h(e.value, 1, t.rise);
}
function mn(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : fn(e, t);
}
function hn(e, t, n) {
	a(e.value, t);
	let r = e.value.value >= Qt;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? fn(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var gn = (e) => e.value.active || e.phase === "waiting", _n = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), vn = (e) => e.state.phase === "rising" || e.state.phase === "full";
function yn(e) {
	e.state = { phase: "rising" };
}
function $(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function bn(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > $t.restValue || Math.abs(e.rate) > $t.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var xn = (e, t) => {
	let n = i(e.value, e.rate, 1, $t.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function Sn(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			xn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			xn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			xn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			xn(e, t);
			let r = i(n.wait, n.waitRate, 1, $t.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = i(e.value, e.rate, 0, $t.fall, t), r = n.value <= $t.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function Cn(e, t) {
	for (let n = t; n > 0; n -= $t.slice) Sn(e, Math.min($t.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var wn = (e, t, n, r = {}) => ({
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
function Tn(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.nativeTrack !== a.nativeTrack || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var En = () => ({
	x: r(0),
	y: r(0)
});
function Dn(e, t, n, r, i = J.limit, a = i, o = J.resistance) {
	let s = u(t, n, i, o, a);
	(s.x !== e.x.target || e.x.active) && h(e.x, s.x, r), (s.y !== e.y.target || e.y.active) && h(e.y, s.y, r);
}
function On(e, t) {
	h(e.x, 0, t), h(e.y, 0, t);
}
function kn(e, t) {
	a(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && c(e, e.target);
}
function An(e, t) {
	kn(e.x, t), kn(e.y, t);
}
var jn = (e) => e.x.active || e.y.active;
function Mn(e, t, n, r, i = .5, a = .5) {
	let o = t.x.value, s = t.y.value, c = 1 / (1 + Math.abs(s) / Math.max(e.height, 1e-6) * J.squeeze), l = 1 / (1 + Math.abs(o) / Math.max(e.width, 1e-6) * J.squeeze);
	return {
		x: e.x + e.width / 2 + o * i,
		y: e.y + e.height / 2 + s * a,
		width: (e.width * n + Math.abs(o)) * c,
		height: (e.height * r + Math.abs(s)) * l
	};
}
//#endregion
//#region vendor/moerat/src/motion/press.ts
function Nn(e) {
	return e > 0 ? 1 + B(e * (Y.scale - 1), Y.minimumGrow, Y.measuredSize * (Y.scale - 1)) / e : 1;
}
function Pn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = dn(), r = _n(), i = En(), a = e.pullLimit ?? Y.pullLimit, o = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return vn(r);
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
			yn(r), o() || pn(n, Y.lift);
		},
		move(e) {
			vn(r) && !o() && Dn(i, e, t, Y.follow, Math.min(a, t.width * .45), Math.min(a, t.height * .45));
		},
		release() {
			vn(r) && (mn(n, Y.lift), On(i, Y.settle)), $(r);
		},
		advance(a) {
			Cn(r, a), o() ? (c(i.x, 0), c(i.y, 0), c(n.value, 0), n.phase = "resting") : (hn(n, a, Y.lift), An(i, a));
			let s = 1 + ((e.scale ?? Nn(t.width)) - 1) * n.value.value;
			return {
				body: Pe(Mn(t, i, s, s, Y.drift, Y.drift)),
				scale: s,
				light: r.value,
				moving: bn(r) || gn(n) || jn(i)
			};
		}
	};
}
var Fn = (e, t) => [wn("body", e.body, ze(Be(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], In = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Ln(t, n, r, i) {
	if (i <= 0) return;
	let a = e(t, n, r, i) ?? Rn(t, n, r, i);
	t.stretch = B(a.value, r.narrowest, r.widest), t.rate = a.rate, t.pace = a.pace, a.pace === 0 && !zn(t) && (t.rate = 0, t.stretch = 0);
}
function Rn(e, t, n, r) {
	let a = Math.min(1, Math.abs(t) / n.fastAt), o = n.jolt * Math.min(0, a - e.pace);
	return {
		...i(e.stretch, e.rate + o, a * n.fastest, n.spring, r),
		pace: a
	};
}
var zn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005, Bn = {
	...on,
	outsetAlong: .31,
	outsetAcross: .215
};
function Vn(e) {
	return e === "iosToolbar" ? Bn : e === "ios" ? on : null;
}
function Hn(e, t, n = {}) {
	let i = e, o = () => n.reducedMotion?.() ?? !1, s = Vn(n.profile), l = !!s || n.profile === "segmented", u = s ?? (l ? rn : X), { minLiftMs: d, magnify: f, outsetAlong: p, outsetAcross: m } = u, g = (e, t) => {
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
		lift: dn(),
		bar: {
			grow: r(0),
			pull: En(),
			light: _n()
		},
		deform: In(),
		landing: r(),
		hover: {
			index: null,
			alpha: r(0),
			x: r(_(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, w = s ? r(1) : null, T = () => C.touch.phase === "pressed" || C.touch.phase === "dragging", E = () => {
		C.liftHoldUntil = null, mn(C.lift, u.lift);
	}, D = (e, t) => {
		let { landing: n } = C, { lag: r, spring: i } = X.landing;
		if ((e !== 0 || n.target !== 0) && h(n, e * r, i), !n.active) return;
		let o = n.value;
		if (a(n, t), e !== 0) return;
		let s = o * n.value < 0, l = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(s || l) && c(n, 0);
	}, O = (e, t) => {
		if (C.liftHoldUntil !== null && t + e * 1e3 >= C.liftHoldUntil) {
			let n = Math.max(0, (C.liftHoldUntil - t) / 1e3);
			hn(C.lift, n, X.lift), E(), hn(C.lift, e - n, X.lift);
		} else hn(C.lift, e, X.lift);
		a(C.x, e);
		let n = C.lift.value.value > 0 ? C.x.velocity : 0;
		if (D(n, e), C.lift.phase === "resting") {
			C.deform.stretch = C.deform.rate = C.deform.pace = 0;
			return;
		}
		let r = C.touch.phase === "pressed" && t >= C.pressedAt + d, i = C.x.params === X.tap && !r;
		Ln(C.deform, n, i ? nn : tn, e);
	}, k = () => {
		if (o()) return;
		let { finger: e } = C, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? i.bar.y + i.bar.height / 2
		};
		s && C.touch.phase === "dragging" ? Dn(C.bar.pull, {
			x: _(C.touch.index) + e.drag,
			y: t.y
		}, {
			...i.bar,
			x: y(),
			width: b() - y()
		}, u.follow, on.pullLimit, 0, on.resistance) : l ? Dn(C.bar.pull, t, i.bar, u.follow, J.segmentLimit, 0) : Dn(C.bar.pull, t, i.bar, u.follow, J.limit, J.crossLimit);
	}, A = (e, t) => {
		C.touch.phase === "idle" && (C.touch = { phase: "settling" }), C.selected = e, g(_(e), t);
	}, j = () => {
		let e = C.hover.index;
		return !l || e === null || T() || C.lift.value.value > .001 || e === C.selected || e < 0 || e >= i.segments.length || i.disabled?.[e] ? null : e;
	}, M = (e) => {
		let { alpha: t, x: n } = C.hover, r = j();
		if (r !== null) {
			let e = _(r);
			o() || t.value <= .001 ? c(n, e) : n.target !== e && h(n, e, en.slide);
		}
		let i = r === null ? 0 : 1;
		o() ? c(t, i) : t.target !== i && h(t, i, en.fade), a(t, e), a(n, e);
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
			C.x.target !== r && g(r, u.tap), !o() && (c(C.hover.alpha, 0), pn(C.lift, u.lift), w && h(w, 0, on.fillFade), !l && (yn(C.bar.light), h(C.bar.grow, 1, X.growRise)));
		},
		move(e) {
			let t = C.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			C.finger.pointerY = e.y;
			let n = t.index, r = e.x - C.finger.originX, i = u.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				k();
				return;
			}
			C.touch = {
				phase: "dragging",
				index: n
			}, C.finger.drag = r, g(B(_(n) + r, y(), b()), u.follow), k();
		},
		release(e, t = performance.now()) {
			let n = C.touch, r = n.phase === "dragging", a = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, c = C.selected;
			C.touch = { phase: "settling" }, l || ($(C.bar.light), C.bar.grow.target !== 0 && h(C.bar.grow, 0, X.growFall)), o() || On(C.bar.pull, s ? on.recoil : X.recoil), e && a !== null && r ? A(S(_(a) + C.finger.drag), u.snap) : e && a !== null && !i.disabled?.[a] ? A(a, u.tap) : g(_(C.selected), u.tap);
			let f = C.selected !== c && !o() ? C.pressedAt + d : 0;
			return t < f ? C.liftHoldUntil = f : C.lift.phase !== "resting" && E(), C.selected;
		},
		select(e, t = !0) {
			if (!T()) {
				if (!t || o()) {
					C.selected = e, c(C.x, _(e)), c(C.landing, 0);
					return;
				}
				e === C.selected && C.x.target === _(e) || (A(e, u.tap), E());
			}
		},
		advance(e, t) {
			o() && (C.liftHoldUntil = null, C.lift.phase = "resting", c(C.lift.value, 0), c(C.x, C.x.target), c(C.landing, 0), c(C.bar.grow, 0), c(C.bar.pull.x, 0), c(C.bar.pull.y, 0), C.deform.stretch = C.deform.rate = C.deform.pace = 0), l && (C.liftHoldUntil !== null && t >= C.liftHoldUntil && E(), hn(C.lift, e, u.lift)), w && (o() ? c(w, 1) : (w.target === 0 && (C.lift.phase === "falling" || C.lift.phase === "resting") && h(w, 1, on.fillReturn), a(w, e)));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (l) {
					a(C.x, e);
					let t = C.lift.value.value > 0 ? C.x.velocity : 0;
					Ln(C.deform, t, s ? sn : an, e);
				} else O(e, t - n * 1e3);
			}
			let n = B(C.lift.value.value, 0, 1);
			C.touch.phase === "settling" && !C.x.active && (C.touch = { phase: "idle" }), Cn(C.bar.light, e), M(e);
			let r = C.deform.stretch * n, d = s ? cn : l ? ln : 2, g = C.x.value, _ = x(g), v = _.width + 2 * p * _.height * n, y = _.height * (1 + 2 * m * n), b = B((n - (l ? 0 : .1)) / .32, 0, 1), S = B(w ? w.value : 1 - n / .55, 0, 1);
			a(C.bar.grow, e);
			let T = 1 + (X.pressWidth - 1) * C.bar.grow.value, D = 1 + (X.pressHeight - 1) * C.bar.grow.value;
			An(C.bar.pull, e);
			let k = i.bar, A = l ? {
				x: k.x + k.width / 2,
				y: k.y + k.height / 2,
				width: k.width,
				height: k.height
			} : Mn(k, C.bar.pull, T, D, J.drift), j = k.x + k.width / 2, ee = k.y + k.height / 2, te = A.width / Math.max(k.width, 1e-6), ne = A.height / Math.max(k.height, 1e-6), re = l ? C.bar.pull.x.value : 0, { maxOffset: ie, compress: ae } = X.landing, oe = Math.min(ie, _.width * .1, _.height * .16), N = B(C.landing.value, -oe, oe) * (1 - n), se = Math.abs(N), ce = s ? Math.abs(re) * on.endCompression : 0, le = Pe({
				x: A.x + (g - j + N) * te + re * (s ? .83 : .5),
				y: A.y + (_.y - ee) * ne,
				width: (v * (1 + r) - se * ae) * (te / T) + (s ? -ce : Math.abs(re)),
				height: (y * (1 - d * r) + se + ce) * (ne / D)
			}), ue = C.hover.x.value, de = x(ue), fe = B(C.hover.alpha.value, 0, 1), pe = {
				x: A.x + (ue - j) * te,
				y: A.y + (de.y - ee) * ne,
				width: de.width * te,
				height: de.height * ne
			}, me = !!w?.active || jn(C.bar.pull) || C.bar.grow.active || gn(C.lift) || C.x.active || C.landing.active || bn(C.bar.light) || zn(C.deform) || C.liftHoldUntil !== null || C.hover.alpha.active || C.hover.x.active;
			return {
				bar: Pe(A),
				barLight: C.bar.light.value,
				pill: le,
				pillAlpha: S,
				lens: le,
				lensAlpha: b,
				lift: n,
				magnify: 1 + (f - 1) * n,
				hoverPill: fe > .001 ? Pe(pe) : null,
				hoverAlpha: fe,
				selected: C.selected,
				moving: me
			};
		}
	};
}
function Un(e, t) {
	let n = t.bar === "capsule" ? Ve("capsule", e.bar) : Be(Ve(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [wn("body", e.bar, n, {
		light: e.barLight,
		nativeTrack: t.nativeTrack,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(wn("pill", e.hoverPill, Wn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * en.ink })), e.pillAlpha > .001 && r.push(wn("pill", e.pill, Wn(e.bar, e.pill, n, t.segment), {
		alpha: e.pillAlpha,
		tint: t.pillTint
	})), e.lensAlpha > .001 && r.push(wn("lens", e.lens, Ve("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Wn(e, t, n, r) {
	if (r !== null) return Ve(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Gn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = Vn(t), { outsetAcross: o, outsetAlong: s } = a ?? (i ? X : rn), c = a ? sn : i ? tn : an, l = a ? cn : i ? 2 : ln, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), f = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		f = Math.max(f, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (f += r.width * (X.pressWidth - 1) / 2 + J.limit * (J.drift + .5), f = Math.max(f, (d - r.height) / 2 + J.crossLimit)) : f += a ? on.pullLimit : J.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, f) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function Kn(e = {}) {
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
			t ? h(e, i, un.slide) : c(e, i);
		});
	};
	return {
		target(r, a) {
			if (!r) {
				d && h(s, 0, un.fade), d = !1, u = void 0;
				return;
			}
			let l = e.reducedMotion?.() ?? !1;
			if (s.value < .01 && !d) f(r, !1);
			else if (a !== void 0 && a === u) {
				let e = r.x - t.target, a = r.y - n.target;
				(e !== 0 || a !== 0 || r.width !== i.target || r.height !== o.target) && (t.value += e, n.value += a, t.target = r.x, n.target = r.y, t.active || c(t, r.x), n.active || c(n, r.y), h(i, r.width, un.slide), h(o, r.height, un.slide), l && f(r, !1));
			} else f(r, !l);
			u = a, d || h(s, 1, un.fade), d = !0;
		},
		advance(e) {
			let r = !1;
			for (let t of l) r = a(t, e) || r;
			r = a(s, e) || r;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * un.leadSeconds, t * un.maxLead);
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
var qn = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = Ve(t, e.rect), a = r ? He(e.rect, r.size, r.radii, i) : i;
	return [wn("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Jn(e = {}) {
	let t = dn(), n = r(), i = !1, o = 0, s = null, l = null;
	return {
		get pressed() {
			return i;
		},
		press(e) {
			i || (i = !0, o = e, s = e + Q.minLiftMs, pn(t, Q.lift));
		},
		release(e) {
			i && (i = !1, s = Math.max(e, s ?? e));
		},
		advance(r, u, d) {
			let f = e.reducedMotion?.() ?? !1;
			f ? (c(t.value, +!!i), t.phase = i ? "peaked" : "resting", c(n, 0), s = null) : (!i && s !== null && u >= s && (hn(t, Math.max(0, s - o) / 1e3, Q.lift), mn(t, Q.lift), o = s, s = null), hn(t, Math.max(0, u - o) / 1e3, Q.lift)), o = u;
			let p = B(t.value.value, 0, 1), m = l !== null && r > 0 ? Math.abs(d - l) / r : 0;
			l = d;
			let g = Math.min(Q.stretchMax, m * Q.stretchPerSpeed) * p;
			return !f && p > 0 ? (g !== n.target && h(n, g, Q.stretchSpring), a(n, r)) : (n.active || n.value !== 0) && c(n, 0), {
				progress: p,
				stretch: B(n.value, -Q.stretchMax, Q.stretchMax) * p,
				moving: gn(t) || !i && s !== null || n.active
			};
		}
	};
}
function Yn(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, s = (r === "slider" ? Z.growX * i : Q.growX * a) * t.progress, c = (r === "slider" ? Z.growY : Q.growY) * a * t.progress, l = n ? {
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
	return n ? Fe(l, d, u) : Fe(l, u, d);
}
function Xn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Yn(e, t, n, r);
	return [wn(r === "slider" ? "slider" : "thumb", i, Ve("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function Zn(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, i = e, o = r(+!!e), s = Jn(t), l = null, u = () => t.reducedMotion?.() ?? !1, d = (e, t = !1) => {
		u() ? c(o, e) : (o.active || e !== o.value) && h(o, e, t ? Q.follow : Q.travel);
	}, f = (e) => {
		if (!l) return i;
		if (!l.oppositeHalf) return e >= n.width / 2 !== n.rtl;
		let t = (e - l.x) * (n.rtl ? -1 : 1);
		return l.start ? t >= -n.width * Q.dragCommit : t > n.width * Q.dragCommit;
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
			if (!l || (l.moved ||= Math.abs(e - l.x) > Q.dragSlop, !l.moved) || (l.landing = f(e), n.travel <= 0)) return;
			let t = (e - l.x) * (n.rtl ? -1 : 1), r = l.origin + t / n.travel, i = B(r, 0, 1);
			d(i + (u() ? 0 : m(r - i, Q.pullLimit)), !0);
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
			let p = o.value - B(o.value, 0, 1), m = Math.min(1, Math.abs(p) / Q.pullLimit), h = o.value * r;
			return {
				...f,
				stretch: Math.min(Q.stretchMax, f.stretch + m * f.progress * Q.stretchMax),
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
function Qn(e = {}) {
	let t = dn(), n = r(), o = r(), { deform: s } = Z, l = {
		value: 0,
		rate: 0
	}, u = l, d = In(), f = 1, p = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return p;
		},
		press(e, n = !1) {
			p || (p = !0, f = n ? -1 : 1, _ = e, pn(t, Z.lift));
		},
		release(e) {
			p && (p = !1, hn(t, Math.max(0, e - _) / 1e3, Z.lift), _ = e, mn(t, Z.lift));
		},
		advance(r, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) c(t.value, +!!p), t.phase = p ? "peaked" : "resting", c(o, 0);
			else {
				hn(t, Math.max(0, v - _) / 1e3, Z.lift), _ = Math.max(_, v);
				let e = p ? m(b, Z.pullLimit) : 0;
				e !== o.target && h(o, e, Z.edge), a(o, r);
			}
			let S = B(t.value.value, 0, 1);
			if (!g || x || !p && !n.active && !gn(t) ? c(n, y) : y !== n.target && h(n, y, Z.follow), g = !0, x || S === 0) a(n, r), u = l, d.stretch = d.rate = d.pace = 0;
			else {
				let e = Math.min(r, .1), t = n.velocity;
				a(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let a = Math.min(r, 1 / 120), o = n.velocity + (t - n.velocity) * (r / e);
					u = i(u.value, u.rate, o * f, s.spring, a), Ln(d, o, s, a);
				}
				!n.active && Math.abs(u.value * s.lag) < .01 && Math.abs(u.rate * s.lag) < .1 && (u = l);
			}
			let C = n.velocity * f, w = B((u.value - C) * s.lag, -s.maxOffset, s.maxOffset), T = Math.abs(o.value) / Z.pullLimit, E = B(d.stretch + T * Z.pullStretch, s.narrowest, s.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: o.value,
				stretch: E * S,
				moving: gn(t) || n.active || o.active || zn(d) || u !== l
			};
		}
	};
}
//#endregion
export { dt as computedRadii, Jt as createGlassScene, Kn as createHighlightMachine, Hn as createLensMachine, Pn as createPressMachine, Qn as createSliderMachine, Zn as createSwitchMachine, qn as highlightShapes, Gn as lensRoom, Un as lensShapes, Y as press, Fn as pressShapes, qt as primeEngineModules, C as resolveColor, Ve as resolveRadii, Tn as sameShapes, Z as slider, Q as thumb, Xn as thumbShapes };
