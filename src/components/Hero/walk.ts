// The advocate's walk as pure functions of time: across the far end, turn, approach, stand.
export const DURATION = 14; // seconds

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Smoothstep with zero velocity and acceleration at both ends. */
export const ease = (from: number, to: number, t: number) => {
  const x = clamp((t - from) / (to - from));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export type Frame = {
  /** Feet position as fractions of the hero box. */
  x: number; y: number;
  scale: number; opacity: number;
  /** Heading in radians: PI/2 is profile facing right, 0 faces the visitor. */
  yaw: number;
  /** Walk cycle angle and how much of the stride is used (0 = standing). */
  phase: number; stride: number;
  camera: number; verdict: number;
};

export function frameAt(t: number, narrow: boolean): Frame {
  const cross = ease(-0.6, 6.2, t);
  const approach = ease(5.4, 11.8, t);
  const from = narrow ? 0.08 : 0.53;
  const turnAt = narrow ? 0.76 : 0.715;
  const end = narrow ? 0.64 : 0.692;
  return {
    x: mix(mix(from, turnAt, cross), end, approach),
    y: narrow ? mix(0.975, 0.99, approach) : mix(0.668, 0.965, approach),
    scale: mix(narrow ? 0.72 : 0.46, 1, approach),
    opacity: ease(0, 1.1, t),
    yaw: (Math.PI / 2) * (1 - ease(4.6, 6.8, t)),
    phase: t * Math.PI * 1.7,
    stride: 1 - ease(10.6, 12, t),
    camera: mix(1.2, 1, ease(5.8, 12, t)),
    verdict: ease(11.9, 13.4, t),
  };
}
