import { expect, it } from "vitest";
import { layers, stops, ease } from "../../src/motion/progress";
it("recompõe os marcos em ordem inversa", () => {
  expect(stops.map(layers)).toEqual([...stops].reverse().map(layers).reverse());
  expect(stops[0]).toBe(0);
  expect(layers(0)).toMatchObject({ signature: 1, plan: 0, volume: 0 });
  expect(layers(1)).toMatchObject({ signature: 0, volume: 1 });
  expect(layers(0.1).signature).toBe(1);
  expect(layers(0.33).plan).toBe(1);
  expect(layers(0.57).volume).toBe(1);
  expect(ease(-1, 0, 1)).toBe(0);
  expect(ease(2, 0, 1)).toBe(1);
});
