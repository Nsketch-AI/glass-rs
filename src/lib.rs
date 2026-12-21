//! Live glass uses the Moerat motion equations in motion.rs. The functions below support the lite entry.
//! Each WebAssembly instance owns a small scratch buffer. Copy before the next call.
mod motion;
use std::cell::RefCell;

thread_local! {
    static FRAME: RefCell<[f32; 6]> = const { RefCell::new([0.; 6]) };
    static RIM: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
}

// Exact damped oscillator. No dependence on the frequency of pointer events.
fn spring(x: f32, v: f32, target: f32, dt: f32, decay: f32, frequency: f32) -> (f32, f32) {
    let offset = x - target;
    let a = v + decay * offset;
    let (sin, cos) = (frequency * dt).sin_cos();
    let envelope = (-decay * dt).exp();
    let delta = offset * cos + a * sin / frequency;
    (
        target + delta * envelope,
        (a * cos - offset * frequency * sin - decay * delta) * envelope,
    )
}

fn frame(x: f32, v: f32, lift: f32, rise: f32, to: f32, held: bool, dt: f32) -> [f32; 6] {
    let dt = dt.clamp(0., 0.25);
    let (x, v) = if held {
        spring(x, v, to, dt, 48., 8.)
    } else {
        spring(x, v, to, dt, 22., 14.)
    };
    let (lift, rise) = spring(lift, rise, if held { 1. } else { 0. }, dt, 23., 13.);
    // A moving droplet elongates along the drag axis. Limit stretch on fast flings.
    let speed = (v.abs() * 0.014).min(0.18);
    [
        x,
        v,
        lift,
        rise,
        1. + lift * 0.15 + speed,
        1. + lift * 0.31 - speed * 0.35,
    ]
}

#[no_mangle]
pub extern "C" fn advance(
    x: f32,
    v: f32,
    lift: f32,
    rise: f32,
    to: f32,
    held: bool,
    dt: f32,
) -> *const f32 {
    FRAME.with(|buf| {
        let mut dst = buf.borrow_mut();
        *dst = frame(x, v, lift, rise, to, held, dt);
        dst.as_ptr()
    })
}

// Distance to a rounded rectangle and its surface normal. Bake the glint
// and reflected inner edge only on resize. No reads from video textures.
fn pixel(x: f32, y: f32, w: f32, h: f32, r: f32, density: f32) -> [u8; 4] {
    let dx = x.abs() - w * 0.5 + r;
    let dy = y.abs() - h * 0.5 + r;
    let (u, v) = (dx.max(0.), dy.max(0.));
    let len = (u * u + v * v).sqrt();
    let inset = (r - len - dx.max(dy).min(0.)) / density;
    if !(0.0..3.5).contains(&inset) {
        return [0; 4];
    }
    let (nx, ny) = if len > 0. {
        (u / len, v / len)
    } else if dx > dy {
        (1., 0.)
    } else {
        (0., 1.)
    };
    let cos = -0.48 * nx * x.signum() - 0.877 * ny * y.signum();
    let strength = 0.14 + 0.68 * cos.max(0.).powi(4) + 0.49 * (-cos).max(0.).powi(6);
    let arc = (-(inset - 0.48).powi(2) * 3.7).exp();
    let bounce = (-(inset - 2.1).powi(2) * 1.6).exp();
    let light = strength * arc + 0.095 * bounce;
    [239, 247, 255, (light * 255.) as u8]
}

#[no_mangle]
pub extern "C" fn rim(width: u32, height: u32, radius: f32, density: f32) -> *const u8 {
    if width == 0 || height == 0 || width > 2048 || height > 2048 || width * height > 1_048_576 {
        return std::ptr::null();
    }
    let (w, h) = (width as f32, height as f32);
    let r = radius.clamp(0., w.min(h) * 0.5);
    RIM.with(|buf| {
        let mut dst = buf.borrow_mut();
        dst.resize((width * height * 4) as usize, 0);
        for (i, p) in dst.chunks_exact_mut(4).enumerate() {
            let x = (i as u32 % width) as f32 + 0.5 - w * 0.5;
            let y = (i as u32 / width) as f32 + 0.5 - h * 0.5;
            p.copy_from_slice(&pixel(x, y, w, h, r, density.clamp(1., 3.)));
        }
        dst.as_ptr()
    })
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn rate_independent() {
        let step = |hz| {
            let mut f = [0.; 6];
            for _ in 0..hz / 10 {
                f = frame(f[0], f[1], f[2], f[3], 2., true, 1. / hz as f32);
            }
            f
        };
        for (a, b) in step(60).iter().zip(step(120)) {
            assert!((a - b).abs() < 0.0001)
        }
    }
    #[test]
    fn interrupted_motion_settles() {
        let mut f = frame(0., 0., 0., 0., 2., true, 0.07);
        assert!(f[4] > 1. && f[5] > 1.);
        for _ in 0..60 {
            f = frame(f[0], f[1], f[2], f[3], 1., false, 1. / 60.);
        }
        for (a, b) in f.iter().zip([1., 0., 0., 0., 1., 1.]) {
            assert!((a - b).abs() < 0.0001)
        }
    }
    #[test]
    fn rim_is_bounded_and_transparent_inside() {
        assert!(rim(u32::MAX, 800, 32., 2.).is_null());
        assert_eq!(pixel(0., 0., 96., 32., 16., 1.)[3], 0);
        assert!(pixel(0., -15.5, 96., 32., 16., 1.)[3] > 100);
        assert_eq!(pixel(47., -15., 96., 32., 16., 1.)[3], 0);
    }
}
