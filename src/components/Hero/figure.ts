// Outline of the figure for one frame, in a 200 x 500 box with the floor at y = 486.
// One rig serves every heading: widths narrow and features shift as the body turns.
import type { Frame } from './walk';

const n = (v: number) => v.toFixed(1);

export function figure({ yaw, phase, stride }: Frame) {
  const side = Math.sin(yaw);
  const front = Math.cos(yaw);
  const width = (frontal: number, profile: number) => frontal + (profile - frontal) * side;
  const swing = Math.sin(phase) * stride;
  const bob = -Math.abs(Math.cos(phase)) * 3.2 * stride;
  const sway = Math.sin(phase) * 2.4 * stride * front;
  const cx = 100 + sway;

  const foot = (dir: 1 | -1) => ({
    x: 100 + dir * 13 * front + dir * swing * 36 * side,
    y: 480 - Math.max(0, dir * Math.cos(phase)) * 9 * stride,
  });
  const near = foot(1);
  const far = foot(-1);
  const shoe = ({ x, y }: { x: number; y: number }) =>
    `M${n(x - 9)} ${n(y)}q0 -10 9 -10t${n(9 + 9 * side)} 7q${n(2 * side)} 6 -4 7h-13q-3 0 -1 -4z`;

  const hemL = Math.min(near.x, far.x) - width(30, 17);
  const hemR = Math.max(near.x, far.x) + width(30, 17);
  const saree = `M${n(cx - width(29, 19))} ${n(268 + bob)}L${n(cx + width(29, 19))} ${n(268 + bob)}C${n(cx + width(34, 22))} 340 ${n(hemR - 4)} 410 ${n(hemR)} 468Q${n((hemL + hemR) / 2)} ${n(477 + swing * 2)} ${n(hemL)} 468C${n(hemL + 4)} 410 ${n(cx - width(34, 22))} 340 ${n(cx - width(29, 19))} ${n(268 + bob)}z`;
  const pleats = [-12, 0, 12]
    .map((o) => `M${n(cx + o * front + 12 * side)} ${n(300 + bob)}Q${n(cx + o * 1.2 * front + 14 * side)} 390 ${n(100 + o * 1.5 * front + 16 * side + swing * o * 0.25)} 470`)
    .join('');
  const border = `M${n(hemL + 1)} 462Q${n((hemL + hemR) / 2)} ${n(471 + swing * 2)} ${n(hemR - 1)} 462`;

  const sh = width(43, 22);
  const trail = side * (10 + Math.abs(swing) * 9);
  const skirt = width(56, 30);
  const top = 108 + bob;
  const gown = `M${n(cx - 11)} ${n(top - 6)}C${n(cx - sh * 0.7)} ${n(top - 4)} ${n(cx - sh)} ${n(top + 4)} ${n(cx - sh - 1)} ${n(top + 22)}C${n(cx - sh + 3)} 210 ${n(cx - skirt - trail * 0.6)} 290 ${n(cx - skirt - trail)} ${n(398 - swing * 3)}Q${n(cx - trail * 0.6)} ${n(418 + bob)} ${n(cx + skirt - trail * 0.3)} ${n(398 + swing * 3)}C${n(cx + skirt - 3)} 290 ${n(cx + sh - 4)} 210 ${n(cx + sh + 1)} ${n(top + 22)}C${n(cx + sh)} ${n(top + 4)} ${n(cx + sh * 0.7)} ${n(top - 4)} ${n(cx + 11)} ${n(top - 6)}z`;
  const folds = [-1, 1]
    .map((d) => `M${n(cx + d * width(22, 11))} ${n(top + 56)}Q${n(cx + d * width(30, 15) - trail * 0.3)} 290 ${n(cx + d * width(38, 20) - trail * 0.8)} ${n(396 - d * swing * 3)}`)
    .join('');
  const rim = `M${n(cx + sh + 0.5)} ${n(top + 22)}C${n(cx + sh - 4)} 210 ${n(cx + skirt - 3)} 290 ${n(cx + skirt - trail * 0.3)} ${n(398 + swing * 3)}`;

  /** Long open sleeve of a senior's gown, hand just showing. */
  const arm = (dir: 1 | -1) => {
    const sx = cx + dir * (sh - 7) * front;
    const hx = cx + dir * (sh + 5) * front - dir * swing * 24 * side;
    const hy = 280 + bob - Math.abs(swing) * 6 * side;
    const half = width(12, 15);
    return {
      sleeve: `M${n(sx - 9)} ${n(top + 14)}Q${n(sx)} ${n(top + 2)} ${n(sx + 10)} ${n(top + 14)}C${n(sx + 12)} ${n(top + 70)} ${n(hx + half)} ${n(hy - 70)} ${n(hx + half + 2)} ${n(hy - 6)}Q${n(hx)} ${n(hy + 4)} ${n(hx - half - 2)} ${n(hy - 6)}C${n(hx - half)} ${n(hy - 70)} ${n(sx - 12)} ${n(top + 70)} ${n(sx - 9)} ${n(top + 14)}z`,
      hand: `M${n(hx - 5)} ${n(hy - 6)}q0 -3 5 -3t5 3q1 12 -2 18q-3 4 -6 0q-3 -6 -2 -18z`,
    };
  };

  const face = cx + side * 11;
  const open = 13 * front + 4;
  const chest = `M${n(face - open)} ${n(top - 5)}L${n(face + open)} ${n(top - 5)}L${n(face + 2 * front)} ${n(top + 66)}z`;
  const bands = `M${n(face - 1)} ${n(top - 3)}l${n(-9 * front - 1)} 38l${n(8 * front + 1)} 1zM${n(face + 1)} ${n(top - 3)}l${n(9 * front + 4 * side)} 38l${n(-8 * front - 1)} 1z`;

  return {
    nearShoe: shoe(near), farShoe: shoe(far), saree, pleats, border, gown, folds, rim,
    near: arm(1), far: arm(-1), chest, bands,
    head: { x: cx + side * 4, y: 62 + bob, side, front },
    shadowWidth: width(52, 58),
  };
}
