"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState, } from "react";
import encoded from "./kernel.js";
let ready;
let kernel;
/** Resolves false if the browser or CSP disallows WebAssembly. Controls stay usable. */
export function preloadGlass() {
    return (ready ??= (async () => {
        try {
            const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
            const { instance } = await WebAssembly.instantiate(bytes);
            kernel = instance.exports;
            return true;
        }
        catch {
            return false;
        }
    })());
}
function Rim({ radius = 999 }) {
    const canvas = useRef(null);
    useEffect(() => {
        const el = canvas.current;
        let active = true;
        function draw() {
            if (!active || !kernel)
                return;
            const density = Math.min(2, window.devicePixelRatio || 1);
            const w = Math.round(el.clientWidth * density), h = Math.round(el.clientHeight * density);
            const address = kernel.rim(w, h, radius * density, density);
            if (!address) {
                el.width = 0;
                return;
            }
            el.width = w;
            el.height = h;
            const pixels = new Uint8ClampedArray(kernel.memory.buffer, address, w * h * 4);
            el.getContext("2d")?.putImageData(new ImageData(pixels, w, h), 0, 0);
        }
        const observer = new ResizeObserver(draw);
        observer.observe(el);
        void preloadGlass().then(draw);
        return () => {
            active = false;
            observer.disconnect();
        };
    }, [radius]);
    return _jsx("canvas", { "aria-hidden": "true", className: "ng-rim", ref: canvas });
}
export function GlassSurface({ radius = 24, material = "regular", className = "", style, children, ...props }) {
    return (_jsxs("div", { ...props, "data-material": material, className: "ng-glass " + className, style: { borderRadius: radius, ...style }, children: [_jsx(Rim, { radius: radius }), children] }));
}
export function GlassButton({ className = "", children, type = "button", ...props }) {
    return (_jsxs("button", { type: type, ...props, className: "ng-glass ng-button " + className, children: [_jsx(Rim, {}), children] }));
}
export function GlassSwitch({ className = "", ...props }) {
    return (_jsx("input", { ...props, type: "checkbox", role: "switch", className: "ng-switch " + className }));
}
export function GlassSlider({ className = "", ...props }) {
    return _jsx("input", { ...props, type: "range", className: "ng-slider " + className });
}
const clamp = (x, hi) => Math.max(0, Math.min(hi, x));
export function GlassSegmented({ items, value, defaultValue, onValueChange, material = "regular", floating = true, className = "", style, disabled = false, ...props }) {
    const [local, setLocal] = useState(defaultValue ?? items[0]?.value);
    const count = items.length;
    const index = Math.max(0, items.findIndex((i) => i.value === (value ?? local)));
    const bar = useRef(null);
    const lens = useRef(null);
    const text = useRef(null);
    const drag = useRef(null);
    const m = useRef({
        x: index,
        v: 0,
        lift: 0,
        rise: 0,
        target: index,
        last: 0,
        raf: 0,
    });
    const animate = useRef(() => { });
    const latest = useRef(index);
    const [initialIndex] = useState(index);
    useLayoutEffect(() => {
        const a = m.current;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        function tick(now) {
            a.raf = 0;
            if (!lens.current || !text.current)
                return;
            const held = !!drag.current;
            let sx = 1, sy = 1;
            if (kernel && !reduced.matches) {
                const dt = Math.max(0, now - a.last) * 0.001;
                const ptr = kernel.advance(a.x, a.v, a.lift, a.rise, a.target, +held, dt);
                [a.x, a.v, a.lift, a.rise, sx, sy] = new Float32Array(kernel.memory.buffer, ptr, 6);
            }
            else {
                a.x = a.target;
                a.v = a.rise = 0;
                a.lift = +held;
            }
            a.last = now;
            const moving = Math.abs(a.x - a.target) > 0.0004 ||
                Math.abs(a.v) > 0.004 ||
                Math.abs(a.lift - +held) > 0.001 ||
                Math.abs(a.rise) > 0.01;
            if (moving)
                a.raf = requestAnimationFrame(tick);
            else {
                a.x = a.target;
                a.v = a.rise = 0;
            }
            lens.current.style.transform =
                "translate3d(" + a.x * 100 + "%,0,0) scale(" + sx + "," + sy + ")";
            // Keep the second row aligned to its source while the lens magnifies it.
            text.current.style.transform =
                "translate3d(" + (-a.x * 100) / count + "%,0,0)";
        }
        animate.current = (to) => {
            a.target = to;
            if (!a.raf) {
                a.last = performance.now() - 8;
                a.raf = requestAnimationFrame(tick);
            }
        };
        return () => {
            cancelAnimationFrame(a.raf);
            a.raf = 0;
            drag.current = null;
            if (bar.current)
                delete bar.current.dataset.held;
        };
    }, [count]);
    useLayoutEffect(() => {
        latest.current = index;
        if (!drag.current)
            animate.current(index);
    }, [index, count]);
    if (!count)
        return null;
    const select = (i) => {
        if (i !== latest.current) {
            if (value === undefined)
                setLocal(items[i].value);
            onValueChange?.(items[i].value);
        }
    };
    const position = (e, d) => clamp((e.clientX - d.left) / d.step - 0.5, count - 1);
    function end(e) {
        // Touch transfers capture from the button to its parent during a drag.
        if (e.type === "lostpointercapture" && e.target !== e.currentTarget)
            return;
        const d = drag.current;
        if (!d || d.id !== e.pointerId)
            return;
        drag.current = null;
        delete e.currentTarget.dataset.held;
        const i = Math.round(position(e, d));
        const commit = e.type === "pointerup" && !disabled;
        if (commit)
            select(i);
        animate.current(commit && value === undefined ? i : latest.current);
    }
    return (_jsxs("div", { ref: bar, className: "ng-glass ng-bar " + className, "data-floating": floating, "data-material": material, role: "radiogroup", "aria-label": props["aria-label"], "aria-disabled": disabled, dir: "ltr", style: { ...style, "--ng-count": count }, onPointerDown: (e) => {
            if (!e.isPrimary || e.button !== 0 || disabled || drag.current)
                return;
            const el = e.currentTarget;
            const box = el.getBoundingClientRect();
            const d = {
                id: e.pointerId,
                left: box.left + 4,
                step: (box.width - 8) / count,
            };
            if (d.step <= 0)
                return;
            if (e.nativeEvent.isTrusted)
                el.setPointerCapture(e.pointerId);
            drag.current = d;
            el.dataset.held = "";
            animate.current(position(e, d));
        }, onPointerMove: (e) => {
            const d = drag.current;
            if (d && e.pointerId === d.id)
                animate.current(position(e, d));
        }, onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end, children: [_jsx(Rim, {}), items.map(({ value: key, label }, i) => (_jsx("button", { type: "button", role: "radio", disabled: disabled, "aria-checked": index === i, tabIndex: i === index ? 0 : -1, onClick: (e) => {
                    if (e.detail === 0)
                        select(i);
                }, onKeyDown: (e) => {
                    const next = {
                        ArrowLeft: (i + count - 1) % count,
                        ArrowRight: (i + 1) % count,
                        ArrowUp: (i + count - 1) % count,
                        ArrowDown: (i + 1) % count,
                        Home: 0,
                        End: count - 1,
                    };
                    if (!Object.hasOwn(next, e.key))
                        return;
                    e.preventDefault();
                    const j = next[e.key];
                    select(j);
                    bar.current?.querySelectorAll("button")[j]?.focus();
                }, children: label }, key))), _jsxs("span", { "aria-hidden": "true", className: "ng-lens", ref: lens, style: { transform: "translateX(" + initialIndex * 100 + "%)" }, children: [_jsx(Rim, {}), _jsx("span", { ref: text, className: "ng-ink", style: {
                            transform: "translateX(" + (-initialIndex * 100) / count + "%)",
                        }, children: items.map((item) => (_jsx("span", { children: item.label }, item.value))) })] })] }));
}
