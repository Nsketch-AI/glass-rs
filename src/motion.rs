//! f64 port of Moerat's core/spring.ts and motion/deform.ts (MIT, see vendor/moerat/LICENSE).
//! Keep the response, damping, clipping, and per-frame inputs in the original machines.
use std::{cell::RefCell, f64::consts::TAU};

thread_local! {
    static SAMPLE: RefCell<[f64; 3]> = const { RefCell::new([0.; 3]) };
}

fn write(values: [f64; 3]) -> *const f64 {
    SAMPLE.with(|slot| {
        let mut slot = slot.borrow_mut();
        *slot = values;
        slot.as_ptr()
    })
}

fn solve(z: f64, response: f64, x: f64, v: f64, t: f64) -> [f64; 2] {
    let w = TAU / response;
    let a = z * w;
    if z < 1. {
        let wd = w * (1. - z * z).sqrt();
        let b = (v + a * x) / wd;
        let decay = (-a * t).exp();
        let (s, c) = (wd * t).sin_cos();
        [
            decay * (x * c + b * s),
            decay * ((b * wd - a * x) * c - (x * wd + a * b) * s),
        ]
    } else if z == 1. {
        let b = v + w * x;
        let decay = (-w * t).exp();
        [(x + b * t) * decay, (b - w * (x + b * t)) * decay]
    } else {
        let root = w * (z * z - 1.).sqrt();
        let (r1, r2) = (-a + root, -a - root);
        let c2 = (v - r1 * x) / (r2 - r1);
        let c1 = x - c2;
        let (e1, e2) = ((r1 * t).exp(), (r2 * t).exp());
        [c1 * e1 + c2 * e2, c1 * r1 * e1 + c2 * r2 * e2]
    }
}

#[no_mangle]
pub extern "C" fn solve_spring(z: f64, response: f64, x: f64, v: f64, t: f64) -> *const f64 {
    let [x, v] = solve(z, response, x, v, t);
    write([x, v, 0.])
}

#[no_mangle]
pub extern "C" fn deform(
    stretch: f64,
    rate: f64,
    prev: f64,
    speed: f64,
    fast_at: f64,
    jolt: f64,
    fastest: f64,
    z: f64,
    response: f64,
    dt: f64,
) -> *const f64 {
    let pace = (speed.abs() / fast_at).min(1.);
    let w = TAU / response;
    let r = rate + jolt * (pace - prev).min(0.);
    let next = r + (w * w * (pace * fastest - stretch) - 2. * z * w * r) * dt;
    write([stretch + next * dt, next, pace])
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn interrupted_motion_is_independent_of_sample_rate() {
        for z in [0.61, 0.84, 1., 1.15] {
            let once = solve(z, 0.235, 32., -20., 1. / 60.);
            let [x, v] = solve(z, 0.235, 32., -20., 1. / 120.);
            let twice = solve(z, 0.235, x, v, 1. / 120.);
            assert!((once[0] - twice[0]).abs() < 1e-10);
            assert!((once[1] - twice[1]).abs() < 1e-10);
        }
    }
}
