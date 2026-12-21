import { n as e, o as t, r as n, t as r } from "./color-2-uedEp3.js";
//#region vendor/moerat/src/frame-source.ts
var i = (e) => "displayWidth" in e ? e.displayWidth : e.width, a = (e) => "displayHeight" in e ? e.displayHeight : e.height, o;
function s(e, t) {
	if (o === !1 || typeof VideoFrame > "u") return null;
	let { videoWidth: n, videoHeight: r } = e;
	if (n > 2048 || r > 2048 || n * r > 4 * t.width * t.height) return null;
	let i;
	try {
		i = new VideoFrame(e);
	} catch {
		return null;
	}
	if (i.displayWidth !== n || i.displayHeight !== r || "rotation" in i && i.rotation || "flip" in i && i.flip || i.format?.includes("A")) return i.close(), null;
	if (o === void 0) try {
		let e = structuredClone(i, { transfer: [i] });
		return o = !0, e;
	} catch {
		return o = !1, i.close(), null;
	}
	return i;
}
//#endregion
//#region vendor/moerat/src/capture/snapshot.ts
var c = /* @__PURE__ */ new WeakSet();
function l(e) {
	let t = e.transferToImageBitmap();
	return c.add(t), t;
}
function u(e) {
	return c.has(e);
}
//#endregion
//#region vendor/moerat/src/capture/bitmaps.ts
var d = 8 * 1024 * 1024, f = 512, p = class {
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
		let n = e.state === "ready", r = e.width !== i(t) || e.height !== a(t);
		this.ready(e, t), r && n && (e.generation += 1), (!n || r) && this.onReady(e);
	}
	ready(e, t) {
		e.state = "ready", e.width = i(t), e.height = a(t);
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
			(this.drawn.has(e) ? this.idleDrawn : this.idle).add(e), this.idlePixels += e.width * e.height, this.trim(d, f);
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
			snapshot: "width" in r && u(r)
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
}, m = [
	0,
	0,
	0,
	0
], h = (e) => {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) ? t : 0;
};
function g(e, t) {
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
function _(e, t) {
	let n = /^(-?[\d.]+(?:e-?\d+)?)(px|%)?$/i.exec(e);
	if (!n) return null;
	let r = Number.parseFloat(n[1] ?? "");
	return Number.isFinite(r) ? n[2] === "%" ? r / 100 * t : r : null;
}
function v(e, t, n) {
	if (e === "0px" || e === "") return [0, 0];
	let [r = "0", i = r] = e.split(" ");
	return [Math.max(0, _(r, t) ?? h(r)), Math.max(0, _(i, n) ?? h(i))];
}
function y(e, t, n, r) {
	let i = e.borderTopLeftRadius, a = e.borderTopRightRadius, o = e.borderBottomRightRadius, s = e.borderBottomLeftRadius;
	if (i === "0px" && a === "0px" && o === "0px" && s === "0px") return m;
	let c = v(i, t, n), l = v(a, t, n), u = v(o, t, n), d = v(s, t, n), f = 1, p = (e, t) => {
		e > t && e > 0 && (f = Math.min(f, t / e));
	};
	p(c[0] + l[0], t), p(d[0] + u[0], t), p(c[1] + d[1], n), p(l[1] + u[1], n);
	let h = (e) => Math.min(e[0], e[1]) * f * r;
	return [
		h(c),
		h(l),
		h(u),
		h(d)
	];
}
function b(e, t, n, r, i) {
	return [
		Math.max(0, e[0] - Math.max(t, i)),
		Math.max(0, e[1] - Math.max(t, n)),
		Math.max(0, e[2] - Math.max(r, n)),
		Math.max(0, e[3] - Math.max(r, i))
	];
}
function x(e, t, n, r, i) {
	return {
		x: e.x + i,
		y: e.y + t,
		width: Math.max(0, e.width - i - n),
		height: Math.max(0, e.height - t - r)
	};
}
var S = (e) => /^-?[\d.]+(?:e-?\d+)?(px)?$/i.test(e);
function C(e, t) {
	if (e === "none" || e === "") return [];
	let r = [];
	for (let i of g(e, ",")) {
		let e = g(i, " ");
		if (e.includes("inset")) continue;
		let a = [], o = "";
		for (let n of e) S(n) ? a.push(h(n) * t) : o = o ? `${o} ${n}` : n;
		let s = n(o || "currentcolor");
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
function w(e) {
	if (e === "none" || e === "") return [];
	let t = [];
	for (let r of g(e, ",")) {
		let e = [], i = "";
		for (let t of g(r, " ")) S(t) ? e.push(h(t)) : i = i ? `${i} ${t}` : t;
		let a = n(i || "currentcolor");
		!a || a[3] <= 0 || t.push([
			e[0] ?? 0,
			e[1] ?? 0,
			Math.max(0, e[2] ?? 0),
			i
		]);
	}
	return t.slice(0, 4);
}
var T = /^matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),/, E = /^matrix3d\(([^,]+),\s*([^,]+),\s*([^,]+),\s*[^,]+,\s*([^,]+),\s*([^,]+),/;
function D(e, t, n) {
	let r = 1;
	if (e !== "none") {
		let t = T.exec(e);
		if (t) r = Math.hypot(Number(t[1]), Number(t[2])) || 1;
		else {
			let t = E.exec(e);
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
var O = (e, t, n = .01) => Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n && Math.abs(e.width - t.width) < n && Math.abs(e.height - t.height) < n, k = (e, t) => e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height, A = (e, t) => t.x >= e.x && t.y >= e.y && t.x + t.width <= e.x + e.width && t.y + t.height <= e.y + e.height, j = (e, t, n) => ({
	x: e.x - t,
	y: e.y - n,
	width: e.width + t * 2,
	height: e.height + n * 2
}), M = (e, t, n) => ({
	x: e.x + t,
	y: e.y + n,
	width: e.width,
	height: e.height
}), N = new Float32Array(24), ee = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], te = class {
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
		if (o) return (o.parent !== t || o.scroller !== n || !O(o.rect, r) || !ee(o.radii, i)) && (o.parent = t, o.scroller = n, o.rect = r, o.radii = i, this.changedClips.add(o.id)), o.id;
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
		N.length < e.length && (N = new Float32Array(e.length)), this.fillDeltas(N);
		for (let t = 0; t < e.length; t += 1) if (N[t] !== e[t]) return !0;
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
function P(e) {
	let t = [], n = [];
	ne(e, t, n);
	for (let e = 0; e < n.length; e += 1) {
		let r = n[e];
		r && ne(r, t, n);
	}
	return t;
}
function ne(e, t, n) {
	for (let n of e.drafts) t.push(n);
	let r = [], i = [];
	I(e, i, r, n), r.length > 1 && r.sort((e, t) => e.z - t.z);
	let a = 0;
	for (; a < r.length && (r[a]?.z ?? 0) < 0; a += 1) F(r[a], t, n);
	for (let e of i) t.push(e);
	for (; a < r.length; a += 1) F(r[a], t, n);
}
function F(e, t, n) {
	if (e.context) {
		ne(e, t, n);
		return;
	}
	for (let n of e.drafts) t.push(n);
	I(e, t, null, n);
}
function I(e, t, n, r) {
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
				n && (n.push(i), i.context || L(i, n));
				continue;
			}
			for (let e of i.drafts) t.push(e);
			I(i, t, n, r);
		}
	}
}
function L(e, t) {
	for (let n of e.children) n.kind === "text" || n.state !== "drawn" || n.top || (n.layered ? (t.push(n), n.context || L(n, t)) : L(n, t));
}
var R = 1024, z = 1e-4, B = 0xe8d4a51000;
function re(e, t) {
	let n = e.length, r = [], i = new Int32Array(n).fill(-1);
	for (let t = 0; t < n; t += 1) {
		let n = e[t]?.order ?? NaN;
		if (!Number.isFinite(n) || Math.abs(n) > B) continue;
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
		if (!Number.isFinite(r) && !Number.isFinite(i)) s = 0, c = R;
		else if (!Number.isFinite(r)) s = i - R * (a + 1), c = R;
		else if (!Number.isFinite(i)) s = r, c = R;
		else if (c = (i - r) / (a + 1), s = r, c < z) return !1;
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
		n && o(n, (t + 1) * R);
	}
}
//#endregion
//#region vendor/moerat/src/capture/ledger.ts
var V = class {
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
		this.structural && e && re(P(e), (e) => this.touched.set(e.key, e));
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
		let t = H(e), n = this.sent.get(e.key);
		n && ie(n, t) || (this.sent.set(e.key, t), this.upserts.set(e.key, t), this.removes.delete(e.key));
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
function H(e) {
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
function ie(e, t) {
	return e.kind !== t.kind || e.owner !== t.owner || e.order !== t.order || e.scroller !== t.scroller || e.clip !== t.clip || !U(e.opacity, t.opacity) || !U(e.rect.x, t.rect.x) || !U(e.rect.y, t.rect.y) || !U(e.rect.width, t.rect.width) || !U(e.rect.height, t.rect.height) || e.radii.some((e, n) => !U(e, t.radii[n] ?? 0)) ? !1 : e.kind === "bitmap" && t.kind === "bitmap" ? e.bitmap === t.bitmap && U(e.source.x, t.source.x) && U(e.source.y, t.source.y) && U(e.source.width, t.source.width) && U(e.source.height, t.source.height) : e.kind === "box" && t.kind === "box" ? e.fill.every((e, n) => e === t.fill[n]) && e.borderColor.every((e, n) => e === t.borderColor[n]) && e.border.every((e, n) => U(e, t.border[n] ?? 0)) && e.shadows.length === t.shadows.length && e.shadows.every((e, n) => {
		let r = t.shadows[n];
		return !!r && e.x === r.x && e.y === r.y && e.blur === r.blur && e.spread === r.spread && e.color.every((e, t) => e === r.color[t]);
	}) : !1;
}
//#endregion
//#region vendor/moerat/src/capture/media.ts
var W = /* @__PURE__ */ new Map(), G;
function K(e) {
	if (G ??= new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 }), !G) return !1;
	try {
		return G.clearRect(0, 0, 1, 1), G.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1), G.getImageData(0, 0, 1, 1), !0;
	} catch {
		return G = void 0, !1;
	}
}
var ae = (e) => {
	if (e.startsWith("data:") || e.startsWith("blob:")) return !0;
	try {
		return new URL(e, location.href).origin === location.origin;
	} catch {
		return !1;
	}
}, oe = (e) => /^data:image\/svg\+xml[;,]/i.test(e);
function se(e, t) {
	if (ae(t) && !oe(t)) return !0;
	let n = `${e.crossOrigin ?? ""}|${t}`, r = W.get(n);
	if (r !== void 0) return r;
	let i = K(e);
	return W.size > 2048 && W.clear(), W.set(n, i), i;
}
function ce(e) {
	if (e.srcObject) return !0;
	let t = e.currentSrc || e.src;
	return t ? ae(t) || e.crossOrigin !== null : !1;
}
var le = /* @__PURE__ */ new WeakSet();
function ue(e) {
	return !le.has(e);
}
function de(e, t, n) {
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
	return e.endsWith("%") ? Number.parseFloat(e) / 100 * t : (_(e, t) ?? t / 2) * (e.endsWith("px") ? n : 1);
}
function fe(e, t, n, r, i) {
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
	let [d = "50%", f = "50%"] = g(t, " "), p = n.x + de(d, n.width - s, i), m = n.y + de(f, n.height - c, i), h = Math.max(n.x, p), _ = Math.max(n.y, m), v = Math.min(n.x + n.width, p + s), y = Math.min(n.y + n.height, m + c);
	if (v <= h || y <= _) return null;
	let b = a / s, x = o / c;
	return {
		dest: {
			x: h,
			y: _,
			width: v - h,
			height: y - _
		},
		source: {
			x: (h - p) * b,
			y: (_ - m) * x,
			width: (v - h) * b,
			height: (y - _) * x
		},
		object: {
			width: s,
			height: c
		}
	};
}
var pe = 4096;
function q(e, t, n, r) {
	let i = Math.max(1, t.width * n), a = r ? i / e.width : Math.min(1, i / e.width);
	return a = Math.min(a, pe / e.width, pe / e.height), {
		width: Math.max(1, Math.round(e.width * a)),
		height: Math.max(1, Math.round(e.height * a))
	};
}
var me = (e) => /\.svgz?(\?|#|$)/i.test(e) || e.startsWith("data:image/svg");
function he(e, t) {
	let n = me(e.currentSrc || e.src);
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
async function J(e, t, n) {
	try {
		let r = await createImageBitmap(e, {
			resizeWidth: t,
			resizeHeight: n,
			resizeQuality: "high",
			premultiplyAlpha: "premultiply"
		});
		if (K(r)) return r;
		if (r.close(), e instanceof HTMLImageElement) throw Error("Unreadable decoded bitmap");
		return e instanceof HTMLCanvasElement && le.add(e), null;
	} catch {
		try {
			let r = new OffscreenCanvas(t, n), i = r.getContext("2d");
			if (!i) return null;
			i.drawImage(e, 0, 0, t, n);
			let a = l(r);
			return K(a) ? a : (a.close(), null);
		} catch {
			return null;
		}
	}
}
var ge = 512, Y = /* @__PURE__ */ new Map();
function _e(e, t, n) {
	let r = Y.get(e);
	if (!r) {
		if (Y.size >= ge) {
			for (let [e, t] of Y) if (t.state !== "loading" && (Y.delete(e), Y.size < ge)) break;
		}
		let t = new Image();
		ae(e) || (t.crossOrigin = "anonymous"), t.decoding = "async";
		let n = {
			image: t,
			state: "loading",
			waiting: /* @__PURE__ */ new Map()
		};
		r = n, Y.set(e, n), t.src = e, t.decode().then(() => {
			n.state = se(t, e) ? "ready" : "failed";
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
var ve = class {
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
		for (let t of this.bindings.values()) t.element instanceof HTMLCanvasElement || (t.active = t.size !== null && e(t.element), t.active && t.dirty && t.grab());
	}
	add(e) {
		let t = this.bindings.get(e);
		if (t) return () => this.remove(e, t);
		let n = this.store.owned(`source|${this.next++}`), r = !1, o = [], c = {
			element: e,
			resource: n,
			size: null,
			busy: !1,
			active: !1,
			dirty: !0,
			grab: () => l(),
			stop: () => {
				r = !0;
				for (let e of o) e();
			}
		};
		this.bindings.set(e, c);
		let l = () => {
			if (r || c.busy || n.state === "ready" && n.refs === 0) return;
			let t = e instanceof HTMLVideoElement ? e : null, o = t ? {
				width: t.videoWidth,
				height: t.videoHeight
			} : {
				width: e.width,
				height: e.height
			};
			if (!(o.width > 0 && o.height > 0) || (t ? !ce(t) || t.readyState < 2 : !ue(e))) return;
			let l = c.size ?? o;
			c.dirty = !1;
			let u = t ? s(t, l) : null;
			if (u) {
				let t = n.state !== "ready" || n.width !== i(u) || n.height !== a(u);
				this.store.replace(n, u), t && this.invalidate(e);
				return;
			}
			c.busy = !0, J(e, l.width, l.height).then((t) => {
				if (c.busy = !1, !t) return;
				if (r) {
					t.close();
					return;
				}
				let o = n.state === "ready" && (n.width !== i(t) || n.height !== a(t)), s = n.state !== "ready";
				this.store.replace(n, t), (o || s) && this.invalidate(e), this.onFrame();
			}, () => {
				c.busy = !1;
			});
		};
		if (e instanceof HTMLVideoElement) {
			let t = () => {
				c.dirty = !0, c.active && this.onFrame();
			};
			if (typeof e.requestVideoFrameCallback == "function") {
				let n = 0, i = () => {
					r || (n = e.requestVideoFrameCallback(i), t());
				};
				n = e.requestVideoFrameCallback(i), o.push(() => e.cancelVideoFrameCallback(n));
			} else {
				let n = 0, i = () => {
					n = 0, !(r || e.paused || e.ended) && (t(), n = requestAnimationFrame(i));
				}, a = () => {
					n ||= requestAnimationFrame(i);
				};
				e.addEventListener("play", a), o.push(() => {
					e.removeEventListener("play", a), cancelAnimationFrame(n);
				}), a();
			}
			let n = () => {
				t(), this.invalidate(e);
			};
			e.addEventListener("seeked", n), e.addEventListener("loadeddata", n), o.push(() => {
				e.removeEventListener("seeked", n), e.removeEventListener("loadeddata", n);
			});
		} else {
			let t = 0, n = !0, i = () => {
				t = 0, !(r || !n) && (l(), t = requestAnimationFrame(i));
			}, a = typeof IntersectionObserver < "u" ? new IntersectionObserver((e) => {
				n = e.some((e) => e.isIntersecting), n && !t && (t = requestAnimationFrame(i));
			}) : null;
			a?.observe(e), o.push(() => {
				a?.disconnect(), cancelAnimationFrame(t);
			}), t = requestAnimationFrame(i);
		}
		return e instanceof HTMLCanvasElement && l(), this.invalidate(e), () => this.remove(e, c);
	}
	remove(e, t) {
		this.bindings.get(e) === t && (t.stop(), this.bindings.delete(e), this.store.drop(t.resource), this.invalidate(e));
	}
	dispose() {
		for (let e of this.bindings.values()) e.stop();
		this.bindings.clear();
	}
}, ye = /* @__PURE__ */ "fill.fill-opacity.fill-rule.stroke.stroke-width.stroke-opacity.stroke-linecap.stroke-linejoin.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.opacity.color.stop-color.stop-opacity.flood-color.flood-opacity.clip-rule.paint-order.vector-effect.visibility.font-family.font-size.font-weight.font-style.text-anchor.dominant-baseline.letter-spacing".split("."), be = /* @__PURE__ */ new WeakMap(), xe = /* @__PURE__ */ new WeakMap(), Se = null;
function Ce(e) {
	be.set(e, (be.get(e) ?? 0) + 1);
}
var we = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/g;
function Te(e, t, n, r) {
	let i = [
		be.get(e) ?? 0,
		t.color,
		t.fill,
		t.stroke,
		t.strokeWidth,
		t.opacity,
		Math.round(n * 100),
		Math.round(r * 100)
	].join("|"), a = xe.get(e);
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
		for (let e of ye) {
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
	for (let e of u.matchAll(we)) e[1] && l.add(e[1]);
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
	Se ??= new XMLSerializer();
	let f = Se.serializeToString(o);
	return xe.set(e, {
		signature: i,
		markup: f
	}), f;
}
async function Ee(e, t, n) {
	let r = new Image();
	r.decoding = "async", r.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
	try {
		await r.decode();
	} catch {
		return null;
	}
	let i = new OffscreenCanvas(t, n), a = i.getContext("2d");
	return a ? (a.drawImage(r, 0, 0, t, n), l(i)) : null;
}
//#endregion
//#region vendor/moerat/src/capture/text.ts
var De = {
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
function Oe(e, t) {
	let r = e.webkitTextFillColor || e.color, i = n(r);
	if (!i || i[3] <= 0) return null;
	let a = h(e.fontSize);
	if (!(a > 0)) return null;
	let o = e.fontStyle.startsWith("oblique") ? "oblique" : e.fontStyle, s = e.fontVariantCaps || "normal", c = De[e.fontStretch] ?? (e.fontStretch.endsWith("%") ? "normal" : e.fontStretch || "normal"), l = e.fontWeight, u = `${o} ${s === "small-caps" ? "small-caps " : ""}${l} ${a}px ${e.fontFamily}`, d = e.letterSpacing === "normal" ? 0 : h(e.letterSpacing), f = e.wordSpacing === "normal" ? 0 : h(e.wordSpacing), p = e.textAlign, m = p === "justify", g = e.whiteSpace, _ = e.textTransform, v = e.direction === "rtl" ? "rtl" : "ltr", y = e.fontKerning || "auto", b = w(e.textShadow), x = Number.parseFloat(e.tabSize) || 8, S = t.map((e) => `${e.underline ? "u" : ""}${e.overline ? "o" : ""}${e.lineThrough ? "s" : ""}${e.color}/${e.thickness}/${e.offset}`).join(";");
	return {
		font: u,
		size: a,
		color: r,
		direction: v,
		letterSpacing: d,
		wordSpacing: f,
		justify: m,
		align: p,
		whiteSpace: g,
		transform: _,
		stretch: c,
		caps: s,
		kerning: y,
		shadows: b,
		decorations: t,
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
var ke = null, Ae = "";
function je() {
	return ke ||= new OffscreenCanvas(1, 1).getContext("2d"), ke;
}
function Me(e, t) {
	e.font = t.font, e.fontKerning = t.kerning === "none" ? "none" : t.kerning === "normal" ? "normal" : "auto", e.fontStretch = t.stretch, t.caps !== "small-caps" && (e.fontVariantCaps = t.caps), e.letterSpacing = `${t.letterSpacing}px`, e.wordSpacing = `${t.wordSpacing}px`;
}
var Ne = () => {
	let e = je();
	return !!e && "letterSpacing" in e && "wordSpacing" in e;
}, Pe = null, Fe = () => Pe ??= Ne(), Ie = /* @__PURE__ */ new Map();
function Le(e) {
	let t = Ie.get(e.font);
	if (t) return t;
	let n = je(), r = {
		ascent: e.size * .8,
		descent: e.size * .2,
		xHeight: e.size * .5
	};
	if (n) {
		n.font = e.font, Ae = "";
		let t = n.measureText("Hxg"), i = n.measureText("x"), a = t.fontBoundingBoxAscent, o = t.fontBoundingBoxDescent;
		r = {
			ascent: Number.isFinite(a) && a > 0 ? a : t.actualBoundingBoxAscent || e.size * .8,
			descent: Number.isFinite(o) && o >= 0 ? o : t.actualBoundingBoxDescent || e.size * .2,
			xHeight: i.actualBoundingBoxAscent || e.size * .5
		};
	}
	return Ie.size > 512 && Ie.clear(), Ie.set(e.font, r), r;
}
function X(e, t) {
	let n = je();
	if (!n) return e.length * t.size * .5;
	Ae !== t.key && (Me(n, t), Ae = t.key);
	let r = n.measureText(e).width;
	return Fe() ? r : r + t.letterSpacing * [...e].length;
}
function Re() {
	Ie.clear(), Ae = "";
}
function ze(e) {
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
var Be = /\s/;
function Ve(e) {
	return e <= 32 ? e === 32 || e >= 9 && e <= 13 : e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function He(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (!Ve(r) && (t.push(n), r >= 55296 && r <= 56319)) {
			let t = e.charCodeAt(n + 1);
			t >= 56320 && t <= 57343 && (n += 1);
		}
	}
	return t;
}
function Ue(e, t, n, r, i) {
	let a = t.data, o = n.length, s = Array(o + 1).fill(-1);
	if (s[0] = 0, s[o] = a.length, o <= 1) return s;
	let c = i === "pre" ? We(a, n.length) : null;
	if (c) return c;
	let l = He(a), u = l.length, d = /* @__PURE__ */ new Map(), f = (e) => {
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
function We(e, t) {
	if (!e.includes("\n")) return null;
	let n = [], r = 0;
	for (let t of e.split("\n")) t.length > 0 && n.push(r), r += t.length + 1;
	return n.length === t ? (n.push(e.length), n) : null;
}
function Ge(e, t, n) {
	e.setStart(t, n), e.setEnd(t, n + 1);
	let r = e.getClientRects();
	for (let e = 0; e < r.length; e += 1) if ((r[e]?.width ?? 0) > .5) return !0;
	return !1;
}
var Ke = /[\t\n\r\f ]+/g;
function qe(e, t, n, r) {
	let i = e, a = t.whiteSpace;
	if (a === "pre" || a === "pre-wrap" || a === "break-spaces" ? (i = i.replace(/\r?\n/g, ""), i.includes("	") && (i = Je(i, t.tabSize))) : (i = i.replace(Ke, " "), !n && i.startsWith(" ") && (i = i.slice(1))), i = i.replace(/\s+$/u, ""), i.includes("­")) {
		let e = !r && i.endsWith("­");
		i = i.replaceAll("­", "") + (e ? "-" : "");
	}
	return ht(i, t.transform);
}
function Je(e, t) {
	let n = "", r = 0;
	for (let i of e) if (i === "	") {
		let e = t - r % t;
		n += " ".repeat(e), r += e;
	} else n += i, r += 1;
	return n;
}
function Ye(e, t, n) {
	if (X(e, t) <= n + .5) return e;
	let r = [...e], i = 0, a = r.length;
	for (; i < a;) {
		let e = i + a + 1 >> 1;
		X(`${r.slice(0, e).join("")}…`, t) <= n + .5 ? i = e : a = e - 1;
	}
	return `${r.slice(0, i).join("")}…`;
}
var Xe = (e) => {
	for (let t = 0; t < e.length; t += 1) if (!Be.test(e[t] ?? "")) return !0;
	return !1;
};
function Ze(e, t) {
	return t * (Math.abs(e - 1) < .01 ? 1 : Math.min(4, Math.max(.125, Math.round(e * 8) / 8)));
}
var Qe = (e, t) => {
	let n = e * t;
	return Math.round((n - Math.floor(n)) * 4) / 4;
}, $e = (e) => e.subpixel !== !1 && Math.abs(e.zoom - 1) < .01 ? Qe(e.box.x, e.dpr) : 0;
function et(e) {
	let t = Ze(e.zoom, e.dpr), n = Math.round(e.box.width / e.zoom * 4), r = Math.round(e.box.height / e.zoom * 4), i = $e(e);
	return `t|${e.text}|${e.style.key}|${t}|${n}x${r}|${i}|${+!!e.fill}`;
}
var Z = null, tt = null, Q = null, nt = null, rt = 8192;
function it(e) {
	let { style: t, zoom: n } = e, r = Ze(n, e.dpr), i = e.box.width / n, a = e.box.height / n, o = Le(t), s = a * (o.ascent / (o.ascent + o.descent || 1)), c = 0, l = 0, u = 0, d = 0;
	for (let [e, n, r] of t.shadows) c = Math.max(c, r - e), l = Math.max(l, r + e), u = Math.max(u, r - n), d = Math.max(d, r + n);
	let f = t.size * .35, p = t.size * .3 + u, m = t.size * .4 + d;
	(i + f * 2 + c + l) * r > rt && (r = rt / (i + f * 2 + c + l));
	let h = Math.ceil((f + c) * r), g = Math.ceil(p * r), _ = $e(e), v = Math.max(1, h + Math.ceil(i * r + _) + Math.ceil((f + l) * r)), y = g + Math.round(s * r), b = Math.max(1, y + Math.ceil((a - s + m) * r));
	if (b > rt) return null;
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
function at(e, t, n, r, i, a, o) {
	let { style: s } = t, { scale: c, width: l, baseline: u, pixelWidth: d, pixelHeight: f } = n, p = o && s.shadows.length > 0;
	p && (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.beginPath(), e.rect(r, i, d, f), e.clip()), e.setTransform(c, 0, 0, c, r, i), (p || a !== s.key) && (Me(e, s), e.textBaseline = "alphabetic", e.direction = s.direction, e.textAlign = "start", a = s.key), e.fillStyle = s.color;
	let m = n.meta.left, h = u / c, g = s.direction === "rtl", _ = g ? m + l : m, v = t.text, y = 0;
	if (t.fill && v.includes(" ")) {
		let e = X(v, s), t = v.split(" ").length - 1;
		l - e > .5 && t > 0 && (y = (l - e) / t);
	}
	let b = (t) => {
		if (y > 0 && !Fe()) {
			dt(e, v, s, _ + t, h, y, g);
			return;
		}
		if (y > 0 && (e.wordSpacing = `${s.wordSpacing + y}px`), s.letterSpacing !== 0 && !Fe() && !g) {
			pt(e, v, s, _ + t, h);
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
	if (b(0), y > 0 && Fe() && (e.wordSpacing = `${s.wordSpacing}px`), s.decorations.length) {
		let t = Le(s);
		for (let n of s.decorations) {
			e.fillStyle = n.color;
			let r = n.thickness > 0 ? n.thickness : Math.max(1 / c, s.size / 14), i = m;
			if (n.underline) {
				let t = h + Math.max(1 / c, s.size * .09) + n.offset;
				e.fillRect(i, lt(t, c), l, ut(r, c));
			}
			n.overline && e.fillRect(i, lt(h - t.ascent, c), l, ut(r, c)), n.lineThrough && e.fillRect(i, lt(h - t.xHeight / 2 - r / 2, c), l, ut(r, c));
		}
	}
	return p ? (e.restore(), "") : a;
}
function ot(e, t) {
	if (typeof OffscreenCanvas > "u") return null;
	let n = t ?? it(e);
	if (!n) return null;
	Z ? (Z.width = n.pixelWidth, Z.height = n.pixelHeight) : (Z = new OffscreenCanvas(n.pixelWidth, n.pixelHeight), tt = Z.getContext("2d"));
	let r = tt;
	return !Z || !r ? null : (at(r, e, n, 0, 0, "", !1), {
		image: l(Z),
		meta: n.meta
	});
}
function st(e, t, n) {
	if (typeof OffscreenCanvas > "u" || !e.length) return null;
	Q ? (Q.width = t, Q.height = n) : (Q = new OffscreenCanvas(t, n), nt = Q.getContext("2d"));
	let r = nt;
	if (!Q || !r) return null;
	let i = e.length > 1 ? [...e].sort(ct) : e, a = "";
	for (let e = 0; e < i.length; e += 1) {
		let t = i[e];
		a = at(r, t.run, t.layout, t.x, t.y, a, !0);
	}
	return l(Q);
}
function ct(e, t) {
	let n = e.run.style.key, r = t.run.style.key;
	return n < r ? -1 : +(n > r);
}
var lt = (e, t) => Math.round(e * t) / t, ut = (e, t) => Math.max(1, Math.round(e * t)) / t;
function dt(e, t, n, r, i, a, o) {
	let s = t.split(" "), c = X(" ", n) + a, l = r;
	for (let t of s) {
		t && e.fillText(t, l, i);
		let r = X(t, n) + c;
		l += o ? -r : r;
	}
}
var ft = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function pt(e, t, n, r, i) {
	let a = ft ? Array.from(ft.segment(t), (e) => e.segment) : [...t], o = r;
	for (let t of a) e.fillText(t, o, i), o += X(t, n);
}
function mt(e, t, n, r, i) {
	let a = t / r.scale, o = e.x - r.left * t, s = e.y + r.ascent * t - r.baseline * a;
	return Math.abs(t - 1) < .01 && (o = Math.round(o * n) / n, s = Math.round((e.y + r.ascent) * n) / n - r.baseline / r.scale), {
		x: o,
		y: s,
		width: i.width * a,
		height: i.height * a
	};
}
function ht(e, t) {
	switch (t) {
		case "uppercase": return e.toUpperCase();
		case "lowercase": return e.toLowerCase();
		case "capitalize": return e.replace(/(^|[\s\p{P}])(\p{Ll})/gu, (e, t, n) => t + n.toUpperCase());
		default: return e;
	}
}
//#endregion
//#region vendor/moerat/src/capture/paint.ts
var gt = /^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^)]*))\s*\)$/, _t = /^(repeating-)?(linear|radial|conic)-gradient\(/, vt = 4 * 1024 * 1024, yt = 384, bt = (e, t) => e[t] ?? e[t % Math.max(1, e.length)] ?? "", xt = null, St = null;
function Ct(e, t, n, r, i, a, o, s, c) {
	let u = g(n, ",");
	if (!u.length || !(r > 0 && i > 0)) return null;
	let d = g(t.backgroundSize, ","), f = g(t.backgroundPositionX, ","), p = g(t.backgroundPositionY, ","), m = g(t.backgroundRepeat, ","), _ = g(t.backgroundOrigin, ","), v = g(t.backgroundClip, ","), y = [], b = "";
	for (let t = 0; t < u.length; t += 1) {
		let n = u[t] ?? "none", r = bt(v, t) || "border-box";
		if (n === "none" || r === "text") continue;
		let i = null, a = null, o = gt.exec(n);
		if (o) {
			if (i = (o[1] ?? o[2] ?? o[3] ?? "").replace(/\\(.)/g, "$1").trim(), !i || (a = _e(i, e, c), !a)) continue;
			b += `${a.naturalWidth}x${a.naturalHeight};`;
		} else if (!_t.test(n)) continue;
		y.push({
			text: n,
			url: i,
			image: a,
			size: bt(d, t) || "auto",
			x: bt(f, t) || "0%",
			y: bt(p, t) || "0%",
			repeat: bt(m, t) || "repeat",
			origin: bt(_, t) || "padding-box",
			clip: r
		});
	}
	if (!y.length) return null;
	let x = r / o, S = i / o, C = a.map((e) => e / o), w = [
		h(t.paddingTop),
		h(t.paddingRight),
		h(t.paddingBottom),
		h(t.paddingLeft)
	], T = s * o;
	if (y.every((e) => !e.url && !e.text.startsWith("repeating-"))) {
		let e = Math.max(x, S);
		e * T > yt && (T = yt / e);
	}
	x * S * T * T > vt && (T = Math.sqrt(vt / (x * S))), T = Math.min(T, 4096 / x, 4096 / S);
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
			xt ? (xt.width = e, xt.height = t) : (xt = new OffscreenCanvas(e, t), St = xt.getContext("2d"));
			let n = xt, r = St;
			if (!r) return null;
			r.scale(T, T);
			for (let e = y.length - 1; e >= 0; --e) {
				let t = y[e];
				t && Et(r, t, D(t.origin), D(t.clip), T);
			}
			return l(n);
		}
	};
}
function wt(e, t) {
	let n = e.split(" ");
	if (n.length === 2) {
		let e = _(n[1] ?? "", t) ?? 0;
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
	return r ? Number(r[1]) / 100 * t + (r[2] === "-" ? -1 : 1) * Number(r[3]) : _(e, t) ?? 0;
}
function Tt(e, t, n) {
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
	let [r = "auto", i = "auto"] = e.split(" "), a = r === "auto" ? null : _(r, t.width), o = i === "auto" ? null : _(i, t.height);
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
function Et(e, t, n, r, i) {
	if (r.width <= 0 || r.height <= 0) return;
	let a = t.image ? {
		width: t.image.naturalWidth || 1,
		height: t.image.naturalHeight || 1
	} : null, o = Tt(t.size, n, a);
	if (!(o.width > 0 && o.height > 0)) return;
	let s = n.x + wt(t.x, n.width - o.width), c = n.y + wt(t.y, n.height - o.height), [l, u] = Dt(t.repeat);
	if (e.save(), e.beginPath(), e.rect(r.x, r.y, r.width, r.height), e.clip(), !l && !u) {
		t.image ? e.drawImage(t.image, s, c, o.width, o.height) : (e.translate(s, c), Wt(e, t.text, o.width, o.height)), e.restore();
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
		r.scale(f / o.width, p / o.height), Wt(r, t.text, o.width, o.height), d = n;
	}
	let m = e.createPattern(d, l && u ? "repeat" : l ? "repeat-x" : "repeat-y");
	m && (m.setTransform(new DOMMatrix().translateSelf(s, c).scaleSelf(o.width / f, o.height / p)), e.fillStyle = m, e.fillRect(r.x, r.y, r.width, r.height)), e.restore();
}
function Dt(e) {
	switch (e) {
		case "no-repeat": return [!1, !1];
		case "repeat-x": return [!0, !1];
		case "repeat-y": return [!1, !0];
	}
	let [t = "repeat", n = t] = e.split(" ");
	return [t !== "no-repeat", n !== "no-repeat"];
}
var Ot = new Set([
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
]), kt = /^-?[\d.]+(?:e-?\d+)?(deg|rad|grad|turn|px|%)?$/i;
function At(e) {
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
function jt(e, t) {
	if (e.endsWith("%")) return Number.parseFloat(e) / 100;
	if (e.endsWith("px")) return t > 0 ? Number.parseFloat(e) / t : 0;
	let n = At(e);
	if (n !== null && /[a-z]$/i.test(e)) return n / (Math.PI * 2);
	let r = Number.parseFloat(e);
	return Number.isFinite(r) && r === 0 ? 0 : null;
}
function Mt(e, t) {
	let r = [];
	for (let i of e) {
		let e = g(i, " "), a = [];
		for (; e.length > 1 && kt.test(e[e.length - 1] ?? "");) a.unshift(e.pop() ?? "");
		if (e.length === 1 && kt.test(e[0] ?? "")) continue;
		let o = n(e.join(" "));
		if (o) {
			a.length || r.push({
				color: o,
				pos: null
			});
			for (let e of a) r.push({
				color: o,
				pos: jt(e, t)
			});
		}
	}
	return r;
}
function Nt(e) {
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
function Pt(e, t, n) {
	let r = e[0]?.pos ?? 0, i = (e[e.length - 1]?.pos ?? 0) - r;
	if (!(i > 1e-6)) return e;
	let a = Math.floor((t - r) / i), o = Math.ceil((n - r) / i), s = [];
	for (let t = a; t <= o && s.length < 2048; t += 1) for (let n of e) s.push({
		color: n.color,
		pos: n.pos + t * i
	});
	return s;
}
var Ft = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, It = (e) => e <= .0031308 ? e * 12.92 : 1.055 * Math.max(0, e) ** (1 / 2.4) - .055;
function Lt([e, t, n]) {
	let r = Ft(e), i = Ft(t), a = Ft(n), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}
function Rt([e, t, n]) {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return [
		It(4.0767416621 * r - 3.3077115913 * i + .2309699292 * a),
		It(-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a),
		It(-.0041960863 * r - .7034186147 * i + 1.707614701 * a)
	];
}
function zt(e, t, n, r) {
	let i = e[3] + (t[3] - e[3]) * n;
	if (i <= 0) return [
		0,
		0,
		0,
		0
	];
	if (r) {
		let r = Lt(e), a = Lt(t), [o, s, c] = Rt([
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
var Bt = 8, Vt = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3];
function Ht(t, n, r, i, a) {
	let o = i - r || 1, s = (e) => Math.min(1, Math.max(0, (e - r) / o));
	for (let o = 0; o < n.length; o += 1) {
		let c = n[o];
		if (!c) continue;
		t.addColorStop(s(c.pos), e(c.color));
		let l = n[o + 1];
		if (!(!l || l.pos <= c.pos || Vt(c.color, l.color)) && !(c.pos < r && l.pos < r || c.pos > i && l.pos > i)) for (let n = 1; n < Bt; n += 1) {
			let r = n / Bt;
			t.addColorStop(s(c.pos + (l.pos - c.pos) * r), e(zt(c.color, l.color, r, a)));
		}
	}
}
function Ut(e) {
	let t = e.indexOf("in");
	if (t < 0) return !1;
	let n = e[t + 1] ?? "", r = t + 2;
	return e[r + 1] === "hue" && (r += 2), e.splice(t, r - t), n === "oklab" || n === "oklch";
}
function Wt(e, t, n, r) {
	let i = _t.exec(t);
	if (!i) return;
	let a = !!i[1], o = i[2], s = g(t.slice(i[0].length, t.lastIndexOf(")")), ","), c = g(s[0] ?? "", " "), l = Ot.has(c[0] ?? "") || kt.test(c[0] ?? ""), u = l ? c : [], d = l ? s.slice(1) : s, f = Ut(u);
	if (o === "linear") {
		let t = Math.PI;
		if (u[0] === "to") {
			let e = new Set(u.slice(1)), i = e.has("right") ? 1 : e.has("left") ? -1 : 0, a = e.has("bottom") ? 1 : e.has("top") ? -1 : 0;
			t = i && a ? Math.atan2(i * r, -(a * n)) : i > 0 ? Math.PI / 2 : i < 0 ? -Math.PI / 2 : a < 0 ? 0 : Math.PI;
		} else u[0] && (t = At(u[0]) ?? Math.PI);
		let i = Math.sin(t), o = Math.cos(t), s = Math.abs(n * i) + Math.abs(r * o), c = Nt(Mt(d, s));
		if (!c.length) return;
		a && (c = Pt(c, 0, 1));
		let l = c[0]?.pos ?? 0, p = c[c.length - 1]?.pos ?? 1;
		p - l < 1e-6 && (p = l + 1e-6);
		let m = n / 2, h = r / 2, g = (e) => [m + i * s * (e - .5), h - o * s * (e - .5)], [_, v] = g(l), [y, b] = g(p), x = e.createLinearGradient(_, v, y, b);
		Ht(x, c, l, p, f), e.fillStyle = x, e.fillRect(0, 0, n, r);
		return;
	}
	let p = u.indexOf("at"), m = n / 2, h = r / 2;
	if (p >= 0) {
		let [e = "center", t = "center"] = u.slice(p + 1);
		(e === "top" || e === "bottom" || t === "left" || t === "right") && ([e, t] = [t, e]), m = wt(e, n), h = wt(t, r);
	}
	let v = p >= 0 ? u.slice(0, p) : u;
	if (o === "conic") {
		let t = v.indexOf("from"), i = t >= 0 ? At(v[t + 1] ?? "0") ?? 0 : 0, o = Nt(Mt(d, 1));
		if (!o.length) return;
		a && (o = Pt(o, 0, 1));
		let s = e.createConicGradient(i - Math.PI / 2, m, h);
		Ht(s, o, 0, 1, f), e.fillStyle = s, e.fillRect(0, 0, n, r);
		return;
	}
	let y = v.includes("circle") || !v.includes("ellipse") && v.filter((e) => kt.test(e)).length === 1, b = v.filter((e) => kt.test(e)), x = v.find((e) => e.startsWith("closest-") || e.startsWith("farthest-")) ?? "farthest-corner", S = [m, n - m].map(Math.abs), C = [h, r - h].map(Math.abs), w = {
		x: Math.min(...S),
		y: Math.min(...C)
	}, T = {
		x: Math.max(...S),
		y: Math.max(...C)
	}, E, D;
	if (b.length) E = _(b[0] ?? "0", n) ?? 0, D = y ? E : _(b[1] ?? b[0] ?? "0", r) ?? E;
	else {
		let e = x.endsWith("side"), t = x.startsWith("closest") ? w : T;
		y ? (E = D = e ? Math.min(t.x, t.y) : Math.hypot(t.x, t.y), e && x.startsWith("farthest") && (E = D = Math.max(t.x, t.y))) : e ? (E = t.x, D = t.y) : (E = t.x * Math.SQRT2, D = t.y * Math.SQRT2);
	}
	E = Math.max(E, .001), D = Math.max(D, .001);
	let O = Nt(Mt(d, E));
	if (!O.length) return;
	for (let e of O) e.pos = Math.max(0, e.pos);
	if (a) {
		let e = Math.max(...[0, n].flatMap((e) => [0, r].map((t) => Math.hypot((e - m) / E, (t - h) / D))));
		O = Pt(O, 0, e);
	}
	let k = O[0]?.pos ?? 0, A = O[O.length - 1]?.pos ?? 1;
	A - k < 1e-6 && (A = k + 1e-6);
	let j = e.createRadialGradient(m, h, k * E, m, h, A * E);
	Ht(j, O, k, A, f);
	let M = D / E;
	e.save(), e.translate(0, h), e.scale(1, M), e.translate(0, -h), e.fillStyle = j, e.fillRect(0, h - h / M, n, r / M), e.restore();
}
//#endregion
//#region vendor/moerat/src/capture/walk.ts
var Gt = new Set([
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
]), Kt = new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"hidden",
	"image"
]), qt = new Set([
	"button",
	"submit",
	"reset"
]), Jt = [
	.5,
	.5,
	.5,
	.18
], Yt = 1e7, Xt = "data-lg-labels", Zt = "data-lg-lifted", Qt = 1024, $t = 512, en = 1, tn = {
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
}, nn = {
	...tn,
	state: "failed",
	waiting: /* @__PURE__ */ new Set()
}, rn = 0, an = 1, on = 2, sn = (e) => e === 0 ? rn : 4 + e * 2, cn = (e) => 3 + e * 2, ln = (e) => e.nodeType === 1, un = (e) => e.nodeType === 3;
function dn(e, t) {
	try {
		return e.matches(t);
	} catch {
		return !1;
	}
}
function fn(e, t) {
	return e.owner === t.owner && e.flow.scroller === t.flow.scroller && e.flow.clip === t.flow.clip && e.abs.scroller === t.abs.scroller && e.abs.clip === t.abs.clip && e.fixed.scroller === t.fixed.scroller && e.fixed.clip === t.fixed.clip && Math.abs(e.opacity - t.opacity) < 1e-4 && Math.abs(e.zoom - t.zoom) < 1e-4 && e.flexItem === t.flexItem && e.decorations.length === t.decorations.length && e.decorations.every((e, n) => {
		let r = t.decorations[n];
		return !!r && e.underline === r.underline && e.overline === r.overline && e.lineThrough === r.lineThrough && e.color === r.color && e.thickness === r.thickness && e.offset === r.offset;
	}) && (e.ellipsis === t.ellipsis || !!e.ellipsis && !!t.ellipsis && e.ellipsis.left === t.ellipsis.left && e.ellipsis.right === t.ellipsis.right);
}
function pn() {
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
function mn(e) {
	if (e.shadowRoot) return e.shadowRoot.childNodes;
	if (e instanceof HTMLSlotElement) {
		let t = e.assignedNodes({ flatten: !0 });
		return t.length ? t : e.childNodes;
	}
	return e.childNodes;
}
var hn = class {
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
	epoch = 0;
	constructor(e, t, n, r, i) {
		this.root = e, this.frames = t, this.store = n, this.ledger = r, this.host = i;
	}
	begin(e, t) {
		this.dpr = devicePixelRatio || 1, this.frames.begin();
		let n = this.frames.scrollers.get(0), r = this.frames.scrollers.get(1);
		if (n && (t || !n.cull)) {
			let e = this.frames.chain(0), t = innerWidth, r = innerHeight;
			n.cull = j({
				x: e.x,
				y: e.y,
				width: t,
				height: r
			}, t, r);
		}
		r && (t || !r.cull) && (r.cull = j({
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
		for (let e of this.lifted) e.setAttribute(Xt, ""), e.removeAttribute(Zt);
		this.lifted = [];
	}
	flushText() {
		if (!this.pendingText.size) return;
		let e = [], t = [];
		for (let n of this.pendingText.values()) {
			let r = n.waiters.filter((e) => e.draft.res === tn);
			if (r.length) {
				n.waiters.length = 0;
				for (let e of r) n.waiters.push(e);
				n.layout.pixelWidth <= Qt && n.layout.pixelHeight <= $t ? t.push(n) : e.push(n);
			}
		}
		this.pendingText.clear(), t.length === 1 && e.push(t.pop());
		for (let t of e) {
			let e = ot(t.run, t.layout);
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
				let r = st(e.map(({ group: e, x: t, y: n }) => ({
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
				r > 0 && r + t > Qt && (i += a + en, r = 0, a = 0), i + c > $t && n.length > 0 && (e(n, o, i + a), n = [], r = 0, i = 0, a = 0, o = 0), n.push({
					group: s,
					x: r,
					y: i
				}), r += t + en, r - en > o && (o = r - en), c > a && (a = c);
			}
			if (n.length && e(n, o, i + a), this.textCache.size > 1024) for (let [e, t] of this.textCache) t.res.state !== "ready" && this.textCache.delete(e);
		}
	}
	discardPending(e) {
		for (let { draft: t, record: n } of e.waiters) {
			t.res = nn;
			let e = n.drafts.indexOf(t);
			e >= 0 && n.drafts.splice(e, 1);
		}
		this.ledger.markStructural();
	}
	lift(e) {
		e.hasAttribute(Xt) && (e.setAttribute(Zt, ""), e.removeAttribute(Xt), this.lifted.push(e));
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
		if (n && !k(e, n)) return !1;
		if (t.clip && this.frames.clipScroller(t.clip) === t.scroller) {
			let n = this.frames.clipRect(t.clip);
			if (n && !k(e, n)) return !1;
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
		return (a || s !== i.state || c !== i.layered || l !== i.context || u !== i.z || d !== i.top || !gn(f, i.drafts) || !_n(o, p, i.children)) && this.ledger.markStructural(), i;
	}
	reconcile(e) {
		if (e.state === "hidden") return;
		let t = e.el.getBoundingClientRect(), n = this.frames.normalise(t, e.boxScroller);
		if (e.state === "culled") {
			let t = this.cullOf(e.boxScroller);
			!t || k(n, t) ? this.walk(e.el, e.input, e.parent, !0) : e.rect = n;
			return;
		}
		if (!O(n, e.rect)) {
			if (Math.abs(n.width - e.rect.width) < .01 && Math.abs(n.height - e.rect.height) < .01) {
				this.translate(e, n.x - e.rect.x, n.y - e.rect.y);
				return;
			}
			this.walk(e.el, e.input, e.parent, !1);
		}
	}
	translate(e, t, n) {
		e.rect = M(e.rect, t, n);
		for (let r of e.drafts) this.move(r, t, n);
		if (e.clip && this.frames.shiftClip(e.clip, t, n), e.scroller) {
			let r = this.frames.scrollers.get(e.scroller);
			r?.cull && (r.cull = M(r.cull, t, n));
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
		e.rect = M(e.rect, t, n), this.ledger.touch(e);
	}
	retireDraft(e) {
		if (e.kind === "bitmap") {
			if (e.res === tn) {
				e.res = nn;
				return;
			}
			if (e.res === nn) return;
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
		t.drafts.push(e), !(e.kind === "bitmap" && e.res === tn) && this.ledger.adopt(e);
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
		e.top = c === "DIALOG" && dn(n, ":modal") || n.hasAttribute("popover") && dn(n, ":popover-open");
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
		let m = a.transform, g = a.scale, _ = a.rotate, v = a.translate, S = r.zoom * D(m, g, a.zoom), C = s !== "static", w = a.zIndex, T = (C || r.flexItem) && w !== "auto" ? Number.parseInt(w, 10) || 0 : null, E = (e) => !!e && e !== "none", O = m !== "none" || E(g) || E(_) || E(v), k = a.filter, A = a.contain, N = A !== "none" && /paint|strict|content|layout/.test(A);
		e.context = n === this.root || T !== null || s === "fixed" || s === "sticky" || p < 1 || O || k !== "none" || a.isolation === "isolate" || a.mixBlendMode !== "normal" || N, e.layered = n !== this.root && (C || e.context), e.z = T ?? 0, s === "sticky" && this.frames.scrollers.get(l.scroller)?.sticky.add(e);
		let ee = r.opacity * p, te = {
			owner: r.owner,
			scroller: l.scroller,
			clip: l.clip,
			opacity: ee
		}, P = [
			h(a.borderTopWidth) * S,
			h(a.borderRightWidth) * S,
			h(a.borderBottomWidth) * S,
			h(a.borderLeftWidth) * S
		], ne = null, F = () => ne ??= y(a, d.width / S, d.height / S, S), I = n === document.documentElement || n === document.body;
		if (!i?.body) {
			this.box(e, a, d, P, te, o, S, F, I);
			let t = a.backgroundImage;
			t !== "none" && !I && this.background(e, a, t, d, P, te, S, F);
		}
		let L = i ? i.id : r.owner;
		if (o === "list-item" && this.marker(e, a, d, P, {
			...te,
			owner: L
		}, S), this.content(e, a, c, d, P, te, S, F)) return;
		let R = l, z = a.overflowX, B = a.overflowY, re = o === "inline" ? r.ellipsis : null;
		if ((z !== "visible" || B !== "visible") && !I) {
			let t = x(d, P[0], P[1], P[2], P[3]), r = {
				x: z === "visible" ? t.x - Yt : t.x,
				y: B === "visible" ? t.y - Yt : t.y,
				width: z === "visible" ? t.width + Yt * 2 : t.width,
				height: B === "visible" ? t.height + Yt * 2 : t.height
			}, i = this.frames.ensureClip(n, l.clip, l.scroller, r, b(F(), P[0], P[1], P[2], P[3]));
			e.clip = i;
			let o = /^(auto|scroll)$/.test(z) || /^(auto|scroll)$/.test(B), s = (z === "hidden" || B === "hidden") && (n.scrollTop !== 0 || n.scrollLeft !== 0 || !!this.frames.scrollerFor(n));
			if (o || s) {
				let r = this.frames.ensureScroller(n, l.scroller, S, i, L);
				e.scroller = r.id;
				let a = this.frames.chain(l.scroller), o = this.frames.chain(r.id), s = M(t, o.x - a.x, o.y - a.y);
				r.cull = j(s, Math.max(s.width, 256), Math.max(s.height, 256)), R = {
					scroller: r.id,
					clip: i
				}, this.host.watch(n);
			} else if (R = {
				scroller: l.scroller,
				clip: i
			}, a.textOverflow === "ellipsis" && z !== "visible") {
				let e = x(t, h(a.paddingTop) * S, h(a.paddingRight) * S, h(a.paddingBottom) * S, h(a.paddingLeft) * S);
				re = {
					scroller: l.scroller,
					left: e.x,
					right: e.x + e.width
				};
			}
		}
		let V = a.textDecorationLine, H = o.startsWith("inline-") || s === "absolute" || s === "fixed" ? [] : r.decorations;
		if (V && V !== "none") {
			let e = {
				underline: V.includes("underline"),
				overline: V.includes("overline"),
				lineThrough: V.includes("line-through"),
				color: a.textDecorationColor,
				thickness: a.textDecorationThickness.endsWith("px") ? h(a.textDecorationThickness) : 0,
				offset: a.textUnderlineOffset.endsWith("px") ? h(a.textUnderlineOffset) : 0
			};
			H = [...H, e];
		}
		let U = {
			owner: L,
			flow: R,
			abs: C || e.top ? R : r.abs,
			fixed: O || k !== "none" || N || e.top ? R : r.fixed,
			opacity: ee,
			zoom: S,
			decorations: H,
			ellipsis: re,
			flexItem: /flex|grid/.test(o)
		};
		n.shadowRoot && this.host.shadow(n.shadowRoot), this.children(e, a, U, t);
	}
	children(e, t, n, r) {
		let i = mn(e.el), a;
		for (let o = 0; o < i.length; o += 1) {
			let s = i[o];
			if (!s) continue;
			if (un(s)) {
				if (!Xe(s.data) || (a === void 0 && (a = Oe(t, n.decorations)), !a)) continue;
				e.children.push(this.text(s, a, n));
				continue;
			}
			if (!ln(s) || Gt.has(s.tagName) || s.hasAttribute("data-lg-ignore") || s.hasAttribute("data-lg-canvas")) continue;
			let c = this.records.get(s);
			!r && c && c.parent === e && fn(c.input, n) ? (this.reconcile(c), e.children.push(c)) : e.children.push(this.walk(s, n, e, !0));
		}
	}
	box(e, t, i, a, o, s, c, l, u) {
		let d = n(t.backgroundColor) ?? r, f = r;
		for (let e = 0; e < 4; e += 1) if (!((a[e] ?? 0) <= 0)) {
			f = n(e === 0 ? t.borderTopColor : e === 1 ? t.borderRightColor : e === 2 ? t.borderBottomColor : t.borderLeftColor) ?? r;
			break;
		}
		let p = f[3] > 0, h = u ? [] : C(t.boxShadow, c);
		if (d[3] <= 0 && !p && !h.length) return;
		let g = (e, t, n) => ({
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
			shadows: h
		});
		if (u) {
			if (d[3] <= 0) return;
			let t = g(this.key(e.el, rn), {
				x: 0,
				y: 0,
				width: innerWidth,
				height: innerHeight
			}, m);
			t.scroller = 1, t.clip = 0, t.kind === "box" && (t.border = [
				0,
				0,
				0,
				0
			]), this.adopt(t, e);
			return;
		}
		if (s === "inline") {
			let n = e.el.getClientRects();
			if (n.length > 1) {
				for (let r = 0; r < n.length; r += 1) {
					let i = n[r];
					if (!i || i.width <= 0 || i.height <= 0) continue;
					let a = this.frames.normalise(i, o.scroller);
					this.adopt(g(this.key(e.el, sn(r)), a, y(t, a.width / c, a.height / c, c)), e);
				}
				return;
			}
		}
		i.width <= 0 || i.height <= 0 || this.adopt(g(this.key(e.el, rn), i, l()), e);
	}
	background(e, t, n, r, i, a, o, s) {
		if (r.width <= 0 || r.height <= 0) return;
		let c = Ct(e.el, t, n, r.width, r.height, i, o, this.dpr, (e) => this.host.loaded(e));
		if (!c) return;
		let l = this.store.get(c.key);
		if (!l) {
			let e = c.draw();
			if (!e) return;
			l = this.store.putSync(c.key, e);
		}
		this.adopt(this.bitmap(this.key(e.el, an), a, r, s(), l), e);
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
		let o = ze(a.getClientRects());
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
			u.push(n), (!c || k(n, c)) && (!l || k(n, l)) && d.push(e);
		}
		if (d.length < o.length && c && (i.covered = {
			top: c.y,
			bottom: c.y + c.height
		}), !d.length) return i;
		let f = e.data, p = o.length === 1 ? [0, f.length] : Ue(a, e, o, d, t.whiteSpace), m = !/^(pre|pre-wrap|break-spaces)$/.test(t.whiteSpace), h = {
			owner: n.owner,
			scroller: r.scroller,
			clip: r.clip,
			opacity: n.opacity
		};
		for (let s of d) {
			let c = p[s] ?? -1, l = p[s + 1] ?? -1, d = u[s];
			if (c < 0 || l <= c || !d) continue;
			let g = f.slice(c, l), _ = qe(g, t, m && /^\s/.test(g) && Ge(a, e, c), s === o.length - 1);
			if (!_) continue;
			let v = n.ellipsis;
			if (v && v.scroller === r.scroller) {
				if (t.direction === "ltr" && d.x + d.width > v.right + .5) {
					let e = Math.max(0, v.right - d.x);
					_ = Ye(_, t, e / n.zoom), d = {
						...d,
						width: e
					};
				} else if (t.direction === "rtl" && d.x < v.left - .5) {
					let e = Math.max(0, d.x + d.width - v.left);
					_ = Ye(_, t, e / n.zoom), d = {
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
		return t && this.dpr < 2 && e?.closest("[data-lg-segmented]:not([data-lg-native-labels])") ? this.dpr * 2 : this.dpr;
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
		}, u = `${this.epoch}${et(l)}`, d = this.textCache.get(u);
		if (d) {
			if (d.res.state === "ready") return this.store.get(d.res.key), this.bitmap(e, a, mt(r, i, c, d.meta, d.source), m, d.res, d.source);
			this.textCache.delete(u);
		}
		let f = this.store.get(u);
		if (f?.meta) return this.bitmap(e, a, mt(r, i, c, f.meta, f), m, f);
		let p = it(l);
		if (!p) return null;
		let h = {
			width: p.pixelWidth,
			height: p.pixelHeight
		}, g = this.bitmap(e, a, mt(r, i, c, p.meta, h), m, tn, {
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
			draft: g,
			record: s
		}), g;
	}
	marker(e, t, i, a, o, s) {
		let c = t.listStyleType;
		if (c === "none") return;
		let l = Oe(getComputedStyle(e.el, "::marker"), []) ?? Oe(t, []);
		if (!l) return;
		let u = Le(l), d = i.y + a[0] + h(t.paddingTop) * s, f = (u.ascent + u.descent) * s, p = vn(e.el);
		if (p) {
			this.range.selectNodeContents(p);
			let e = ze(this.range.getClientRects())[0];
			e && (d = e.top + this.frames.chain(o.scroller).y, f = e.bottom - e.top);
		}
		let g = t.listStylePosition === "inside", _ = t.direction === "rtl", v = i.x + a[3] + h(t.paddingLeft) * s, y = i.x + i.width - a[1] - h(t.paddingRight) * s, b = this.key(e.el, on);
		if (c === "disc" || c === "circle" || c === "square") {
			let t = u.ascent, i = (t * 2 / 3 + 1) / 2, a = d + f * (t / (t + u.descent || 1)), p = l.size * .78, h = i * s, x = _ ? g ? y - h : y + p * s : g ? v : v - (i + p) * s, S = a - t / 2 * s, C = n(l.color) ?? r, w = c === "circle", T = Math.max(1, i / 5) * s;
			this.adopt({
				kind: "box",
				key: b,
				...o,
				order: NaN,
				rect: {
					x,
					y: S,
					width: h,
					height: h
				},
				radii: c === "square" ? m : [
					h / 2,
					h / 2,
					h / 2,
					h / 2
				],
				fill: w ? r : C,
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
				borderColor: w ? C : r,
				shadows: []
			}, e);
			return;
		}
		let x = Sn(e.el, c);
		if (!x) return;
		let S = X(x, l) * s, C = X(" ", l) * s, w = _ ? g ? y - S : y + C : g ? v : v - C - S, T = this.run(b, x, l, {
			x: w,
			y: d,
			width: S,
			height: f
		}, s, o, !1, e);
		T && this.adopt(T, e);
	}
	content(e, t, n, r, i, a, o, s) {
		let c = e.el, l = () => x(r, i[0] + h(t.paddingTop) * o, i[1] + h(t.paddingRight) * o, i[2] + h(t.paddingBottom) * o, i[3] + h(t.paddingLeft) * o), u = (e) => b(s(), e.y - r.y, r.x + r.width - e.x - e.width, r.y + r.height - e.y - e.height, e.x - r.x);
		return c instanceof HTMLImageElement ? (this.image(e, c, t, l(), a, o, u), !0) : c instanceof SVGSVGElement ? (this.svg(e, c, t, r, a, o), !0) : c instanceof HTMLVideoElement || c instanceof HTMLCanvasElement ? (this.media(e, c, t, l(), a, o, u), !0) : c instanceof HTMLInputElement || c instanceof HTMLTextAreaElement || c instanceof HTMLSelectElement ? (this.form(e, c, t, r, i, l(), a, o, s), !0) : n === "IFRAME" || n === "OBJECT" || n === "EMBED" || c instanceof SVGElement;
	}
	placeholder(e, t, n, i) {
		this.host.tainted(), this.adopt({
			kind: "box",
			key: this.key(e.el, cn(0)),
			...i,
			order: NaN,
			rect: t,
			radii: n,
			fill: Jt,
			border: [
				0,
				0,
				0,
				0
			],
			borderColor: r,
			shadows: []
		}, e);
	}
	image(e, t, n, r, i, a, o) {
		let s = t.currentSrc || t.src;
		if (!s || !t.complete) return;
		let c = he(t, r);
		if (t.naturalWidth === 0 && !c.vector) return;
		let l = fe(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = O(l.dest, r) ? o(r) : m, d = se(t, s) ? t : _e(s, t, (e) => this.host.loaded(e));
		if (!d) {
			this.placeholder(e, l.dest, u, i);
			return;
		}
		let f = q(c, l.object, this.dpr, c.vector), p = `img|${f.width}x${f.height}|${s}`, h = this.store.get(p) ?? this.store.putAsync(p, () => J(d, f.width, f.height)), g = f.width / c.width, _ = {
			x: l.source.x * g,
			y: l.source.y * g,
			width: l.source.width * g,
			height: l.source.height * g
		};
		this.adopt(this.bitmap(this.key(t, cn(0)), i, l.dest, u, h, _), e);
	}
	svg(e, t, n, r, i, a) {
		let o = r.width / a, s = r.height / a;
		if (!(o > 0 && s > 0)) return;
		let c = Math.min(Ze(a, this.labelDpr(t, i.owner)), 4096 / o, 4096 / s), l = Math.max(1, Math.round(o * c)), u = Math.max(1, Math.round(s * c)), d = Te(t, n, o, s), f = `svg|${l}x${u}|${d}`, p = this.store.get(f) ?? this.store.putAsync(f, () => Ee(d, l, u)), h = {
			x: 0,
			y: 0,
			width: l,
			height: u
		};
		this.adopt(this.bitmap(this.key(t, cn(0)), i, r, m, p, h), e);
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
		let l = fe(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = O(l.dest, r) ? o(r) : m, d = this.key(t, cn(0)), f = q(c, l.object, this.dpr, !1), p = this.host.sourceOf(t, f);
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
		if (!(s ? ce(s) && s.readyState >= 2 : ue(t))) {
			s?.poster ? this.poster(e, s, n, r, i, a, o) : s && this.placeholder(e, l.dest, u, i);
			return;
		}
		let h = (this.snapshots.get(t) ?? 0) + 1;
		this.snapshots.set(t, h);
		let g = this.store.putAsync(`still|${d}|${h}`, () => J(t, f.width, f.height)), _ = f.width / c.width, v = {
			x: l.source.x * _,
			y: l.source.y * _,
			width: l.source.width * _,
			height: l.source.height * _
		};
		this.adopt(this.bitmap(d, i, l.dest, u, g, v), e);
	}
	poster(e, t, n, r, i, a, o) {
		let s = _e(t.poster, t, (e) => this.host.loaded(e));
		if (!s) return;
		let c = {
			width: s.naturalWidth,
			height: s.naturalHeight
		}, l = fe(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let u = q(c, l.object, this.dpr, !1), d = `img|${u.width}x${u.height}|${t.poster}`, f = this.store.get(d) ?? this.store.putAsync(d, () => J(s, u.width, u.height)), p = u.width / c.width, h = {
			x: l.source.x * p,
			y: l.source.y * p,
			width: l.source.width * p,
			height: l.source.height * p
		}, g = O(l.dest, r) ? o(r) : m;
		this.adopt(this.bitmap(this.key(t, cn(0)), i, l.dest, g, f, h), e);
	}
	form(e, t, n, r, i, a, o, s, c) {
		let l;
		if (t instanceof HTMLSelectElement) l = t.selectedOptions[0]?.text ?? "";
		else if (t instanceof HTMLInputElement) {
			if (Kt.has(t.type)) return;
			l = t.value, qt.has(t.type) && !l ? l = t.type === "reset" ? "Reset" : t.type === "submit" ? "Submit" : "" : t.type === "password" && (l = "•".repeat([...l].length));
		} else l = t.value;
		e.value = t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value, this.forms.add(e);
		let u = !l && !(t instanceof HTMLSelectElement) ? t.placeholder : "", d = l || u;
		if (!d) return;
		let f = Oe(u ? getComputedStyle(t, "::placeholder") : n, []);
		if (!f) return;
		let p = x(r, i[0], i[1], i[2], i[3]), m = this.frames.ensureClip(t, o.clip, o.scroller, p, b(c(), i[0], i[1], i[2], i[3]));
		e.clip = m;
		let g = {
			...o,
			clip: m
		}, _ = Le(f), v = (_.ascent + _.descent) * s, y = f.direction === "rtl", S = f.align, C = (n, r, i) => {
			let o = X(n, f) * s, c = S === "center" ? a.x + (a.width - o) / 2 : S === "right" || S === "end" && !y || S === "start" && y ? a.x + a.width - o : a.x;
			c -= t.scrollLeft * s;
			let l = this.run(this.key(t, cn(i)), n, f, {
				x: c,
				y: r,
				width: o,
				height: v
			}, s, g, !1, e);
			l && this.adopt(l, e);
		}, w = ht(d, f.transform);
		if (!(t instanceof HTMLTextAreaElement)) {
			C(w.replace(/[\r\n]+/g, " "), a.y + (a.height - v) / 2, 0);
			return;
		}
		let T = (n.lineHeight === "normal" ? f.size * 1.2 : h(n.lineHeight)) * s, E = Cn(w, f, a.width / s), D = a.y - t.scrollTop * s + (T - v) / 2;
		for (let e = 0; e < E.length; e += 1) {
			let t = D + e * T;
			if (t > a.y + a.height) break;
			t + v < a.y || C(E[e] ?? "", t, e);
		}
	}
	recull(e, t) {
		let n = this.cullOf(t);
		if (!n) return;
		let r = j(n, n.width / 3, n.height / 3), i = (e) => {
			for (let a of e.children) if (a.kind !== "text") {
				if (a.boxScroller === t) {
					if (a.state === "culled" && k(a.rect, n)) {
						this.walk(a.el, a.input, a.parent, !0);
						continue;
					}
					if (a.state === "drawn" && a.rect.width > 0 && a.rect.height > 0 && !k(a.rect, r)) {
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
function gn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]?.key) return !1;
	return !0;
}
function _n(e, t, n) {
	if (e.length !== n.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = n[r];
		if (i.kind !== a.kind) return !1;
		if (i.kind === "element") {
			if (i !== a) return !1;
		} else if (a.kind === "text") {
			if (i.node !== a.node) return !1;
			let e = t[r];
			if (!e || !gn(e, a.drafts)) return !1;
		}
	}
	return !0;
}
function vn(e) {
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: (e) => Xe(e.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }).nextNode();
	return t instanceof Text ? t : null;
}
function yn(e, t) {
	let n = "", r = e;
	for (; r > 0;) --r, n = String.fromCharCode(97 + r % 26) + n, r = Math.floor(r / 26);
	return t ? n.toUpperCase() : n;
}
function bn(e, t) {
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
function xn(e) {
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
function Sn(e, t) {
	switch (t) {
		case "disc": return "•";
		case "circle": return "◦";
		case "square": return "▪";
		case "disclosure-closed": return "▸";
		case "disclosure-open": return "▾";
	}
	if (t.startsWith("\"") || t.startsWith("'")) return t.slice(1, -1);
	let n = xn(e);
	switch (t) {
		case "decimal-leading-zero": return `${n < 10 && n >= 0 ? "0" : ""}${n}.`;
		case "lower-alpha":
		case "lower-latin": return `${yn(n, !1)}.`;
		case "upper-alpha":
		case "upper-latin": return `${yn(n, !0)}.`;
		case "lower-roman": return `${bn(n, !1)}.`;
		case "upper-roman": return `${bn(n, !0)}.`;
		default: return `${n}.`;
	}
}
function Cn(e, t, n) {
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
var wn = 32, Tn = 1e3, En = 3, Dn = [
	"class",
	"style",
	"dir",
	"lang",
	"data-theme",
	"data-mode",
	"data-color-scheme"
];
function On(e) {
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
function kn(e, n, r) {
	let i = n.telemetry, a = r.backdrop, o = !1, s = !0, c = new te(), l = new p((e) => {
		u.ready(e), n.requestFrame();
	}), u = new V(l), d = new ve(l, () => n.requestFrame(), (e) => Te(e)), f = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new WeakSet(), y = /* @__PURE__ */ new WeakSet(), b = /* @__PURE__ */ new WeakSet(), x = new AbortController(), S = x.signal, C = new hn(e, c, l, u, {
		surfaceOf: (e) => n.surfaceOf(e),
		sourceOf: (e, t) => d.resourceOf(e, t),
		loaded: (e) => {
			w(e, "deep"), D();
		},
		shadow: (e) => {
			b.has(e) || (b.add(e), H.observe(e, ee), W(e, "scroll", fe));
		},
		watch: (e) => {
			v.has(e) || (v.add(e), ie?.observe(e));
		},
		tainted: () => i.tick("page.capture.tainted")
	});
	function w(t, n) {
		if (o || !t) return null;
		let r = t.nodeType === 1 ? t : t instanceof ShadowRoot ? t.host : t.parentElement, i = n;
		for (; r && !C.records.has(r);) r = $(r), i = "shallow";
		return r ? (f.get(r) !== "deep" && f.set(r, i), r) : C.records.has(e) ? null : (f.set(e, "deep"), e);
	}
	let T = null, E = typeof requestIdleCallback == "function";
	function D() {
		o || T !== null || (T = E ? requestIdleCallback(Se, { timeout: 250 }) : window.setTimeout(Se, 50));
	}
	function N() {
		T !== null && (E ? cancelIdleCallback(T) : clearTimeout(T), T = null);
	}
	let ee = {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0,
		characterData: !0
	}, P = (e) => e.nodeType === 1 ? e.hasAttribute("data-lg-canvas") || e.hasAttribute("data-lg-ignore") : e.nodeType === 8, ne = (e) => !!(e.nodeType === 1 ? e : e.parentElement)?.closest("[data-lg-ignore],[data-lg-canvas]"), F = /* @__PURE__ */ new WeakMap(), I = 0, L = /* @__PURE__ */ new WeakMap();
	function R(e) {
		let t = L.get(e);
		if (t?.generation === I) return t.value;
		let r = e.drafts.length === 0;
		for (let t of e.children) {
			if (!r) break;
			r = t.kind === "element" ? n.surfaceOf(t.el) ? t.drafts.length === 0 : R(t) : !1;
		}
		return t ? (t.generation = I, t.value = r) : L.set(e, {
			generation: I,
			value: r
		}), r;
	}
	let z = /* @__PURE__ */ new Set();
	function B() {
		for (let e of z) {
			let t = e.el;
			if (C.records.get(t) === e && e.state === "culled") {
				let n = c.scrollers.get(e.boxScroller)?.cull, r = t.getBoundingClientRect();
				if (n && r.width > 0 && r.height > 0) {
					let t = c.normalise(r, e.boxScroller);
					if (!k(t, n)) {
						e.rect = t;
						continue;
					}
				}
			}
			w(t, "deep") && D();
		}
		z.clear();
	}
	function re(e, n, r) {
		if (!(e instanceof HTMLElement)) return !1;
		let i = C.records.get(e);
		if (!i) return !1;
		if (r === "style" && i.state !== "hidden" && R(i) && t(n, e.getAttribute("style"))) {
			if (i.state === "culled") return z.add(i), !0;
			if (F.has(e)) return !0;
		}
		if (i.state !== "drawn" || !R(i)) return !1;
		let a = getComputedStyle(e), o = [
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
			e.offsetWidth,
			e.offsetHeight
		].join("|"), s = F.get(e);
		return F.set(e, o), s === o;
	}
	let H = new MutationObserver((e) => {
		let t = !1;
		for (let n of e) {
			let e = n.target;
			if (!ne(e)) if (n.type === "attributes") {
				let r = n.attributeName ?? "";
				if (r.startsWith("data-lg-") || (r === "style" || r === "class") && re(e, n.oldValue, r)) continue;
				let i = On(e);
				i && Ce(i), t = w(i ?? e, "deep") !== null || t;
			} else if (n.type === "characterData") {
				let n = On(e.parentElement);
				n && Ce(n), t = w(n ?? e.parentElement, n ? "deep" : "shallow") !== null || t;
			} else {
				let r = [...n.addedNodes, ...n.removedNodes];
				if (r.length && r.every(P)) continue;
				let i = On(e);
				i && Ce(i), t = w(i ?? e, i ? "deep" : "shallow") !== null || t;
			}
		}
		t && D();
	});
	H.observe(e, ee);
	let U = new MutationObserver(() => {
		w(e, "deep"), D();
	});
	for (let t of [document.documentElement, document.body]) t && !e.contains(t) && t !== e && U.observe(t, {
		attributes: !0,
		attributeFilter: Dn
	});
	let ie = typeof ResizeObserver < "u" ? new ResizeObserver((t) => {
		let n = !1;
		for (let r of t) {
			if (!y.has(r.target)) {
				y.add(r.target);
				continue;
			}
			n = w(r.target, r.target === e ? "deep" : "shallow") !== null || n;
		}
		n && D();
	}) : null;
	v.add(e), ie?.observe(e);
	let W = (e, t, n) => e.addEventListener(t, n, {
		capture: !0,
		passive: !0,
		signal: S
	}), G = (e) => {
		let t = e.composedPath()[0] ?? e.target;
		return t instanceof Element ? t : null;
	}, K = (e) => !!e.closest("[data-lg-ignore]"), ae = (e) => {
		let t = G(e);
		t && !K(t) && w(t, "deep") && D();
	};
	for (let t of [
		"load",
		"error",
		"input",
		"change",
		"toggle",
		"focusin",
		"focusout"
	]) W(e, t, ae);
	let oe = (e) => {
		!e || K(e) || (g.add(e), n.requestFrame());
	}, se = (e) => {
		if (!e || !g.delete(e)) return;
		let t = w(e, "deep");
		t && (h.add(t), D(), n.requestFrame());
	};
	W(e, "transitionrun", (e) => oe(G(e))), W(e, "animationstart", (e) => oe(G(e)));
	for (let t of [
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) W(e, t, (e) => se(G(e)));
	let ce = /* @__PURE__ */ new WeakSet();
	function le() {
		let t = n.scriptedAnimations ? n.scriptedAnimations() : null;
		if (t === null && typeof e.getAnimations != "function") return;
		let r = t ?? e.getAnimations({ subtree: !0 });
		for (let n of r) {
			if ("animationName" in n || "transitionProperty" in n || ce.has(n) || n.playState !== "running") continue;
			let r = n.effect instanceof KeyframeEffect ? n.effect.target : null;
			if (t !== null && r && e !== document.body && !e.contains(r) || (ce.add(n), !r || K(r))) continue;
			oe(r);
			let i = () => se(r);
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
	let ue = (t) => {
		let n = G(t);
		if (!n || K(n)) return;
		let r = t.relatedTarget, i = n;
		if (r instanceof Node) {
			let t = 0;
			for (let a = $(n); a && a !== e && !a.contains(r) && t < En; a = $(a)) i = a, t += 1;
		}
		w(i, "deep") && D();
	};
	W(e, "pointerover", ue), W(e, "pointerout", ue);
	let de = (e) => {
		e.moved = !0;
		for (let t of e.sticky) _.add(t);
		n.onScrolled ? n.onScrolled() : n.requestFrame();
	}, fe = (e) => {
		let t = e.target;
		if (t === document || t === document.documentElement || t === document.body || !(t instanceof Element) || K(t)) return;
		let r = c.scrollerFor(t);
		r ? de(r) : C.records.has(t) && w(t, "deep") && (m.add(t), n.onScrolled ? n.onScrolled() : n.requestFrame());
	};
	W(e, "scroll", fe), window.addEventListener("scroll", () => {
		let e = c.scrollers.get(0);
		e && de(e);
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
		w(e, "deep"), D();
	}, {
		passive: !0,
		signal: S
	});
	let pe = () => {
		typeof matchMedia == "function" && matchMedia(`(resolution: ${devicePixelRatio}dppx)`)?.addEventListener?.("change", () => {
			C.epoch += 1, w(e, "deep"), m.add(e), n.requestFrame(), pe();
		}, {
			once: !0,
			signal: S
		});
	};
	pe(), document.fonts?.addEventListener("loadingdone", () => {
		C.epoch += 1, Re(), w(e, "deep"), D();
	}, { signal: S });
	let q = null;
	function me() {
		if (q) return q;
		q = [];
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
				a = n.sampleRect?.(t) ?? j(i, wn, wn);
			} else {
				let e = t.getBoundingClientRect();
				if (e.width <= 0 || e.height <= 0) continue;
				a = j({
					x: e.left,
					y: e.top,
					width: e.width,
					height: e.height
				}, wn, wn);
			}
			q.push({
				id: r.id,
				labelsInGlass: r.labelsInGlass,
				rank: r.rank,
				rect: a,
				onScreen: k(a, e)
			});
		}
		return q;
	}
	function he(e) {
		let t = C.records.get(e);
		for (let n = e; !t && n; n = $(n)) t = C.records.get(n);
		if (!t) return !1;
		let r = n.surfaceOf(t.el), i = r ? r.id : t.input.owner, a = me();
		if (i !== 0 && (r?.labelsInGlass || a.some((e) => e.id === i && e.labelsInGlass))) return !0;
		let o = t.rect, s = t.boxScroller;
		for (let e = t.parent; (o.width <= 0 || o.height <= 0) && e; e = e.parent) o = e.rect, s = e.boxScroller;
		let l = c.chain(s), u = M(o, -l.x, -l.y);
		if (i === 0) return a.some((e) => e.onScreen && k(e.rect, u));
		let d = a.find((e) => e.id === i)?.rank;
		return a.some((e) => e.onScreen && e.id !== i && (d === void 0 || e.rank === void 0 || e.rank > d) && k(e.rect, u));
	}
	let J = (e) => {
		let t = 0;
		for (let n = $(e); n; n = $(n)) t += 1;
		return t;
	};
	function ge(e) {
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
		return M(n, t.x - r.x, t.y - r.y);
	}
	function Y(e) {
		let t = ge(e);
		if (!t || !e.cull) return 0;
		let n = Math.max(t.width, 256), r = Math.max(t.height, 256);
		return A(j(e.cull, -n * .85, -r * .85), t) ? +!A(j(e.cull, -n * .5, -r * .5), t) : 2;
	}
	function _e(t) {
		let n = ge(t), r = t.id === 0 ? C.records.get(e) : t.el ? C.records.get(t.el) : void 0;
		!n || !r || (t.cull = j(n, Math.max(n.width, 256), Math.max(n.height, 256)), C.recull(r, t.id));
	}
	function ye(t, n, r) {
		i.time("page.capture", () => {
			let i = !C.records.has(e), a = i || t.some(([t, n]) => t === e && n === "deep"), o = t.map(([e]) => e);
			for (let t of n) o.push(t.el ?? e);
			for (let e of r) o.push(e.el);
			C.begin(o, a);
			try {
				if (i) C.walk(e, pn(), null, !0);
				else {
					let e = t.map(([e, t]) => ({
						element: e,
						mode: t,
						depth: J(e)
					}));
					e.sort((e, t) => e.depth - t.depth);
					let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
					for (let { element: t, mode: i } of e) {
						let e = !1;
						for (let r = $(t); r && !e; r = $(r)) e = n.has(r);
						if (e) continue;
						let a = C.records.get(t);
						if (!a) continue;
						let o = a.rect;
						C.walk(t, a.input, a.parent, i === "deep"), i === "deep" && n.add(t), a.parent && !O(o, a.rect) && r.add(a.parent);
					}
					let i = [...r].sort((e, t) => J(t.el) - J(e.el)), a = /* @__PURE__ */ new Set();
					for (let e of i) for (let t = e; t && !a.has(t) && (a.add(t), C.records.get(t.el) === t); t = t.parent) {
						let e = t.rect;
						if (C.walk(t.el, t.input, t.parent, !1), O(e, t.rect)) break;
					}
				}
				for (let e of r) C.records.get(e.el) === e && e.state !== "hidden" && C.reconcile(e);
				for (let e of n) _e(e);
				C.flushText(), u.commit(C.records.get(e) ?? null);
			} finally {
				C.end(), I += 1;
			}
		});
	}
	function be() {
		if (!C.records.has(e) || !s && !u.pending && !l.hasPending() && !c.hasChanges()) return !1;
		let { upsert: t, remove: r } = u.take(), { bitmaps: o, transfer: d, releases: f } = l.take(), { scrollers: p, clips: m } = c.take(s);
		if (!s && !t.length && !r.length && !o.length && !f.length && !p.length && !m.length) return !1;
		let h = {
			reset: s,
			scrollers: p,
			clips: m,
			upsert: t,
			remove: r,
			bitmaps: o,
			releaseBitmaps: f,
			backdrop: a
		};
		return s = !1, i.tick("page.capture.items", t.length), n.send(h, d), !0;
	}
	let xe = -Infinity;
	function Se() {
		if (T = null, o) return;
		if (C.records.has(e) && n.busy?.()) {
			let e = performance.now();
			if (xe === -Infinity && (xe = e), e - xe < Tn) {
				D();
				return;
			}
		}
		xe = -Infinity, q = null, c.begin(), B();
		let t = [...f];
		f.clear(), m.clear(), h.clear();
		let r = [];
		for (let e of c.scrollers.values()) e.moved && (e.moved = !1, Y(e) > 0 && r.push(e));
		let i = [..._];
		_.clear(), (t.length || r.length || i.length) && ye(t, r, i), c.prune(), be() && n.requestFrame();
	}
	function we() {
		if (o) return;
		q = null, c.begin(), B();
		for (let e of C.forms) {
			let t = e.el;
			if (!t.isConnected || C.records.get(t) !== e) {
				C.forms.delete(e);
				continue;
			}
			(t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value) !== e.value && w(t, "deep") && (he(t) && m.add(t), D());
		}
		le();
		let t = !1;
		for (let e of g) {
			if (!e.isConnected) {
				g.delete(e);
				continue;
			}
			if (!he(e)) continue;
			let n = w(e, "deep");
			n && (m.add(n), t = !0);
		}
		let r = [];
		for (let [t, n] of f) {
			if (t === e && !C.records.has(e)) {
				r.push([t, n]);
				continue;
			}
			(m.has(t) || he(t)) && r.push([t, n]);
		}
		for (let [e] of r) f.delete(e), m.delete(e);
		h.clear();
		let i = [], a = !1;
		for (let e of c.scrollers.values()) {
			if (!e.moved) continue;
			let t = Y(e);
			t === 2 ? (e.moved = !1, i.push(e)) : t === 1 ? a = !0 : e.moved = !1;
		}
		let s = [..._];
		_.clear(), (r.length || i.length || s.length) && ye(r, i, s), d.sample(he), (a || f.size) && D(), be(), t && n.requestFrame();
	}
	function Te(t) {
		if (o) return;
		I += 1;
		let r = w(t ?? e, "deep");
		r && m.add(r), D(), n.requestFrame();
	}
	return f.set(e, "deep"), m.add(e), D(), {
		scrollDeltas: () => c.deltas(),
		scrolledFrom: (e) => c.movedFrom(e),
		invalidate: Te,
		flush: we,
		addSource: (e) => d.add(e),
		scrollerOf: (e) => c.scrollerFor(e)?.id ?? null,
		settled: () => C.records.has(e) && m.size === 0 && h.size === 0 && !l.busy,
		destroy() {
			o || (o = !0, N(), x.abort(), H.disconnect(), U.disconnect(), ie?.disconnect(), d.dispose(), l.dispose(), f.clear(), m.clear(), h.clear(), g.clear(), _.clear(), z.clear());
		}
	};
}
//#endregion
export { kn as createCapture };
