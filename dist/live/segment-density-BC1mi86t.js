//#region vendor/moerat/src/scene/stacking.ts
var e = (e, t) => e.position !== "static" || t !== null && /^(inline-)?(flex|grid)$/.test(t.display);
function t(t, n, r) {
	return !!(t === t.ownerDocument.documentElement || n.position === "fixed" || n.position === "sticky" || n.zIndex !== "auto" && e(n, r) || parseFloat(n.opacity) < 1 || n.transform !== "none" || n.translate !== "none" || n.rotate !== "none" || n.scale !== "none" || n.filter !== "none" || (n.backdropFilter ?? "none") !== "none" || n.clipPath !== "none" || (n.maskImage ?? "none") !== "none" || n.mixBlendMode !== "normal" || n.isolation === "isolate" || /\b(transform|opacity|filter|translate|rotate|scale)\b/.test(n.willChange) || /\b(layout|paint|strict|content)\b/.test(n.contain) || n.containerType === "size" || n.containerType === "inline-size");
}
function n(n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (e) => {
		let t = i.get(e);
		return t || (t = getComputedStyle(e), i.set(e, t)), t;
	}, o = (n) => {
		let i = r.get(n);
		if (!i) {
			let o = a(n), s = n.parentElement ? a(n.parentElement) : null, c = o.zIndex !== "auto" && e(o, s) && parseInt(o.zIndex, 10) || 0;
			i = {
				context: t(n, o, s),
				z: c
			}, r.set(n, i);
		}
		return i;
	}, s = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = [e];
		for (let n = e.parentElement; n; n = n.parentElement) o(n).context && t.push(n);
		s.set(e, t);
	}
	let c = (e, t) => {
		if (e === t) return 0;
		if (e.contains(t)) return -1;
		if (t.contains(e)) return 1;
		let n = s.get(e) ?? [e], r = s.get(t) ?? [t], i = n.length - 1, a = r.length - 1;
		for (; i > 0 && a > 0 && n[i] === r[a];) --i, --a;
		let c = n[i] ?? e, l = r[a] ?? t, u = o(c).z, d = o(l).z;
		return u === d ? c.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1 : u - d;
	}, l = [...n].sort(c);
	return new Map(l.map((e, t) => [e, t + 1]));
}
var r = [
	"transform",
	"translate",
	"rotate",
	"scale"
], i = (e) => r.includes(e);
function a(e, t) {
	let n = 0, r = 0;
	for (let i = t; i < e.length; i += 1) {
		let t = e.charCodeAt(i);
		if (t === 92) i += 1;
		else if (r) t === r && (r = 0);
		else if (t === 34 || t === 39) r = t;
		else if (t === 40) n += 1;
		else if (t === 41) n = Math.max(0, n - 1);
		else if (t === 59 && n === 0) return i;
	}
	return e.length;
}
function o(e) {
	let t = {
		rest: [],
		transforms: {}
	};
	for (let n = 0;;) {
		let r = a(e, n), o = e.slice(n, r), s = o.indexOf(":"), c = (s < 0 ? "" : o.slice(0, s)).trim().toLowerCase();
		if (i(c) ? t.transforms[c] = o.slice(s + 1).trim() : o.trim() && t.rest.push(o.trim()), r >= e.length) return t;
		n = r + 1;
	}
}
var s = (e) => e >= 9 && e <= 13 || e === 32 || e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
function c(e, t, n, r) {
	if (n - t !== r.length) return !1;
	for (let n = 0; n < r.length; n += 1) {
		let i = e.charCodeAt(t + n);
		if ((i >= 65 && i <= 90 ? i + 32 : i) !== r.charCodeAt(n)) return !1;
	}
	return !0;
}
function l(e, t, n) {
	let r = e.indexOf("/*", t);
	if (r >= 0 && r + 2 <= n) return !0;
	for (let r = e.indexOf("(", t + 3); r >= 0 && r < n;) {
		if (c(e, r - 3, r, "var")) return !0;
		r = e.indexOf("(", r + 1);
	}
	return !1;
}
var u = [
	"none",
	"initial",
	"inherit",
	"unset",
	"revert",
	"revert-layer"
];
function d(e, t, n) {
	for (; t < n && s(e.charCodeAt(t));) t += 1;
	for (; n > t && s(e.charCodeAt(n - 1));) --n;
	if (n - t >= 9 && c(e, n - 9, n, "important")) {
		let r = n - 9;
		for (; r > t && s(e.charCodeAt(r - 1));) --r;
		if (r > t && e.charCodeAt(r - 1) === 33) for (n = r - 1; n > t && s(e.charCodeAt(n - 1));) --n;
	}
	if (t === n) return !1;
	for (let r of u) if (c(e, t, n, r)) return !1;
	return !l(e, t, n);
}
function f(e, t, n) {
	let i = e.indexOf(":", t);
	if (i < 0 || i >= n) return -1;
	for (; t < i && s(e.charCodeAt(t));) t += 1;
	for (; i > t && s(e.charCodeAt(i - 1));) --i;
	for (let n = 0; n < r.length; n += 1) if (c(e, t, i, r[n])) return n;
	return -1;
}
function p(e, t, n, r, i, a) {
	for (; t < n && s(e.charCodeAt(t));) t += 1;
	for (; n > t && s(e.charCodeAt(n - 1));) --n;
	for (; i < a && s(r.charCodeAt(i));) i += 1;
	for (; a > i && s(r.charCodeAt(a - 1));) --a;
	if (n - t !== a - i) return !1;
	for (let a = 0; t + a < n; a += 1) if (e.charCodeAt(t + a) !== r.charCodeAt(i + a)) return !1;
	return !0;
}
function m(e, t) {
	let n = Math.min(e.length, t.length), r = 0;
	for (; r < n && e.charCodeAt(r) === t.charCodeAt(r);) r += 1;
	let i = 0;
	for (; i < n - r && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i);) i += 1;
	let o = -1, s = -1, c = 0, l = 0, u = -1;
	for (let t = 0;;) {
		let n = a(e, t), i = f(e, t, n);
		if (i >= 0 && (c & 1 << i && (l |= 1 << i), c |= 1 << i), o < 0 && n >= r && (o = t, s = n, u = i), n >= e.length) break;
		t = n + 1;
	}
	let m = e.length - i;
	if (s < m) return;
	let h = a(t, o);
	if (h - (t.length - i) !== s - m) return;
	let g = f(t, o, h);
	if (u < 0 && g < 0) return p(e, o, s, t, o, h);
	if (u !== g || l & 1 << u) return;
	let _ = e.indexOf(":", o) + 1, v = t.indexOf(":", o) + 1;
	return p(e, _, s, t, v, h) || d(e, _, s) && d(t, v, h);
}
function h(e, t) {
	if (e === t) return !0;
	if (e !== null && t !== null) {
		let n = m(e, t);
		if (n !== void 0) return n;
	}
	let n = o(e ?? ""), i = o(t ?? "");
	if (n.rest.length !== i.rest.length) return !1;
	for (let e = 0; e < n.rest.length; e += 1) if (n.rest[e] !== i.rest[e]) return !1;
	for (let e of r) {
		let t = n.transforms[e], r = i.transforms[e];
		if (t !== r && !(t !== void 0 && r !== void 0 && d(t, 0, t.length) && d(r, 0, r.length))) return !1;
	}
	return !0;
}
//#endregion
//#region vendor/moerat/src/core/color.ts
var g = [
	0,
	0,
	0,
	0
], _ = /* @__PURE__ */ new Map(), v = 4096, y = /^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i, b = /^#([\da-f]{3,8})$/i, x = /^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i, S = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e, C = (e) => e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e) / 255, w = (e) => e === void 0 ? 1 : e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e);
function T(e) {
	if (e.length !== 3 && e.length !== 4 && e.length !== 6 && e.length !== 8) return null;
	let t = e.length <= 4 ? [...e].map((e) => e + e).join("") : e, n = (e) => Number.parseInt(t.slice(e * 2, e * 2 + 2), 16) / 255;
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) : 1
	];
}
function E(e) {
	return e.every(Number.isFinite) ? [
		S(e[0]),
		S(e[1]),
		S(e[2]),
		S(e[3])
	] : null;
}
function D(e) {
	if (e === "transparent" || e === "rgba(0, 0, 0, 0)") return g;
	let t = y.exec(e);
	if (t) return E([
		C(t[1] ?? ""),
		C(t[2] ?? ""),
		C(t[3] ?? ""),
		w(t[4])
	]);
	let n = b.exec(e);
	if (n) return T(n[1] ?? "");
	let r = x.exec(e);
	if (r) return E([
		w(r[1]),
		w(r[2]),
		w(r[3]),
		w(r[4])
	]);
}
var O;
function k() {
	if (O !== void 0) return O;
	if (typeof OffscreenCanvas < "u") O = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 });
	else if (typeof document < "u") {
		let e = document.createElement("canvas");
		e.width = 1, e.height = 1, O = e.getContext("2d", { willReadFrequently: !0 });
	} else O = null;
	return O;
}
function A(e) {
	let t = k();
	if (!t) return null;
	t.fillStyle = "#000", t.fillStyle = e;
	let n = t.fillStyle;
	if (t.fillStyle = "#fff", t.fillStyle = e, t.fillStyle !== n) return null;
	let r = typeof n == "string" ? D(n) : void 0;
	if (r !== void 0) return r;
	t.clearRect(0, 0, 1, 1), t.fillRect(0, 0, 1, 1);
	let [i = 0, a = 0, o = 0, s = 0] = t.getImageData(0, 0, 1, 1).data;
	return s === 0 ? g : [
		i / 255,
		a / 255,
		o / 255,
		s / 255
	];
}
function j(e) {
	let t = e.trim(), n = _.get(t);
	if (n !== void 0) return n;
	let r = D(t), i = r === void 0 ? A(t) : r;
	return _.size >= v && _.clear(), _.set(t, i), i;
}
function M(e) {
	let t = (e) => Math.round(S(e) * 255);
	return `rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${S(e[3])})`;
}
function N(e, t, n) {
	if (!e.includes("var(")) return e;
	let r = n ?? getComputedStyle(t), i = "", a = 0;
	for (; a < e.length;) {
		let n = e.indexOf("var(", a);
		if (n < 0) {
			i += e.slice(a);
			break;
		}
		i += e.slice(a, n);
		let o = 0, s = n + 3;
		for (; s < e.length; s += 1) if (e[s] === "(") o += 1;
		else if (e[s] === ")" && --o === 0) break;
		let c = e.slice(n + 4, s), l = c.indexOf(","), u = (l < 0 ? c : c.slice(0, l)).trim(), d = r.getPropertyValue(u).trim();
		i += d || (l < 0 ? "" : N(c.slice(l + 1).trim(), t, r)), a = s + 1;
	}
	return i;
}
function P(e, t, n) {
	return j(N(e, t, n));
}
//#endregion
//#region vendor/moerat/src/scene/segment-density.ts
function F(e, t) {
	return !Number.isFinite(t) || t <= 1.01 ? e : Math.max(e, Math.min(9, Math.ceil(e * t - .01)));
}
function I(e, t, n, r) {
	let i = 8192 / Math.max(1, n, r), a = Math.sqrt(4194304 / Math.max(1, n * r));
	return Math.min(e, i, Math.max(t, Math.floor(a)));
}
//#endregion
export { j as a, h as c, M as i, F as n, P as o, g as r, n as s, I as t };
