export type Easing = (t: number) => number;

export const linear: Easing = (t) => t;

export const easeInCubic: Easing = (t) => t * t * t;

export const easeInOutQuart: Easing = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

export const easeInOutSine: Easing = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

export const easeOutExpo: Easing = (t) =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

type TweenOptions = {
  duration: number;
  delay?: number;
  easing?: Easing;
  onUpdate: (progress: number) => void;
  onComplete?: () => void;
};

/**
 * Small rAF tween used for the WebGL values and the page's smooth scroll.
 * Mirrors the timing model of the anime.js calls in the original bundle.
 */
export function tween({
  duration,
  delay = 0,
  easing = linear,
  onUpdate,
  onComplete,
}: TweenOptions): () => void {
  let frame = 0;
  let start: number | null = null;
  let cancelled = false;

  const step = (now: number) => {
    if (cancelled) return;
    if (start === null) start = now;
    const elapsed = now - start - delay;
    if (elapsed < 0) {
      frame = requestAnimationFrame(step);
      return;
    }
    const progress = duration <= 0 ? 1 : Math.min(1, elapsed / duration);
    onUpdate(easing(progress));
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };

  frame = requestAnimationFrame(step);

  return () => {
    cancelled = true;
    cancelAnimationFrame(frame);
  };
}
