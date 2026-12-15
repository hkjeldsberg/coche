import type { Car } from "@/data/cars";

/**
 * Family of 3–4 (two children in child seats, a stroller), Oslo region, winter driving.
 * Each criterion is pass / borderline / fail / unknown. The thresholds are a judgement call —
 * they are shown on the page so they can be challenged and changed here.
 */
export type Level = "pass" | "borderline" | "fail" | "unknown";

export const CRITERIA = [
  { key: "boot", label: "Bagasjerom", rule: "≥ 450 L ok · 400–449 L grense · < 400 L for lite (stor barnevogn + helg-bagasje)" },
  { key: "rear", label: "Plass bak", rule: "Akselavstand ≥ 2 700 mm ok · 2 650–2 699 grense · < 2 650 for lite (proxy for kneplass med bilstoler)" },
  { key: "isofix", label: "ISOFIX", rule: "≥ 2 seter bak ok · færre = ikke egnet" },
  { key: "cold", label: "Vinterrekkevidde", rule: "EVDB −10 °C: ≥ 350 km ok · 300–349 km grense · < 300 km for kort (Oslo → fjellet uten stopp)" },
] as const;

export type CriterionKey = (typeof CRITERIA)[number]["key"];

function band(value: number | null, pass: number, border: number): Level {
  if (value == null) return "unknown";
  return value >= pass ? "pass" : value >= border ? "borderline" : "fail";
}

export function criteria(car: Car): Record<CriterionKey, Level> {
  return {
    boot: band(car.bootL, 450, 400),
    rear: band(car.wheelbaseMm, 2700, 2650),
    isofix: car.isofix == null ? "unknown" : car.isofix >= 2 ? "pass" : "fail",
    cold: band(car.coldKm, 350, 300),
  };
}

export type Verdict = "fit" | "borderline" | "no";

/** fit = every criterion passes; no = any fails; otherwise borderline (incl. unknowns). */
export function familyVerdict(car: Car): { verdict: Verdict; levels: Record<CriterionKey, Level> } {
  const levels = criteria(car);
  const vals = Object.values(levels);
  const verdict: Verdict = vals.includes("fail") ? "no" : vals.every((v) => v === "pass") ? "fit" : "borderline";
  return { verdict, levels };
}
