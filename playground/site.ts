export type ComponentId =
  | "overview"
  | "surface"
  | "materials"
  | "morph"
  | "page-control"
  | "popover"
  | "action-sheet"
  | "button"
  | "switch"
  | "slider"
  | "segmented"
  | "toolbar"
  | "tab-bar"
  | "menu"
  | "select"
  | "dialog"
  | "callout"
  | "search"
  | "composer";

export type Backdrop = "light" | "dark" | "photo" | "video";

export type PhotoId = "dunes" | "night" | "tulips" | "surf" | "autumn" | "aurora";

export interface Photo {
  readonly id: PhotoId;
  readonly label: string;
  readonly src: string;
  /** The glass appearance that reads over it: light glass on bright photos, dark on dark. */
  readonly appearance: "light" | "dark";
}

export const PHOTOS: readonly Photo[] = [
  { id: "dunes", label: "Dunes", src: "/photo-day.webp", appearance: "light" },
  { id: "night", label: "Night", src: "/photo-night.webp", appearance: "dark" },
  { id: "tulips", label: "Tulips", src: "/photo-tulips.webp", appearance: "light" },
  { id: "surf", label: "Surf", src: "/photo-surf.webp", appearance: "dark" },
  { id: "autumn", label: "Autumn", src: "/photo-autumn.webp", appearance: "dark" },
  { id: "aurora", label: "Aurora", src: "/photo-aurora.webp", appearance: "dark" },
];
