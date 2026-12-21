"use client";
import { useEffect, useRef, type ComponentPropsWithRef } from "react";
import {
  GlassSegmented as Segmented,
  GlassSegmentedItem,
  useGlassScene,
} from "../vendor/moerat/src/react/index";
import type { GlassSegmentedProps as SegmentedProps } from "../vendor/moerat/src/react/index";
import { useMergedRef } from "../vendor/moerat/src/react/hooks";
export * from "../vendor/moerat/src/react/index";
export { preloadGlass } from "./motion";
export { GlassIconButton, type GlassIconButtonProps } from "./icon-button";

export type GlassSegmentedProps = SegmentedProps & {
  /** Convenience form for v0.1 callers. Omit to use upstream children and tab semantics. */
  items?: readonly { value: string; label: string }[];
};

export function GlassSegmented({
  items,
  children,
  ...props
}: GlassSegmentedProps) {
  if (!items) return <Segmented {...props}>{children}</Segmented>;
  return (
    <Segmented kind="radio" floating defaultValue={items[0]?.value} {...props}>
      {items.map(({ value, label }) => (
        <GlassSegmentedItem key={value} value={value}>
          {label}
        </GlassSegmentedItem>
      ))}
    </Segmented>
  );
}

/** Register a video exactly once in the nearest scene, including after a scene remount. */
export function GlassVideo({ ref, ...props }: ComponentPropsWithRef<"video">) {
  const scene = useGlassScene();
  const element = useRef<HTMLVideoElement>(null);
  const merged = useMergedRef(element, ref);
  useEffect(() => {
    if (scene && element.current) return scene.addSource(element.current);
  }, [scene]);
  return <video {...props} ref={merged} />;
}
