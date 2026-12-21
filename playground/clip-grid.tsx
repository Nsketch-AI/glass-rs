import { GlassVideo } from "@nsketch-ai/glass";

const clips = [
  "desert-rider",
  "whale-dive",
  "clay-chef",
  "glass-heart",
  "red-coat",
  "moon-phases",
  "iced-latte",
  "honeybee",
];

export function ClipGrid({ onError, fixture }: { onError: () => void; fixture?: string }) {
  return (
    <div
      className="clip-grid"
      role="region"
      aria-label="Scrollable video feed"
      tabIndex={0}
    >
      {clips.map((name) => (
        <GlassVideo
          key={name}
          playsInline
          autoPlay
          loop
          muted
          aria-hidden="true"
          onError={onError}
          src={fixture ?? "/clips/" + name + ".mp4"}
        />
      ))}
    </div>
  );
}
