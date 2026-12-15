import { describe, expect, it } from "vitest";
import { modelFamily } from "../src/lib/models";
import { detectDrivetrain } from "../src/lib/parse";
import { scoreListing } from "../src/lib/score";
import { defaultLevels } from "../src/lib/features";
import { SEARCH_PARAMS } from "../src/lib/finn";

describe("multi-model support", () => {
  it("derives the family from Finn's model field, defaulting to volvo", () => {
    expect(modelFamily("EV6")).toBe("ev6");
    expect(modelFamily("Mustang Mach-E")).toBe("mach-e");
    for (const m of ["XC40", "EX40", null, undefined, ""]) expect(modelFamily(m)).toBe("volvo");
  });

  it("searches all four variants", () => {
    const v = SEARCH_PARAMS.filter(([k]) => k === "variant").map(([, x]) => x);
    expect(v).toEqual(["1.818.2000437", "1.818.2000669", "1.777.8300", "1.767.2000460"]);
  });

  it("does not guess drivetrain from Volvo-only words for other models", () => {
    expect(detectDrivetrain(undefined, "Mach-E Extended Range 98 kWh", true)).toBe("RWD");
    expect(detectDrivetrain(undefined, "Mach-E Extended Range 98 kWh", false)).toBe("Unknown");
    expect(detectDrivetrain(undefined, "GT-LINE/325HK/77KWH/AWD", false)).toBe("AWD");
    expect(detectDrivetrain("Firehjulsdrift", "", false)).toBe("AWD");
  });

  it("skips Volvo-only features when scoring other models", () => {
    const volvo = scoreListing([], null, null, defaultLevels(), "volvo");
    const kia = scoreListing([], null, null, defaultLevels(), "ev6");
    expect(volvo.features.some((f) => f.key === "harman_kardon")).toBe(true);
    expect(kia.features.some((f) => f.key === "harman_kardon")).toBe(false);
  });
});
