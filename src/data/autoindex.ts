/**
 * VG / AutoIndex 2026 (Loyalty Group): owner-reported range satisfaction, summer vs winter.
 * Source: https://www.vg.no/forbruker/i/8pn892/elbilene-som-holder-koken-i-kulden (VG+, 14.10.2026)
 * Index points, higher = happier owners. Owners of model years 2021–2025, ~3 900 Norwegian respondents.
 * This is perceived range, NOT measured range. Array order = winter rank (the chart's order).
 * `charging` is only published for the 20 models visible in VG's table (plus a few quoted in the text);
 * null = not available to us. XC40 covers all 2021–2025 cars (EX40 is not rated separately).
 */
export type AutoIndexRow = {
  model: string;
  winter: number;
  summer: number;
  charging: number | null;
};

export const AUTOINDEX_2026: AutoIndexRow[] = [
  { model: "Tesla Model 3", winter: 836, summer: 937, charging: 852.9 },
  { model: "Tesla Model Y", winter: 808, summer: 923, charging: 851.7 },
  { model: "Kia EV3", winter: 774, summer: 920, charging: 776.9 },
  { model: "Polestar 3", winter: 761, summer: 880, charging: 744.6 },
  { model: "Polestar 4", winter: 749, summer: 885, charging: 710.3 },
  { model: "BMW i4", winter: 736, summer: 875, charging: 792.9 },
  { model: "Kia EV6", winter: 731, summer: 914, charging: 855.1 },
  { model: "Volkswagen ID.7", winter: 727, summer: 910, charging: 849.0 },
  { model: "BMW iX", winter: 718, summer: 903, charging: 751.0 },
  { model: "Ford Explorer", winter: 714, summer: 893, charging: 821.4 },
  { model: "Hyundai Ioniq 5", winter: 710, summer: 891, charging: 877.3 },
  { model: "MG MGS5 EV", winter: 697, summer: 879, charging: 785.7 },
  { model: "Polestar 2", winter: 695, summer: 840, charging: 773.0 },
  { model: "Lexus UX 300e", winter: 692, summer: 857, charging: 681.6 },
  { model: "Hyundai Kona Electric", winter: 688, summer: 906, charging: null },
  { model: "Renault Scenic E-Tech Electric", winter: 677, summer: 899, charging: null },
  { model: "Nissan Ariya", winter: 663, summer: 933, charging: null },
  { model: "Ford Mustang Mach-E", winter: 660, summer: 875, charging: null },
  { model: "BMW iX1", winter: 654, summer: 819, charging: 749.2 },
  { model: "Skoda Enyaq", winter: 643, summer: 855, charging: null },
  { model: "Volkswagen ID.3", winter: 626, summer: 840, charging: null },
  { model: "Peugeot e-3008", winter: 626, summer: 863, charging: null },
  { model: "Volkswagen ID.4", winter: 624, summer: 845, charging: null },
  { model: "MG ZS EV", winter: 619, summer: 829, charging: 682.0 },
  { model: "Audi Q4 e-tron", winter: 618, summer: 831, charging: null },
  { model: "Volvo XC40", winter: 609, summer: 795, charging: 761.9 },
  { model: "Toyota bZ4X", winter: 608, summer: 820, charging: null },
  { model: "Mercedes-Benz EQA", winter: 606, summer: 854, charging: null },
  { model: "Lexus RZ 450e", winter: 600, summer: 774, charging: 704.5 },
  { model: "Renault 5 E-Tech", winter: 586, summer: 810, charging: null },
  { model: "Mercedes-Benz EQC", winter: 583, summer: 808, charging: null },
  { model: "Subaru Solterra AWD", winter: 582, summer: 768, charging: 673.1 },
  { model: "Nissan Leaf", winter: 580, summer: 808, charging: null },
  { model: "MG MG4", winter: 573, summer: 826, charging: null },
  { model: "Peugeot e-208", winter: 554, summer: 779, charging: null },
  { model: "Peugeot e-2008", winter: 536, summer: 759, charging: null },
  { model: "Renault Megane E-Tech Electric", winter: 527, summer: 824, charging: null },
  { model: "Citroën ë-C4", winter: 524, summer: 757, charging: null },
  { model: "Opel Mokka-e", winter: 516, summer: 719, charging: null },
];

export const winterRank = (model: string) => AUTOINDEX_2026.findIndex((r) => r.model === model) + 1;
