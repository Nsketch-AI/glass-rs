import { n as e } from "./stacking-CzR2aiTz.js";
import { a as t, i as n, n as r, r as i } from "./segment-density-BzVzsIKi.js";
import { n as a } from "./detect-D6BpKY_x.js";
//#region vendor/moerat/src/frame-source.ts
var o = (e) => "displayWidth" in e ? e.displayWidth : e.width, s = (e) => "displayHeight" in e ? e.displayHeight : e.height, c;
function l(e, t) {
	if (c === !1 || typeof VideoFrame > "u") return null;
	let { videoWidth: n, videoHeight: r } = e;
	if (n > 2048 || r > 2048 || n * r > 4 * t.width * t.height) return null;
	let i;
	try {
		i = new VideoFrame(e);
	} catch {
		return null;
	}
	if (i.displayWidth !== n || i.displayHeight !== r || "rotation" in i && i.rotation || "flip" in i && i.flip || i.format?.includes("A")) return i.close(), null;
	if (c === void 0) try {
		let e = structuredClone(i, { transfer: [i] });
		return c = !0, e;
	} catch {
		return c = !1, i.close(), null;
	}
	return i;
}
//#endregion
//#region vendor/moerat/src/capture/snapshot.ts
var u = /* @__PURE__ */ new WeakSet();
function d(e) {
	let t = e.transferToImageBitmap();
	return u.add(t), t;
}
function f(e) {
	return u.has(e);
}
//#endregion
//#region vendor/moerat/src/capture/bitmaps.ts
var p = 8 * 1024 * 1024, m = 512, h = class {
	onReady;
	byKey = /* @__PURE__ */ new Map();
	idle = /* @__PURE__ */ new Set();
	idleDrawn = /* @__PURE__ */ new Set();
	drawn = /* @__PURE__ */ new WeakSet();
	idlePixels = 0;
	nextId = 1;
	live = /* @__PURE__ */ new WeakSet();
	uploads = /* @__PURE__ */ new Map();
	releases = [];
	sent = /* @__PURE__ */ new Set();
	disposed = !1;
	producing = 0;
	constructor(e) {
		this.onReady = e;
	}
	get(e) {
		let t = this.byKey.get(e);
		return t && this.wake(t), t;
	}
	wake(e) {
		(this.idle.delete(e) || this.idleDrawn.delete(e)) && (this.idlePixels -= e.width * e.height);
	}
	create(e, t, n) {
		let r = {
			key: e,
			keep: n,
			bitmap: this.nextId++,
			state: "pending",
			width: 0,
			height: 0,
			refs: 0,
			waiting: /* @__PURE__ */ new Set(),
			owned: t,
			meta: null,
			generation: 0
		};
		return t || this.byKey.set(e, r), r;
	}
	putSync(e, t) {
		let n = this.create(e, !1, !0);
		return this.drawn.add(n), this.ready(n, t), n;
	}
	putAsync(e, t) {
		let n = this.create(e, !1, !0);
		return this.producing += 1, t().then((t) => {
			if (--this.producing, !t) return this.fail(n);
			if (this.disposed || this.byKey.get(e) !== n) {
				t.close();
				return;
			}
			this.ready(n, t), this.onReady(n);
		}, () => {
			--this.producing, this.fail(n);
		}), n;
	}
	get busy() {
		return this.producing > 0;
	}
	owned(e) {
		return this.create(e, !0, !1);
	}
	replace(e, t) {
		if (this.disposed) {
			t.close();
			return;
		}
		this.live.add(t);
		let n = e.state === "ready", r = e.width !== o(t) || e.height !== s(t);
		this.ready(e, t), r && n && (e.generation += 1), (!n || r) && this.onReady(e);
	}
	ready(e, t) {
		e.state = "ready", e.width = o(t), e.height = s(t);
		let n = this.uploads.get(e.bitmap);
		n && n !== t && n.close(), this.uploads.set(e.bitmap, t);
	}
	fail(e) {
		e.state = "failed", e.waiting.clear();
	}
	acquire(e) {
		e.refs += 1, e.refs === 1 && this.wake(e);
	}
	release(e) {
		if (--e.refs, !(e.refs > 0 || e.owned)) {
			if (e.refs = 0, e.state === "failed") {
				this.byKey.delete(e.key);
				return;
			}
			if (!e.keep) {
				this.free(e);
				return;
			}
			(this.drawn.has(e) ? this.idleDrawn : this.idle).add(e), this.idlePixels += e.width * e.height, this.trim(p, m);
		}
	}
	trim(e, t) {
		for (let n of [this.idleDrawn, this.idle]) for (let r of n) {
			if (this.idlePixels <= e && this.idle.size + this.idleDrawn.size <= t) return;
			n.delete(r), this.idlePixels -= r.width * r.height, this.free(r);
		}
	}
	drop(e) {
		this.free(e);
	}
	free(e) {
		this.byKey.get(e.key) === e && this.byKey.delete(e.key), e.waiting.clear();
		let t = this.uploads.get(e.bitmap);
		t && (t.close(), this.uploads.delete(e.bitmap)), this.sent.delete(e.bitmap) && this.releases.push(e.bitmap), e.state = "failed";
	}
	hasPending() {
		return this.uploads.size > 0 || this.releases.length > 0;
	}
	take() {
		let e = [], t = [];
		for (let [n, r] of this.uploads) e.push({
			id: n,
			image: r,
			live: this.live.has(r),
			snapshot: "width" in r && f(r)
		}), t.push(r), this.sent.add(n);
		this.uploads = /* @__PURE__ */ new Map();
		let n = this.releases;
		return this.releases = [], {
			bitmaps: e,
			transfer: t,
			releases: n
		};
	}
	dispose() {
		this.disposed = !0;
		for (let e of this.uploads.values()) e.close();
		this.uploads.clear(), this.byKey.clear(), this.idle.clear(), this.idleDrawn.clear();
	}
}, g = [
	0,
	0,
	0,
	0
], _ = (e) => {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) ? t : 0;
};
function v(e, t) {
	let n = [], r = 0, i = "", a = 0;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o];
		if (i) {
			s === i && (i = "");
			continue;
		}
		if (s === "\"" || s === "'") i = s;
		else if (s === "(") r += 1;
		else if (s === ")") --r;
		else if (r === 0 && (t === " " ? s === " " || s === "\n" || s === "	" : s === t)) {
			let t = e.slice(a, o).trim();
			t && n.push(t), a = o + 1;
		}
	}
	let o = e.slice(a).trim();
	return o && n.push(o), n;
}
function y(e, t) {
	let n = /^(-?[\d.]+(?:e-?\d+)?)(px|%)?$/i.exec(e);
	if (!n) return null;
	let r = Number.parseFloat(n[1] ?? "");
	return Number.isFinite(r) ? n[2] === "%" ? r / 100 * t : r : null;
}
function b(e, t, n) {
	if (e === "0px" || e === "") return [0, 0];
	let [r = "0", i = r] = e.split(" ");
	return [Math.max(0, y(r, t) ?? _(r)), Math.max(0, y(i, n) ?? _(i))];
}
function x(e, t, n, r) {
	let i = e.borderTopLeftRadius, a = e.borderTopRightRadius, o = e.borderBottomRightRadius, s = e.borderBottomLeftRadius;
	if (i === "0px" && a === "0px" && o === "0px" && s === "0px") return g;
	let c = b(i, t, n), l = b(a, t, n), u = b(o, t, n), d = b(s, t, n), f = 1, p = (e, t) => {
		e > t && e > 0 && (f = Math.min(f, t / e));
	};
	p(c[0] + l[0], t), p(d[0] + u[0], t), p(c[1] + d[1], n), p(l[1] + u[1], n);
	let m = (e) => Math.min(e[0], e[1]) * f * r;
	return [
		m(c),
		m(l),
		m(u),
		m(d)
	];
}
function S(e, t, n, r, i) {
	return [
		Math.max(0, e[0] - Math.max(t, i)),
		Math.max(0, e[1] - Math.max(t, n)),
		Math.max(0, e[2] - Math.max(r, n)),
		Math.max(0, e[3] - Math.max(r, i))
	];
}
function C(e, t, n, r, i) {
	return {
		x: e.x + i,
		y: e.y + t,
		width: Math.max(0, e.width - i - n),
		height: Math.max(0, e.height - t - r)
	};
}
var w = (e) => /^-?[\d.]+(?:e-?\d+)?(px)?$/i.test(e);
function T(e, n) {
	if (e === "none" || e === "") return [];
	let r = [];
	for (let i of v(e, ",")) {
		let e = v(i, " ");
		if (e.includes("inset")) continue;
		let a = [], o = "";
		for (let t of e) w(t) ? a.push(_(t) * n) : o = o ? `${o} ${t}` : t;
		let s = t(o || "currentcolor");
		!s || s[3] <= 0 || a.length < 2 || r.push({
			x: a[0] ?? 0,
			y: a[1] ?? 0,
			blur: Math.max(0, a[2] ?? 0),
			spread: a[3] ?? 0,
			color: s
		});
	}
	return r;
}
function E(e) {
	if (e === "none" || e === "") return [];
	let n = [];
	for (let r of v(e, ",")) {
		let e = [], i = "";
		for (let t of v(r, " ")) w(t) ? e.push(_(t)) : i = i ? `${i} ${t}` : t;
		let a = t(i || "currentcolor");
		!a || a[3] <= 0 || n.push([
			e[0] ?? 0,
			e[1] ?? 0,
			Math.max(0, e[2] ?? 0),
			i
		]);
	}
	return n.slice(0, 4);
}
var D = /^matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),/, O = /^matrix3d\(([^,]+),\s*([^,]+),\s*([^,]+),\s*[^,]+,\s*([^,]+),\s*([^,]+),/;
function k(e, t, n) {
	let r = 1;
	if (e !== "none") {
		let t = D.exec(e);
		if (t) r = Math.hypot(Number(t[1]), Number(t[2])) || 1;
		else {
			let t = O.exec(e);
			t && (r = Math.hypot(Number(t[1]), Number(t[2])) || 1);
		}
	}
	if (t !== "none" && t !== "") {
		let e = Number.parseFloat(t);
		Number.isFinite(e) && e > 0 && (r *= t.trim().split(/\s+/)[0]?.endsWith("%") ? e / 100 : e);
	}
	if (n && n !== "1" && n !== "normal") {
		let e = Number.parseFloat(n);
		Number.isFinite(e) && e > 0 && (r *= n.endsWith("%") ? e / 100 : e);
	}
	return r;
}
var A = (e, t, n = .01) => Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n && Math.abs(e.width - t.width) < n && Math.abs(e.height - t.height) < n, j = (e, t) => e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height, M = (e, t) => t.x >= e.x && t.y >= e.y && t.x + t.width <= e.x + e.width && t.y + t.height <= e.y + e.height, N = (e, t, n) => ({
	x: e.x - t,
	y: e.y - n,
	width: e.width + t * 2,
	height: e.height + n * 2
}), ee = (e, t, n) => ({
	x: e.x + t,
	y: e.y + n,
	width: e.width,
	height: e.height
}), P = new Float32Array(24), F = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], te = class {
	scrollers = /* @__PURE__ */ new Map();
	scrollerOf = /* @__PURE__ */ new WeakMap();
	clips = /* @__PURE__ */ new Map();
	clipOf = /* @__PURE__ */ new WeakMap();
	nextScroller = 2;
	nextClip = 1;
	changedScrollers = /* @__PURE__ */ new Set();
	changedClips = /* @__PURE__ */ new Set();
	chains = /* @__PURE__ */ new Map();
	constructor() {
		this.scrollers.set(0, this.state(0, null, -1, 1)), this.scrollers.set(1, this.state(1, null, 0, 1)), this.changedScrollers.add(1);
	}
	state(e, t, n, r) {
		let i = t ? {
			x: t.scrollLeft,
			y: t.scrollTop
		} : e === 0 ? {
			x: scrollX,
			y: scrollY
		} : {
			x: 0,
			y: 0
		};
		return {
			id: e,
			el: t,
			parent: n,
			owner: 0,
			baseX: i.x,
			baseY: i.y,
			zoom: r,
			cull: null,
			clip: 0,
			sticky: /* @__PURE__ */ new Set(),
			stuckAt: null,
			moved: !1
		};
	}
	begin() {
		this.chains.clear();
	}
	own(e) {
		let t = this.scrollers.get(e);
		if (!t) return {
			x: 0,
			y: 0
		};
		if (e === 0) return {
			x: scrollX - t.baseX,
			y: scrollY - t.baseY
		};
		if (e === 1) {
			let e = this.own(0);
			return {
				x: -e.x,
				y: -e.y
			};
		}
		let n = t.el;
		return n ? {
			x: (n.scrollLeft - t.baseX) * t.zoom,
			y: (n.scrollTop - t.baseY) * t.zoom
		} : {
			x: 0,
			y: 0
		};
	}
	chain(e) {
		let t = this.chains.get(e);
		if (t) return t;
		let n = 0, r = 0, i = 0;
		for (let t = e; t >= 0 && i < 64; i += 1) {
			let e = this.own(t);
			n += e.x, r += e.y, t = this.scrollers.get(t)?.parent ?? -1;
		}
		let a = {
			x: n,
			y: r
		};
		return this.chains.set(e, a), a;
	}
	normalise(e, t) {
		let n = this.chain(t);
		return {
			x: e.left + n.x,
			y: e.top + n.y,
			width: e.width,
			height: e.height
		};
	}
	scrollerFor(e) {
		let t = this.scrollerOf.get(e);
		return t === void 0 ? void 0 : this.scrollers.get(t);
	}
	ensureScroller(e, t, n, r, i = 0) {
		let a = this.scrollerOf.get(e), o = a === void 0 ? void 0 : this.scrollers.get(a);
		return o ? o.parent !== t && (o.parent = t, this.changedScrollers.add(o.id), this.chains.clear()) : (o = this.state(this.nextScroller++, e, t, n), this.scrollers.set(o.id, o), this.scrollerOf.set(e, o.id), this.changedScrollers.add(o.id)), i !== o.owner && (o.owner = i, this.changedScrollers.add(o.id)), o.zoom = n, o.clip = r, o;
	}
	ensureClip(e, t, n, r, i) {
		let a = this.clipOf.get(e), o = a === void 0 ? void 0 : this.clips.get(a);
		if (o) return (o.parent !== t || o.scroller !== n || !A(o.rect, r) || !F(o.radii, i)) && (o.parent = t, o.scroller = n, o.rect = r, o.radii = i, this.changedClips.add(o.id)), o.id;
		let s = this.nextClip++;
		return this.clips.set(s, {
			id: s,
			el: e,
			parent: t,
			scroller: n,
			rect: r,
			radii: i
		}), this.clipOf.set(e, s), this.changedClips.add(s), s;
	}
	clipRect(e) {
		return this.clips.get(e)?.rect ?? null;
	}
	clipScroller(e) {
		return this.clips.get(e)?.scroller ?? 0;
	}
	shiftClip(e, t, n) {
		let r = this.clips.get(e);
		r && (r.rect = {
			x: r.rect.x + t,
			y: r.rect.y + n,
			width: r.rect.width,
			height: r.rect.height
		}, this.changedClips.add(e));
	}
	deltas() {
		let e = new Float32Array(this.scrollers.size * 3);
		return this.fillDeltas(e), e;
	}
	movedFrom(e) {
		if (e.length !== this.scrollers.size * 3) return !0;
		P.length < e.length && (P = new Float32Array(e.length)), this.fillDeltas(P);
		for (let t = 0; t < e.length; t += 1) if (P[t] !== e[t]) return !0;
		return !1;
	}
	fillDeltas(e) {
		let t = scrollX, n = scrollY, r = this.scrollers.get(0), i = 0;
		for (let a of this.scrollers.values()) {
			let o, s;
			a.id === 0 ? (o = t - a.baseX, s = n - a.baseY) : a.id === 1 ? (o = r ? r.baseX - t : 0, s = r ? r.baseY - n : 0) : a.el ? (o = (a.el.scrollLeft - a.baseX) * a.zoom, s = (a.el.scrollTop - a.baseY) * a.zoom) : (o = 0, s = 0), e[i] = a.id, e[i + 1] = o, e[i + 2] = s, i += 3;
		}
	}
	prune() {
		for (let [e, t] of this.scrollers) t.el && !t.el.isConnected && (this.scrollers.delete(e), this.scrollerOf.delete(t.el));
		for (let [e, t] of this.clips) t.el.isConnected || (this.clips.delete(e), this.clipOf.delete(t.el), this.changedClips.delete(e));
	}
	hasChanges() {
		return this.changedScrollers.size > 0 || this.changedClips.size > 0;
	}
	take(e) {
		let t = [], n = [], r = e ? this.scrollers.keys() : this.changedScrollers.values();
		for (let e of r) {
			let n = this.scrollers.get(e);
			n && e !== 0 && t.push({
				id: e,
				parent: n.parent,
				owner: n.owner
			});
		}
		let i = e ? this.clips.keys() : this.changedClips.values();
		for (let e of i) {
			let t = this.clips.get(e);
			t && n.push({
				id: e,
				parent: t.parent,
				scroller: t.scroller,
				rect: t.rect,
				radii: t.radii
			});
		}
		return this.changedScrollers.clear(), this.changedClips.clear(), {
			scrollers: t,
			clips: n
		};
	}
};
//#endregion
//#region vendor/moerat/src/capture/order.ts
function I(e) {
	let t = [], n = [];
	L(e, t, n);
	for (let e = 0; e < n.length; e += 1) {
		let r = n[e];
		r && L(r, t, n);
	}
	return t;
}
function L(e, t, n) {
	for (let n of e.drafts) t.push(n);
	let r = [], i = [];
	z(e, i, r, n), r.length > 1 && r.sort((e, t) => e.z - t.z);
	let a = 0;
	for (; a < r.length && (r[a]?.z ?? 0) < 0; a += 1) R(r[a], t, n);
	for (let e of i) t.push(e);
	for (; a < r.length; a += 1) R(r[a], t, n);
}
function R(e, t, n) {
	if (e.context) {
		L(e, t, n);
		return;
	}
	for (let n of e.drafts) t.push(n);
	z(e, t, null, n);
}
function z(e, t, n, r) {
	for (let i of e.children) {
		if (i.kind === "text") {
			for (let e of i.drafts) t.push(e);
			continue;
		}
		if (i.state === "drawn") {
			if (i.top) {
				r.push(i);
				continue;
			}
			if (i.layered) {
				n && (n.push(i), i.context || B(i, n));
				continue;
			}
			for (let e of i.drafts) t.push(e);
			z(i, t, n, r);
		}
	}
}
function B(e, t) {
	for (let n of e.children) n.kind === "text" || n.state !== "drawn" || n.top || (n.layered ? (t.push(n), n.context || B(n, t)) : B(n, t));
}
var V = 1024, ne = 1e-4, H = 0xe8d4a51000;
function re(e, t) {
	let n = e.length, r = [], i = new Int32Array(n).fill(-1);
	for (let t = 0; t < n; t += 1) {
		let n = e[t]?.order ?? NaN;
		if (!Number.isFinite(n) || Math.abs(n) > H) continue;
		let a = 0, o = r.length;
		for (; a < o;) {
			let t = a + o >> 1;
			(e[r[t] ?? 0]?.order ?? 0) < n ? a = t + 1 : o = t;
		}
		a > 0 && (i[t] = r[a - 1] ?? -1), r[a] = t;
	}
	let a = new Uint8Array(n);
	for (let e = r.length ? r[r.length - 1] ?? -1 : -1; e >= 0; e = i[e] ?? -1) a[e] = 1;
	let o = (e, n) => {
		e.order !== n && (e.order = n, t(e));
	}, s = (t, n, r, i) => {
		let a = n - t;
		if (a <= 0) return !0;
		let s, c;
		if (!Number.isFinite(r) && !Number.isFinite(i)) s = 0, c = V;
		else if (!Number.isFinite(r)) s = i - V * (a + 1), c = V;
		else if (!Number.isFinite(i)) s = r, c = V;
		else if (c = (i - r) / (a + 1), s = r, c < ne) return !1;
		for (let n = 0; n < a; n += 1) {
			let r = e[t + n];
			r && o(r, s + c * (n + 1));
		}
		return !0;
	}, c = !0, l = -1, u = -Infinity;
	for (let t = 0; t < n && c; t += 1) {
		if (!a[t]) continue;
		let n = e[t]?.order ?? 0;
		c = s(l + 1, t, u, n), l = t, u = n;
	}
	if (c &&= s(l + 1, n, u, Infinity), !c) for (let t = 0; t < n; t += 1) {
		let n = e[t];
		n && o(n, (t + 1) * V);
	}
}
//#endregion
//#region vendor/moerat/src/capture/ledger.ts
var ie = class {
	store;
	live = /* @__PURE__ */ new Map();
	sent = /* @__PURE__ */ new Map();
	touched = /* @__PURE__ */ new Map();
	retired = /* @__PURE__ */ new Set();
	released = [];
	structural = !1;
	upserts = /* @__PURE__ */ new Map();
	removes = /* @__PURE__ */ new Set();
	constructor(e) {
		this.store = e;
	}
	adopt(e) {
		let t = this.touched.get(e.key) ?? this.live.get(e.key);
		t && !Number.isFinite(e.order) && (e.order = t.order), this.touched.set(e.key, e), e.kind === "bitmap" && this.store.acquire(e.res), (!t || !Number.isFinite(e.order)) && (this.structural = !0);
	}
	retire(e) {
		this.touched.get(e.key) === e && this.touched.delete(e.key), this.retired.add(e.key), e.kind === "bitmap" && this.released.push(e.res);
	}
	markStructural() {
		this.structural = !0;
	}
	touch(e) {
		this.touched.set(e.key, e);
	}
	get pending() {
		return this.touched.size > 0 || this.retired.size > 0 || this.upserts.size > 0 || this.removes.size > 0;
	}
	commit(e) {
		this.structural && e && re(I(e), (e) => this.touched.set(e.key, e));
		for (let e of this.retired) this.touched.has(e) || !this.live.has(e) || (this.live.delete(e), this.upserts.delete(e), this.sent.delete(e) && this.removes.add(e));
		for (let e of this.touched.values()) this.live.set(e.key, e), this.emit(e);
		for (let e of this.released) this.store.release(e);
		this.touched.clear(), this.retired.clear(), this.released.length = 0, this.structural = !1;
	}
	ready(e) {
		let t = [...e.waiting];
		e.waiting.clear();
		for (let n of t) {
			let t = this.live.get(n);
			t && t.kind === "bitmap" && t.res === e && this.emit(t);
		}
	}
	emit(e) {
		if (!Number.isFinite(e.order)) return;
		if (e.kind === "bitmap" && e.res.state !== "ready") {
			e.res.state === "pending" && e.res.waiting.add(e.key);
			return;
		}
		let t = ae(e), n = this.sent.get(e.key);
		n && oe(n, t) || (this.sent.set(e.key, t), this.upserts.set(e.key, t), this.removes.delete(e.key));
	}
	take() {
		let e = [...this.upserts.values()], t = [...this.removes];
		return this.upserts.clear(), this.removes.clear(), {
			upsert: e,
			remove: t
		};
	}
	clearSent() {
		this.sent.clear(), this.upserts.clear(), this.removes.clear();
	}
};
function ae(e) {
	let t = {
		key: e.key,
		owner: e.owner,
		order: e.order,
		scroller: e.scroller,
		clip: e.clip,
		opacity: e.opacity,
		rect: e.rect,
		radii: e.radii
	};
	return e.kind === "box" ? {
		kind: "box",
		...t,
		fill: e.fill,
		border: e.border,
		borderColor: e.borderColor,
		shadows: e.shadows
	} : {
		kind: "bitmap",
		...t,
		bitmap: e.res.bitmap,
		source: e.source
	};
}
var U = (e, t) => Math.abs(e - t) < .001;
function oe(e, t) {
	return e.kind !== t.kind || e.owner !== t.owner || e.order !== t.order || e.scroller !== t.scroller || e.clip !== t.clip || !U(e.opacity, t.opacity) || !U(e.rect.x, t.rect.x) || !U(e.rect.y, t.rect.y) || !U(e.rect.width, t.rect.width) || !U(e.rect.height, t.rect.height) || e.radii.some((e, n) => !U(e, t.radii[n] ?? 0)) ? !1 : e.kind === "bitmap" && t.kind === "bitmap" ? e.bitmap === t.bitmap && U(e.source.x, t.source.x) && U(e.source.y, t.source.y) && U(e.source.width, t.source.width) && U(e.source.height, t.source.height) : e.kind === "box" && t.kind === "box" ? e.fill.every((e, n) => e === t.fill[n]) && e.borderColor.every((e, n) => e === t.borderColor[n]) && e.border.every((e, n) => U(e, t.border[n] ?? 0)) && e.shadows.length === t.shadows.length && e.shadows.every((e, n) => {
		let r = t.shadows[n];
		return !!r && e.x === r.x && e.y === r.y && e.blur === r.blur && e.spread === r.spread && e.color.every((e, t) => e === r.color[t]);
	}) : !1;
}
//#endregion
//#region vendor/moerat/src/capture/media.ts
var W = /* @__PURE__ */ new Map(), G;
function se(e) {
	if (G ??= new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 }), !G) return !1;
	try {
		return G.clearRect(0, 0, 1, 1), G.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1), G.getImageData(0, 0, 1, 1), !0;
	} catch {
		return G = void 0, !1;
	}
}
var ce = (e) => {
	if (e.startsWith("data:") || e.startsWith("blob:")) return !0;
	try {
		return new URL(e, location.href).origin === location.origin;
	} catch {
		return !1;
	}
}, le = (e) => /^data:image\/svg\+xml[;,]/i.test(e);
function ue(e, t) {
	if (ce(t) && !le(t)) return !0;
	let n = `${e.crossOrigin ?? ""}|${t}`, r = W.get(n);
	if (r !== void 0) return r;
	let i = se(e);
	return W.size > 2048 && W.clear(), W.set(n, i), i;
}
function de(e) {
	if (e.srcObject) return !0;
	let t = e.currentSrc || e.src;
	return t ? ce(t) || e.crossOrigin !== null : !1;
}
var fe = /* @__PURE__ */ new WeakSet();
function pe(e) {
	return !fe.has(e);
}
function me(e, t, n) {
	if (!e) return t / 2;
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	if (r) {
		let e = Number(r[3]) * n;
		return Number(r[1]) / 100 * t + (r[2] === "-" ? -e : e);
	}
	return e.endsWith("%") ? Number.parseFloat(e) / 100 * t : (y(e, t) ?? t / 2) * (e.endsWith("px") ? n : 1);
}
function K(e, t, n, r, i) {
	let a = r.width, o = r.height;
	if (!(a > 0 && o > 0 && n.width > 0 && n.height > 0)) return null;
	let s = n.width, c = n.height, l = Math.min(n.width / a, n.height / o), u = Math.max(n.width / a, n.height / o);
	switch (e) {
		case "contain":
			s = a * l, c = o * l;
			break;
		case "cover":
			s = a * u, c = o * u;
			break;
		case "none":
			s = a * i, c = o * i;
			break;
		case "scale-down": {
			let e = Math.min(l, i);
			s = a * e, c = o * e;
			break;
		}
	}
	let [d = "50%", f = "50%"] = v(t, " "), p = n.x + me(d, n.width - s, i), m = n.y + me(f, n.height - c, i), h = Math.max(n.x, p), g = Math.max(n.y, m), _ = Math.min(n.x + n.width, p + s), y = Math.min(n.y + n.height, m + c);
	if (_ <= h || y <= g) return null;
	let b = a / s, x = o / c;
	return {
		dest: {
			x: h,
			y: g,
			width: _ - h,
			height: y - g
		},
		source: {
			x: (h - p) * b,
			y: (g - m) * x,
			width: (_ - h) * b,
			height: (y - g) * x
		},
		object: {
			width: s,
			height: c
		}
	};
}
var he = 4096;
function q(e, t, n, r) {
	let i = Math.max(1, t.width * n), a = r ? i / e.width : Math.min(1, i / e.width);
	return a = Math.min(a, he / e.width, he / e.height), {
		width: Math.max(1, Math.round(e.width * a)),
		height: Math.max(1, Math.round(e.height * a))
	};
}
var ge = (e) => /\.svgz?(\?|#|$)/i.test(e) || e.startsWith("data:image/svg");
function _e(e, t) {
	let n = ge(e.currentSrc || e.src);
	return e.naturalWidth > 0 && e.naturalHeight > 0 ? {
		width: e.naturalWidth,
		height: e.naturalHeight,
		vector: n
	} : {
		width: Math.max(1, t.width),
		height: Math.max(1, t.height),
		vector: !0
	};
}
async function ve(e, t, n) {
	try {
		let r = await createImageBitmap(e, {
			resizeWidth: t,
			resizeHeight: n,
			resizeQuality: "high",
			premultiplyAlpha: "premultiply"
		});
		if (se(r)) return r;
		if (r.close(), e instanceof HTMLImageElement) throw Error("Unreadable decoded bitmap");
		return e instanceof HTMLCanvasElement && fe.add(e), null;
	} catch {
		try {
			let r = new OffscreenCanvas(t, n), i = r.getContext("2d");
			if (!i) return null;
			i.drawImage(e, 0, 0, t, n);
			let a = d(r);
			return se(a) ? a : (a.close(), null);
		} catch {
			return null;
		}
	}
}
var ye = 512, J = /* @__PURE__ */ new Map();
function be(e, t, n) {
	let r = J.get(e);
	if (!r) {
		if (J.size >= ye) {
			for (let [e, t] of J) if (t.state !== "loading" && (J.delete(e), J.size < ye)) break;
		}
		let t = new Image();
		ce(e) || (t.crossOrigin = "anonymous"), t.decoding = "async";
		let n = {
			image: t,
			state: "loading",
			waiting: /* @__PURE__ */ new Map()
		};
		r = n, J.set(e, n), t.src = e, t.decode().then(() => {
			n.state = ue(t, e) ? "ready" : "failed";
			for (let [e, t] of n.waiting) t(e);
			n.waiting.clear();
		}, () => {
			n.state = "failed", n.waiting.clear();
		});
	}
	return r.state === "ready" ? r.image : (r.state === "loading" && r.waiting.set(t, n), null);
}
//#endregion
//#region vendor/moerat/src/capture/sources.ts
var xe = a() ? 60 : 0, Se = class {
	store;
	onFrame;
	invalidate;
	bindings = /* @__PURE__ */ new Map();
	next = 1;
	constructor(e, t, n) {
		this.store = e, this.onFrame = t, this.invalidate = n;
	}
	resourceOf(e, t) {
		let n = this.bindings.get(e);
		return n ? (t && (n.size = t), n.resource) : null;
	}
	sample(e) {
		for (let t of this.bindings.values()) t.element instanceof HTMLCanvasElement || (t.active = t.size !== null && e(t.element), t.active && t.dirty && this.due(t) && t.grab());
	}
	due({ element: e, takenAt: t }) {
		return performance.now() - t >= xe || e instanceof HTMLVideoElement && (e.paused || e.seeking || e.readyState < 3);
	}
	add(e) {
		let t = this.bindings.get(e);
		if (t) return () => this.remove(e, t);
		let n = this.store.owned(`source|${this.next++}`), r = !1, i = [], a = {
			element: e,
			resource: n,
			size: null,
			busy: !1,
			active: !1,
			dirty: !0,
			takenAt: -Infinity,
			grab: () => c(),
			stop: () => {
				r = !0;
				for (let e of i) e();
			}
		};
		this.bindings.set(e, a);
		let c = () => {
			if (r || a.busy || n.state === "ready" && n.refs === 0) return;
			let t = e instanceof HTMLVideoElement ? e : null, i = t ? {
				width: t.videoWidth,
				height: t.videoHeight
			} : {
				width: e.width,
				height: e.height
			};
			if (!(i.width > 0 && i.height > 0) || (t ? !de(t) || t.readyState < 2 : !pe(e))) return;
			let c = a.size ?? i;
			a.dirty = !1, a.takenAt = performance.now();
			let u = t ? l(t, c) : null;
			if (u) {
				let t = n.state !== "ready" || n.width !== o(u) || n.height !== s(u);
				this.store.replace(n, u), t && this.invalidate(e);
				return;
			}
			a.busy = !0, ve(e, c.width, c.height).then((t) => {
				if (a.busy = !1, !t) return;
				if (r) {
					t.close();
					return;
				}
				let i = n.state === "ready" && (n.width !== o(t) || n.height !== s(t)), c = n.state !== "ready";
				this.store.replace(n, t), (i || c) && this.invalidate(e), this.onFrame();
			}, () => {
				a.busy = !1;
			});
		};
		if (e instanceof HTMLVideoElement) {
			let t = () => {
				a.dirty = !0, a.active && this.due(a) && this.onFrame();
			};
			if (typeof e.requestVideoFrameCallback == "function") {
				let n = 0, a = () => {
					r || (n = e.requestVideoFrameCallback(a), t());
				};
				n = e.requestVideoFrameCallback(a), i.push(() => e.cancelVideoFrameCallback(n));
			} else {
				let n = 0, a = () => {
					n = 0, !(r || e.paused || e.ended) && (t(), n = requestAnimationFrame(a));
				}, o = () => {
					n ||= requestAnimationFrame(a);
				};
				e.addEventListener("play", o), i.push(() => {
					e.removeEventListener("play", o), cancelAnimationFrame(n);
				}), o();
			}
			let o = () => {
				t(), this.invalidate(e);
			}, s = () => n.state === "ready" ? t() : o(), c = () => {
				a.active && a.dirty && this.onFrame();
			};
			e.addEventListener("pause", c), e.addEventListener("waiting", c), e.addEventListener("seeked", s), e.addEventListener("loadeddata", o), i.push(() => {
				e.removeEventListener("pause", c), e.removeEventListener("waiting", c), e.removeEventListener("seeked", s), e.removeEventListener("loadeddata", o);
			});
		} else {
			let t = 0, n = !0, a = () => {
				t = 0, !(r || !n) && (c(), t = requestAnimationFrame(a));
			}, o = typeof IntersectionObserver < "u" ? new IntersectionObserver((e) => {
				n = e.some((e) => e.isIntersecting), n && !t && (t = requestAnimationFrame(a));
			}) : null;
			o?.observe(e), i.push(() => {
				o?.disconnect(), cancelAnimationFrame(t);
			}), t = requestAnimationFrame(a);
		}
		return e instanceof HTMLCanvasElement && c(), this.invalidate(e), () => this.remove(e, a);
	}
	remove(e, t) {
		this.bindings.get(e) === t && (t.stop(), this.bindings.delete(e), this.store.drop(t.resource), this.invalidate(e));
	}
	dispose() {
		for (let e of this.bindings.values()) e.stop();
		this.bindings.clear();
	}
}, Ce = /* @__PURE__ */ "fill.fill-opacity.fill-rule.stroke.stroke-width.stroke-opacity.stroke-linecap.stroke-linejoin.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.opacity.color.stop-color.stop-opacity.flood-color.flood-opacity.clip-rule.paint-order.vector-effect.visibility.font-family.font-size.font-weight.font-style.text-anchor.dominant-baseline.letter-spacing".split("."), Y = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new WeakMap(), Te = null;
function Ee(e) {
	Y.set(e, (Y.get(e) ?? 0) + 1);
}
var De = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/g;
function Oe(e, t, n, r) {
	let i = [
		Y.get(e) ?? 0,
		t.color,
		t.fill,
		t.stroke,
		t.strokeWidth,
		t.opacity,
		Math.round(n * 100),
		Math.round(r * 100)
	].join("|"), a = we.get(e);
	if (a && a.signature === i) return a.markup;
	let o = e.cloneNode(!0), s = [e, ...e.querySelectorAll("*")], c = [o, ...o.querySelectorAll("*")];
	for (let e = 0; e < s.length; e += 1) {
		let n = s[e], r = c[e];
		if (!n || !r || !(r instanceof SVGElement)) continue;
		let i = e === 0 ? t : getComputedStyle(n);
		if (i.display === "none") {
			r.setAttribute("display", "none");
			continue;
		}
		let a = e === 0 ? "" : n.getAttribute("style") ?? "";
		a && !a.trimEnd().endsWith(";") && (a += ";");
		for (let e of Ce) {
			let t = i.getPropertyValue(e);
			t && (a += `${e}:${t};`);
		}
		e > 0 && !n.hasAttribute("transform") && i.transform !== "none" && (a += `transform:${i.transform};transform-origin:${i.transformOrigin};transform-box:${i.transformBox};`), r.setAttribute("style", a);
	}
	o.setAttribute("xmlns", "http://www.w3.org/2000/svg"), o.setAttribute("width", `${n}`), o.setAttribute("height", `${r}`), o.removeAttribute("class");
	let l = /* @__PURE__ */ new Set();
	for (let e of o.querySelectorAll("use")) {
		let t = e.getAttribute("href") ?? e.getAttribute("xlink:href") ?? "";
		t.startsWith("#") && l.add(t.slice(1));
	}
	let u = o.outerHTML;
	for (let e of u.matchAll(De)) e[1] && l.add(e[1]);
	let d = [];
	for (let t of l) {
		if (o.querySelector(`#${CSS.escape(t)}`)) continue;
		let n = e.ownerDocument.getElementById(t);
		n && n !== e && !n.contains(e) && d.push(n.cloneNode(!0));
	}
	if (d.length) {
		let t = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "defs");
		for (let e of d) t.appendChild(e);
		o.insertBefore(t, o.firstChild);
	}
	Te ??= new XMLSerializer();
	let f = Te.serializeToString(o);
	return we.set(e, {
		signature: i,
		markup: f
	}), f;
}
async function ke(e, t, n) {
	let r = new Image();
	r.decoding = "async", r.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
	try {
		await r.decode();
	} catch {
		return null;
	}
	let i = new OffscreenCanvas(t, n), a = i.getContext("2d");
	return a ? (a.drawImage(r, 0, 0, t, n), d(i)) : null;
}
//#endregion
//#region vendor/moerat/src/capture/text.ts
var Ae = {
	"50%": "ultra-condensed",
	"62.5%": "extra-condensed",
	"75%": "condensed",
	"87.5%": "semi-condensed",
	"100%": "normal",
	"112.5%": "semi-expanded",
	"125%": "expanded",
	"150%": "extra-expanded",
	"200%": "ultra-expanded"
};
function je(e, n) {
	let r = e.webkitTextFillColor || e.color, i = t(r);
	if (!i || i[3] <= 0) return null;
	let a = _(e.fontSize);
	if (!(a > 0)) return null;
	let o = e.fontStyle.startsWith("oblique") ? "oblique" : e.fontStyle, s = e.fontVariantCaps || "normal", c = Ae[e.fontStretch] ?? (e.fontStretch.endsWith("%") ? "normal" : e.fontStretch || "normal"), l = e.fontWeight, u = `${o} ${s === "small-caps" ? "small-caps " : ""}${l} ${a}px ${e.fontFamily}`, d = e.letterSpacing === "normal" ? 0 : _(e.letterSpacing), f = e.wordSpacing === "normal" ? 0 : _(e.wordSpacing), p = e.textAlign, m = p === "justify", h = e.whiteSpace, g = e.textTransform, v = e.direction === "rtl" ? "rtl" : "ltr", y = e.fontKerning || "auto", b = E(e.textShadow), x = Number.parseFloat(e.tabSize) || 8, S = n.map((e) => `${e.underline ? "u" : ""}${e.overline ? "o" : ""}${e.lineThrough ? "s" : ""}${e.color}/${e.thickness}/${e.offset}`).join(";");
	return {
		font: u,
		size: a,
		color: r,
		direction: v,
		letterSpacing: d,
		wordSpacing: f,
		justify: m,
		align: p,
		whiteSpace: h,
		transform: g,
		stretch: c,
		caps: s,
		kerning: y,
		shadows: b,
		decorations: n,
		tabSize: x,
		key: [
			u,
			r,
			v,
			d,
			f,
			c,
			s,
			y,
			b.map((e) => e.join(" ")).join(","),
			S
		].join("|")
	};
}
var Me = null, Ne = "";
function Pe() {
	return Me ||= new OffscreenCanvas(1, 1).getContext("2d"), Me;
}
function Fe(e, t) {
	e.font = t.font, e.fontKerning = t.kerning === "none" ? "none" : t.kerning === "normal" ? "normal" : "auto", e.fontStretch = t.stretch, t.caps !== "small-caps" && (e.fontVariantCaps = t.caps), e.letterSpacing = `${t.letterSpacing}px`, e.wordSpacing = `${t.wordSpacing}px`;
}
var Ie = () => {
	let e = Pe();
	return !!e && "letterSpacing" in e && "wordSpacing" in e;
}, Le = null, Re = () => Le ??= Ie(), ze = /* @__PURE__ */ new Map();
function Be(e) {
	let t = ze.get(e.font);
	if (t) return t;
	let n = Pe(), r = {
		ascent: e.size * .8,
		descent: e.size * .2,
		xHeight: e.size * .5
	};
	if (n) {
		n.font = e.font, Ne = "";
		let t = n.measureText("Hxg"), i = n.measureText("x"), a = t.fontBoundingBoxAscent, o = t.fontBoundingBoxDescent;
		r = {
			ascent: Number.isFinite(a) && a > 0 ? a : t.actualBoundingBoxAscent || e.size * .8,
			descent: Number.isFinite(o) && o >= 0 ? o : t.actualBoundingBoxDescent || e.size * .2,
			xHeight: i.actualBoundingBoxAscent || e.size * .5
		};
	}
	return ze.size > 512 && ze.clear(), ze.set(e.font, r), r;
}
function X(e, t) {
	let n = Pe();
	if (!n) return e.length * t.size * .5;
	Ne !== t.key && (Fe(n, t), Ne = t.key);
	let r = n.measureText(e).width;
	return Re() ? r : r + t.letterSpacing * [...e].length;
}
function Ve() {
	ze.clear(), Ne = "";
}
function He(e) {
	let t = [], n = null;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (!(!i || i.width <= 0 || i.height <= 0)) {
			if (n && Math.min(n.bottom, i.bottom) - Math.max(n.top, i.top) > Math.min(n.bottom - n.top, i.height) * .5) {
				n.left = Math.min(n.left, i.left), n.right = Math.max(n.right, i.right), n.top = Math.min(n.top, i.top), n.bottom = Math.max(n.bottom, i.bottom);
				continue;
			}
			n = {
				left: i.left,
				right: i.right,
				top: i.top,
				bottom: i.bottom
			}, t.push(n);
		}
	}
	return t;
}
var Ue = /\s/;
function We(e) {
	return e <= 32 ? e === 32 || e >= 9 && e <= 13 : e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function Ge(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (!We(r) && (t.push(n), r >= 55296 && r <= 56319)) {
			let t = e.charCodeAt(n + 1);
			t >= 56320 && t <= 57343 && (n += 1);
		}
	}
	return t;
}
function Ke(e, t, n, r, i) {
	let a = t.data, o = n.length, s = Array(o + 1).fill(-1);
	if (s[0] = 0, s[o] = a.length, o <= 1) return s;
	let c = i === "pre" ? qe(a, n.length) : null;
	if (c) return c;
	let l = Ge(a), u = l.length, d = /* @__PURE__ */ new Map(), f = (e) => {
		let t = 0, r = o - 1;
		for (; t < r;) {
			let i = t + r + 1 >> 1;
			(n[i]?.top ?? 0) <= e ? t = i : r = i - 1;
		}
		return t;
	}, p = (n) => {
		let r = d.get(n);
		if (r !== void 0) return r;
		let i = l[n] ?? a.length, o = a.codePointAt(i) ?? 0;
		e.setStart(t, i), e.setEnd(t, Math.min(a.length, i + (o > 65535 ? 2 : 1)));
		let s = e.getClientRects(), c = -1;
		for (let e = 0; e < s.length; e += 1) {
			let t = s[e];
			if (t && t.height > 0) {
				c = f((t.top + t.bottom) / 2);
				break;
			}
		}
		return d.set(n, c), c;
	}, m = (e, t, n) => {
		let r = t, i = u;
		if (r >= u) return u;
		let a = Math.min(u - 1, Math.max(r, n));
		if (p(a) >= e) {
			i = a;
			for (let t = 1;; t *= 2) {
				let n = a - t;
				if (n < r) break;
				if (p(n) < e) {
					r = n + 1;
					break;
				}
				i = n, a = n;
			}
		} else {
			r = a + 1;
			for (let t = 1;; t *= 2) {
				let n = a + t;
				if (n >= u) break;
				if (p(n) >= e) {
					i = n;
					break;
				}
				r = n + 1, a = n;
			}
		}
		for (; r < i;) {
			let t = r + i >> 1;
			p(t) >= e ? i = t : r = t + 1;
		}
		return r;
	}, h = u / o, g = /* @__PURE__ */ new Set();
	for (let e of r) e > 0 && g.add(e), e + 1 < o && g.add(e + 1);
	let _ = [...g].sort((e, t) => e - t), v = 0, y = 0;
	for (let e of _) {
		let t = v + Math.round(h * (e - y)), n = m(e, v, t);
		s[e] = n < u ? l[n] ?? a.length : a.length, v = n, y = e;
	}
	return s;
}
function qe(e, t) {
	if (!e.includes("\n")) return null;
	let n = [], r = 0;
	for (let t of e.split("\n")) t.length > 0 && n.push(r), r += t.length + 1;
	return n.length === t ? (n.push(e.length), n) : null;
}
function Je(e, t, n) {
	e.setStart(t, n), e.setEnd(t, n + 1);
	let r = e.getClientRects();
	for (let e = 0; e < r.length; e += 1) if ((r[e]?.width ?? 0) > .5) return !0;
	return !1;
}
var Ye = /[\t\n\r\f ]+/g;
function Xe(e, t, n, r) {
	let i = e, a = t.whiteSpace;
	if (a === "pre" || a === "pre-wrap" || a === "break-spaces" ? (i = i.replace(/\r?\n/g, ""), i.includes("	") && (i = Ze(i, t.tabSize))) : (i = i.replace(Ye, " "), !n && i.startsWith(" ") && (i = i.slice(1))), i = i.replace(/\s+$/u, ""), i.includes("­")) {
		let e = !r && i.endsWith("­");
		i = i.replaceAll("­", "") + (e ? "-" : "");
	}
	return vt(i, t.transform);
}
function Ze(e, t) {
	let n = "", r = 0;
	for (let i of e) if (i === "	") {
		let e = t - r % t;
		n += " ".repeat(e), r += e;
	} else n += i, r += 1;
	return n;
}
function Qe(e, t, n) {
	if (X(e, t) <= n + .5) return e;
	let r = [...e], i = 0, a = r.length;
	for (; i < a;) {
		let e = i + a + 1 >> 1;
		X(`${r.slice(0, e).join("")}…`, t) <= n + .5 ? i = e : a = e - 1;
	}
	return `${r.slice(0, i).join("")}…`;
}
var $e = (e) => {
	for (let t = 0; t < e.length; t += 1) if (!Ue.test(e[t] ?? "")) return !0;
	return !1;
};
function et(e, t) {
	return t * (Math.abs(e - 1) < .01 ? 1 : Math.min(4, Math.max(.125, Math.round(e * 8) / 8)));
}
var tt = (e, t) => {
	let n = e * t;
	return Math.round((n - Math.floor(n)) * 4) / 4;
}, nt = (e) => e.subpixel !== !1 && Math.abs(e.zoom - 1) < .01 ? tt(e.box.x, e.dpr) : 0;
function rt(e) {
	let t = et(e.zoom, e.dpr), n = Math.round(e.box.width / e.zoom * 4), r = Math.round(e.box.height / e.zoom * 4), i = nt(e);
	return `t|${e.text}|${e.style.key}|${t}|${n}x${r}|${i}|${+!!e.fill}`;
}
var Z = null, it = null, Q = null, at = null, ot = 8192;
function st(e) {
	let { style: t, zoom: n } = e, r = et(n, e.dpr), i = e.box.width / n, a = e.box.height / n, o = Be(t), s = a * (o.ascent / (o.ascent + o.descent || 1)), c = 0, l = 0, u = 0, d = 0;
	for (let [e, n, r] of t.shadows) c = Math.max(c, r - e), l = Math.max(l, r + e), u = Math.max(u, r - n), d = Math.max(d, r + n);
	let f = t.size * .35, p = t.size * .3 + u, m = t.size * .4 + d;
	(i + f * 2 + c + l) * r > ot && (r = ot / (i + f * 2 + c + l));
	let h = Math.ceil((f + c) * r), g = Math.ceil(p * r), _ = nt(e), v = Math.max(1, h + Math.ceil(i * r + _) + Math.ceil((f + l) * r)), y = g + Math.round(s * r), b = Math.max(1, y + Math.ceil((a - s + m) * r));
	if (b > ot) return null;
	let x = (h + _) / r;
	return {
		scale: r,
		width: i,
		height: a,
		left: h,
		phase: _,
		baseline: y,
		ascent: s,
		pixelWidth: v,
		pixelHeight: b,
		meta: {
			left: x,
			baseline: y,
			ascent: s,
			scale: r
		}
	};
}
function ct(e, t, n, r, i, a, o) {
	let { style: s } = t, { scale: c, width: l, baseline: u, pixelWidth: d, pixelHeight: f } = n, p = o && s.shadows.length > 0;
	p && (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.beginPath(), e.rect(r, i, d, f), e.clip()), e.setTransform(c, 0, 0, c, r, i), (p || a !== s.key) && (Fe(e, s), e.textBaseline = "alphabetic", e.direction = s.direction, e.textAlign = "start", a = s.key), e.fillStyle = s.color;
	let m = n.meta.left, h = u / c, g = s.direction === "rtl", _ = g ? m + l : m, v = t.text, y = 0;
	if (t.fill && v.includes(" ")) {
		let e = X(v, s), t = v.split(" ").length - 1;
		l - e > .5 && t > 0 && (y = (l - e) / t);
	}
	let b = (t) => {
		if (y > 0 && !Re()) {
			mt(e, v, s, _ + t, h, y, g);
			return;
		}
		if (y > 0 && (e.wordSpacing = `${s.wordSpacing + y}px`), s.letterSpacing !== 0 && !Re() && !g) {
			gt(e, v, s, _ + t, h);
			return;
		}
		e.fillText(v, _ + t, h);
	};
	if (s.shadows.length) {
		for (let t = s.shadows.length - 1; t >= 0; --t) {
			let n = s.shadows[t];
			n && (e.shadowColor = n[3], e.shadowBlur = n[2] * c, e.shadowOffsetX = (n[0] + 4096) * c, e.shadowOffsetY = n[1] * c, b(-4096));
		}
		e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetX = 0, e.shadowOffsetY = 0;
	}
	if (b(0), y > 0 && Re() && (e.wordSpacing = `${s.wordSpacing}px`), s.decorations.length) {
		let t = Be(s);
		for (let n of s.decorations) {
			e.fillStyle = n.color;
			let r = n.thickness > 0 ? n.thickness : Math.max(1 / c, s.size / 14), i = m;
			if (n.underline) {
				let t = h + Math.max(1 / c, s.size * .09) + n.offset;
				e.fillRect(i, ft(t, c), l, pt(r, c));
			}
			n.overline && e.fillRect(i, ft(h - t.ascent, c), l, pt(r, c)), n.lineThrough && e.fillRect(i, ft(h - t.xHeight / 2 - r / 2, c), l, pt(r, c));
		}
	}
	return p ? (e.restore(), "") : a;
}
function lt(e, t) {
	if (typeof OffscreenCanvas > "u") return null;
	let n = t ?? st(e);
	if (!n) return null;
	Z ? (Z.width = n.pixelWidth, Z.height = n.pixelHeight) : (Z = new OffscreenCanvas(n.pixelWidth, n.pixelHeight), it = Z.getContext("2d"));
	let r = it;
	return !Z || !r ? null : (ct(r, e, n, 0, 0, "", !1), {
		image: d(Z),
		meta: n.meta
	});
}
function ut(e, t, n) {
	if (typeof OffscreenCanvas > "u" || !e.length) return null;
	Q ? (Q.width = t, Q.height = n) : (Q = new OffscreenCanvas(t, n), at = Q.getContext("2d"));
	let r = at;
	if (!Q || !r) return null;
	let i = e.length > 1 ? [...e].sort(dt) : e, a = "";
	for (let e = 0; e < i.length; e += 1) {
		let t = i[e];
		a = ct(r, t.run, t.layout, t.x, t.y, a, !0);
	}
	return d(Q);
}
function dt(e, t) {
	let n = e.run.style.key, r = t.run.style.key;
	return n < r ? -1 : +(n > r);
}
var ft = (e, t) => Math.round(e * t) / t, pt = (e, t) => Math.max(1, Math.round(e * t)) / t;
function mt(e, t, n, r, i, a, o) {
	let s = t.split(" "), c = X(" ", n) + a, l = r;
	for (let t of s) {
		t && e.fillText(t, l, i);
		let r = X(t, n) + c;
		l += o ? -r : r;
	}
}
var ht = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function gt(e, t, n, r, i) {
	let a = ht ? Array.from(ht.segment(t), (e) => e.segment) : [...t], o = r;
	for (let t of a) e.fillText(t, o, i), o += X(t, n);
}
function _t(e, t, n, r, i) {
	let a = t / r.scale, o = e.x - r.left * t, s = e.y + r.ascent * t - r.baseline * a;
	return Math.abs(t - 1) < .01 && (o = Math.round(o * n) / n, s = Math.round((e.y + r.ascent) * n) / n - r.baseline / r.scale), {
		x: o,
		y: s,
		width: i.width * a,
		height: i.height * a
	};
}
function vt(e, t) {
	switch (t) {
		case "uppercase": return e.toUpperCase();
		case "lowercase": return e.toLowerCase();
		case "capitalize": return e.replace(/(^|[\s\p{P}])(\p{Ll})/gu, (e, t, n) => t + n.toUpperCase());
		default: return e;
	}
}
//#endregion
//#region vendor/moerat/src/capture/paint.ts
var yt = /^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^)]*))\s*\)$/, bt = /^(repeating-)?(linear|radial|conic)-gradient\(/, xt = 4 * 1024 * 1024, St = 384, Ct = (e, t) => e[t] ?? e[t % Math.max(1, e.length)] ?? "", wt = null, Tt = null;
function Et(e, t, n, r, i, a, o, s, c) {
	let l = v(n, ",");
	if (!l.length || !(r > 0 && i > 0)) return null;
	let u = v(t.backgroundSize, ","), f = v(t.backgroundPositionX, ","), p = v(t.backgroundPositionY, ","), m = v(t.backgroundRepeat, ","), h = v(t.backgroundOrigin, ","), g = v(t.backgroundClip, ","), y = [], b = "";
	for (let t = 0; t < l.length; t += 1) {
		let n = l[t] ?? "none", r = Ct(g, t) || "border-box";
		if (n === "none" || r === "text") continue;
		let i = null, a = null, o = yt.exec(n);
		if (o) {
			if (i = (o[1] ?? o[2] ?? o[3] ?? "").replace(/\\(.)/g, "$1").trim(), !i || (a = be(i, e, c), !a)) continue;
			b += `${a.naturalWidth}x${a.naturalHeight};`;
		} else if (!bt.test(n)) continue;
		y.push({
			text: n,
			url: i,
			image: a,
			size: Ct(u, t) || "auto",
			x: Ct(f, t) || "0%",
			y: Ct(p, t) || "0%",
			repeat: Ct(m, t) || "repeat",
			origin: Ct(h, t) || "padding-box",
			clip: r
		});
	}
	if (!y.length) return null;
	let x = r / o, S = i / o, C = a.map((e) => e / o), w = [
		_(t.paddingTop),
		_(t.paddingRight),
		_(t.paddingBottom),
		_(t.paddingLeft)
	], T = s * o;
	if (y.every((e) => !e.url && !e.text.startsWith("repeating-"))) {
		let e = Math.max(x, S);
		e * T > St && (T = St / e);
	}
	x * S * T * T > xt && (T = Math.sqrt(xt / (x * S))), T = Math.min(T, 4096 / x, 4096 / S);
	let E = [
		"bg",
		n,
		b,
		t.backgroundSize,
		t.backgroundPositionX,
		t.backgroundPositionY,
		t.backgroundRepeat,
		t.backgroundOrigin,
		t.backgroundClip,
		Math.round(x * 4),
		Math.round(S * 4),
		C.join(","),
		w.join(","),
		T.toFixed(3)
	].join("|"), D = (e) => {
		if (e === "border-box") return {
			x: 0,
			y: 0,
			width: x,
			height: S
		};
		let t = e === "content-box" ? [
			C[0] + w[0],
			C[1] + w[1],
			C[2] + w[2],
			C[3] + w[3]
		] : C;
		return {
			x: t[3] ?? 0,
			y: t[0] ?? 0,
			width: Math.max(0, x - (t[1] ?? 0) - (t[3] ?? 0)),
			height: Math.max(0, S - (t[0] ?? 0) - (t[2] ?? 0))
		};
	};
	return {
		key: E,
		draw: () => {
			let e = Math.max(1, Math.ceil(x * T)), t = Math.max(1, Math.ceil(S * T));
			wt ? (wt.width = e, wt.height = t) : (wt = new OffscreenCanvas(e, t), Tt = wt.getContext("2d"));
			let n = wt, r = Tt;
			if (!r) return null;
			r.scale(T, T);
			for (let e = y.length - 1; e >= 0; --e) {
				let t = y[e];
				t && kt(r, t, D(t.origin), D(t.clip), T);
			}
			return d(n);
		}
	};
}
function Dt(e, t) {
	let n = e.split(" ");
	if (n.length === 2) {
		let e = y(n[1] ?? "", t) ?? 0;
		return n[0] === "right" || n[0] === "bottom" ? t - e : e;
	}
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	return r ? Number(r[1]) / 100 * t + (r[2] === "-" ? -1 : 1) * Number(r[3]) : y(e, t) ?? 0;
}
function Ot(e, t, n) {
	if (e === "cover" || e === "contain") {
		if (!n) return {
			width: t.width,
			height: t.height
		};
		let r = e === "cover" ? Math.max(t.width / n.width, t.height / n.height) : Math.min(t.width / n.width, t.height / n.height);
		return {
			width: n.width * r,
			height: n.height * r
		};
	}
	let [r = "auto", i = "auto"] = e.split(" "), a = r === "auto" ? null : y(r, t.width), o = i === "auto" ? null : y(i, t.height);
	return n ? a === null && o === null ? {
		width: n.width,
		height: n.height
	} : (a === null && (a = (o ?? 0) * n.width / n.height), o === null && (o = a * n.height / n.width), {
		width: a,
		height: o
	}) : {
		width: a ?? t.width,
		height: o ?? t.height
	};
}
function kt(e, t, n, r, i) {
	if (r.width <= 0 || r.height <= 0) return;
	let a = t.image ? {
		width: t.image.naturalWidth || 1,
		height: t.image.naturalHeight || 1
	} : null, o = Ot(t.size, n, a);
	if (!(o.width > 0 && o.height > 0)) return;
	let s = n.x + Dt(t.x, n.width - o.width), c = n.y + Dt(t.y, n.height - o.height), [l, u] = At(t.repeat);
	if (e.save(), e.beginPath(), e.rect(r.x, r.y, r.width, r.height), e.clip(), !l && !u) {
		t.image ? e.drawImage(t.image, s, c, o.width, o.height) : (e.translate(s, c), qt(e, t.text, o.width, o.height)), e.restore();
		return;
	}
	let d = t.image, f = a?.width ?? 1, p = a?.height ?? 1;
	if (!d) {
		f = Math.max(1, Math.round(o.width * i)), p = Math.max(1, Math.round(o.height * i));
		let n = new OffscreenCanvas(f, p), r = n.getContext("2d");
		if (!r) {
			e.restore();
			return;
		}
		r.scale(f / o.width, p / o.height), qt(r, t.text, o.width, o.height), d = n;
	}
	let m = e.createPattern(d, l && u ? "repeat" : l ? "repeat-x" : "repeat-y");
	m && (m.setTransform(new DOMMatrix().translateSelf(s, c).scaleSelf(o.width / f, o.height / p)), e.fillStyle = m, e.fillRect(r.x, r.y, r.width, r.height)), e.restore();
}
function At(e) {
	switch (e) {
		case "no-repeat": return [!1, !1];
		case "repeat-x": return [!0, !1];
		case "repeat-y": return [!1, !0];
	}
	let [t = "repeat", n = t] = e.split(" ");
	return [t !== "no-repeat", n !== "no-repeat"];
}
var jt = new Set([
	"to",
	"at",
	"from",
	"in",
	"circle",
	"ellipse",
	"closest-side",
	"closest-corner",
	"farthest-side",
	"farthest-corner"
]), Mt = /^-?[\d.]+(?:e-?\d+)?(deg|rad|grad|turn|px|%)?$/i;
function Nt(e) {
	let t = /^(-?[\d.]+(?:e-?\d+)?)(deg|rad|grad|turn)?$/i.exec(e);
	if (!t) return null;
	let n = Number(t[1]);
	switch ((t[2] ?? "deg").toLowerCase()) {
		case "rad": return n;
		case "grad": return n * Math.PI / 200;
		case "turn": return n * Math.PI * 2;
		default: return n * Math.PI / 180;
	}
}
function Pt(e, t) {
	if (e.endsWith("%")) return Number.parseFloat(e) / 100;
	if (e.endsWith("px")) return t > 0 ? Number.parseFloat(e) / t : 0;
	let n = Nt(e);
	if (n !== null && /[a-z]$/i.test(e)) return n / (Math.PI * 2);
	let r = Number.parseFloat(e);
	return Number.isFinite(r) && r === 0 ? 0 : null;
}
function Ft(e, n) {
	let r = [];
	for (let i of e) {
		let e = v(i, " "), a = [];
		for (; e.length > 1 && Mt.test(e[e.length - 1] ?? "");) a.unshift(e.pop() ?? "");
		if (e.length === 1 && Mt.test(e[0] ?? "")) continue;
		let o = t(e.join(" "));
		if (o) {
			a.length || r.push({
				color: o,
				pos: null
			});
			for (let e of a) r.push({
				color: o,
				pos: Pt(e, n)
			});
		}
	}
	return r;
}
function It(e) {
	if (!e.length) return [];
	let t = e[0], n = e[e.length - 1];
	t && t.pos === null && (t.pos = 0), n && n.pos === null && (n.pos = 1);
	let r = -Infinity;
	for (let t of e) t.pos !== null && (t.pos = Math.max(t.pos, r), r = t.pos);
	let i = 0;
	for (let t = 1; t < e.length; t += 1) if (e[t]?.pos !== null) {
		let n = e[i]?.pos ?? 0, r = e[t]?.pos ?? n;
		for (let a = i + 1; a < t; a += 1) {
			let o = e[a];
			o && (o.pos = n + (r - n) * (a - i) / (t - i));
		}
		i = t;
	}
	return e.map((e) => ({
		color: e.color,
		pos: e.pos ?? 0
	}));
}
function Lt(e, t, n) {
	let r = e[0]?.pos ?? 0, i = (e[e.length - 1]?.pos ?? 0) - r;
	if (!(i > 1e-6)) return e;
	let a = Math.floor((t - r) / i), o = Math.ceil((n - r) / i), s = [];
	for (let t = a; t <= o && s.length < 2048; t += 1) for (let n of e) s.push({
		color: n.color,
		pos: n.pos + t * i
	});
	return s;
}
var Rt = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, zt = (e) => e <= .0031308 ? e * 12.92 : 1.055 * Math.max(0, e) ** (1 / 2.4) - .055;
function Bt([e, t, n]) {
	let r = Rt(e), i = Rt(t), a = Rt(n), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}
function Vt([e, t, n]) {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return [
		zt(4.0767416621 * r - 3.3077115913 * i + .2309699292 * a),
		zt(-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a),
		zt(-.0041960863 * r - .7034186147 * i + 1.707614701 * a)
	];
}
function Ht(e, t, n, r) {
	let i = e[3] + (t[3] - e[3]) * n;
	if (i <= 0) return [
		0,
		0,
		0,
		0
	];
	if (r) {
		let r = Bt(e), a = Bt(t), [o, s, c] = Vt([
			0,
			1,
			2
		].map((o) => ((r[o] ?? 0) * e[3] + ((a[o] ?? 0) * t[3] - (r[o] ?? 0) * e[3]) * n) / i));
		return [
			o,
			s,
			c,
			i
		];
	}
	let a = (r) => (e[r] * e[3] + (t[r] * t[3] - e[r] * e[3]) * n) / i;
	return [
		a(0),
		a(1),
		a(2),
		i
	];
}
var Ut = 8, Wt = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3];
function Gt(e, t, r, i, a) {
	let o = i - r || 1, s = (e) => Math.min(1, Math.max(0, (e - r) / o));
	for (let o = 0; o < t.length; o += 1) {
		let c = t[o];
		if (!c) continue;
		e.addColorStop(s(c.pos), n(c.color));
		let l = t[o + 1];
		if (!(!l || l.pos <= c.pos || Wt(c.color, l.color)) && !(c.pos < r && l.pos < r || c.pos > i && l.pos > i)) for (let t = 1; t < Ut; t += 1) {
			let r = t / Ut;
			e.addColorStop(s(c.pos + (l.pos - c.pos) * r), n(Ht(c.color, l.color, r, a)));
		}
	}
}
function Kt(e) {
	let t = e.indexOf("in");
	if (t < 0) return !1;
	let n = e[t + 1] ?? "", r = t + 2;
	return e[r + 1] === "hue" && (r += 2), e.splice(t, r - t), n === "oklab" || n === "oklch";
}
function qt(e, t, n, r) {
	let i = bt.exec(t);
	if (!i) return;
	let a = !!i[1], o = i[2], s = v(t.slice(i[0].length, t.lastIndexOf(")")), ","), c = v(s[0] ?? "", " "), l = jt.has(c[0] ?? "") || Mt.test(c[0] ?? ""), u = l ? c : [], d = l ? s.slice(1) : s, f = Kt(u);
	if (o === "linear") {
		let t = Math.PI;
		if (u[0] === "to") {
			let e = new Set(u.slice(1)), i = e.has("right") ? 1 : e.has("left") ? -1 : 0, a = e.has("bottom") ? 1 : e.has("top") ? -1 : 0;
			t = i && a ? Math.atan2(i * r, -(a * n)) : i > 0 ? Math.PI / 2 : i < 0 ? -Math.PI / 2 : a < 0 ? 0 : Math.PI;
		} else u[0] && (t = Nt(u[0]) ?? Math.PI);
		let i = Math.sin(t), o = Math.cos(t), s = Math.abs(n * i) + Math.abs(r * o), c = It(Ft(d, s));
		if (!c.length) return;
		a && (c = Lt(c, 0, 1));
		let l = c[0]?.pos ?? 0, p = c[c.length - 1]?.pos ?? 1;
		p - l < 1e-6 && (p = l + 1e-6);
		let m = n / 2, h = r / 2, g = (e) => [m + i * s * (e - .5), h - o * s * (e - .5)], [_, v] = g(l), [y, b] = g(p), x = e.createLinearGradient(_, v, y, b);
		Gt(x, c, l, p, f), e.fillStyle = x, e.fillRect(0, 0, n, r);
		return;
	}
	let p = u.indexOf("at"), m = n / 2, h = r / 2;
	if (p >= 0) {
		let [e = "center", t = "center"] = u.slice(p + 1);
		(e === "top" || e === "bottom" || t === "left" || t === "right") && ([e, t] = [t, e]), m = Dt(e, n), h = Dt(t, r);
	}
	let g = p >= 0 ? u.slice(0, p) : u;
	if (o === "conic") {
		let t = g.indexOf("from"), i = t >= 0 ? Nt(g[t + 1] ?? "0") ?? 0 : 0, o = It(Ft(d, 1));
		if (!o.length) return;
		a && (o = Lt(o, 0, 1));
		let s = e.createConicGradient(i - Math.PI / 2, m, h);
		Gt(s, o, 0, 1, f), e.fillStyle = s, e.fillRect(0, 0, n, r);
		return;
	}
	let _ = g.includes("circle") || !g.includes("ellipse") && g.filter((e) => Mt.test(e)).length === 1, b = g.filter((e) => Mt.test(e)), x = g.find((e) => e.startsWith("closest-") || e.startsWith("farthest-")) ?? "farthest-corner", S = [m, n - m].map(Math.abs), C = [h, r - h].map(Math.abs), w = {
		x: Math.min(...S),
		y: Math.min(...C)
	}, T = {
		x: Math.max(...S),
		y: Math.max(...C)
	}, E, D;
	if (b.length) E = y(b[0] ?? "0", n) ?? 0, D = _ ? E : y(b[1] ?? b[0] ?? "0", r) ?? E;
	else {
		let e = x.endsWith("side"), t = x.startsWith("closest") ? w : T;
		_ ? (E = D = e ? Math.min(t.x, t.y) : Math.hypot(t.x, t.y), e && x.startsWith("farthest") && (E = D = Math.max(t.x, t.y))) : e ? (E = t.x, D = t.y) : (E = t.x * Math.SQRT2, D = t.y * Math.SQRT2);
	}
	E = Math.max(E, .001), D = Math.max(D, .001);
	let O = It(Ft(d, E));
	if (!O.length) return;
	for (let e of O) e.pos = Math.max(0, e.pos);
	if (a) {
		let e = Math.max(...[0, n].flatMap((e) => [0, r].map((t) => Math.hypot((e - m) / E, (t - h) / D))));
		O = Lt(O, 0, e);
	}
	let k = O[0]?.pos ?? 0, A = O[O.length - 1]?.pos ?? 1;
	A - k < 1e-6 && (A = k + 1e-6);
	let j = e.createRadialGradient(m, h, k * E, m, h, A * E);
	Gt(j, O, k, A, f);
	let M = D / E;
	e.save(), e.translate(0, h), e.scale(1, M), e.translate(0, -h), e.fillStyle = j, e.fillRect(0, h - h / M, n, r / M), e.restore();
}
//#endregion
//#region vendor/moerat/src/capture/walk.ts
var Jt = new Set([
	"SCRIPT",
	"STYLE",
	"LINK",
	"META",
	"TITLE",
	"HEAD",
	"BASE",
	"NOSCRIPT",
	"TEMPLATE",
	"SOURCE",
	"TRACK",
	"PARAM",
	"AREA",
	"MAP",
	"DATALIST",
	"BR",
	"WBR",
	"AUDIO",
	"OPTION",
	"OPTGROUP"
]), Yt = new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"hidden",
	"image"
]), Xt = new Set([
	"button",
	"submit",
	"reset"
]), Zt = [
	.5,
	.5,
	.5,
	.18
], Qt = 1e7, $t = "data-lg-labels", en = "data-lg-lifted", tn = 1024, nn = 512, rn = 1, an = {
	key: "",
	bitmap: 0,
	state: "pending",
	width: 0,
	height: 0,
	refs: 0,
	waiting: /* @__PURE__ */ new Set(),
	owned: !0,
	keep: !1,
	meta: null,
	generation: 0
}, on = {
	...an,
	state: "failed",
	waiting: /* @__PURE__ */ new Set()
}, sn = 0, cn = 1, ln = 2, un = (e) => e === 0 ? sn : 4 + e * 2, dn = (e) => 3 + e * 2, fn = (e) => e.nodeType === 1, pn = (e) => e.nodeType === 3;
function mn(e, t) {
	try {
		return e.matches(t);
	} catch {
		return !1;
	}
}
function hn(e, t) {
	return e.owner === t.owner && e.flow.scroller === t.flow.scroller && e.flow.clip === t.flow.clip && e.abs.scroller === t.abs.scroller && e.abs.clip === t.abs.clip && e.fixed.scroller === t.fixed.scroller && e.fixed.clip === t.fixed.clip && Math.abs(e.opacity - t.opacity) < 1e-4 && Math.abs(e.zoom - t.zoom) < 1e-4 && e.flexItem === t.flexItem && e.decorations.length === t.decorations.length && e.decorations.every((e, n) => {
		let r = t.decorations[n];
		return !!r && e.underline === r.underline && e.overline === r.overline && e.lineThrough === r.lineThrough && e.color === r.color && e.thickness === r.thickness && e.offset === r.offset;
	}) && (e.ellipsis === t.ellipsis || !!e.ellipsis && !!t.ellipsis && e.ellipsis.left === t.ellipsis.left && e.ellipsis.right === t.ellipsis.right);
}
function gn() {
	let e = {
		scroller: 0,
		clip: 0
	};
	return {
		owner: 0,
		flow: e,
		abs: e,
		fixed: {
			scroller: 1,
			clip: 0
		},
		opacity: 1,
		zoom: 1,
		decorations: [],
		ellipsis: null,
		flexItem: !1
	};
}
function _n(e) {
	if (e.shadowRoot) return e.shadowRoot.childNodes;
	if (e instanceof HTMLSlotElement) {
		let t = e.assignedNodes({ flatten: !0 });
		return t.length ? t : e.childNodes;
	}
	return e.childNodes;
}
var vn = class {
	root;
	frames;
	store;
	ledger;
	host;
	records = /* @__PURE__ */ new Map();
	labelHosts = /* @__PURE__ */ new Set();
	forms = /* @__PURE__ */ new Set();
	keys = /* @__PURE__ */ new WeakMap();
	textCache = /* @__PURE__ */ new Map();
	pendingText = /* @__PURE__ */ new Map();
	nextSheet = 1;
	nextKey = 1;
	range = document.createRange();
	lifted = [];
	snapshots = /* @__PURE__ */ new WeakMap();
	dpr = 1;
	segmentDpr = 1;
	epoch = 0;
	constructor(e, t, n, r, i) {
		this.root = e, this.frames = t, this.store = n, this.ledger = r, this.host = i;
	}
	begin(e, t) {
		this.dpr = devicePixelRatio || 1, this.segmentDpr = r(this.dpr, window.visualViewport?.scale ?? 1), this.frames.begin();
		let n = this.frames.scrollers.get(0), i = this.frames.scrollers.get(1);
		if (n && (t || !n.cull)) {
			let e = this.frames.chain(0), t = innerWidth, r = innerHeight;
			n.cull = N({
				x: e.x,
				y: e.y,
				width: t,
				height: r
			}, t, r);
		}
		i && (t || !i.cull) && (i.cull = N({
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		}, innerWidth / 4, innerHeight / 4));
		for (let t of this.labelHosts) {
			if (!t.isConnected) {
				this.labelHosts.delete(t);
				continue;
			}
			e.some((e) => t.contains(e) || e.contains(t)) && this.lift(t);
		}
	}
	end() {
		this.pendingText.clear();
		for (let e of this.lifted) e.setAttribute($t, ""), e.removeAttribute(en);
		this.lifted = [];
	}
	flushText() {
		if (!this.pendingText.size) return;
		let e = [], t = [];
		for (let n of this.pendingText.values()) {
			let r = n.waiters.filter((e) => e.draft.res === an);
			if (r.length) {
				n.waiters.length = 0;
				for (let e of r) n.waiters.push(e);
				n.layout.pixelWidth <= tn && n.layout.pixelHeight <= nn ? t.push(n) : e.push(n);
			}
		}
		this.pendingText.clear(), t.length === 1 && e.push(t.pop());
		for (let t of e) {
			let e = lt(t.run, t.layout);
			if (!e) {
				this.discardPending(t);
				continue;
			}
			let n = this.store.putSync(t.cacheKey, e.image);
			n.meta = e.meta;
			let r = {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			};
			for (let { draft: e } of t.waiters) e.res = n, e.source = r, this.ledger.adopt(e);
		}
		if (t.length) {
			t.sort((e, t) => t.layout.pixelHeight - e.layout.pixelHeight);
			let e = (e, t, n) => {
				if (!e.length) return;
				let r = ut(e.map(({ group: e, x: t, y: n }) => ({
					run: e.run,
					layout: e.layout,
					x: t,
					y: n
				})), t, n);
				if (!r) {
					for (let { group: t } of e) this.discardPending(t);
					return;
				}
				let i = this.store.putSync(`ts|${this.epoch}|${this.nextSheet++}`, r);
				for (let { group: t, x: n, y: r } of e) {
					let e = {
						x: n,
						y: r,
						width: t.layout.pixelWidth,
						height: t.layout.pixelHeight
					};
					this.textCache.set(t.cacheKey, {
						res: i,
						source: e,
						meta: t.layout.meta
					});
					for (let { draft: n } of t.waiters) n.res = i, n.source = e, this.ledger.adopt(n);
				}
			}, n = [], r = 0, i = 0, a = 0, o = 0;
			for (let s of t) {
				let t = s.layout.pixelWidth, c = s.layout.pixelHeight;
				r > 0 && r + t > tn && (i += a + rn, r = 0, a = 0), i + c > nn && n.length > 0 && (e(n, o, i + a), n = [], r = 0, i = 0, a = 0, o = 0), n.push({
					group: s,
					x: r,
					y: i
				}), r += t + rn, r - rn > o && (o = r - rn), c > a && (a = c);
			}
			if (n.length && e(n, o, i + a), this.textCache.size > 1024) for (let [e, t] of this.textCache) t.res.state !== "ready" && this.textCache.delete(e);
		}
	}
	discardPending(e) {
		for (let { draft: t, record: n } of e.waiters) {
			t.res = on;
			let e = n.drafts.indexOf(t);
			e >= 0 && n.drafts.splice(e, 1);
		}
		this.ledger.markStructural();
	}
	lift(e) {
		e.hasAttribute($t) && (e.setAttribute(en, ""), e.removeAttribute($t), this.lifted.push(e));
	}
	key(e, t) {
		let n = this.keys.get(e);
		n || this.keys.set(e, n = []);
		let r = n[t];
		return r === void 0 && (r = this.nextKey++, n[t] = r), r;
	}
	cullOf(e) {
		return this.frames.scrollers.get(e)?.cull ?? null;
	}
	visible(e, t) {
		let n = this.cullOf(t.scroller);
		if (n && !j(e, n)) return !1;
		if (t.clip && this.frames.clipScroller(t.clip) === t.scroller) {
			let n = this.frames.clipRect(t.clip);
			if (n && !j(e, n)) return !1;
		}
		return !0;
	}
	walk(e, t, n, r) {
		let i = this.records.get(e), a = !i, o = i ? i.children : [], s = i?.state, c = i?.layered, l = i?.context, u = i?.z, d = i?.top, f = i ? i.drafts.map((e) => e.key) : null, p = i ? i.children.map((e) => e.kind === "text" ? e.drafts.map((e) => e.key) : null) : null;
		if (i ? (this.retireOwn(i), i.parent = n, i.input = t) : (i = {
			kind: "element",
			el: e,
			parent: n,
			input: t,
			state: "hidden",
			rect: {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			},
			boxScroller: 0,
			drafts: [],
			children: [],
			layered: !1,
			context: !1,
			z: 0,
			top: !1,
			fixed: !1,
			scroller: 0,
			clip: 0,
			value: null
		}, this.records.set(e, i)), i.drafts = [], i.children = [], i.layered = !1, i.context = !1, i.z = 0, i.top = !1, i.fixed = !1, i.scroller = 0, i.clip = 0, i.value = null, this.fill(i, r), o.length) {
			let e = new Set(i.children);
			for (let t of o) e.has(t) || t.kind === "element" && t.parent !== i || this.drop(t);
		}
		return (a || s !== i.state || c !== i.layered || l !== i.context || u !== i.z || d !== i.top || !yn(f, i.drafts) || !bn(o, p, i.children)) && this.ledger.markStructural(), i;
	}
	reconcile(e) {
		if (e.state === "hidden") return;
		let t = e.el.getBoundingClientRect(), n = this.frames.normalise(t, e.boxScroller);
		if (e.state === "culled") {
			let t = this.cullOf(e.boxScroller);
			!t || j(n, t) ? this.walk(e.el, e.input, e.parent, !0) : e.rect = n;
			return;
		}
		if (!A(n, e.rect)) {
			if (Math.abs(n.width - e.rect.width) < .01 && Math.abs(n.height - e.rect.height) < .01) {
				this.translate(e, n.x - e.rect.x, n.y - e.rect.y);
				return;
			}
			this.walk(e.el, e.input, e.parent, !1);
		}
	}
	translate(e, t, n) {
		e.rect = ee(e.rect, t, n);
		for (let r of e.drafts) this.move(r, t, n);
		if (e.clip && this.frames.shiftClip(e.clip, t, n), e.scroller) {
			let r = this.frames.scrollers.get(e.scroller);
			r?.cull && (r.cull = ee(r.cull, t, n));
		}
		for (let r of e.children) if (r.kind === "text") {
			for (let e of r.drafts) this.move(e, t, n);
			r.covered &&= {
				top: r.covered.top + n,
				bottom: r.covered.bottom + n
			};
		} else !r.fixed && !r.top && this.translate(r, t, n);
	}
	move(e, t, n) {
		e.rect = ee(e.rect, t, n), this.ledger.touch(e);
	}
	retireDraft(e) {
		if (e.kind === "bitmap") {
			if (e.res === an) {
				e.res = on;
				return;
			}
			if (e.res === on) return;
		}
		this.ledger.retire(e);
	}
	retireOwn(e) {
		for (let t of e.drafts) this.retireDraft(t);
		e.drafts = [], this.frames.scrollers.get(e.boxScroller)?.sticky.delete(e), this.forms.delete(e);
	}
	drop(e) {
		if (e.kind === "text") {
			for (let t of e.drafts) this.retireDraft(t);
			e.drafts = [];
			return;
		}
		this.records.get(e.el) === e && this.records.delete(e.el), this.retireOwn(e);
		for (let t of e.children) t.kind === "element" && t.parent !== e || this.drop(t);
		e.children = [];
	}
	adopt(e, t) {
		t.drafts.push(e), !(e.kind === "bitmap" && e.res === an) && this.ledger.adopt(e);
	}
	fill(e, t) {
		let n = e.el, r = e.input, i = this.host.surfaceOf(n);
		i?.labelsInGlass && (this.labelHosts.add(n), this.lift(n));
		let a = getComputedStyle(n), o = a.display;
		if (o === "none") {
			e.state = "hidden", e.rect = {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
			return;
		}
		let s = a.position, c = n.tagName;
		e.top = c === "DIALOG" && mn(n, ":modal") || n.hasAttribute("popover") && mn(n, ":popover-open");
		let l = e.top ? {
			scroller: 1,
			clip: 0
		} : s === "absolute" ? r.abs : s === "fixed" ? r.fixed : r.flow;
		e.boxScroller = l.scroller, e.fixed = s === "fixed" || e.top;
		let u = n.getBoundingClientRect(), d = this.frames.normalise(u, l.scroller);
		if (e.rect = d, u.width > 0 && u.height > 0 && !this.visible(d, l)) {
			e.state = "culled";
			return;
		}
		let f = a.visibility, p = Number.parseFloat(a.opacity);
		if (f !== "visible" || a.contentVisibility === "hidden" || !(p > 0)) {
			e.state = "hidden";
			return;
		}
		e.state = "drawn";
		let m = a.transform, h = a.scale, g = a.rotate, v = a.translate, y = r.zoom * k(m, h, a.zoom), b = s !== "static", w = a.zIndex, T = (b || r.flexItem) && w !== "auto" ? Number.parseInt(w, 10) || 0 : null, E = (e) => !!e && e !== "none", D = m !== "none" || E(h) || E(g) || E(v), O = a.filter, A = a.contain, j = A !== "none" && /paint|strict|content|layout/.test(A);
		e.context = n === this.root || T !== null || s === "fixed" || s === "sticky" || p < 1 || D || O !== "none" || a.isolation === "isolate" || a.mixBlendMode !== "normal" || j, e.layered = n !== this.root && (b || e.context), e.z = T ?? 0, s === "sticky" && this.frames.scrollers.get(l.scroller)?.sticky.add(e);
		let M = r.opacity * p, P = {
			owner: r.owner,
			scroller: l.scroller,
			clip: l.clip,
			opacity: M
		}, F = [
			_(a.borderTopWidth) * y,
			_(a.borderRightWidth) * y,
			_(a.borderBottomWidth) * y,
			_(a.borderLeftWidth) * y
		], te = null, I = () => te ??= x(a, d.width / y, d.height / y, y), L = n === document.documentElement || n === document.body;
		if (!i?.body) {
			this.box(e, a, d, F, P, o, y, I, L);
			let t = a.backgroundImage;
			t !== "none" && !L && this.background(e, a, t, d, F, P, y, I);
		}
		let R = i ? i.id : r.owner;
		if (o === "list-item" && this.marker(e, a, d, F, {
			...P,
			owner: R
		}, y), this.content(e, a, c, d, F, P, y, I)) return;
		let z = l, B = a.overflowX, V = a.overflowY, ne = o === "inline" ? r.ellipsis : null;
		if ((B !== "visible" || V !== "visible") && !L) {
			let t = C(d, F[0], F[1], F[2], F[3]), r = {
				x: B === "visible" ? t.x - Qt : t.x,
				y: V === "visible" ? t.y - Qt : t.y,
				width: B === "visible" ? t.width + Qt * 2 : t.width,
				height: V === "visible" ? t.height + Qt * 2 : t.height
			}, i = this.frames.ensureClip(n, l.clip, l.scroller, r, S(I(), F[0], F[1], F[2], F[3]));
			e.clip = i;
			let o = /^(auto|scroll)$/.test(B) || /^(auto|scroll)$/.test(V), s = (B === "hidden" || V === "hidden") && (n.scrollTop !== 0 || n.scrollLeft !== 0 || !!this.frames.scrollerFor(n));
			if (o || s) {
				let r = this.frames.ensureScroller(n, l.scroller, y, i, R);
				e.scroller = r.id;
				let a = this.frames.chain(l.scroller), o = this.frames.chain(r.id), s = ee(t, o.x - a.x, o.y - a.y);
				r.cull = N(s, Math.max(s.width, 256), Math.max(s.height, 256)), z = {
					scroller: r.id,
					clip: i
				}, this.host.watch(n);
			} else if (z = {
				scroller: l.scroller,
				clip: i
			}, a.textOverflow === "ellipsis" && B !== "visible") {
				let e = C(t, _(a.paddingTop) * y, _(a.paddingRight) * y, _(a.paddingBottom) * y, _(a.paddingLeft) * y);
				ne = {
					scroller: l.scroller,
					left: e.x,
					right: e.x + e.width
				};
			}
		}
		let H = a.textDecorationLine, re = o.startsWith("inline-") || s === "absolute" || s === "fixed" ? [] : r.decorations;
		if (H && H !== "none") {
			let e = {
				underline: H.includes("underline"),
				overline: H.includes("overline"),
				lineThrough: H.includes("line-through"),
				color: a.textDecorationColor,
				thickness: a.textDecorationThickness.endsWith("px") ? _(a.textDecorationThickness) : 0,
				offset: a.textUnderlineOffset.endsWith("px") ? _(a.textUnderlineOffset) : 0
			};
			re = [...re, e];
		}
		let ie = {
			owner: R,
			flow: z,
			abs: b || e.top ? z : r.abs,
			fixed: D || O !== "none" || j || e.top ? z : r.fixed,
			opacity: M,
			zoom: y,
			decorations: re,
			ellipsis: ne,
			flexItem: /flex|grid/.test(o)
		};
		n.shadowRoot && this.host.shadow(n.shadowRoot), this.children(e, a, ie, t);
	}
	children(e, t, n, r) {
		let i = _n(e.el), a;
		for (let o = 0; o < i.length; o += 1) {
			let s = i[o];
			if (!s) continue;
			if (pn(s)) {
				if (!$e(s.data) || (a === void 0 && (a = je(t, n.decorations)), !a)) continue;
				e.children.push(this.text(s, a, n));
				continue;
			}
			if (!fn(s) || Jt.has(s.tagName) || s.hasAttribute("data-lg-ignore") || s.hasAttribute("data-lg-canvas")) continue;
			let c = this.records.get(s);
			!r && c && c.parent === e && hn(c.input, n) ? (this.reconcile(c), e.children.push(c)) : e.children.push(this.walk(s, n, e, !0));
		}
	}
	box(e, n, r, a, o, s, c, l, u) {
		let d = t(n.backgroundColor) ?? i, f = i;
		for (let e = 0; e < 4; e += 1) if (!((a[e] ?? 0) <= 0)) {
			f = t(e === 0 ? n.borderTopColor : e === 1 ? n.borderRightColor : e === 2 ? n.borderBottomColor : n.borderLeftColor) ?? i;
			break;
		}
		let p = f[3] > 0, m = u ? [] : T(n.boxShadow, c);
		if (d[3] <= 0 && !p && !m.length) return;
		let h = (e, t, n) => ({
			kind: "box",
			key: e,
			...o,
			order: NaN,
			rect: t,
			radii: n,
			fill: d,
			border: p ? a : [
				0,
				0,
				0,
				0
			],
			borderColor: f,
			shadows: m
		});
		if (u) {
			if (d[3] <= 0) return;
			let t = h(this.key(e.el, sn), {
				x: 0,
				y: 0,
				width: innerWidth,
				height: innerHeight
			}, g);
			t.scroller = 1, t.clip = 0, t.kind === "box" && (t.border = [
				0,
				0,
				0,
				0
			]), this.adopt(t, e);
			return;
		}
		if (s === "inline") {
			let t = e.el.getClientRects();
			if (t.length > 1) {
				for (let r = 0; r < t.length; r += 1) {
					let i = t[r];
					if (!i || i.width <= 0 || i.height <= 0) continue;
					let a = this.frames.normalise(i, o.scroller);
					this.adopt(h(this.key(e.el, un(r)), a, x(n, a.width / c, a.height / c, c)), e);
				}
				return;
			}
		}
		r.width <= 0 || r.height <= 0 || this.adopt(h(this.key(e.el, sn), r, l()), e);
	}
	background(e, t, n, r, i, a, o, s) {
		if (r.width <= 0 || r.height <= 0) return;
		let c = Et(e.el, t, n, r.width, r.height, i, o, this.dpr, (e) => this.host.loaded(e));
		if (!c) return;
		let l = this.store.get(c.key);
		if (!l) {
			let e = c.draw();
			if (!e) return;
			l = this.store.putSync(c.key, e);
		}
		this.adopt(this.bitmap(this.key(e.el, cn), a, r, s(), l), e);
	}
	bitmap(e, t, n, r, i, a) {
		return {
			kind: "bitmap",
			key: e,
			...t,
			order: NaN,
			rect: n,
			radii: r,
			res: i,
			source: a ?? {
				x: 0,
				y: 0,
				width: i.width,
				height: i.height
			}
		};
	}
	text(e, t, n) {
		let r = n.flow, i = {
			kind: "text",
			node: e,
			drafts: [],
			covered: null,
			scroller: r.scroller
		}, a = this.range;
		a.selectNodeContents(e);
		let o = He(a.getClientRects());
		if (!o.length) return i;
		let s = this.frames.chain(r.scroller), c = this.cullOf(r.scroller), l = r.clip && this.frames.clipScroller(r.clip) === r.scroller ? this.frames.clipRect(r.clip) : null, u = [], d = [];
		for (let e = 0; e < o.length; e += 1) {
			let t = o[e];
			if (!t) continue;
			let n = {
				x: t.left + s.x,
				y: t.top + s.y,
				width: t.right - t.left,
				height: t.bottom - t.top
			};
			u.push(n), (!c || j(n, c)) && (!l || j(n, l)) && d.push(e);
		}
		if (d.length < o.length && c && (i.covered = {
			top: c.y,
			bottom: c.y + c.height
		}), !d.length) return i;
		let f = e.data, p = o.length === 1 ? [0, f.length] : Ke(a, e, o, d, t.whiteSpace), m = !/^(pre|pre-wrap|break-spaces)$/.test(t.whiteSpace), h = {
			owner: n.owner,
			scroller: r.scroller,
			clip: r.clip,
			opacity: n.opacity
		};
		for (let s of d) {
			let c = p[s] ?? -1, l = p[s + 1] ?? -1, d = u[s];
			if (c < 0 || l <= c || !d) continue;
			let g = f.slice(c, l), _ = Xe(g, t, m && /^\s/.test(g) && Je(a, e, c), s === o.length - 1);
			if (!_) continue;
			let v = n.ellipsis;
			if (v && v.scroller === r.scroller) {
				if (t.direction === "ltr" && d.x + d.width > v.right + .5) {
					let e = Math.max(0, v.right - d.x);
					_ = Qe(_, t, e / n.zoom), d = {
						...d,
						width: e
					};
				} else if (t.direction === "rtl" && d.x < v.left - .5) {
					let e = Math.max(0, d.x + d.width - v.left);
					_ = Qe(_, t, e / n.zoom), d = {
						...d,
						x: v.left,
						width: e
					};
				}
			}
			let y = t.justify && s < o.length - 1, b = this.run(this.key(e, s), _, t, d, n.zoom, h, y, i, this.labelDpr(e.parentElement, h.owner));
			b && this.adopt(b, i);
		}
		return i;
	}
	labelDpr(e, t) {
		return !t || !e?.closest("[data-lg-segmented]:not([data-lg-native-labels])") ? this.dpr : this.segmentDpr < 2 ? this.segmentDpr * 2 : this.segmentDpr;
	}
	run(e, t, n, r, i, a, o, s, c = this.dpr) {
		if (r.width <= 0 || r.height <= 0) return null;
		let l = {
			text: t,
			style: n,
			box: r,
			zoom: i,
			dpr: c,
			fill: o,
			subpixel: a.owner !== 0
		}, u = `${this.epoch}${rt(l)}`, d = this.textCache.get(u);
		if (d) {
			if (d.res.state === "ready") return this.store.get(d.res.key), this.bitmap(e, a, _t(r, i, c, d.meta, d.source), g, d.res, d.source);
			this.textCache.delete(u);
		}
		let f = this.store.get(u);
		if (f?.meta) return this.bitmap(e, a, _t(r, i, c, f.meta, f), g, f);
		let p = st(l);
		if (!p) return null;
		let m = {
			width: p.pixelWidth,
			height: p.pixelHeight
		}, h = this.bitmap(e, a, _t(r, i, c, p.meta, m), g, an, {
			x: 0,
			y: 0,
			width: p.pixelWidth,
			height: p.pixelHeight
		}), _ = this.pendingText.get(u);
		return _ || (_ = {
			cacheKey: u,
			run: l,
			layout: p,
			waiters: []
		}, this.pendingText.set(u, _)), _.waiters.push({
			draft: h,
			record: s
		}), h;
	}
	marker(e, n, r, a, o, s) {
		let c = n.listStyleType;
		if (c === "none") return;
		let l = je(getComputedStyle(e.el, "::marker"), []) ?? je(n, []);
		if (!l) return;
		let u = Be(l), d = r.y + a[0] + _(n.paddingTop) * s, f = (u.ascent + u.descent) * s, p = xn(e.el);
		if (p) {
			this.range.selectNodeContents(p);
			let e = He(this.range.getClientRects())[0];
			e && (d = e.top + this.frames.chain(o.scroller).y, f = e.bottom - e.top);
		}
		let m = n.listStylePosition === "inside", h = n.direction === "rtl", v = r.x + a[3] + _(n.paddingLeft) * s, y = r.x + r.width - a[1] - _(n.paddingRight) * s, b = this.key(e.el, ln);
		if (c === "disc" || c === "circle" || c === "square") {
			let n = u.ascent, r = (n * 2 / 3 + 1) / 2, a = d + f * (n / (n + u.descent || 1)), p = l.size * .78, _ = r * s, x = h ? m ? y - _ : y + p * s : m ? v : v - (r + p) * s, S = a - n / 2 * s, C = t(l.color) ?? i, w = c === "circle", T = Math.max(1, r / 5) * s;
			this.adopt({
				kind: "box",
				key: b,
				...o,
				order: NaN,
				rect: {
					x,
					y: S,
					width: _,
					height: _
				},
				radii: c === "square" ? g : [
					_ / 2,
					_ / 2,
					_ / 2,
					_ / 2
				],
				fill: w ? i : C,
				border: w ? [
					T,
					T,
					T,
					T
				] : [
					0,
					0,
					0,
					0
				],
				borderColor: w ? C : i,
				shadows: []
			}, e);
			return;
		}
		let x = Tn(e.el, c);
		if (!x) return;
		let S = X(x, l) * s, C = X(" ", l) * s, w = h ? m ? y - S : y + C : m ? v : v - C - S, T = this.run(b, x, l, {
			x: w,
			y: d,
			width: S,
			height: f
		}, s, o, !1, e);
		T && this.adopt(T, e);
	}
	content(e, t, n, r, i, a, o, s) {
		let c = e.el, l = () => C(r, i[0] + _(t.paddingTop) * o, i[1] + _(t.paddingRight) * o, i[2] + _(t.paddingBottom) * o, i[3] + _(t.paddingLeft) * o), u = (e) => S(s(), e.y - r.y, r.x + r.width - e.x - e.width, r.y + r.height - e.y - e.height, e.x - r.x);
		return c instanceof HTMLImageElement ? (this.image(e, c, t, l(), a, o, u), !0) : c instanceof SVGSVGElement ? (this.svg(e, c, t, r, a, o), !0) : c instanceof HTMLVideoElement || c instanceof HTMLCanvasElement ? (this.media(e, c, t, l(), a, o, u), !0) : c instanceof HTMLInputElement || c instanceof HTMLTextAreaElement || c instanceof HTMLSelectElement ? (this.form(e, c, t, r, i, l(), a, o, s), !0) : n === "IFRAME" || n === "OBJECT" || n === "EMBED" || c instanceof SVGElement;
	}
	placeholder(e, t, n, r) {
		this.host.tainted(), this.adopt({
			kind: "box",
			key: this.key(e.el, dn(0)),
			...r,
			order: NaN,
			rect: t,
			radii: n,
			fill: Zt,
			border: [
				0,
				0,
				0,
				0
			],
			borderColor: i,
			shadows: []
		}, e);
	}
	image(e, t, n, r, i, a, o) {
		let s = t.currentSrc || t.src;
		if (!s || !t.complete) return;
		let c = _e(t, r);
		if (t.naturalWidth === 0 && !c.vector) return;
		let l = K(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = A(l.dest, r) ? o(r) : g, d = ue(t, s) ? t : be(s, t, (e) => this.host.loaded(e));
		if (!d) {
			this.placeholder(e, l.dest, u, i);
			return;
		}
		let f = q(c, l.object, this.dpr, c.vector), p = `img|${f.width}x${f.height}|${s}`, m = this.store.get(p) ?? this.store.putAsync(p, () => ve(d, f.width, f.height)), h = f.width / c.width, _ = {
			x: l.source.x * h,
			y: l.source.y * h,
			width: l.source.width * h,
			height: l.source.height * h
		};
		this.adopt(this.bitmap(this.key(t, dn(0)), i, l.dest, u, m, _), e);
	}
	svg(e, t, n, r, i, a) {
		let o = r.width / a, s = r.height / a;
		if (!(o > 0 && s > 0)) return;
		let c = Math.min(et(a, this.labelDpr(t, i.owner)), 4096 / o, 4096 / s), l = Math.max(1, Math.round(o * c)), u = Math.max(1, Math.round(s * c)), d = Oe(t, n, o, s), f = `svg|${l}x${u}|${d}`, p = this.store.get(f) ?? this.store.putAsync(f, () => ke(d, l, u)), m = {
			x: 0,
			y: 0,
			width: l,
			height: u
		};
		this.adopt(this.bitmap(this.key(t, dn(0)), i, r, g, p, m), e);
	}
	media(e, t, n, r, i, a, o) {
		let s = t instanceof HTMLVideoElement ? t : null, c = s ? {
			width: s.videoWidth,
			height: s.videoHeight
		} : {
			width: t.width,
			height: t.height
		};
		if (!(c.width > 0 && c.height > 0)) {
			s?.poster && this.poster(e, s, n, r, i, a, o);
			return;
		}
		let l = K(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = A(l.dest, r) ? o(r) : g, d = this.key(t, dn(0)), f = q(c, l.object, this.dpr, !1), p = this.host.sourceOf(t, f);
		if (p) {
			let t = p.state === "ready" ? p.width / c.width : 0, n = {
				x: l.source.x * t,
				y: l.source.y * t,
				width: l.source.width * t,
				height: l.source.height * t
			};
			this.adopt(this.bitmap(d, i, l.dest, u, p, n), e);
			return;
		}
		if (!(s ? de(s) && s.readyState >= 2 : pe(t))) {
			s?.poster ? this.poster(e, s, n, r, i, a, o) : s && this.placeholder(e, l.dest, u, i);
			return;
		}
		let m = (this.snapshots.get(t) ?? 0) + 1;
		this.snapshots.set(t, m);
		let h = this.store.putAsync(`still|${d}|${m}`, () => ve(t, f.width, f.height)), _ = f.width / c.width, v = {
			x: l.source.x * _,
			y: l.source.y * _,
			width: l.source.width * _,
			height: l.source.height * _
		};
		this.adopt(this.bitmap(d, i, l.dest, u, h, v), e);
	}
	poster(e, t, n, r, i, a, o) {
		let s = be(t.poster, t, (e) => this.host.loaded(e));
		if (!s) return;
		let c = {
			width: s.naturalWidth,
			height: s.naturalHeight
		}, l = K(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = q(c, l.object, this.dpr, !1), d = `img|${u.width}x${u.height}|${t.poster}`, f = this.store.get(d) ?? this.store.putAsync(d, () => ve(s, u.width, u.height)), p = u.width / c.width, m = {
			x: l.source.x * p,
			y: l.source.y * p,
			width: l.source.width * p,
			height: l.source.height * p
		}, h = A(l.dest, r) ? o(r) : g;
		this.adopt(this.bitmap(this.key(t, dn(0)), i, l.dest, h, f, m), e);
	}
	form(e, t, n, r, i, a, o, s, c) {
		let l;
		if (t instanceof HTMLSelectElement) l = t.selectedOptions[0]?.text ?? "";
		else if (t instanceof HTMLInputElement) {
			if (Yt.has(t.type)) return;
			l = t.value, Xt.has(t.type) && !l ? l = t.type === "reset" ? "Reset" : t.type === "submit" ? "Submit" : "" : t.type === "password" && (l = "•".repeat([...l].length));
		} else l = t.value;
		e.value = t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value, this.forms.add(e);
		let u = !l && !(t instanceof HTMLSelectElement) ? t.placeholder : "", d = l || u;
		if (!d) return;
		let f = je(u ? getComputedStyle(t, "::placeholder") : n, []);
		if (!f) return;
		let p = C(r, i[0], i[1], i[2], i[3]), m = this.frames.ensureClip(t, o.clip, o.scroller, p, S(c(), i[0], i[1], i[2], i[3]));
		e.clip = m;
		let h = {
			...o,
			clip: m
		}, g = Be(f), v = (g.ascent + g.descent) * s, y = f.direction === "rtl", b = f.align, x = (n, r, i) => {
			let o = X(n, f) * s, c = b === "center" ? a.x + (a.width - o) / 2 : b === "right" || b === "end" && !y || b === "start" && y ? a.x + a.width - o : a.x;
			c -= t.scrollLeft * s;
			let l = this.run(this.key(t, dn(i)), n, f, {
				x: c,
				y: r,
				width: o,
				height: v
			}, s, h, !1, e);
			l && this.adopt(l, e);
		}, w = vt(d, f.transform);
		if (!(t instanceof HTMLTextAreaElement)) {
			x(w.replace(/[\r\n]+/g, " "), a.y + (a.height - v) / 2, 0);
			return;
		}
		let T = (n.lineHeight === "normal" ? f.size * 1.2 : _(n.lineHeight)) * s, E = En(w, f, a.width / s), D = a.y - t.scrollTop * s + (T - v) / 2;
		for (let e = 0; e < E.length; e += 1) {
			let t = D + e * T;
			if (t > a.y + a.height) break;
			t + v < a.y || x(E[e] ?? "", t, e);
		}
	}
	recull(e, t) {
		let n = this.cullOf(t);
		if (!n) return;
		let r = N(n, n.width / 3, n.height / 3), i = (e) => {
			for (let a of e.children) if (a.kind !== "text") {
				if (a.boxScroller === t) {
					if (a.state === "culled" && j(a.rect, n)) {
						this.walk(a.el, a.input, a.parent, !0);
						continue;
					}
					if (a.state === "drawn" && a.rect.width > 0 && a.rect.height > 0 && !j(a.rect, r)) {
						this.release(a);
						continue;
					}
					if (a.state === "drawn" && this.partial(a, n)) {
						this.walk(a.el, a.input, a.parent, !1);
						continue;
					}
				}
				a.state === "drawn" && i(a);
			}
		};
		this.partial(e, n) && this.walk(e.el, e.input, e.parent, !1), i(e);
	}
	partial(e, t) {
		for (let n of e.children) if (!(n.kind !== "text" || !n.covered) && (n.covered.top > t.y || n.covered.bottom < t.y + t.height)) return !0;
		return !1;
	}
	release(e) {
		for (let t of e.children) t.kind === "element" && t.parent !== e || this.drop(t);
		this.retireOwn(e), e.children = [], e.state = "culled", this.ledger.markStructural();
	}
};
function yn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]?.key) return !1;
	return !0;
}
function bn(e, t, n) {
	if (e.length !== n.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = n[r];
		if (i.kind !== a.kind) return !1;
		if (i.kind === "element") {
			if (i !== a) return !1;
		} else if (a.kind === "text") {
			if (i.node !== a.node) return !1;
			let e = t[r];
			if (!e || !yn(e, a.drafts)) return !1;
		}
	}
	return !0;
}
function xn(e) {
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: (e) => $e(e.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }).nextNode();
	return t instanceof Text ? t : null;
}
function Sn(e, t) {
	let n = "", r = e;
	for (; r > 0;) --r, n = String.fromCharCode(97 + r % 26) + n, r = Math.floor(r / 26);
	return t ? n.toUpperCase() : n;
}
function Cn(e, t) {
	if (e <= 0 || e >= 4e3) return `${e}`;
	let n = [
		[1e3, "m"],
		[900, "cm"],
		[500, "d"],
		[400, "cd"],
		[100, "c"],
		[90, "xc"],
		[50, "l"],
		[40, "xl"],
		[10, "x"],
		[9, "ix"],
		[5, "v"],
		[4, "iv"],
		[1, "i"]
	], r = "", i = e;
	for (let [e, t] of n) for (; i >= e;) r += t, i -= e;
	return t ? r.toUpperCase() : r;
}
function wn(e) {
	let t = e.parentElement;
	if (e instanceof HTMLLIElement && e.hasAttribute("value")) return e.value;
	if (!t) return 1;
	let n = [...t.children].filter((e) => e.tagName === "LI"), r = t instanceof HTMLOListElement && t.reversed, i = t instanceof HTMLOListElement && t.hasAttribute("start") ? t.start : r ? n.length : 1;
	for (let t of n) {
		if (t instanceof HTMLLIElement && t.hasAttribute("value") && (i = t.value), t === e) return i;
		i += r ? -1 : 1;
	}
	return i;
}
function Tn(e, t) {
	switch (t) {
		case "disc": return "•";
		case "circle": return "◦";
		case "square": return "▪";
		case "disclosure-closed": return "▸";
		case "disclosure-open": return "▾";
	}
	if (t.startsWith("\"") || t.startsWith("'")) return t.slice(1, -1);
	let n = wn(e);
	switch (t) {
		case "decimal-leading-zero": return `${n < 10 && n >= 0 ? "0" : ""}${n}.`;
		case "lower-alpha":
		case "lower-latin": return `${Sn(n, !1)}.`;
		case "upper-alpha":
		case "upper-latin": return `${Sn(n, !0)}.`;
		case "lower-roman": return `${Cn(n, !1)}.`;
		case "upper-roman": return `${Cn(n, !0)}.`;
		default: return `${n}.`;
	}
}
function En(e, t, n) {
	let r = [];
	for (let i of e.split(/\r?\n/)) {
		if (!i) {
			r.push("");
			continue;
		}
		let e = "";
		for (let a of i.split(/(?<=\s)/)) {
			let i = e + a;
			e && X(i.trimEnd(), t) > n ? (r.push(e.trimEnd()), e = a) : e = i;
		}
		if (r.push(e.trimEnd()), r.length > 500) break;
	}
	return r;
}
//#endregion
//#region vendor/moerat/src/capture/index.ts
var Dn = 32, On = 1e3, kn = 3, An = [
	"class",
	"style",
	"dir",
	"lang",
	"data-theme",
	"data-mode",
	"data-color-scheme"
];
function jn(e) {
	if (!(e instanceof SVGElement)) return null;
	let t = e instanceof SVGSVGElement ? e : e.ownerSVGElement;
	for (; t?.ownerSVGElement;) t = t.ownerSVGElement;
	return t;
}
var $ = (e) => {
	if (e.assignedSlot) return e.assignedSlot;
	if (e.parentElement) return e.parentElement;
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : null;
};
function Mn(t, n, r) {
	let i = n.telemetry, a = r.backdrop, o = !1, s = !0, c = new te(), l = new h((e) => {
		u.ready(e), n.requestFrame();
	}), u = new ie(l), d = new Se(l, () => (n.refresh ?? n.requestFrame).call(n), (e) => De(e)), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new WeakSet(), y = /* @__PURE__ */ new WeakSet(), b = /* @__PURE__ */ new WeakSet(), x = new AbortController(), S = x.signal, C = new vn(t, c, l, u, {
		surfaceOf: (e) => n.surfaceOf(e),
		sourceOf: (e, t) => d.resourceOf(e, t),
		loaded: (e) => {
			w(e, "deep"), D();
		},
		shadow: (e) => {
			b.has(e) || (b.add(e), H.observe(e, k), U(e, "scroll", pe));
		},
		watch: (e) => {
			v.has(e) || (v.add(e), ae?.observe(e));
		},
		tainted: () => i.tick("page.capture.tainted")
	});
	function w(e, n) {
		if (o || !e) return null;
		let r = e.nodeType === 1 ? e : e instanceof ShadowRoot ? e.host : e.parentElement, i = n;
		for (; r && !C.records.has(r);) r = $(r), i = "shallow";
		return r ? (f.get(r) !== "deep" && f.set(r, i), r) : C.records.has(t) ? null : (f.set(t, "deep"), t);
	}
	let T = null, E = typeof requestIdleCallback == "function";
	function D() {
		o || T !== null || (T = E ? requestIdleCallback(we, { timeout: 250 }) : window.setTimeout(we, 50));
	}
	function O() {
		T !== null && (E ? cancelIdleCallback(T) : clearTimeout(T), T = null);
	}
	let k = {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0,
		characterData: !0
	}, P = (e) => e.nodeType === 1 ? e.hasAttribute("data-lg-canvas") || e.hasAttribute("data-lg-ignore") : e.nodeType === 8, F = (e) => !!(e.nodeType === 1 ? e : e.parentElement)?.closest("[data-lg-ignore],[data-lg-canvas]"), I = /* @__PURE__ */ new WeakMap(), L = 0, R = /* @__PURE__ */ new WeakMap();
	function z(e) {
		let t = R.get(e);
		if (t?.generation === L) return t.value;
		let r = e.drafts.length === 0;
		for (let t of e.children) {
			if (!r) break;
			r = t.kind === "element" ? n.surfaceOf(t.el) ? t.drafts.length === 0 : z(t) : !1;
		}
		return t ? (t.generation = L, t.value = r) : R.set(e, {
			generation: L,
			value: r
		}), r;
	}
	let B = /* @__PURE__ */ new Set();
	function V() {
		for (let e of B) {
			let t = e.el;
			if (C.records.get(t) === e && e.state === "culled") {
				let n = c.scrollers.get(e.boxScroller)?.cull, r = t.getBoundingClientRect();
				if (n && r.width > 0 && r.height > 0) {
					let t = c.normalise(r, e.boxScroller);
					if (!j(t, n)) {
						e.rect = t;
						continue;
					}
				}
			}
			w(t, "deep") && D();
		}
		B.clear();
	}
	function ne(t, n, r) {
		if (!(t instanceof HTMLElement)) return !1;
		let i = C.records.get(t);
		if (!i) return !1;
		if (r === "style" && i.state !== "hidden" && z(i) && e(n, t.getAttribute("style"))) {
			if (i.state === "culled") return B.add(i), !0;
			if (I.has(t)) return !0;
		}
		if (i.state !== "drawn" || !z(i)) return !1;
		let a = getComputedStyle(t), o = [
			a.display,
			a.visibility,
			a.opacity,
			a.backgroundColor,
			a.backgroundImage,
			a.borderTopWidth,
			a.borderRightWidth,
			a.borderBottomWidth,
			a.borderLeftWidth,
			a.borderTopColor,
			a.boxShadow,
			a.outlineStyle,
			a.filter,
			a.clipPath,
			a.overflow,
			a.zIndex,
			a.position,
			t.offsetWidth,
			t.offsetHeight
		].join("|"), s = I.get(t);
		return I.set(t, o), s === o;
	}
	let H = new MutationObserver((e) => {
		let t = !1;
		for (let n of e) {
			let e = n.target;
			if (!F(e)) if (n.type === "attributes") {
				let r = n.attributeName ?? "";
				if (r.startsWith("data-lg-") || (r === "style" || r === "class") && ne(e, n.oldValue, r)) continue;
				let i = jn(e);
				i && Ee(i), t = w(i ?? e, "deep") !== null || t;
			} else if (n.type === "characterData") {
				let n = jn(e.parentElement);
				n && Ee(n), t = w(n ?? e.parentElement, n ? "deep" : "shallow") !== null || t;
			} else {
				let r = [...n.addedNodes, ...n.removedNodes];
				if (r.length && r.every(P)) continue;
				let i = jn(e);
				i && Ee(i), t = w(i ?? e, i ? "deep" : "shallow") !== null || t;
			}
		}
		t && D();
	});
	H.observe(t, k);
	let re = new MutationObserver(() => {
		w(t, "deep"), D();
	});
	for (let e of [document.documentElement, document.body]) e && !t.contains(e) && e !== t && re.observe(e, {
		attributes: !0,
		attributeFilter: An
	});
	let ae = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		let n = !1;
		for (let r of e) {
			if (!y.has(r.target)) {
				y.add(r.target);
				continue;
			}
			n = w(r.target, r.target === t ? "deep" : "shallow") !== null || n;
		}
		n && D();
	}) : null;
	v.add(t), ae?.observe(t);
	let U = (e, t, n) => e.addEventListener(t, n, {
		capture: !0,
		passive: !0,
		signal: S
	}), oe = (e) => {
		let t = e.composedPath()[0] ?? e.target;
		return t instanceof Element ? t : null;
	}, W = (e) => !!e.closest("[data-lg-ignore]"), G = (e) => {
		let t = oe(e);
		t && !W(t) && w(t, "deep") && D();
	};
	for (let e of [
		"load",
		"error",
		"input",
		"change",
		"toggle",
		"focusin",
		"focusout"
	]) U(t, e, G);
	let se = (e) => {
		!e || W(e) || (g.add(e), n.requestFrame());
	}, ce = (e) => {
		if (!e || !g.delete(e)) return;
		let t = w(e, "deep");
		t && (m.add(t), D(), n.requestFrame());
	};
	U(t, "transitionrun", (e) => se(oe(e))), U(t, "animationstart", (e) => se(oe(e)));
	for (let e of [
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) U(t, e, (e) => ce(oe(e)));
	let le = /* @__PURE__ */ new WeakSet();
	function ue() {
		let e = n.scriptedAnimations ? n.scriptedAnimations() : null;
		if (e === null && typeof t.getAnimations != "function") return;
		let r = e ?? t.getAnimations({ subtree: !0 });
		for (let n of r) {
			if ("animationName" in n || "transitionProperty" in n || le.has(n) || n.playState !== "running") continue;
			let r = n.effect instanceof KeyframeEffect ? n.effect.target : null;
			if (e !== null && r && t !== document.body && !t.contains(r) || (le.add(n), !r || W(r))) continue;
			se(r);
			let i = () => ce(r);
			n.addEventListener("finish", i, {
				once: !0,
				signal: S
			}), n.addEventListener("cancel", i, {
				once: !0,
				signal: S
			}), n.addEventListener("remove", i, {
				once: !0,
				signal: S
			});
		}
	}
	let de = (e) => {
		let n = oe(e);
		if (!n || W(n)) return;
		let r = e.relatedTarget, i = n;
		if (r instanceof Node) {
			let e = 0;
			for (let a = $(n); a && a !== t && !a.contains(r) && e < kn; a = $(a)) i = a, e += 1;
		}
		w(i, "deep") && D();
	};
	U(t, "pointerover", de), U(t, "pointerout", de);
	let fe = (e) => {
		e.moved = !0;
		for (let t of e.sticky) _.add(t);
		n.onScrolled ? n.onScrolled() : n.requestFrame();
	}, pe = (e) => {
		let t = e.target;
		if (t === document || t === document.documentElement || t === document.body || !(t instanceof Element) || W(t)) return;
		let r = c.scrollerFor(t);
		r ? fe(r) : C.records.has(t) && w(t, "deep") && (p.add(t), n.onScrolled ? n.onScrolled() : n.requestFrame());
	};
	U(t, "scroll", pe), window.addEventListener("scroll", () => {
		let e = c.scrollers.get(0);
		e && fe(e);
	}, {
		passive: !0,
		signal: S
	}), window.visualViewport?.addEventListener("scroll", () => n.requestFrame(), {
		passive: !0,
		signal: S
	}), window.visualViewport?.addEventListener("resize", () => n.requestFrame(), {
		passive: !0,
		signal: S
	}), window.addEventListener("resize", () => {
		w(t, "deep"), D();
	}, {
		passive: !0,
		signal: S
	});
	let me = () => {
		typeof matchMedia == "function" && matchMedia(`(resolution: ${devicePixelRatio}dppx)`)?.addEventListener?.("change", () => {
			C.epoch += 1, w(t, "deep"), p.add(t), n.requestFrame(), me();
		}, {
			once: !0,
			signal: S
		});
	};
	me(), document.fonts?.addEventListener("loadingdone", () => {
		C.epoch += 1, Ve(), w(t, "deep"), D();
	}, { signal: S });
	let K = null;
	function he() {
		if (K) return K;
		K = [];
		let e = {
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		};
		for (let t of n.surfaces()) {
			if (!t.isConnected) continue;
			let r = n.surfaceOf(t);
			if (!r) continue;
			let i = n.surfaceRect?.(t), a;
			if (i) {
				if (i.width <= 0 || i.height <= 0) continue;
				a = n.sampleRect?.(t) ?? N(i, Dn, Dn);
			} else {
				let e = t.getBoundingClientRect();
				if (e.width <= 0 || e.height <= 0) continue;
				a = N({
					x: e.left,
					y: e.top,
					width: e.width,
					height: e.height
				}, Dn, Dn);
			}
			K.push({
				id: r.id,
				labelsInGlass: r.labelsInGlass,
				rank: r.rank,
				rect: a,
				onScreen: j(a, e)
			});
		}
		return K;
	}
	function q(e) {
		let t = C.records.get(e);
		for (let n = e; !t && n; n = $(n)) t = C.records.get(n);
		if (!t) return !1;
		let r = n.surfaceOf(t.el), i = r ? r.id : t.input.owner, a = he();
		if (i !== 0 && (r?.labelsInGlass || a.some((e) => e.id === i && e.labelsInGlass))) return !0;
		let o = t.rect, s = t.boxScroller;
		for (let e = t.parent; (o.width <= 0 || o.height <= 0) && e; e = e.parent) o = e.rect, s = e.boxScroller;
		let l = c.chain(s), u = ee(o, -l.x, -l.y);
		if (i === 0) return a.some((e) => e.onScreen && j(e.rect, u));
		let d = a.find((e) => e.id === i)?.rank;
		return a.some((e) => e.onScreen && e.id !== i && (d === void 0 || e.rank === void 0 || e.rank > d) && j(e.rect, u));
	}
	let ge = (e) => {
		let t = 0;
		for (let n = $(e); n; n = $(n)) t += 1;
		return t;
	};
	function _e(e) {
		let t = c.chain(e.id);
		if (e.id === 0) return {
			x: t.x,
			y: t.y,
			width: innerWidth,
			height: innerHeight
		};
		let n = c.clipRect(e.clip);
		if (!n) return null;
		let r = c.chain(e.parent);
		return ee(n, t.x - r.x, t.y - r.y);
	}
	function ve(e) {
		let t = _e(e);
		if (!t || !e.cull) return 0;
		let n = Math.max(t.width, 256), r = Math.max(t.height, 256);
		return M(N(e.cull, -n * .85, -r * .85), t) ? +!M(N(e.cull, -n * .5, -r * .5), t) : 2;
	}
	function ye(e) {
		let n = _e(e), r = e.id === 0 ? C.records.get(t) : e.el ? C.records.get(e.el) : void 0;
		!n || !r || (e.cull = N(n, Math.max(n.width, 256), Math.max(n.height, 256)), C.recull(r, e.id));
	}
	function J(e, n, r) {
		i.time("page.capture", () => {
			let i = !C.records.has(t), a = i || e.some(([e, n]) => e === t && n === "deep"), o = e.map(([e]) => e);
			for (let e of n) o.push(e.el ?? t);
			for (let e of r) o.push(e.el);
			C.begin(o, a);
			try {
				if (i) C.walk(t, gn(), null, !0);
				else {
					let t = e.map(([e, t]) => ({
						element: e,
						mode: t,
						depth: ge(e)
					}));
					t.sort((e, t) => e.depth - t.depth);
					let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
					for (let { element: e, mode: i } of t) {
						let t = !1;
						for (let r = $(e); r && !t; r = $(r)) t = n.has(r);
						if (t) continue;
						let a = C.records.get(e);
						if (!a) continue;
						let o = a.rect;
						C.walk(e, a.input, a.parent, i === "deep"), i === "deep" && n.add(e), a.parent && !A(o, a.rect) && r.add(a.parent);
					}
					let i = [...r].sort((e, t) => ge(t.el) - ge(e.el)), a = /* @__PURE__ */ new Set();
					for (let e of i) for (let t = e; t && !a.has(t) && (a.add(t), C.records.get(t.el) === t); t = t.parent) {
						let e = t.rect;
						if (C.walk(t.el, t.input, t.parent, !1), A(e, t.rect)) break;
					}
				}
				for (let e of r) C.records.get(e.el) === e && e.state !== "hidden" && C.reconcile(e);
				for (let e of n) ye(e);
				C.flushText(), u.commit(C.records.get(t) ?? null);
			} finally {
				C.end(), L += 1;
			}
		});
	}
	function be(e) {
		let t = /* @__PURE__ */ new Set();
		for (let { owner: n } of e) n !== 0 && t.add(n);
		if (!t.size || !n.surfacePlace) return;
		let r = [];
		for (let e of t) {
			let t = n.surfacePlace(e);
			t && r.push(t);
		}
		return r.length ? {
			scroll: c.deltas(),
			surfaces: r
		} : void 0;
	}
	function xe() {
		for (let e of c.scrollers.values()) {
			if (!e.sticky.size) continue;
			let { x: t, y: n } = c.own(e.id);
			if (!(e.stuckAt?.x === t && e.stuckAt.y === n)) {
				e.stuckAt = {
					x: t,
					y: n
				}, e.moved = !0;
				for (let t of e.sticky) _.add(t);
			}
		}
	}
	function Ce() {
		if (!C.records.has(t) || !s && !u.pending && !l.hasPending() && !c.hasChanges()) return !1;
		let { upsert: e, remove: r } = u.take(), { bitmaps: o, transfer: d, releases: f } = l.take(), { scrollers: p, clips: m } = c.take(s);
		if (!s && !e.length && !r.length && !o.length && !f.length && !p.length && !m.length) return !1;
		let h = {
			reset: s,
			scrollers: p,
			clips: m,
			upsert: e,
			remove: r,
			bitmaps: o,
			releaseBitmaps: f,
			backdrop: a,
			placed: be(e)
		};
		return s = !1, i.tick("page.capture.items", e.length), n.send(h, d), !0;
	}
	let Y = -Infinity;
	function we() {
		if (T = null, o) return;
		if (C.records.has(t) && n.busy?.()) {
			let e = performance.now();
			if (Y === -Infinity && (Y = e), e - Y < On) {
				D();
				return;
			}
		}
		Y = -Infinity, K = null, c.begin(), xe(), V();
		let e = [...f];
		f.clear(), p.clear(), m.clear();
		let r = [];
		for (let e of c.scrollers.values()) e.moved && (e.moved = !1, ve(e) > 0 && r.push(e));
		let i = [..._];
		_.clear(), (e.length || r.length || i.length) && J(e, r, i), c.prune(), Ce() && n.requestFrame();
	}
	function Te() {
		if (o) return;
		K = null, c.begin(), xe(), V();
		for (let e of C.forms) {
			let t = e.el;
			if (!t.isConnected || C.records.get(t) !== e) {
				C.forms.delete(e);
				continue;
			}
			(t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value) !== e.value && w(t, "deep") && (q(t) && p.add(t), D());
		}
		ue();
		let e = !1;
		for (let t of g) {
			if (!t.isConnected) {
				g.delete(t);
				continue;
			}
			if (!q(t)) continue;
			let n = w(t, "deep");
			n && (p.add(n), e = !0);
		}
		let r = [];
		for (let [e, n] of f) {
			if (e === t && !C.records.has(t)) {
				r.push([e, n]);
				continue;
			}
			(p.has(e) || q(e)) && r.push([e, n]);
		}
		for (let [e] of r) f.delete(e), p.delete(e);
		m.clear();
		let i = [], a = !1;
		for (let e of c.scrollers.values()) {
			if (!e.moved) continue;
			let t = ve(e);
			t === 2 ? (e.moved = !1, i.push(e)) : t === 1 ? a = !0 : e.moved = !1;
		}
		let s = [..._];
		_.clear(), (r.length || i.length || s.length) && J(r, i, s), d.sample(q), (a || f.size) && D(), Ce(), e && n.requestFrame();
	}
	function De(e) {
		if (o) return;
		L += 1;
		let r = w(e ?? t, "deep");
		r && p.add(r), D(), n.requestFrame();
	}
	return f.set(t, "deep"), p.add(t), D(), {
		scrollDeltas: () => c.deltas(),
		scrolledFrom: (e) => c.movedFrom(e),
		invalidate: De,
		flush: Te,
		addSource: (e) => d.add(e),
		scrollerOf: (e) => c.scrollerFor(e)?.id ?? null,
		settled: () => C.records.has(t) && p.size === 0 && m.size === 0 && !l.busy,
		destroy() {
			o || (o = !0, O(), x.abort(), H.disconnect(), re.disconnect(), ae?.disconnect(), d.dispose(), l.dispose(), f.clear(), p.clear(), m.clear(), g.clear(), _.clear(), B.clear());
		}
	};
}
//#endregion
export { Mn as createCapture };
