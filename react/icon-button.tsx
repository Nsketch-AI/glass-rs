import { useContext, type ComponentPropsWithRef, type CSSProperties } from "react";
import { darkIconStyle } from "../vendor/moerat/src/core/ios";
import { GroupContext, SceneContext } from "../vendor/moerat/src/react/hooks";
import { GlassSurface, type GlassSurfaceOwnProps } from "../vendor/moerat/src/react/surface";

export interface GlassIconButtonProps extends ComponentPropsWithRef<"button">,
  Pick<GlassSurfaceOwnProps, "material" | "specular" | "tint" | "tintAmount"> {
  /** Diameter in CSS pixels. Defaults to 40. Give the icon an accessible name on the button. */
  size?: number;
}

/** Round navigation button with a compositor-backed center over scrolling media. */
export function GlassIconButton({
  size = 40,
  tintAmount,
  type = "button",
  style,
  ...props
}: GlassIconButtonProps) {
  const scene = useContext(SceneContext);
  const group = useContext(GroupContext);
  // Only the ungrouped, neutral dark face can be composited independently.
  // Other finishes use the scene renderer for the whole button.
  const live = !group && !props.tint && scene?.preset === "ios-dark" &&
    scene.appearance === "dark" && !scene.adaptive &&
    (props.material ?? scene.material) === "regular" &&
    // Keep the server and first client render identical until the scene mounts.
    (!scene.root || (typeof globalThis.CSS?.supports === "function" &&
      (CSS.supports("backdrop-filter", "blur(1px)") ||
        CSS.supports("-webkit-backdrop-filter", "blur(1px)"))));
  return (
    <GlassSurface
      {...props}
      as="button"
      type={type}
      radius="capsule"
      smoothing={0}
      labelsInGlass={false}
      tintAmount={tintAmount}
      compositeBackdrop={live}
      data-lg-button=""
      data-lg-icon-button={live ? "live" : ""}
      style={{
        "--lg-icon-size": size + "px",
        ...(live && darkIconStyle(tintAmount ?? scene.tintAmount)),
        ...style,
      } as CSSProperties}
    />
  );
}
