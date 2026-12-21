import { expect, it } from "vitest";
import { contact } from "../../src/contact";
it("bloqueia a ausência de contato e entradas inválidas", () => {
  expect(() => contact()).toThrow();
  expect(() => contact("123")).toThrow();
  expect(() => contact("", "exemplo")).toThrow();
});
it("prioriza o telefone configurado e codifica a mensagem", () => {
  const target = new URL(contact("5511900000000", "test@example.org").url);
  expect(target.host).toBe("wa.me");
  expect(target.searchParams.get("text")).toContain("orçamento");
  expect(contact("", "test@example.org").url).toMatch(
    /^mailto:test@example.org\?subject=/,
  );
});
