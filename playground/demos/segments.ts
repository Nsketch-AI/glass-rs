// Auto leaves the SDK's preset-specific colors intact.
export function selectionStyle(value?: string | null) {
  return value === "blue" || value === "neutral" ? value : undefined;
}

export const layouts = {
  period: ["Day", "Week", "Month"],
  photos: ["Years", "Months", "All"],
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
  const photos = labels === layouts.photos;
  const selected = photos
    ? "Months"
    : labels === layouts.period
      ? "Week"
      : labels[0]!;
  const scrollable = labels === layouts.categories;
  const label = photos
    ? "Photo period"
    : scrollable
      ? "Categories"
      : labels === layouts.period
        ? "Period"
        : "Feed";
  const style = photos
    ? { width: "min(260px, 94%)" }
    : labels === layouts.period
      ? reference === "240"
        ? { width: "min(240px, 100%)" }
        : undefined
      : { width: "min(408px, 100%)" };
  return { labels, selected, label, scrollable, style };
}
