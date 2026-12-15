/**
 * Spec sheet per car, for the /sammenlign page. Every value was read from the linked EV Database
 * page (ev-database.org, fetched 2026-12-15). `null` = not stated on the page — never filled from memory.
 *
 * - `wltp`: EVDB "TEL" WLTP range (the headline figure). `coldKm`: EVDB "Combined – Cold Weather"
 *   estimate (−10 °C, heating on). These are EVDB estimates, not VG/AutoIndex numbers.
 * - Variant = the one most relevant to a used/new car in Norway; `note` lists other variants and quirks.
 * - Prices: EVDB has no NOK pages, so none are stored. Use the Finn link for real Norwegian prices.
 */

export type HeatPump = "standard" | "optional" | "varies" | "no";
export type Drive = "RWD" | "FWD" | "AWD";

export type Car = {
  id: string;
  /** Finn `variant` codes (series level, or model level for BMW iX/iX1), from Finn's own filter list. */
  finn: string[];
  name: string;
  /** Exact model name in AutoIndex 2026 (src/data/autoindex.ts). */
  autoindex: string;
  /** EVDB variant the specs below come from. */
  variant: string;
  source: string;
  kwh: number | null; // usable
  wltp: number | null;
  coldKm: number | null;
  dcKw: number | null;
  bootL: number | null; // seats up
  bootMaxL: number | null;
  frunkL: number | null;
  towKg: number | null; // braked
  isofix: number | null; // rear seats with ISOFIX
  roofRails: boolean | null;
  drive: Drive;
  heatPump: HeatPump;
  lengthMm: number | null;
  wheelbaseMm: number | null;
  note?: string;
};

/** The car we are replacing/considering. Specs: EX40 Twin Motor (MY26-27); EVDB lists miles, converted ×1.609. */
export const BASELINE: Car = {
  id: "volvo-ex40",

  finn: ["1.818.2000437", "1.818.2000669"],
  name: "Volvo XC40 / EX40",
  autoindex: "Volvo XC40",
  variant: "EX40 Twin Motor (MY26-27), 79 kWh",
  source: "https://ev-database.org/uk/car/3160/Volvo-EX40-Twin-Motor",
  kwh: 79,
  wltp: 541, // 336 mi
  coldKm: 330, // 205 mi, marked "estimated" on the page
  dcKw: 207,
  bootL: 410,
  bootMaxL: 1286,
  frunkL: 31,
  towKg: 1800,
  isofix: 2,
  roofRails: true,
  drive: "AWD",
  heatPump: "standard",
  lengthMm: 4440,
  wheelbaseMm: 2702,
  note:
    "AutoIndex rates all 2021–2025 XC40/EX40 together, so its score is mostly pre-facelift 69/78 kWh cars. " +
    "The Single Motor Extended Range (RWD) had no EVDB page we could read, so its specs are not here.",
};

