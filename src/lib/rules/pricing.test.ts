import { describe, expect, it } from "vitest";
import { annualPrice, planForStudents, savingsSummary } from "./pricing";

describe("planes", () => {
  it("Semillero hasta 50 alumnos a 79.000", () => { expect(planForStudents(50).monthly).toBe(79000); });
  it("Pro de 51 a 150 alumnos a 149.000", () => { expect(planForStudents(51).id).toBe("pro"); expect(planForStudents(150).monthly).toBe(149000); });
  it("Élite sobre 150 alumnos a 279.000", () => { expect(planForStudents(151).monthly).toBe(279000); });
  it("anual = 2 meses gratis", () => { expect(annualPrice(79000)).toBe(790000); });
  it("porcentaje del recaudo", () => {
    const s = savingsSummary(80, 100000);
    expect(s.revenue).toBe(8000000);
    expect(s.percent).toBeCloseTo(1.8625, 3);
  });
});
