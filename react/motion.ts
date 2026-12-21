import encoded from "../dist/kernel.js";
import type { SpringParams } from "../vendor/moerat/src/core/spring";
import type { DeformParams } from "../vendor/moerat/src/motion/constants";
import type { Deform } from "../vendor/moerat/src/motion/deform";

interface MotionKernel {
  memory: WebAssembly.Memory;
  solve_spring(...args: number[]): number;
  deform(...args: number[]): number;
}
let kernel: MotionKernel | undefined;
let loading: Promise<boolean> | undefined;
let sample: Float64Array | undefined;

/** Rust and the JS fallback implement the same Moerat equations. */
export function preloadGlass(): Promise<boolean> {
  return (loading ??= (async () => {
    try {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      const { instance } = await WebAssembly.instantiate(bytes);
      kernel = instance.exports as unknown as MotionKernel;
      return true;
    } catch {
      return false;
    }
  })());
}

// The scratch slot is reused. Read its scalars before returning to the caller.
function read(memory: WebAssembly.Memory, address: number) {
  if (
    !sample ||
    sample.buffer !== memory.buffer ||
    sample.byteOffset !== address
  )
    sample = new Float64Array(memory.buffer, address, 3);
  return sample;
}
export function solve(params: SpringParams, x: number, v: number, t: number) {
  if (!kernel) return;
  const s = read(
    kernel.memory,
    kernel.solve_spring(params.dampingRatio, params.response, x, v, t),
  );
  return { offset: s[0]!, velocity: s[1]! };
}

export function stretch(
  state: Deform,
  speed: number,
  params: DeformParams,
  dt: number,
) {
  if (!kernel) return;
  const s = read(
    kernel.memory,
    kernel.deform(
      state.stretch,
      state.rate,
      state.pace,
      speed,
      params.fastAt,
      params.jolt,
      params.fastest,
      params.spring.dampingRatio,
      params.spring.response,
      dt,
    ),
  );
  return { value: s[0]!, rate: s[1]!, pace: s[2]! };
}
