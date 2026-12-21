import { stretch } from "../../../../react/motion";
import { clamp } from "../core/geometry";
import { stepRate } from "../core/spring";
import type { DeformParams } from "./constants";

export interface Deform {
  stretch: number;
  rate: number;
  pace: number;
}

export const createDeform = (): Deform => ({ stretch: 0, rate: 0, pace: 0 });

/**
 * Like the slider, stretch with the travel spring's velocity and kick back on
 * braking. The source is continuous through tap, drag, snap and reversal.
 */
export function stepDeform(state: Deform, speed: number, params: DeformParams, dt: number): void {
  if (dt <= 0) return;
  const next = stretch(state, speed, params, dt) ?? deformJS(state, speed, params, dt);
  state.stretch = clamp(next.value, params.narrowest, params.widest);
  state.rate = next.rate;
  state.pace = next.pace;
  if (next.pace === 0 && !deformMoving(state)) {
    state.rate = 0;
    state.stretch = 0;
  }
}

function deformJS(state: Deform, speed: number, params: DeformParams, dt: number) {
  const pace = Math.min(1, Math.abs(speed) / params.fastAt);
  const kick = params.jolt * Math.min(0, pace - state.pace);
  const next = stepRate(state.stretch, state.rate + kick, pace * params.fastest, params.spring, dt);
  return { ...next, pace };
}

export const deformMoving = (state: Deform): boolean =>
  Math.abs(state.stretch) > 5e-4 || Math.abs(state.rate) > 0.005;
