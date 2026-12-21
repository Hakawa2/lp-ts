export const stops = [0.1, 0.215, 0.33, 0.57, 0.78, 1];
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export function ease(p: number, start: number, end: number) {
  const t = clamp((p - start) / (end - start));
  return t * t * (3 - 2 * t);
}
export function layers(p: number) {
  const mark = ease(p, 0, 0.08),
    trace = ease(p, 0.15, 0.22),
    plan = ease(p, 0.21, 0.29),
    volume = ease(p, 0.35, 0.43);
  return {
    poster: 1 - mark,
    signature: mark * (1 - trace),
    outline: ease(p, 0.14, 0.16) * (1 - plan),
    dash: 1 - ease(p, 0.14, 0.235),
    plan: plan * (1 - volume),
    volume,
  };
}
