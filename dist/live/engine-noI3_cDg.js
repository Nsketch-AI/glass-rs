import { S as e, _ as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as u, o as d, p as f, s as p, t as m, u as h, v as g, y as _ } from "./rubber-band-B527UXOF.js";
import { a as v, i as y, o as b, r as x } from "./color-2-uedEp3.js";
import { n as S, t as C } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/core/adapt.ts
var w = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function T(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var E = {
	light: [.34, .48],
	dark: [.46, .63]
}, D = .35, O = .25, ee = 1.5, te = .5, k = .29, ne = .55, A = .06, re = 1, ie = 88;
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
function j(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? ce(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return ce(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = E[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function ce(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function le(e, t, n, r) {
	if (!n || j(e, r, t) !== j(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = ge(n), t = ge(r);
		return Math.abs(t.dim - e.dim) >= A || Math.abs(t.frost - e.frost) >= re;
	}
	return w.some((e) => Math.abs(r[e] - n[e]) > ue);
}
var ue = .03, de = .45;
function fe(e, t, n) {
	let r = t.kind === "clear" ? de : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of w) a[e] = i[e] + (n[e] - i[e]) * r;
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
		for (let e of w) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of w) n[e] /= t;
	return n;
}
var he = (e) => M(.1, .4, e.detail);
function ge(e) {
	let t = he(e);
	return {
		dim: D * M(.3, .75, Math.max(e.luma, 2 * e.bright)) + O * t * M(.03, .2, e.bright),
		frost: 3 * t
	};
}
function _e(e, t, r, i) {
	let a = Math.max(0, Math.min(r, .1)), o = e.target, s = e.shown, c = !1;
	if (o) if (!s || i) s = o;
	else {
		let e = 1 - Math.exp(-a / (t.kind === "clear" ? ne : k)), n = s, r = { ...n };
		for (let t of w) r[t] = n[t] + (o[t] - n[t]) * e;
		w.some((e) => Math.abs(r[e] - o[e]) > .004) ? (s = r, c = !0) : s = o;
	}
	let l = j(t, o ?? s, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + a, !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, c = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = a / n, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = e.mix;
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
	let c = t.luma * (1 - i) * (1 - M(.1, .4, t.contrast)), l = (1 + ee * i) * (1 - te * M(.6, .95, c));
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
function M(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
//#endregion
//#region vendor/moerat/src/core/material.ts
var N = (e) => Math.min(1, Math.max(0, e)), P = (e, t, n) => e + (t - e) * n;
function F(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : N(e);
}
function Se(e) {
	return N((e - 64) / 96);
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
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : Se(a), s = Te[n], c = N(e.shadowLift ?? 0), l = e.floating ? I(i) : c > 0 ? ke(Oe(o), I(i), c) : Oe(o);
	if (t === "clear") return {
		kind: t,
		appearance: n,
		frost: e.floating ? 3 : 0,
		...Ce,
		sharp: 0,
		rimSharp: 0,
		lift: 0,
		gain: 1,
		curve: 0,
		saturation: 1,
		...s,
		tint: r,
		dim: 0,
		shadow: l
	};
	let u = F(e.tintAmount), d = Ee[n], f = u - .5, p = 1 - (i ? .3 : .5) * f;
	return {
		kind: t,
		appearance: n,
		frost: d.frost * (1 + .8 * f),
		...Ce,
		dispersion: 0,
		...we[n],
		lift: i ? d.lift : N(d.lift * (1 + .5 * f)),
		gain: d.gain * p,
		curve: d.curve * p,
		saturation: d.saturation * (1 - .4 * f),
		...s,
		shine: i ? .275 : .198,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: l
	};
}
function Oe(e) {
	let t = P(2.2, 12, e);
	return {
		x: 0,
		y: P(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			P(.012, .06, e)
		]
	};
}
function ke(e, t, n) {
	return {
		x: P(e.x, t.x, n),
		y: P(e.y, t.y, n),
		blur: P(e.blur, t.blur, n),
		spread: P(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			P(e.color[3], t.color[3], n)
		]
	};
}
function I(e) {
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
var L = (e, t, n) => Math.min(n, Math.max(t, e)), je = (e) => ({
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
	t.className = a, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", "");
	let n = document.createElement("div");
	n.className = l;
	let r = document.createElement("div");
	r.style.height = "400px", n.append(r), t.append(n), e.append(t);
	let i = document.createElement("span");
	i.className = f;
	let o = !0, s = -Infinity, c = !1;
	return {
		pace(e) {
			e - s < 250 || (s = e, n.scrollTo({
				top: o ? 200 : 0,
				behavior: "smooth"
			}), o = !o);
		},
		start() {
			c || (c = !0, t.append(i));
		},
		rest() {
			c = !1, s = -Infinity, i.remove();
		},
		remove() {
			i.remove(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/telemetry.ts
var He = {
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
}, Ue = "liquid-glass", We = "worker.", Ge = /* @__PURE__ */ new Set();
function Ke(e) {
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
			if (!Ge.has(e)) {
				Ge.add(e);
				try {
					performance.mark(e, { detail: { source: Ue } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(We) ? t : We + t, n.count, n.ms);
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
var R = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function z(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function qe(e, n, r) {
	let i = document.createElement("div");
	i.className = t, i.setAttribute("aria-hidden", "true"), i.setAttribute("data-lg-ignore", "");
	let a = document.createElement("div");
	a.className = g;
	let o = document.createElement("div");
	o.style.width = `${R.extent}px`, o.style.height = `${R.extent}px`, a.append(o), i.append(a), e.append(i);
	let s = R.extent / 2 - R.extent / 2 % R.period, c = new AbortController(), l = {
		passive: !0,
		signal: c.signal
	}, u = 1, d = 0, f = 0, p = null, m = !1, h = 0, _ = 0, v = {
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
			return t - t % R.period;
		}, n = t(a.scrollLeft), r = t(a.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: a.scrollLeft,
			top: a.scrollTop
		};
		a.scrollLeft = i.left - n, a.scrollTop = i.top - r, d += i.left - a.scrollLeft, f += i.top - a.scrollTop;
	}, E = () => {
		window.clearTimeout(_), _ = window.setTimeout(() => {
			m && (m = !1, y?.(), y = null, p = null, n.rest?.()), T();
		}, R.idleMs);
	}, D = () => {
		let e = C();
		if (r.telemetry.tick(He.inputSample), !e) return;
		let t = {
			left: x(),
			top: S()
		};
		t.left === v.left && t.top === v.top || (v = t, r.telemetry.tick(He.inputUnique), m ? n.coast?.(e) : n.move(e));
	}, O = (e) => {
		window.clearTimeout(_), m = !1, p || T(!0), p = {
			x: e.x,
			y: e.y,
			left: x(),
			top: S()
		}, v = {
			left: p.left,
			top: p.top
		}, y ??= r.addSampler(D), r.wake();
	}, ee = (e) => {
		if (b) {
			if (b = !1, n.up(e), e && n.coast) {
				m = !0, E();
				return;
			}
			p = null, y?.(), y = null, z(a, R.haltFrames), E();
		}
	}, te = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || b) return;
		let t = te(e);
		n.down(t) && (b = !0, O(t));
	}, { signal: c.signal });
	let k = (e) => {
		h = e.targetTouches.length, h === 0 && (ee(e.type === "touchend"), E());
	};
	a.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, r.wake();
	}, l), a.addEventListener("touchend", k, l), a.addEventListener("touchcancel", k, l), a.addEventListener("scroll", () => {
		E(), r.wake();
	}, l), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let ne = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	ne?.observe(e);
	let A = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, re = () => {
		A?.removeEventListener?.("change", re), A = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, A?.addEventListener?.("change", re), w();
	};
	return A?.addEventListener?.("change", re), w(), T(!0), {
		element: i,
		get active() {
			return b;
		},
		destroy() {
			c.abort(), ne?.disconnect(), A?.removeEventListener?.("change", re), window.clearTimeout(_), y?.(), i.remove();
		}
	};
}
function Je(e, t, n, r, i) {
	let a = Math.max(46 * 1.5, i ? 1.5 * i.blur + Math.max(Math.abs(i.x), Math.abs(i.y)) + Math.max(0, i.spread) : 0), o = 0;
	for (let { rect: e } of r) o = Math.max(o, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height);
	let s = t ?? 112;
	return o + a + 3 > s ? e : s;
}
//#endregion
//#region vendor/moerat/src/scene/tripwire.ts
var B = 4, Ye = [.05, .95];
function Xe(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = _, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (Ye[0] ?? 0) || e.intersectionRatio >= (Ye[1] ?? 1)) && (n = !1, e());
	}, { threshold: Ye });
	return r.observe(t), {
		arm() {
			let e = B / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
//#endregion
//#region vendor/moerat/src/scene/pacer.ts
var V = {
	displayHz: 120,
	samplesPerFrame: 2,
	leadMs: 1,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, Ze = 1e3 / V.displayHz - 500 / V.displayHz / V.samplesPerFrame - .5, Qe = 1e3 / V.displayHz / V.samplesPerFrame;
function $e(e) {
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
		!_.active || _.pinned || (window.clearTimeout(_.hold), _.hold = window.setTimeout(y, V.holdMs));
	}, S = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), T?.arm(), x();
	}, C = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (h && i - f < Ze && i - p < Ze) {
				w();
				return;
			}
			if (!h && !g && i - m < Ze && i - d <= V.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, V.stepCapFrames / V.displayHz);
		if (c && (n || i - f >= Ze) && e.inFlight() < V.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick(He.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick(He.gap, i - t)), d = i;
		} else c && i - p >= Ze ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > V.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + V.leadMs) / Qe) * Qe - V.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + Qe / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = Xe(() => D.wake()), E = () => {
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
function et(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function tt(e, t, n) {
	return Ie([
		et(e.borderTopLeftRadius, t, n),
		et(e.borderTopRightRadius, t, n),
		et(e.borderBottomRightRadius, t, n),
		et(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function nt(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var rt = /* @__PURE__ */ new WeakMap();
function it(e) {
	let t = rt.get(e);
	return t || (t = getComputedStyle(e), rt.set(e, t)), t;
}
var at = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function ot(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * at(n ?? it(e));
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
		s *= at(e === 0 && n ? n : it(r)), t.set(r, s);
	}
	return s;
}
function st(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function ct(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function lt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function ut(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var dt = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function ft(e) {
	for (let t of dt) e.style[t] = "";
}
function pt(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function mt(e, t, n) {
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
var ht = /* @__PURE__ */ new WeakMap();
function gt(e, t) {
	let n = ht.get(e);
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
		}, ht.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), ht.delete(e));
		}
	};
}
var _t = -3 * Math.PI / 4;
function vt(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return _t;
}
function yt(e, t, n, r = .09) {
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
var bt = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), xt = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], St = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, Ct = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, wt = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, Tt = {}, Et = 300, Dt = 24, Ot = 120, kt = (e) => !e || e[3] === 0, At = /var\(|currentcolor|light-dark\(|color-mix\(/i, jt = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", Mt = (e, t) => t && !e.matches(jt), H = { matches: !1 }, Nt = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? H : H, Pt = (e, t, n) => e ? T(y(e, t, n ?? void 0)) : null, Ft = null;
function It(e, t) {
	Ft = {
		createRenderClient: e,
		createCapture: t
	};
}
function U(e = {}) {
	let t = e.root ?? document.body, n = t.ownerDocument;
	o(n);
	let r = C(), i = Ke({ enabled: e.telemetry ?? !1 });
	i.mark("liquid-glass:scene");
	let a = Nt("(prefers-color-scheme: dark)"), c = Nt("(prefers-reduced-motion: reduce)"), l = Nt("(pointer: coarse)"), u = e.appearance ?? "auto", d = e.material ?? "regular", f = e.tintAmount, p = e.backdrop, m = e.adaptive ?? !0, h = e.specular ?? !1, g = (e) => e.options.specular ?? h, _ = () => u === "auto" ? a.matches ? "dark" : "light" : u, w = (e) => e.options.appearance ?? _(), E = (e) => e.options.adaptive ?? m, D = (e) => (e.options.material ?? d) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && oe(e.size.width, e.size.height, e.options.floating), O = 0, ee = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === O)) return n;
		let r = At.test(t), i = y(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = T(i), n.frame = O, n;
	}, te = (e) => ({
		kind: e.options.material ?? d,
		appearance: w(e),
		flips: D(e),
		tintTone: ee(e).tone
	}), k = null, ne = (e = !1) => {
		if (N || M || !B || !Ye) return;
		let n = ie();
		k && n.every((e, t) => e === k?.[t]) && !e || (k = n, B.destroy(), B = Ye(t, et, { backdrop: n }));
	}, A = [], re = null, ie = () => {
		let e = null;
		if (p && re?.option === p ? e = re.color : p && (e = y(p, t), At.test(p) || (re = {
			option: p,
			color: e
		})), e) return e;
		let n = 0;
		for (let e = t; e; e = e.parentElement, n += 1) {
			let t = A[n];
			t?.node !== e && (A.length = n, t = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, A.push(t));
			let r = t.style.backgroundColor;
			r !== t.text && (t.text = r, t.color = x(r));
			let i = t.color;
			if (i && !kt(i)) return i;
		}
		return _() === "dark" ? [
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
	}, j = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map(), le = [], ue = [], de = (e) => {
		let t = le;
		t.length = 0;
		for (let n of j.values()) {
			let { body: r, floating: i } = n.options;
			!n.visible || !r || i || !E(n) || e(n) || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n);
		}
		if (ce.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ce, r = ue, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= Dt && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= Dt, a = (e, t) => (e.options.material ?? d) === (t.options.material ?? d) && w(e) === w(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > Dt) break;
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
	}, he = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ new Set(), be = 1, xe = 0, M = !1, N = null, P = !0, F = !0, Se = !0, Ce = !0, we = !0, Te = "", Ee = !1, Oe = !1, ke = !1, I = 0, L = window.innerWidth, je = window.innerHeight, Me = !1, Pe = -Infinity, Ie = -Infinity, Le = new Float32Array(), ze = !1, Ue = [], We = 0, Ge = 0, R = () => {
		We = 0, !M && !N && i.mark("liquid-glass:drawn");
		let e = Ue.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, z = null, B = null, Ye = null, Xe = /* @__PURE__ */ new Set(), V = null, Ze = null, Qe = /* @__PURE__ */ new Map(), et = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? j.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => j.keys(),
		surfaceRect(e) {
			if (!ke) return null;
			let t = e instanceof HTMLElement ? j.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : wt : null;
		},
		scriptedAnimations: () => t.getRootNode() === n ? H.scriptedAnimations() : null,
		onScrolled() {
			Pe = performance.now(), F = !0, $.requestFrame();
		},
		send(e, t) {
			if (z) z.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => Ee || Oe || H.active,
		telemetry: i
	}, rt = (e, n) => {
		if (!(M || N)) {
			i.mark("liquid-glass:engine"), Ye = n, z = e({
				desynchronized: S(),
				telemetry: i,
				onError: (e) => queueMicrotask(() => dn(e)),
				onLost: () => {
					W(), We = 0;
					for (let e of j.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", Mt(e.element, e.options.body));
				},
				onReady: () => {
					M || N || (P = !0, U.drawNow());
				}
			}), V = z.onPresented(Vt), Ze = z.onBackdrop((e) => {
				i.mark("liquid-glass:first-reading"), O += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = Qe.get(t.id);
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
			for (let e of j.values()) z.attach(e.id, e.canvas);
			k = ie(), B = Ye(t, et, { backdrop: k });
			for (let e of Xe) e.stop = B.addSource(e.element);
			P = !0, F = !0, Se = !0, we = !0, Te = "", z.inFlight() < 2 && U.drawNow();
		}
	}, it = !1, at = () => {
		it || M || N || (it = !0, queueMicrotask(() => {
			it = !1, !(M || N || !P || !z || !B) && z.inFlight() < 2 && U.drawNow();
		}));
	}, dt = r ? Ve(n.body) : null, ht = r ? n.createElement("div") : null;
	ht && (ht.className = s, ht.setAttribute("aria-hidden", "true"), ht.setAttribute("data-lg-ignore", ""), n.body.append(ht));
	let H = Be(n, () => {
		F = !0, $.requestFrame();
	}), U = $e({
		gesture: r,
		boost: dt,
		telemetry: i,
		sample() {
			for (let e of ge) e();
		},
		wants(e) {
			if (N) return {
				draw: P || Ee,
				awake: Me
			};
			let t = H.peek();
			(P || Ee || t) && (F || Oe || t) ? ze = !0 : r || Me || e - Ie >= 80 ? (Ie = e, ze = !1, B?.scrolledFrom(Le) && (P = !0, F = !0, Pe = e)) : ze = !0;
			let n = P || Ee || t || H.check(!0);
			return {
				draw: n,
				awake: n || Me || e - Pe < Ot
			};
		},
		inFlight: () => z?.inFlight() ?? 0,
		draw: (e, t) => ln(e, t),
		step(e, t) {
			on(e, t), P = !0;
		},
		park() {
			Ee = !1, Oe = !1;
		}
	}), Bt = 0, W = () => {
		Bt &&= (cancelAnimationFrame(Bt), 0);
	}, G = () => {
		if (Bt = 0, M || N) return;
		let e = !1, t = l.matches ? 40 : 12;
		for (let n of j.values()) {
			n.enterFrom > 0 && Ge >= n.enterFrom && (n.enterPolls += 1, !q(n) && n.enterPolls < 12 && (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : a.findLastIndex((e) => Math.abs(i.width - e.pixels.width) <= 1 && Math.abs(i.height - e.pixels.height) <= 1);
			o >= 0 && (Ct(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? Bt = requestAnimationFrame(G) : We !== 0 && Ge >= We && R();
	}, K = () => {
		if (!z || !B || Ee || H.active || !B.settled()) return !1;
		for (let e of j.values()) if (e.pendingGeometry) return !1;
		for (let e of j.values()) if (e.visible && !e.culled && E(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function q(e) {
		if (e.enterFrom > 0 && Ge >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && B?.invalidate(e.element);
		}
		return !e.labelsShown && e.options.labelsInGlass && e.labelsFrom > 0 && Ge >= e.labelsFrom && (e.labelsShown = !0, e.element.setAttribute("data-lg-labels", ""), e.element.hasAttribute("data-lg-ink") && (e.element.removeAttribute("data-lg-ink"), B?.invalidate(e.element))), !0;
	}
	function Vt(e) {
		i.mark("liquid-glass:first-present"), Ge = e;
		for (let e of j.values()) !q(e) && e.enterPolls < 12 && !Bt && (Bt = requestAnimationFrame(G));
		We !== 0 && e >= We && !Bt && R();
	}
	let Ht = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), Ut = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Ht(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") I += 1, Se = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && b(r.oldValue, e.getAttribute("style"))) continue;
				I += 1;
				let t = j.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (Se = !0, n = !0);
			} else I += 1;
		}
		if (t) {
			if (H.hint(), n) for (let e of j.values()) e.styleDirty = !0;
			F = !0, $.requestFrame();
		}
	});
	Ut.observe(t, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let Wt = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		I += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? j.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, Xt(e, (e) => e()));
		}
		F = !0, $.requestFrame();
	}) : null, Gt = new AbortController(), Kt = {
		passive: !0,
		capture: !0,
		signal: Gt.signal
	}, J = () => {
		I += 1, Pe = performance.now(), F = !0, $.requestFrame();
	};
	window.addEventListener("scroll", J, Kt);
	let Y = () => {
		I += 1;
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
	]) window.addEventListener(e, Y, Kt);
	window.addEventListener("resize", J, Kt), window.visualViewport?.addEventListener("resize", J, Kt), window.visualViewport?.addEventListener("scroll", J, Kt), window.addEventListener("touchstart", () => {
		Me = !0, U.pin(!0), U.wake();
	}, Kt);
	let X = (e) => {
		e.touches.length > 0 || (Me = !1, U.pin(!1), U.wake());
	};
	window.addEventListener("touchend", X, Kt), window.addEventListener("touchcancel", X, Kt);
	let qt = () => {
		if (u === "auto") {
			for (let e of j.values()) e.element.setAttribute("data-lg-appearance", w(e));
			Ce = !0, $.requestFrame();
		}
	};
	a.addEventListener?.("change", qt);
	let Jt = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= tt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : Re(e.options.radius, n);
	}, Yt = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== I;
		if (o && (e.visibilityChecked = I), !nt(o ? n : Tt, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let c = r !== e.size.width || i !== e.size.height;
		if (c) {
			if (e.options.steady && l.matches && e.placed) {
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
		}), e.screen = Ne(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = lt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, l.matches || (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), l.matches && (c && Xt(e, (e) => Z.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let d = e.screen, f = Et + e.reach;
		if (e.opacity = d.x + d.width < -f || d.y + d.height < -f || d.x > L + f || d.y > je + f ? NaN : ot(n, t, a), c || !s || e.options.radius === null) {
			let t = Jt(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, Xt = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!l.matches || e.host !== "child" || !e.placed) return;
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
	}, Zt = (e) => {
		let t = e.options.material ?? d, n = w(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = ee(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: l } = e.options, u = o && e.element.hasAttribute("inert") && e.element.matches(jt), p = E(e), { mix: m, shown: h, tone: g, labels: _ } = e.adapt, v = p ? h : null, y = p && D(e.adaptParent ?? e), b = e.materialInputs, x = b.kind === t && b.tintAmount === f && b.look === n && b.width === r && b.height === i && xt(b.tint, a) && b.floating === o && b.exiting === u && b.flipping === y && b.mix === m && (b.levels === v || b.levels !== null && v !== null && b.levels.luma === v.luma && b.levels.contrast === v.contrast && b.levels.bright === v.bright && b.levels.detail === v.detail) && b.tone === g && b.adapts === p && b.labels === _ && b.shadowLift === l;
		if (e.material && x) return e.material;
		b.kind = t, b.tintAmount = f, b.look = n, b.width = r, b.height = i, b.tint = a, b.floating = o, b.exiting = u, b.flipping = y, b.mix = m, b.levels = v, b.tone = g, b.adapts = p, b.labels = _, b.shadowLift = l;
		let S = v ? `${v.luma.toFixed(3)},${v.contrast.toFixed(3)},${v.bright.toFixed(3)},${v.detail.toFixed(3)}` : "", C = `${t}|${String(f)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${u}|${y ? m.toFixed(3) : ""}|${S}|${g}|${p ? _.toFixed(3) : ""}|${l.toFixed(3)}`;
		if (!e.material || C !== e.materialKey) {
			let d = (e) => De({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: f,
				shadowLift: l
			}), h = y ? ve(d("light"), d("dark"), m) : d(n), b = ye(h, v, g, p ? _ : void 0);
			e.material = u ? {
				...b,
				shadow: null
			} : b, e.materialKey = C, e.options.shadowLift > 0 && (e.lifted = !0);
			let x = e.lifted ? De({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: f
			}) : h, S = p ? ye(x, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, g) : x;
			e.reach = e.options.bleed ?? Ae(S, c) + Math.ceil(s);
		}
		return e.material;
	}, Qt = (e) => {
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
	}, Z = [], $t = 0, en = 0, tn = null, nn = !1, rn = 1 / 60, an = () => {
		let e = !1;
		for (let t of j.values()) if (g(t)) {
			e = !0;
			break;
		}
		e && !tn ? tn = gt(window, () => $.requestFrame()) : !e && tn && (tn.release(), tn = null);
	}, on = (e, t) => {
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
	}, Q = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Set(), cn = [
		0,
		0,
		0,
		0
	], ln = (e, t) => {
		rn = t, O += 1, nn = !1;
		let r = !1;
		for (let e of j.values()) if (!e.measured) {
			r = !0;
			break;
		}
		if (r) {
			Q.clear();
			for (let e of j.values()) e.measured || Yt(e, Q);
			Q.clear();
		}
		let a = Oe, o = on(e, t);
		if (P = !1, N || M || !z || !B) return !1;
		if (Se) {
			Se = !1, Ce = !0;
			let e = v([...j.keys()].filter((e) => e.isConnected));
			for (let t of j.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? j.get(n) : void 0) ?? null;
			}
		}
		if (we) {
			we = !1;
			let e = Rt(j.values()), t = e.join();
			t !== Te && (Te = t, z.prepare(e));
		}
		let s = H.peek() || !(F || a || o.layoutMoving) && H.active;
		s && (I += 1);
		let l = F || a || o.layoutMoving || s;
		F = !1;
		let u = Q;
		u.clear();
		let d = !1;
		i.time(He.measure, () => {
			for (let e of j.values()) !l && e.measured || (Yt(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && E(t) ? t : null;
		};
		(d || Ce) && (Ce = !1, de(f));
		let p = sn;
		p.clear();
		let m = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = ce.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = te(e), i = r.tintTone ?? r.appearance;
			if (!E(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ae(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = _e(e.adapt, r, t, c.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (Ee = !0);
			}
			let a = E(e) ? e.adapt.tone : i, o = E(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, Z.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), B?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, Z.push(() => {
				e.element.setAttribute("data-lg-tone", a), B?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of j.values()) e.visible && m(e);
		ne(), ke = !0;
		try {
			B.flush();
		} catch (e) {
			return Z.length = 0, dn(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			ke = !1;
		}
		i.mark("liquid-glass:first-capture");
		let h = B.scrollDeltas();
		Ie = e, ze && !zt(h, Le) && (Pe = e, l || (F = !0, $.requestFrame())), ze = !1, Le = h;
		let _ = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== L) for (let e of j.values()) e.room = null;
		L = b.width, je = b.height;
		let x = n.documentElement, S = x.scrollWidth - x.clientWidth <= $t + 1, C = x.scrollHeight - x.clientHeight <= en + 1, w = 0, T = 0;
		for (let e of j.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (Z.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = Zt(e);
			if (g(e)) {
				let t = e.screen, r = yt(e.lightAngle, vt(tn?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), rn);
				e.lightAngle = r.angle, r.moving && (nn = !0);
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
			r > 112 && e.options.bleed === null && !e.options.steady && Number.isInteger(b.dpr) && e.element.hasAttribute("data-lg-segmented") && (e.lensRoom = Je(r, e.lensRoom, e.size, Qt(e), n.shadow), r = Math.min(r, e.lensRoom));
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
			if (cn[0] = Math.max(e.bleed[0], d[0]), cn[1] = Math.max(e.bleed[1], d[1]), cn[2] = Math.max(e.bleed[2], d[2]), cn[3] = Math.max(e.bleed[3], d[3]), e.culled = e.pendingGeometry === null && !ct(e.screen, e.size, cn, Qt(e), n.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (Z.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = xe + 1), e.options.labelsInGlass && !e.labelsFrom && (e.labelsFrom = xe + 1), Number.isNaN(e.opacity) && (e.opacity = ot(e.element, u)), e.placedBleed = e.bleed;
			let f = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, p = Qt(e);
			p !== e.sentShapes && (f.shapes = e.sentShapes = p), n !== e.sentMaterial && (f.material = e.sentMaterial = n), _.push(f);
			let { canvas: m, element: h, host: v } = e, E = pt(e.size, e.border, e.bleed, v, e.offset), D = e.style ? mt(e.style, e.size, e.bleed) : null, O = e.placed, ee = O === null || O.left !== E.left || O.top !== E.top || O.width !== E.width || O.height !== E.height, te = v === "child" ? m.parentNode !== h || h.firstChild !== m : m.nextSibling !== h;
			if (ee || O.host !== v || !St(O.mirrored, D) || te) {
				let t = O !== null && !te && m.style.display !== "none";
				e.placed = {
					host: v,
					...E,
					mirrored: D
				}, Z.push(() => {
					if (te && (ut(m, h, v), v === "child" && ft(m)), D && Object.assign(m.style, D), m.style.display = "", t && ee) {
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
						}), Bt ||= requestAnimationFrame(G);
					} else e.pendingGeometry = null, Ct(m, E);
				});
			}
		}
		$t = w, en = T, xe += 1, z.frame({
			sequence: xe,
			time: e,
			viewport: b,
			scroll: h,
			surfaces: _,
			offscreen: y
		});
		for (let e of Z.splice(0)) e();
		return u.clear(), p.clear(), nn && (Ee = !0), Ue.length && K() && (We = xe), !0;
	}, un = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function dn(e) {
		if (!(N || M)) {
			N = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), W(), B?.destroy(), B = null, V?.(), Ze?.(), z?.dispose(), z = null;
			for (let e of j.values()) un(e);
			$.requestFrame(), R();
		}
	}
	let $ = {
		root: t,
		telemetry: i,
		get material() {
			return d;
		},
		get appearance() {
			return _();
		},
		get reducedMotion() {
			return c.matches;
		},
		controllers: r,
		get error() {
			return N;
		},
		addSurface: (e, t = {}) => {
			let n = j.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = be++, i = !Lt.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = st(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? _());
			let s = Pt(t.tint ?? null, e) ?? t.appearance ?? _();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = bt(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, we = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", w(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, we = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!N || u.enterFrom !== -1 && Mt(e, !0))), B?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, an()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsShown = !1, u.labelsFrom = 0, e.removeAttribute("data-lg-labels"), e.toggleAttribute("data-lg-ink", n.labelsInGlass && l.matches), B?.invalidate(e)), u.material = null, u.shapes = null, Ce = !0, $.requestFrame();
				},
				remove() {
					if (j.has(e)) {
						j.delete(e), we = !0, an(), Qe.delete(r), u.toneListeners.clear(), u.computedStyle = null, Wt?.unobserve(e), !N && !M && z?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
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
						Se = !0, M || B?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: bt(t.smoothing),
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
				lightAngle: _t,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ae(t.appearance ?? _()),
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
				handle: c
			};
			return j.set(e, u), an(), Qe.set(r, u), Wt?.observe(e, { box: "border-box" }), Se = !0, we = !0, N ? un(u) : (Mt(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), z?.attach(r, o), B?.invalidate(e)), $.requestFrame(), z && B && at(), c;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? j.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return he.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				he.delete(e);
			};
		},
		addSource(e) {
			if (B) return B.addSource(e);
			if (M || N) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Xe.add(t), () => {
				Xe.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			B?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			M || (P = !0, U.wake());
		},
		get layoutChanged() {
			return F || Oe || H.peek();
		},
		frameOf(e) {
			let t = j.get(e)?.pendingGeometry;
			return {
				next: xe + 1,
				shown: t ? -1 : Ge
			};
		},
		drawn() {
			return M || N ? Promise.resolve() : new Promise((e) => {
				Ue.push(e), xe > 0 && Ge >= xe && K() ? R() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (d = e.material), "tintAmount" in e && (f = e.tintAmount), e.appearance !== void 0 && (u = e.appearance), e.telemetry !== void 0 && i.setEnabled(e.telemetry), e.adaptive !== void 0 && (m = e.adaptive), e.specular !== void 0 && (h = e.specular, an());
			for (let e of j.values()) e.material = null, e.element.setAttribute("data-lg-appearance", w(e));
			Ce = !0, e.backdrop !== p && "backdrop" in e && (p = e.backdrop, ne(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return r ? qe(e, t, {
				addSampler(e) {
					return ge.add(e), () => ge.delete(e);
				},
				wake: () => U.wake(),
				telemetry: i
			}) : null;
		},
		destroy() {
			if (!M) {
				M = !0, W(), R();
				for (let e of j.values()) e.handle.remove();
				U.destroy(), N || B?.destroy(), V?.(), Ze?.(), z?.dispose(), Ut.disconnect(), Wt?.disconnect(), H.destroy(), Gt.abort(), a.removeEventListener?.("change", qt), dt?.remove(), ht?.remove(), he.clear(), ge.clear(), Xe.clear(), A.length = 0, ce.clear(), Z.length = 0, Q.clear(), sn.clear(), Qe.clear();
			}
		}
	};
	return U.wake(), Ft ? rt(Ft.createRenderClient, Ft.createCapture) : Promise.all([import("./client-_xmVEBiX.js"), import("./capture-BzcLD6Ru.js")]).then(([e, t]) => {
		It(e.createRenderClient, t.createCapture), rt(e.createRenderClient, t.createCapture);
	}, (e) => dn(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Lt = new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Rt(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function zt(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
var Bt = .99, W = {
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
		rise: d({
			dampingRatio: .61,
			response: .315
		}),
		fall: d({
			dampingRatio: .78,
			response: .37
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: d({
		dampingRatio: .95,
		response: .36
	}),
	snap: d({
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
}, Vt = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, Ht = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, Ut = {
	spring: {
		dampingRatio: .29,
		response: .77
	},
	fastAt: 940,
	fastest: .186,
	jolt: 0,
	narrowest: Ht.narrowest,
	widest: Ht.widest
}, Wt = {
	lift: {
		rise: {
			dampingRatio: .82,
			response: .18
		},
		fall: d({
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
}, Gt = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, Kt = 2.4, J = {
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
}, Y = {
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
}, X = {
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
		rise: d({
			dampingRatio: .78,
			response: .16
		}),
		fall: d({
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
}, qt = () => ({
	phase: "resting",
	value: p(0)
}), Jt = (e, t) => {
	e.phase = "falling", c(e.value, 0, t.fall);
};
function Yt(e, t) {
	e.phase = "rising", c(e.value, 1, t.rise);
}
function Xt(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : Jt(e, t);
}
function Zt(e, t, n) {
	i(e.value, t);
	let r = e.value.value >= Bt;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? Jt(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var Qt = (e) => e.value.active || e.phase === "waiting", Z = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), $t = (e) => e.state.phase === "rising" || e.state.phase === "full";
function en(e) {
	e.state = { phase: "rising" };
}
function tn(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function nn(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > W.restValue || Math.abs(e.rate) > W.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var rn = (e, t) => {
	let n = h(e.value, e.rate, 1, W.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function an(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			rn(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			rn(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			rn(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			rn(e, t);
			let r = h(n.wait, n.waitRate, 1, W.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = h(e.value, e.rate, 0, W.fall, t), r = n.value <= W.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function on(e, t) {
	for (let n = t; n > 0; n -= W.slice) an(e, Math.min(W.slice, n));
}
//#endregion
//#region vendor/moerat/src/motion/shape.ts
var Q = (e, t, n, r = {}) => ({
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
	...r.tabLens && { tabLens: !0 },
	...r.smoothing === void 0 ? {} : { smoothing: r.smoothing }
});
function sn(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.tabLens !== a.tabLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/motion/stretch.ts
var cn = () => ({
	x: p(0),
	y: p(0)
});
function ln(e, t, n, r, i = G.limit, a = i) {
	let o = u(t, n, i, G.resistance, a);
	(o.x !== e.x.target || e.x.active) && c(e.x, o.x, r), (o.y !== e.y.target || e.y.active) && c(e.y, o.y, r);
}
function un(e, t) {
	c(e.x, 0, t), c(e.y, 0, t);
}
function dn(e, t) {
	i(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && r(e, e.target);
}
function $(e, t) {
	dn(e.x, t), dn(e.y, t);
}
var fn = (e) => e.x.active || e.y.active;
function pn(e, t, n, r, i = .5, a = .5) {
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
function mn(e) {
	return e > 0 ? 1 + L(e * (K.scale - 1), K.minimumGrow, K.measuredSize * (K.scale - 1)) / e : 1;
}
function hn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, n = qt(), i = Z(), a = cn(), o = e.pullLimit ?? K.pullLimit, s = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return $t(i);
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
			en(i), s() || Yt(n, K.lift);
		},
		move(e) {
			$t(i) && !s() && ln(a, e, t, K.follow, Math.min(o, t.width * .45), Math.min(o, t.height * .45));
		},
		release() {
			$t(i) && (Xt(n, K.lift), un(a, K.settle)), tn(i);
		},
		advance(o) {
			on(i, o), s() ? (r(a.x, 0), r(a.y, 0), r(n.value, 0), n.phase = "resting") : (Zt(n, o, K.lift), $(a, o));
			let c = 1 + ((e.scale ?? mn(t.width)) - 1) * n.value.value;
			return {
				body: je(pn(t, a, c, c, K.drift, K.drift)),
				scale: c,
				light: i.value,
				moving: nn(i) || Qt(n) || fn(a)
			};
		}
	};
}
var gn = (e, t) => [Q("body", e.body, Ie(Le(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], _n = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function vn(t, n, r, i) {
	if (i <= 0) return;
	let a = e(t, n, r, i) ?? yn(t, n, r, i);
	t.stretch = L(a.value, r.narrowest, r.widest), t.rate = a.rate, t.pace = a.pace, a.pace === 0 && !bn(t) && (t.rate = 0, t.stretch = 0);
}
function yn(e, t, n, r) {
	let i = Math.min(1, Math.abs(t) / n.fastAt), a = n.jolt * Math.min(0, i - e.pace);
	return {
		...h(e.stretch, e.rate + a, i * n.fastest, n.spring, r),
		pace: i
	};
}
var bn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005;
//#endregion
//#region vendor/moerat/src/motion/lens.ts
function xn(e, t, n = {}) {
	let a = e, o = () => n.reducedMotion?.() ?? !1, s = n.profile === "segmented", l = s ? Wt : q, { minLiftMs: u, magnify: d, outsetAlong: f, outsetAcross: m } = l, h = (e, t) => {
		o() ? r(S.x, e) : c(S.x, e, t);
	}, g = (e) => {
		let t = a.segments[L(e, 0, Math.max(0, a.segments.length - 1))];
		return t ? t.x + t.width / 2 : a.bar.x + a.bar.width / 2;
	}, _ = () => g(0) > g(a.segments.length - 1), v = () => g(_() ? a.segments.length - 1 : 0), y = () => g(_() ? 0 : a.segments.length - 1), b = (e) => {
		let t = a.segments, n = {
			width: a.bar.height,
			height: a.bar.height,
			y: a.bar.y + a.bar.height / 2
		};
		if (t.length === 0) return n;
		let r = _(), i = (e) => {
			let n = t[r ? t.length - 1 - e : e] ?? t[0];
			return {
				c: n.x + n.width / 2,
				width: n.width,
				height: n.height,
				y: n.y + n.height / 2
			};
		}, o = i(0);
		if (e <= o.c || t.length === 1) return o;
		for (let n = 1; n < t.length; n += 1) {
			let t = i(n);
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
		return a.segments.forEach((r, i) => {
			if (a.disabled?.[i]) return;
			let o = Math.abs(g(i) - e);
			o < n && (n = o, t = i);
		}), t;
	}, S = {
		selected: t,
		touch: { phase: "idle" },
		finger: {
			originX: 0,
			drag: 0,
			pointerY: null
		},
		x: p(g(t)),
		lift: qt(),
		bar: {
			grow: p(0),
			pull: cn(),
			light: Z()
		},
		deform: _n(),
		landing: p(),
		hover: {
			index: null,
			alpha: p(0),
			x: p(g(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, C = () => S.touch.phase === "pressed" || S.touch.phase === "dragging", w = () => {
		S.liftHoldUntil = null, Xt(S.lift, l.lift);
	}, T = (e, t) => {
		let { landing: n } = S, { lag: a, spring: o } = q.landing;
		if ((e !== 0 || n.target !== 0) && c(n, e * a, o), !n.active) return;
		let s = n.value;
		if (i(n, t), e !== 0) return;
		let l = s * n.value < 0, u = Math.abs(n.value) < .005 && Math.abs(n.velocity) < .1;
		(l || u) && r(n, 0);
	}, E = (e, t) => {
		if (S.liftHoldUntil !== null && t + e * 1e3 >= S.liftHoldUntil) {
			let n = Math.max(0, (S.liftHoldUntil - t) / 1e3);
			Zt(S.lift, n, q.lift), w(), Zt(S.lift, e - n, q.lift);
		} else Zt(S.lift, e, q.lift);
		i(S.x, e);
		let n = S.lift.value.value > 0 ? S.x.velocity : 0;
		if (T(n, e), S.lift.phase === "resting") {
			S.deform.stretch = S.deform.rate = S.deform.pace = 0;
			return;
		}
		let r = S.touch.phase === "pressed" && t >= S.pressedAt + u, a = S.x.params === q.tap && !r;
		vn(S.deform, n, a ? Ut : Ht, e);
	}, D = () => {
		if (o()) return;
		let { finger: e } = S, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? a.bar.y + a.bar.height / 2
		};
		s ? ln(S.bar.pull, t, a.bar, l.follow, G.segmentLimit, 0) : ln(S.bar.pull, t, a.bar, l.follow, G.limit, G.crossLimit);
	}, O = (e, t) => {
		S.touch.phase === "idle" && (S.touch = { phase: "settling" }), S.selected = e, h(g(e), t);
	}, ee = () => {
		let e = S.hover.index;
		return !s || e === null || C() || S.lift.value.value > .001 || e === S.selected || e < 0 || e >= a.segments.length || a.disabled?.[e] ? null : e;
	}, te = (e) => {
		let { alpha: t, x: n } = S.hover, a = ee();
		if (a !== null) {
			let e = g(a);
			o() || t.value <= .001 ? r(n, e) : n.target !== e && c(n, e, Vt.slide);
		}
		let s = a === null ? 0 : 1;
		o() ? r(t, s) : t.target !== s && c(t, s, Vt.fade), i(t, e), i(n, e);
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
			a = e, S.selected = L(S.selected, 0, Math.max(0, e.segments.length - 1)), !C() && !S.x.active ? r(S.x, g(S.selected)) : C() || c(S.x, g(S.selected), S.x.params ?? l.tap);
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
			let i = g(e);
			S.x.target !== i && h(i, l.tap), !o() && (r(S.hover.alpha, 0), Yt(S.lift, l.lift), !s && (en(S.bar.light), c(S.bar.grow, 1, q.growRise)));
		},
		move(e) {
			let t = S.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			S.finger.pointerY = e.y;
			let n = t.index, r = e.x - S.finger.originX, i = l.followSlopPx;
			if (t.phase === "pressed" && Math.abs(r) < i) {
				D();
				return;
			}
			S.touch = {
				phase: "dragging",
				index: n
			}, S.finger.drag = r, h(L(g(n) + r, v(), y()), l.follow), D();
		},
		release(e, t = performance.now()) {
			let n = S.touch, r = n.phase === "dragging", i = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, d = S.selected;
			S.touch = { phase: "settling" }, s || (tn(S.bar.light), S.bar.grow.target !== 0 && c(S.bar.grow, 0, q.growFall)), o() || un(S.bar.pull, q.recoil), e && i !== null && r ? O(x(g(i) + S.finger.drag), l.snap) : e && i !== null && !a.disabled?.[i] ? O(i, l.tap) : h(g(S.selected), l.tap);
			let f = S.selected !== d && !o() ? S.pressedAt + u : 0;
			return t < f ? S.liftHoldUntil = f : S.lift.phase !== "resting" && w(), S.selected;
		},
		select(e, t = !0) {
			if (!C()) {
				if (!t || o()) {
					S.selected = e, r(S.x, g(e)), r(S.landing, 0);
					return;
				}
				e === S.selected && S.x.target === g(e) || (O(e, l.tap), w());
			}
		},
		advance(e, t) {
			o() && (S.liftHoldUntil = null, S.lift.phase = "resting", r(S.lift.value, 0), r(S.x, S.x.target), r(S.landing, 0), r(S.bar.grow, 0), r(S.bar.pull.x, 0), r(S.bar.pull.y, 0), S.deform.stretch = S.deform.rate = S.deform.pace = 0), s && (S.liftHoldUntil !== null && t >= S.liftHoldUntil && w(), Zt(S.lift, e, l.lift));
			for (let n = Math.min(e, .1); n > 0; n -= 1 / 120) {
				let e = Math.min(n, 1 / 120);
				if (s) {
					i(S.x, e);
					let t = S.lift.value.value > 0 ? S.x.velocity : 0;
					vn(S.deform, t, Gt, e);
				} else E(e, t - n * 1e3);
			}
			let n = L(S.lift.value.value, 0, 1);
			S.touch.phase === "settling" && !S.x.active && (S.touch = { phase: "idle" }), on(S.bar.light, e), te(e);
			let c = S.deform.stretch * n, u = s ? Kt : 2, p = S.x.value, h = b(p), g = h.width + 2 * f * h.height * n, _ = h.height * (1 + 2 * m * n), v = L((n - (s ? 0 : .1)) / .32, 0, 1), y = L(1 - n / .55, 0, 1);
			i(S.bar.grow, e);
			let x = 1 + (q.pressWidth - 1) * S.bar.grow.value, C = 1 + (q.pressHeight - 1) * S.bar.grow.value;
			$(S.bar.pull, e);
			let T = a.bar, D = s ? {
				x: T.x + T.width / 2,
				y: T.y + T.height / 2,
				width: T.width,
				height: T.height
			} : pn(T, S.bar.pull, x, C, G.drift), O = T.x + T.width / 2, ee = T.y + T.height / 2, k = D.width / Math.max(T.width, 1e-6), ne = D.height / Math.max(T.height, 1e-6), A = s ? S.bar.pull.x.value : 0, { maxOffset: re, compress: ie } = q.landing, ae = Math.min(re, h.width * .1, h.height * .16), oe = L(S.landing.value, -ae, ae) * (1 - n), se = Math.abs(oe), j = je({
				x: D.x + (p - O + oe) * k + A / 2,
				y: D.y + (h.y - ee) * ne,
				width: (g * (1 + c) - se * ie) * (k / x) + Math.abs(A),
				height: (_ * (1 - u * c) + se) * (ne / C)
			}), ce = S.hover.x.value, le = b(ce), ue = L(S.hover.alpha.value, 0, 1), de = {
				x: D.x + (ce - O) * k,
				y: D.y + (le.y - ee) * ne,
				width: le.width * k,
				height: le.height * ne
			}, fe = fn(S.bar.pull) || S.bar.grow.active || Qt(S.lift) || S.x.active || S.landing.active || nn(S.bar.light) || bn(S.deform) || S.liftHoldUntil !== null || S.hover.alpha.active || S.hover.x.active;
			return {
				bar: je(D),
				barLight: S.bar.light.value,
				pill: j,
				pillAlpha: y,
				lens: j,
				lensAlpha: v,
				lift: n,
				magnify: 1 + (d - 1) * n,
				hoverPill: ue > .001 ? je(de) : null,
				hoverAlpha: ue,
				selected: S.selected,
				moving: fe
			};
		}
	};
}
function Sn(e, t) {
	let n = t.bar === "capsule" ? Re("capsule", e.bar) : Le(Re(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [Q("body", e.bar, n, {
		light: e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(Q("pill", e.hoverPill, Cn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * Vt.ink })), e.pillAlpha > .001 && r.push(Q("pill", e.pill, Cn(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(Q("lens", e.lens, Re("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify,
		tabLens: t.tabBar
	})), r;
}
function Cn(e, t, n, r) {
	if (r !== null) return Re(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function wn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", { outsetAcross: a, outsetAlong: o } = i ? q : Wt, s = i ? Ht : Gt, c = i ? 2 : Kt, l = n * (1 + 2 * a), u = l * (1 - c * s.narrowest), d = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * o * t.height) * (1 + s.widest) / 2, n = t.x + t.width / 2;
		d = Math.max(d, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return i ? (d += r.width * (q.pressWidth - 1) / 2 + G.limit * (G.drift + .5), d = Math.max(d, (u - r.height) / 2 + G.crossLimit)) : d += G.segmentLimit, {
		lensHeight: Math.ceil(l),
		overhang: Math.ceil(Math.max(0, (u - r.height) / 2, d) + 3)
	};
}
//#endregion
//#region vendor/moerat/src/motion/highlight.ts
function Tn(e = {}) {
	let t = p(), n = p(), a = p(), o = p(), s = p(0), l = [
		t,
		n,
		a,
		o
	], u, d = !1, f = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		l.forEach((e, i) => {
			let a = n[i] ?? 0;
			t ? c(e, a, J.slide) : r(e, a);
		});
	};
	return {
		target(i, l) {
			if (!i) {
				d && c(s, 0, J.fade), d = !1, u = void 0;
				return;
			}
			let p = e.reducedMotion?.() ?? !1;
			if (s.value < .01 && !d) f(i, !1);
			else if (l !== void 0 && l === u) {
				let e = i.x - t.target, s = i.y - n.target;
				(e !== 0 || s !== 0 || i.width !== a.target || i.height !== o.target) && (t.value += e, n.value += s, t.target = i.x, n.target = i.y, t.active || r(t, i.x), n.active || r(n, i.y), c(a, i.width, J.slide), c(o, i.height, J.slide), p && f(i, !1));
			} else f(i, !p);
			u = l, d || c(s, 1, J.fade), d = !0;
		},
		advance(e) {
			let r = !1;
			for (let t of l) r = i(t, e) || r;
			r = i(s, e) || r;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * J.leadSeconds, t * J.maxLead);
			}, u = c(t, a.value), d = c(n, o.value);
			return {
				rect: {
					x: t.value + Math.min(u, 0),
					y: n.value + Math.min(d, 0),
					width: a.value + Math.abs(u),
					height: o.value + Math.abs(d)
				},
				alpha: Math.max(0, Math.min(1, s.value)),
				moving: r
			};
		}
	};
}
var En = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = Re(t, e.rect), a = r ? ze(e.rect, r.size, r.radii, i) : i;
	return [Q("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
//#endregion
//#region vendor/moerat/src/motion/thumb.ts
function Dn(e = {}) {
	let t = qt(), n = p(), a = !1, o = 0, s = null, l = null;
	return {
		get pressed() {
			return a;
		},
		press(e) {
			a || (a = !0, o = e, s = e + X.minLiftMs, Yt(t, X.lift));
		},
		release(e) {
			a && (a = !1, s = Math.max(e, s ?? e));
		},
		advance(u, d, f) {
			let p = e.reducedMotion?.() ?? !1;
			p ? (r(t.value, +!!a), t.phase = a ? "peaked" : "resting", r(n, 0), s = null) : (!a && s !== null && d >= s && (Zt(t, Math.max(0, s - o) / 1e3, X.lift), Xt(t, X.lift), o = s, s = null), Zt(t, Math.max(0, d - o) / 1e3, X.lift)), o = d;
			let m = L(t.value.value, 0, 1), h = l !== null && u > 0 ? Math.abs(f - l) / u : 0;
			l = f;
			let g = Math.min(X.stretchMax, h * X.stretchPerSpeed) * m;
			return !p && m > 0 ? (g !== n.target && c(n, g, X.stretchSpring), i(n, u)) : (n.active || n.value !== 0) && r(n, 0), {
				progress: m,
				stretch: L(n.value, -X.stretchMax, X.stretchMax) * m,
				moving: Qt(t) || !a && s !== null || n.active
			};
		}
	};
}
function On(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, s = (r === "slider" ? Y.growX * i : X.growX * a) * t.progress, c = (r === "slider" ? Y.growY : X.growY) * a * t.progress, l = n ? {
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
function kn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = On(e, t, n, r);
	return [Q(r === "slider" ? "slider" : "thumb", i, Re("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
//#endregion
//#region vendor/moerat/src/motion/switch.ts
function An(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, a = e, o = p(+!!e), s = Dn(t), l = null, u = () => t.reducedMotion?.() ?? !1, d = (e, t = !1) => {
		u() ? r(o, e) : (o.active || e !== o.value) && c(o, e, t ? X.follow : X.travel);
	}, f = (e) => {
		if (!l) return a;
		if (!l.oppositeHalf) return e >= n.width / 2 !== n.rtl;
		let t = (e - l.x) * (n.rtl ? -1 : 1);
		return l.start ? t >= -n.width * X.dragCommit : t > n.width * X.dragCommit;
	};
	return {
		get pressed() {
			return s.pressed;
		},
		layout(e) {
			n = e;
		},
		setChecked(e, t = !0) {
			a = e, !l && (t ? d(Number(e)) : r(o, +!!e));
		},
		press(e, t) {
			if (l) return;
			let r = e >= n.width / 2 !== n.rtl;
			l = {
				x: e,
				origin: o.value,
				start: a,
				oppositeHalf: r !== a,
				moved: !1,
				landing: a
			}, s.press(t);
		},
		drag(e) {
			if (!l || (l.moved ||= Math.abs(e - l.x) > X.dragSlop, !l.moved) || (l.landing = f(e), n.travel <= 0)) return;
			let t = (e - l.x) * (n.rtl ? -1 : 1), r = l.origin + t / n.travel, i = L(r, 0, 1);
			d(i + (u() ? 0 : m(r - i, X.pullLimit)), !0);
		},
		release(e, t) {
			let n = l;
			if (!n) return null;
			if (l = null, s.release(t), !e) return d(Number(a)), null;
			let r = n.moved ? n.landing : !a;
			return d(Number(r)), r;
		},
		advance(e, t) {
			u() && o.active && r(o, o.target);
			let c = n.travel * (n.rtl ? -1 : 1), d = Math.min(e, .1), f;
			do {
				let e = Math.min(d, 1 / 120);
				i(o, e), d -= e, f = s.advance(e, t - d * 1e3, o.value * c);
			} while (d > 0);
			let p = o.value - L(o.value, 0, 1), m = Math.min(1, Math.abs(p) / X.pullLimit), h = o.value * c;
			return {
				...f,
				stretch: Math.min(X.stretchMax, f.stretch + m * f.progress * X.stretchMax),
				position: o.value,
				offset: h,
				on: l?.moved ? l.landing : a,
				moving: o.active || f.moving
			};
		}
	};
}
//#endregion
//#region vendor/moerat/src/motion/slider.ts
function jn(e = {}) {
	let t = qt(), n = p(), a = p(), { deform: o } = Y, s = {
		value: 0,
		rate: 0
	}, l = s, u = _n(), d = 1, f = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return f;
		},
		press(e, n = !1) {
			f || (f = !0, d = n ? -1 : 1, _ = e, Yt(t, Y.lift));
		},
		release(e) {
			f && (f = !1, Zt(t, Math.max(0, e - _) / 1e3, Y.lift), _ = e, Xt(t, Y.lift));
		},
		advance(p, v, y, b = 0) {
			let x = e.reducedMotion?.() ?? !1;
			if (x) r(t.value, +!!f), t.phase = f ? "peaked" : "resting", r(a, 0);
			else {
				Zt(t, Math.max(0, v - _) / 1e3, Y.lift), _ = Math.max(_, v);
				let e = f ? m(b, Y.pullLimit) : 0;
				e !== a.target && c(a, e, Y.edge), i(a, p);
			}
			let S = L(t.value.value, 0, 1);
			if (!g || x || !f && !n.active && !Qt(t) ? r(n, y) : y !== n.target && c(n, y, Y.follow), g = !0, x || S === 0) i(n, p), l = s, u.stretch = u.rate = u.pace = 0;
			else {
				let e = Math.min(p, .1), t = n.velocity;
				i(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let i = Math.min(r, 1 / 120), a = n.velocity + (t - n.velocity) * (r / e);
					l = h(l.value, l.rate, a * d, o.spring, i), vn(u, a, o, i);
				}
				!n.active && Math.abs(l.value * o.lag) < .01 && Math.abs(l.rate * o.lag) < .1 && (l = s);
			}
			let C = n.velocity * d, w = L((l.value - C) * o.lag, -o.maxOffset, o.maxOffset), T = Math.abs(a.value) / Y.pullLimit, E = L(u.stretch + T * Y.pullStretch, o.narrowest, o.widest);
			return {
				progress: S,
				position: n.value,
				lensOffset: w * S,
				pull: a.value,
				stretch: E * S,
				moving: Qt(t) || n.active || a.active || bn(u) || l !== s
			};
		}
	};
}
//#endregion
export { tt as computedRadii, U as createGlassScene, Tn as createHighlightMachine, xn as createLensMachine, hn as createPressMachine, jn as createSliderMachine, An as createSwitchMachine, En as highlightShapes, wn as lensRoom, Sn as lensShapes, K as press, gn as pressShapes, It as primeEngineModules, y as resolveColor, Re as resolveRadii, sn as sameShapes, Y as slider, X as thumb, kn as thumbShapes };
