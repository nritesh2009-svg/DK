import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeParallaxOffset,
  computeTwoLayerParallax,
  computeViewportProgress,
} from './parallaxMath.ts';

test('clamp constrains values and handles non-finite inputs safely', () => {
  assert.equal(clamp(5, -1, 1), 1);
  assert.equal(clamp(-5, -1, 1), -1);
  assert.equal(clamp(0.4, -1, 1), 0.4);
  assert.equal(clamp(Number.NaN, -1, 1), 0);
  assert.equal(clamp(Number.POSITIVE_INFINITY, -1, 1), 0);
});

test('computeViewportProgress returns 0 at center and stays within [-1, 1]', () => {
  // Element centered in 800px viewport (top 300, height 200 -> mid 400)
  assert.equal(computeViewportProgress(300, 200, 800), 0);
  // Far above viewport clamps to 1
  assert.equal(computeViewportProgress(-2000, 200, 800), 1);
  // Far below viewport clamps to -1
  assert.equal(computeViewportProgress(2000, 200, 800), -1);
  // Zero viewport height returns 0 safely
  assert.equal(computeViewportProgress(100, 200, 0), 0);
});

test('computeParallaxOffset scales progress and clamps strictly to maxOffsetPx', () => {
  assert.equal(computeParallaxOffset(0, 14), 0);
  assert.equal(computeParallaxOffset(1, 14), 14);
  assert.equal(computeParallaxOffset(-1, 14), -14);
  assert.equal(computeParallaxOffset(2.5, 14), 14);
  assert.equal(computeParallaxOffset(-0.5, 10), -5);
  // Negative maxOffsetPx flips direction cleanly for counter-drift layers
  assert.equal(computeParallaxOffset(0.5, -12), -6);
  assert.equal(computeParallaxOffset(Number.NaN, 12), 0);
});

test('computeTwoLayerParallax produces bounded opposing layer offsets', () => {
  const result = computeTwoLayerParallax(100, 400, 800, -14, 10);
  assert.ok(result.progress > 0 && result.progress <= 1);
  assert.ok(result.bgY <= 0 && result.bgY >= -14);
  assert.ok(result.fgY >= 0 && result.fgY <= 10);
});
