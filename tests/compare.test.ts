import { describe, expect, it } from "vitest";
import { AUTOINDEX_2026, winterRank } from "../src/data/autoindex";
import { BASELINE, CARS } from "../src/data/cars";
import { familyVerdict } from "../src/lib/family-fit";

describe("AutoIndex data", () => {
  it("has 39 models sorted by winter score, XC40 at 26", () => {
    expect(AUTOINDEX_2026).toHaveLength(39);
    for (let i = 1; i < AUTOINDEX_2026.length; i++) {
      expect(AUTOINDEX_2026[i - 1].winter).toBeGreaterThanOrEqual(AUTOINDEX_2026[i].winter);
    }
    expect(winterRank("Volvo XC40")).toBe(26);
  });

  it("every compared car is one of the 25 models above XC40, exactly once, in rank order", () => {
    const names = CARS.map((c) => c.autoindex);
    expect(names).toEqual(AUTOINDEX_2026.slice(0, 25).map((r) => r.model));
    expect(BASELINE.autoindex).toBe("Volvo XC40");
  });

  it("has unique ids and a source URL on every car", () => {
    const ids = [BASELINE, ...CARS].map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of [BASELINE, ...CARS]) expect(c.source).toMatch(/^https:\/\/ev-database\.org\//);
  });
});

describe("family verdict", () => {
  const verdict = (id: string) => familyVerdict(CARS.find((c) => c.id === id)!).verdict;

  it("rejects a too-small boot (Lexus UX, ID.3) and short wheelbase (MG ZS)", () => {
    expect(verdict("lexus-ux-300e")).toBe("no");
    expect(verdict("vw-id3")).toBe("no");
    expect(verdict("mg-zs")).toBe("no");
  });

  it("passes a roomy car with long cold range (Ioniq 5, Model Y)", () => {
    expect(verdict("hyundai-ioniq-5")).toBe("fit");
    expect(verdict("tesla-model-y")).toBe("fit");
  });

  it("treats a missing value as unknown, not pass", () => {
    const c = { ...CARS[0], bootL: null };
    expect(familyVerdict(c).levels.boot).toBe("unknown");
    expect(familyVerdict(c).verdict).toBe("borderline");
  });
});
