/**
 * Pure, deterministic helpers for subtle GPU-only 2-layer depth parallax.
 * Keeping the math decoupled makes bounds easy to unit-test and audit.
 */

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes normalized progress in [-1, 1] relative to the viewport center.
 * Returns 0 when the element's midpoint aligns with the viewport midpoint.
 */
export function computeViewportProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (!Number.isFinite(rectTop) || !Number.isFinite(rectHeight) || !Number.isFinite(viewportHeight)) {
    return 0;
  }
  if (viewportHeight <= 0) return 0;

  const elementMid = rectTop + rectHeight * 0.5;
  const viewportMid = viewportHeight * 0.5;
  const halfSpan = Math.max(viewportHeight * 0.5 + rectHeight * 0.5, 1);

  return clamp((viewportMid - elementMid) / halfSpan, -1, 1);
}

/**
 * Converts normalized progress [-1, 1] into a clamped pixel offset rounded to 0.1px
 * for crisp sub-pixel GPU compositing without layout thrash.
 */
export function computeParallaxOffset(progress: number, maxOffsetPx: number): number {
  if (!Number.isFinite(progress) || !Number.isFinite(maxOffsetPx) || maxOffsetPx === 0) {
    return 0;
  }
  const safeProgress = clamp(progress, -1, 1);
  const raw = safeProgress * maxOffsetPx;
  const bounded = clamp(raw, -Math.abs(maxOffsetPx), Math.abs(maxOffsetPx));
  return Math.round(bounded * 10) / 10;
}

/**
 * Computes both background and foreground layer pixel translations in one pass.
 * Layer 1 (bg) typically moves opposite to or slower than Layer 2 (fg) for subtle depth.
 */
export function computeTwoLayerParallax(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
  bgMaxPx: number,
  fgMaxPx: number
): {bgY: number; fgY: number; progress: number} {
  const progress = computeViewportProgress(rectTop, rectHeight, viewportHeight);
  return {
    bgY: computeParallaxOffset(progress, bgMaxPx),
    fgY: computeParallaxOffset(progress, fgMaxPx),
    progress,
  };
}
