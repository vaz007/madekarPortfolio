import { describe, expect, it } from 'vitest';
import { figure } from './figure';
import { DURATION, frameAt } from './walk';

describe('advocate walk', () => {
  it('starts in profile and ends standing, facing the visitor', () => {
    expect(frameAt(0, false).yaw).toBeCloseTo(Math.PI / 2);
    const end = frameAt(DURATION, false);
    expect(end.yaw).toBeCloseTo(0);
    expect(end.stride).toBe(0);
    expect(end.verdict).toBe(1);
  });

  it('moves without jumps and always yields a drawable outline', () => {
    for (const narrow of [true, false]) {
      for (let t = 1 / 60; t <= DURATION; t += 1 / 60) {
        const [a, b] = [frameAt(t - 1 / 60, narrow), frameAt(t, narrow)];
        expect(Math.abs(b.x - a.x)).toBeLessThan(0.01);
        expect(Math.abs(b.yaw - a.yaw)).toBeLessThan(0.05);
        expect(JSON.stringify(figure(b))).not.toContain('NaN');
      }
    }
  });
});
