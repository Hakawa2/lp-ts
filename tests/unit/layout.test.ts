import { expect, it } from "vitest";
import { room, desk, chairs, olive, table } from "../../src/scene/layout";
it("mantém o balcão e a espera alinhados com a planta", () => {
  expect(room.width * room.depth).toBe(44);
  expect((desk.x - desk.width / 2) * 100).toBeCloseTo(165);
  expect((desk.z + desk.depth / 2) * 100).toBeCloseTo(210);
  for (const [x, z] of [...chairs, olive, table]) {
    expect(x).toBeGreaterThan(5);
    expect(z).toBeLessThan(room.depth);
  }
});
