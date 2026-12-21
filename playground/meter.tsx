import { useEffect, useState } from "react";
import { useGlassTelemetry } from "@nsketch-ai/glass";

// Measure animation opportunities separately from the worker. A static lens sleeps.
export function Meter() {
  const report = useGlassTelemetry();
  const [page, setPage] = useState<number>();
  useEffect(() => {
    let id = 0,
      count = 0,
      start = performance.now();
    function tick(now: number) {
      count++;
      if (now - start >= 1000) {
        setPage(Math.round((count * 1000) / (now - start)));
        count = 0;
        start = now;
      }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  const n = report?.counters["worker.present"]?.count ?? 0;
  const worker = report && n ? Math.round((n * 1000) / report.intervalMs) : 0;
  const pixels = report?.counters["worker.livePixels"]?.count;
  return (
    <div className="readout" data-lg-ignore="">
      Page {page ?? "…"} /s &nbsp; Glass {worker ? worker + " /s" : "idle"}
      {!!pixels && n > 0 && (
        <> &nbsp; {Math.round(pixels / n / 1000)}k px/frame</>
      )}
    </div>
  );
}
