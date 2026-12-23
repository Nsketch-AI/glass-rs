"use client";
import { useRef, type ReactNode, type RefObject } from "react";
import {
  aimLiquid,
  createLiquid,
  liquidFrame,
  stepLiquid,
  type Liquid,
  type LiquidGeometry,
} from "../motion/liquid";
import { contentBlur, setFilter } from "../motion/menu";
import { prefersReducedMotion, useIsomorphicLayoutEffect } from "./hooks";

/** Room for the drops to swing past the panel's edges, px. Matches the stylesheet. */
const BLEED = 48;
/** The last of the way back, over which the button's own glass takes over from the drop. */
const HANDOVER = 0.08;

export interface GlassLiquidPanelProps {
  open: boolean;
  /** The button it grows out of and melts back into. Hidden while the panel is shown. */
  trigger: RefObject<HTMLElement | null>;
  /** The button's icon, carried by its drop. */
  face?: ReactNode;
  /** The panel's corner radius. Default: 32. */
  radius?: number;
  /** Fired once it has melted back into the button: unmount the panel. */
  onClosed?: () => void;
  className?: string;
  children?: ReactNode;
}

/**
 * Glass that a button melts into. Fills its positioned parent, which should cover the button.
 * The browser blurs what is behind it, so it keeps up over playing video on a phone, and focus,
 * keyboard and dismissal stay with whatever menu or popover it is placed in.
 */
export function GlassLiquidPanel({
  open,
  trigger,
  face,
  radius = 32,
  onClosed,
  className,
  children,
}: GlassLiquidPanelProps) {
  const glass = useRef<HTMLDivElement>(null);
  const rim = useRef<SVGPathElement>(null);
  const icon = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const state = useRef<Liquid>(null);
  const closed = useRef(onClosed);
  useIsomorphicLayoutEffect(() => {
    closed.current = onClosed;
  });

  useIsomorphicLayoutEffect(() => {
    const parts = { glass: glass.current, rim: rim.current, icon: icon.current, labels: labels.current };
    if (!parts.glass || !parts.rim || !parts.icon || !parts.labels) return;
    const liquid = (state.current ??= createLiquid());
    const button = trigger.current;
    const sheet = parts.glass;
    const text = parts.labels;
    const symbol = parts.icon;
    const line = parts.rim;
    let geometry: LiquidGeometry;

    const measure = () => {
      const box = text.offsetParent?.getBoundingClientRect();
      const from = button?.getBoundingClientRect();
      const width = text.offsetWidth;
      const height = text.offsetHeight;
      // The button's own size, without the swell of a press.
      const bw = button?.offsetWidth ?? 0;
      const bh = button?.offsetHeight ?? 0;
      geometry = {
        panel: { width, height },
        button: {
          x: from && box ? from.left + from.width / 2 - box.left - bw / 2 : width / 2,
          y: from && box ? from.top + from.height / 2 - box.top - bh / 2 : 0,
          width: bw,
          height: bh,
        },
        radius,
      };
      symbol.style.left = `${geometry.button.x + bw / 2}px`;
      symbol.style.top = `${geometry.button.y + bh / 2}px`;
    };

    const draw = (moving: boolean) => {
      const frame = liquidFrame(liquid, geometry, BLEED);
      sheet.style.clipPath = `path("${frame.path}")`;
      const progress = Math.max(0, liquid.open.value);
      line.setAttribute("d", frame.rim);
      // No outline while the panel's drop is still inside the button's.
      line.style.opacity = progress < 0.5 ? String(progress * 2) : "";
      const handover = open ? 1 : Math.min(1, progress / HANDOVER);
      sheet.style.opacity = handover < 1 ? String(handover) : "";
      if (button) button.style.opacity = String(1 - handover);
      symbol.style.opacity = String(frame.face.alpha * handover);
      symbol.style.transform =
        `translate(-50%,-50%) translate(${frame.face.x}px,${frame.face.y}px) scale(${frame.face.scale})`;
      if (!moving) {
        for (const name of ["transform", "clip-path", "opacity", "filter", "pointer-events"])
          text.style.removeProperty(name);
        return;
      }
      const { x, y, scale, alpha, blur, clip } = frame.labels;
      text.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
      text.style.clipPath = clip;
      text.style.opacity = String(alpha);
      setFilter(text, contentBlur(blur, alpha));
      // The second tap of a double tap must not land on the row that just grew under it.
      text.style.pointerEvents = open && progress > 0.9 ? "" : "none";
    };

    let raf = 0;
    let last = 0;
    let settled = false;
    const tick = (now: number) => {
      if (!last) {
        // The first frame runs before the first paint, once the panel has been placed.
        measure();
        aimLiquid(liquid, open, geometry, prefersReducedMotion());
      }
      const moving = stepLiquid(liquid, last ? Math.min(0.1, (now - last) / 1000) : 0);
      last = now;
      if (!moving && !open) {
        closed.current?.();
        return;
      }
      draw(moving);
      settled = !moving;
      if (moving) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const resized = new ResizeObserver(() => {
      if (!settled) return;
      measure();
      draw(false);
    });
    resized.observe(text);
    return () => {
      cancelAnimationFrame(raf);
      resized.disconnect();
    };
  }, [open, radius, trigger]);

  useIsomorphicLayoutEffect(() => {
    const button = trigger.current;
    return () => {
      if (button) button.style.opacity = "";
    };
  }, [trigger]);

  return (
    <>
      <div ref={glass} data-lg-liquid="" data-lg-ignore="" aria-hidden="true">
        <svg>
          <path ref={rim} />
        </svg>
      </div>
      <div ref={icon} data-lg-liquid-face="" data-lg-ignore="" aria-hidden="true">
        {face}
      </div>
      <div ref={labels} data-lg-liquid-labels="" data-lg-ignore="" className={className}>
        {children}
      </div>
    </>
  );
}
