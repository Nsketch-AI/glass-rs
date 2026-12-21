//#region vendor/moerat/src/core/color.ts
var e = [
	0,
	0,
	0,
	0
], t = /* @__PURE__ */ new Map(), n = 4096, r = /^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i, i = /^#([\da-f]{3,8})$/i, a = /^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i, o = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e, s = (e) => e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e) / 255, c = (e) => e === void 0 ? 1 : e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e);
function l(e) {
	if (e.length !== 3 && e.length !== 4 && e.length !== 6 && e.length !== 8) return null;
	let t = e.length <= 4 ? [...e].map((e) => e + e).join("") : e, n = (e) => Number.parseInt(t.slice(e * 2, e * 2 + 2), 16) / 255;
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) : 1
	];
}
function u(e) {
	return e.every(Number.isFinite) ? [
		o(e[0]),
		o(e[1]),
		o(e[2]),
		o(e[3])
	] : null;
}
function d(t) {
	if (t === "transparent" || t === "rgba(0, 0, 0, 0)") return e;
	let n = r.exec(t);
	if (n) return u([
		s(n[1] ?? ""),
		s(n[2] ?? ""),
		s(n[3] ?? ""),
		c(n[4])
	]);
	let o = i.exec(t);
	if (o) return l(o[1] ?? "");
	let d = a.exec(t);
	if (d) return u([
		c(d[1]),
		c(d[2]),
		c(d[3]),
		c(d[4])
	]);
}
var f;
function p() {
	if (f !== void 0) return f;
	if (typeof OffscreenCanvas < "u") f = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 });
	else if (typeof document < "u") {
		let e = document.createElement("canvas");
		e.width = 1, e.height = 1, f = e.getContext("2d", { willReadFrequently: !0 });
	} else f = null;
	return f;
}
function m(t) {
	let n = p();
	if (!n) return null;
	n.fillStyle = "#000", n.fillStyle = t;
	let r = n.fillStyle;
	if (n.fillStyle = "#fff", n.fillStyle = t, n.fillStyle !== r) return null;
	let i = typeof r == "string" ? d(r) : void 0;
	if (i !== void 0) return i;
	n.clearRect(0, 0, 1, 1), n.fillRect(0, 0, 1, 1);
	let [a = 0, o = 0, s = 0, c = 0] = n.getImageData(0, 0, 1, 1).data;
	return c === 0 ? e : [
		a / 255,
		o / 255,
		s / 255,
		c / 255
	];
}
function h(e) {
	let r = e.trim(), i = t.get(r);
	if (i !== void 0) return i;
	let a = d(r), o = a === void 0 ? m(r) : a;
	return t.size >= n && t.clear(), t.set(r, o), o;
}
function g(e) {
	let t = (e) => Math.round(o(e) * 255);
	return `rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${o(e[3])})`;
}
function _(e, t, n) {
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
		i += d || (l < 0 ? "" : _(c.slice(l + 1).trim(), t, r)), a = s + 1;
	}
	return i;
}
function v(e, t, n) {
	return h(_(e, t, n));
}
//#endregion
//#region vendor/moerat/src/scene/segment-density.ts
function y(e, t) {
	return !Number.isFinite(t) || t <= 1.01 ? e : Math.max(e, Math.min(9, Math.ceil(e * t - .01)));
}
function b(e, t, n, r) {
	let i = 8192 / Math.max(1, n, r), a = Math.sqrt(4194304 / Math.max(1, n * r));
	return Math.min(e, i, Math.max(t, Math.floor(a)));
}
//#endregion
export { h as a, g as i, y as n, v as o, e as r, b as t };