export const CARS: Car[] = [
  {
    id: "tesla-model-3",
    finn: ["1.8078.2000501"],
    name: "Tesla Model 3",
    autoindex: "Tesla Model 3",
    variant: "Long Range AWD (Highland, 2023-25), 75 kWh",
    source: "https://ev-database.org/car/1992/Tesla-Model-3-Long-Range-AWD",
    kwh: 75, wltp: 678, coldKm: 435, dcKw: 250,
    bootL: 594, bootMaxL: 977, frunkL: 88, towKg: 1000, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4720, wheelbaseMm: 2875,
    note: "Sedan with a hatch-style boot opening. Current Premium AWD (79 kWh, 660 km, 460 km cold): /car/3842. RWD (60 kWh, 450 km) also exists.",
  },
  {
    id: "tesla-model-y",
    finn: ["1.8078.2000555"],
    name: "Tesla Model Y",
    autoindex: "Tesla Model Y",
    variant: "Long Range AWD (Juniper, 2025), 75 kWh",
    source: "https://ev-database.org/car/3104/Tesla-Model-Y-Long-Range-AWD",
    kwh: 75, wltp: 586, coldKm: 380, dcKw: 250,
    bootL: 854, bootMaxL: 2138, frunkL: 117, towKg: 1600, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4790, wheelbaseMm: 2890,
    note: "Cold figure is marked as estimated on the page. Current Premium AWD (79 kWh, 622 km, 400 km cold, 7 seats listed): /car/3843. RWD (60 kWh, 380 km) also exists.",
  },
  {
    id: "kia-ev3",
    finn: ["1.777.552"],
    name: "Kia EV3",
    autoindex: "Kia EV3",
    variant: "Long Range (MY25-26), 78 kWh",
    source: "https://ev-database.org/car/2212/Kia-EV3-Long-Range",
    kwh: 78, wltp: 605, coldKm: 385, dcKw: 135,
    bootL: 460, bootMaxL: 1251, frunkL: 25, towKg: 1000, isofix: 2, roofRails: true,
    drive: "FWD", heatPump: "optional", lengthMm: 4300, wheelbaseMm: 2680,
    note: "Compact SUV, noticeably smaller than the XC40 in length. FWD only. MY27 page lists the heat pump as standard.",
  },
  {
    id: "polestar-3",
    finn: ["1.8102.2003206"],
    name: "Polestar 3",
    autoindex: "Polestar 3",
    variant: "Long Range Dual Motor (MY23-25), 107 kWh",
    source: "https://ev-database.org/car/1758/Polestar-3-Long-Range-Dual-motor",
    kwh: 107, wltp: 638, coldKm: 440, dcKw: 250,
    bootL: 484, bootMaxL: 1411, frunkL: 32, towKg: 2200, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4900, wheelbaseMm: 2985,
    note: "Large SUV, new price class far above the XC40. MY26 (102 kWh, 647 km, 350 kW): /car/3327.",
  },
  {
    id: "polestar-4",
    finn: ["1.8102.2003207"],
    name: "Polestar 4",
    autoindex: "Polestar 4",
    variant: "Long Range Dual Motor (MY24-26), 94 kWh",
    source: "https://ev-database.org/car/1842/Polestar-4-Long-Range-Dual-Motor",
    kwh: 94, wltp: 590, coldKm: 410, dcKw: 200,
    bootL: 526, bootMaxL: 1536, frunkL: 15, towKg: 2000, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4840, wheelbaseMm: 2999,
    note: "No rear window (camera mirror). Coupé-SUV roofline — check rear headroom for kids' seats.",
  },
  {
    id: "bmw-i4",
    finn: ["1.749.8308"],
    name: "BMW i4",
    autoindex: "BMW i4",
    variant: "eDrive40 (2025-26), 81 kWh",
    source: "https://ev-database.org/car/3205/BMW-i4-eDrive40",
    kwh: 81.3, wltp: 613, coldKm: 435, dcKw: 205,
    bootL: 470, bootMaxL: 1290, frunkL: 0, towKg: 1600, isofix: 2, roofRails: false,
    drive: "RWD", heatPump: "standard", lengthMm: 4783, wheelbaseMm: 2856,
    note: "Gran Coupé (liftback), low and long. AWD (xDrive/M50) variants exist but were not read.",
  },
  {
    id: "kia-ev6",
    finn: ["1.777.8300"],
    name: "Kia EV6",
    autoindex: "Kia EV6",
    variant: "Long Range AWD (MY25-27), 80 kWh",
    source: "https://ev-database.org/car/3029/Kia-EV6-Long-Range-AWD",
    kwh: 80, wltp: 546, coldKm: 370, dcKw: 263,
    bootL: 490, bootMaxL: 1290, frunkL: 20, towKg: 1800, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "optional", lengthMm: 4695, wheelbaseMm: 2900,
    note: "EVDB's list card says 510 L, the detail page 490 L; the detail page is used.",
  },
  {
    id: "vw-id7",
    finn: ["1.817.2000637"],
    name: "Volkswagen ID.7",
    autoindex: "Volkswagen ID.7",
    variant: "Pro S (MY26), 86 kWh, RWD",
    source: "https://ev-database.org/car/3257/Volkswagen-ID7-Pro-S",
    kwh: 86, wltp: 709, coldKm: 440, dcKw: 200,
    bootL: 532, bootMaxL: 1586, frunkL: 0, towKg: 1000, isofix: 3, roofRails: false,
    drive: "RWD", heatPump: "optional", lengthMm: 4961, wheelbaseMm: 2970,
    note: "Tourer (estate) version: 605 L / 1714 L, roof rails, 435 km cold — /car/3260/Volkswagen-ID7-Tourer-Pro-S.",
  },
  {
    id: "bmw-ix",
    finn: ["2.749.4167.2001415"],
    name: "BMW iX",
    autoindex: "BMW iX",
    variant: "xDrive60 (2025-26), 109 kWh",
    source: "https://ev-database.org/car/3110/BMW-iX-xDrive60",
    kwh: 109.1, wltp: 701, coldKm: 445, dcKw: 195,
    bootL: 500, bootMaxL: 1750, frunkL: 0, towKg: 2500, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4965, wheelbaseMm: 3000,
    note: "Large, premium-priced SUV; the biggest car on this list.",
  },
  {
    id: "ford-explorer",
    finn: ["1.767.2848"],
    name: "Ford Explorer",
    autoindex: "Ford Explorer",
    variant: "Extended Range RWD (MY24-25), 77 kWh",
    source: "https://ev-database.org/car/2168/Ford-Explorer-Extended-Range-RWD",
    kwh: 77, wltp: 602, coldKm: 370, dcKw: 135,
    bootL: 536, bootMaxL: 1422, frunkL: 0, towKg: 1000, isofix: 2, roofRails: true,
    drive: "RWD", heatPump: "optional", lengthMm: 4468, wheelbaseMm: 2767,
    note: "AWD Extended Range: 79 kWh, 566 km, 370 km cold, 185 kW, 1200 kg tow — /car/2169.",
  },
  {
    id: "hyundai-ioniq-5",
    finn: ["1.772.2000546"],
    name: "Hyundai Ioniq 5",
    autoindex: "Hyundai Ioniq 5",
    variant: "84 kWh AWD (MY24-26), 80 kWh usable",
    source: "https://ev-database.org/car/2237/Hyundai-IONIQ-5-84-kWh-AWD",
    kwh: 80, wltp: 546, coldKm: 375, dcKw: 263,
    bootL: 520, bootMaxL: 1580, frunkL: 24, towKg: 1600, isofix: 2, roofRails: false,
    drive: "AWD", heatPump: "standard", lengthMm: 4655, wheelbaseMm: 3000,
    note: "Best charging-speed rating in the AutoIndex (877). 3.0 m wheelbase gives the most rear legroom of the compact SUVs. RWD 84 kWh page not read.",
  },
  {
    id: "mg-s5",
    finn: ["1.786.429"],
    name: "MG S5 EV",
    autoindex: "MG MGS5 EV",
    variant: "64 kWh (2025-26), RWD",
    source: "https://ev-database.org/car/3147/MG-MGS5-EV-64-kWh",
    kwh: 62.1, wltp: 480, coldKm: 305, dcKw: 139,
    bootL: 453, bootMaxL: 1441, frunkL: 0, towKg: 750, isofix: 2, roofRails: true,
    drive: "RWD", heatPump: "optional", lengthMm: 4476, wheelbaseMm: 2730,
    note: "Budget option; short winter range on paper.",
  },
  {
    id: "polestar-2",
    finn: ["1.8102.8370"],
    name: "Polestar 2",
    autoindex: "Polestar 2",
    variant: "Long Range Single Motor (MY24), 79 kWh",
    source: "https://ev-database.org/car/1818/Polestar-2-Long-Range-Single-Motor",
    kwh: 79, wltp: 654, coldKm: 395, dcKw: 207,
    bootL: 405, bootMaxL: 1095, frunkL: 41, towKg: 1500, isofix: 3, roofRails: false,
    drive: "RWD", heatPump: "optional", lengthMm: 4606, wheelbaseMm: 2735,
    note: "Liftback with a small tailgate opening and sloping roof. AWD Long Range Performance (MY26): 568 km, 380 km cold — /car/3153.",
  },
  {
    id: "lexus-ux-300e",
    finn: ["1.782.2000510"],
    name: "Lexus UX 300e",
    autoindex: "Lexus UX 300e",
    variant: "(2023-2025), 64 kWh",
    source: "https://ev-database.org/car/1943/Lexus-UX-300e",
    kwh: 64, wltp: 450, coldKm: 290, dcKw: 50,
    bootL: 316, bootMaxL: 1231, frunkL: 0, towKg: 0, isofix: 2, roofRails: true,
    drive: "FWD", heatPump: "no", lengthMm: 4495, wheelbaseMm: 2640,
    note: "CHAdeMO 50 kW charging only; no towbar; no heat pump. Topped the overall AutoIndex despite the range, but is a poor fit for this use.",
  },
  {
    id: "hyundai-kona",
    finn: ["1.772.2000438"],
    name: "Hyundai Kona Electric",
    autoindex: "Hyundai Kona Electric",
    variant: "65 kWh (MY24-25)",
    source: "https://ev-database.org/car/1830/Hyundai-Kona-Electric-65-kWh",
    kwh: 65.4, wltp: 514, coldKm: 325, dcKw: 105,
    bootL: 466, bootMaxL: 1300, frunkL: 27, towKg: 750, isofix: 2, roofRails: true,
    drive: "FWD", heatPump: "varies", lengthMm: 4355, wheelbaseMm: 2660,
    note: "Small SUV. Older 64 kWh version (MY22-23) not read.",
  },
  {
    id: "renault-scenic",
    finn: ["1.804.2776"],
    name: "Renault Scenic E-Tech",
    autoindex: "Renault Scenic E-Tech Electric",
    variant: "EV87 220 hp (2025-26), 87 kWh",
    source: "https://ev-database.org/car/3219/Renault-Scenic-E-Tech-EV87-220hp",
    kwh: 87, wltp: 623, coldKm: 405, dcKw: 150,
    bootL: 545, bootMaxL: 1670, frunkL: 0, towKg: 1100, isofix: 3, roofRails: true,
    drive: "FWD", heatPump: "standard", lengthMm: 4470, wheelbaseMm: 2785,
    note: "Cold figure is marked as estimated on the page. 2024 cars had a smaller battery and are not covered here. MY27 (89 kWh, 642 km, 420 km cold): /car/3787.",
  },
  {
    id: "nissan-ariya",
    finn: ["1.792.2000584"],
    name: "Nissan Ariya",
    autoindex: "Nissan Ariya",
    variant: "87 kWh FWD (MY22-25)",
    source: "https://ev-database.org/car/1302/Nissan-Ariya-87kWh",
    kwh: 87, wltp: 536, coldKm: 385, dcKw: 130,
    bootL: 468, bootMaxL: 1350, frunkL: 0, towKg: 750, isofix: 2, roofRails: false,
    drive: "FWD", heatPump: "standard", lengthMm: 4595, wheelbaseMm: 2775,
    note: "Biggest winter drop in the AutoIndex (933 → 663). e-4ORCE AWD (MY26): 510 km, 345 km cold, 1500 kg tow — /car/3682.",
  },
  {
    id: "ford-mach-e",
    finn: ["1.767.2000460"],
    name: "Ford Mustang Mach-E",
    autoindex: "Ford Mustang Mach-E",
    variant: "Extended Range RWD (MY25), 88 kWh",
    source: "https://ev-database.org/de/pkw/3188/Ford-Mustang-Mach-E-Extended-Range",
    kwh: 88, wltp: 615, coldKm: 400, dcKw: 150,
    bootL: 519, bootMaxL: 1420, frunkL: 100, towKg: 1500, isofix: 2, roofRails: false,
    drive: "RWD", heatPump: "standard", lengthMm: 4713, wheelbaseMm: 2984,
    note: "Cold figure is EVDB's 'Kombiniert – Winter' (−10 °C, heating on), read from the German page because the English URL 404s. AWD ER: 555 km, 370 km cold — /car/3189.",
  },
  {
    id: "bmw-ix1",
    finn: ["2.749.4167.2000594"],
    name: "BMW iX1",
    autoindex: "BMW iX1",
    variant: "xDrive30 (MY23-25), 65 kWh",
    source: "https://ev-database.org/car/1701/BMW-iX1-xDrive30",
    kwh: 64.7, wltp: 440, coldKm: 320, dcKw: 128,
    bootL: 490, bootMaxL: 1495, frunkL: 0, towKg: 1200, isofix: 3, roofRails: true,
    drive: "AWD", heatPump: "standard", lengthMm: 4500, wheelbaseMm: 2692,
    note: "MY26 (65.2 kWh, 469 km, 325 km cold, 130 kW): /car/3459.",
  },
  {
    id: "skoda-enyaq",
    finn: ["1.808.3545"],
    name: "Škoda Enyaq",
    autoindex: "Skoda Enyaq",
    variant: "85 (MY25), 77 kWh, RWD",
    source: "https://ev-database.org/car/3097/Skoda-Enyaq-85",
    kwh: 77, wltp: 586, coldKm: 385, dcKw: 135,
    bootL: 585, bootMaxL: 1710, frunkL: 0, towKg: 1000, isofix: 3, roofRails: true,
    drive: "RWD", heatPump: "varies", lengthMm: 4658, wheelbaseMm: 2766,
    note: "Cold figure is marked as estimated on the page. MY27 charges faster (165 kW) and tows 2000 kg: /car/3570. Biggest boot on the list apart from the Model Y.",
  },
  {
    id: "vw-id3",
    finn: ["1.817.8376", "1.817.3549"],
    name: "Volkswagen ID.3",
    autoindex: "Volkswagen ID.3",
    variant: "Neo 170 kW, 79 kWh (MY27)",
    source: "https://ev-database.org/car/3522/Volkswagen-ID3-Neo-170-kW---79-kWh",
    kwh: 79, wltp: 631, coldKm: 410, dcKw: 183,
    bootL: 385, bootMaxL: 1267, frunkL: 0, towKg: 0, isofix: 3, roofRails: false,
    drive: "RWD", heatPump: "optional", lengthMm: 4265, wheelbaseMm: 2769,
    note: "Hatchback; the spec page is the MY27 car (predecessor Pro S /car/3334 not read), but the 385 L boot is too small either way. EVDB shows braked towing 0 kg although it says a hitch is possible.",
  },
  {
    id: "peugeot-e3008",
    finn: ["1.796.2752"],
    name: "Peugeot e-3008",
    autoindex: "Peugeot e-3008",
    variant: "73 kWh FWD (2023-26)",
    source: "https://ev-database.org/car/2003/Peugeot-e-3008-73-kWh",
    kwh: 73, wltp: 542, coldKm: 325, dcKw: 160,
    bootL: 588, bootMaxL: 1663, frunkL: 0, towKg: 1250, isofix: 3, roofRails: false,
    drive: "FWD", heatPump: "varies", lengthMm: 4542, wheelbaseMm: 2739,
    note: "Dual Motor AWD: 513 km, 315 km cold (/car/2004). 97 kWh Long Range FWD: 708 km, 425 km cold (/car/2005).",
  },
  {
    id: "vw-id4",
    finn: ["1.817.8392"],
    name: "Volkswagen ID.4",
    autoindex: "Volkswagen ID.4",
    variant: "Pro (MY24-25), 77 kWh, RWD",
    source: "https://ev-database.org/car/2028/Volkswagen-ID4-Pro",
    kwh: 77, wltp: 574, coldKm: 375, dcKw: 175,
    bootL: 543, bootMaxL: 1575, frunkL: 0, towKg: 1000, isofix: 3, roofRails: true,
    drive: "RWD", heatPump: "optional", lengthMm: 4584, wheelbaseMm: 2771,
    note: "No AWD ID.4 page found in the EVDB listings we read. MY26 Pro: /car/3250 (same battery/boot).",
  },
  {
    id: "mg-zs",
    finn: ["1.786.8345"],
    name: "MG ZS EV",
    autoindex: "MG ZS EV",
    variant: "Long Range (2021-25), 68 kWh",
    source: "https://ev-database.org/car/1541/MG-ZS-EV-Long-Range",
    kwh: 68.3, wltp: 440, coldKm: 315, dcKw: 94,
    bootL: 448, bootMaxL: 1166, frunkL: 0, towKg: 500, isofix: 2, roofRails: true,
    drive: "FWD", heatPump: "no", lengthMm: 4323, wheelbaseMm: 2581,
    note: "Discontinued; slow charging (94 kW), no heat pump.",
  },
  {
    id: "audi-q4",
    finn: ["1.744.3568"],
    name: "Audi Q4 e-tron",
    autoindex: "Audi Q4 e-tron",
    variant: "45 quattro (MY24-26), 77 kWh",
    source: "https://ev-database.org/car/2014/Audi-Q4-e-tron-45-quattro",
    kwh: 77, wltp: 526, coldKm: 335, dcKw: 175,
    bootL: 520, bootMaxL: 1490, frunkL: 0, towKg: 1200, isofix: 3, roofRails: true,
    drive: "AWD", heatPump: "optional", lengthMm: 4588, wheelbaseMm: 2764,
    note: "MY27 quattro (558 km, 350 km cold, 165 kW): /car/3589. RWD 59 kWh: 440 km, 285 km cold.",
  },
];
