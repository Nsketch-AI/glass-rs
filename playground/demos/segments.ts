// Auto leaves the SDK's preset-specific colors intact.
export function selectionStyle(value?: string | null) {
  return value === "blue" || value === "neutral" ? value : undefined;
}

export const layouts = {
  period: ["Day", "Week", "Month"],
  feed: ["Keshin", "Agent"],
  categories: [
    "Nsketch",
    "Trending",
    "Latest",
    "Other",
    "Sports",
    "Dance",
    "Stadium",
    "TikTok",
    "Baby",
  ],
};

export function segments(layout?: string, reference?: string) {
  const labels = layouts[layout as keyof typeof layouts] ?? layouts.period;
  const selected = labels === layouts.period ? "Week" : labels[0]!;
  const scrollable = labels === layouts.categories;
  const label = scrollable
    ? "Categories"
    : labels === layouts.period
      ? "Period"
      : "Feed";
  const style =
    labels === layouts.period
      ? reference === "240"
        ? { width: "min(240px, 100%)" }
        : undefined
      : { width: "min(408px, 100%)" };
  return { labels, selected, label, scrollable, style };
}
