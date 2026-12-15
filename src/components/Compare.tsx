"use client";

import { useMemo, useState } from "react";
import { AUTOINDEX_2026, winterRank, type AutoIndexRow } from "@/data/autoindex";
import { BASELINE, CARS, type Car, type HeatPump } from "@/data/cars";
import { CRITERIA, familyVerdict, type Level, type Verdict } from "@/lib/family-fit";

const MAX_PICKS = 3;
const AI = new Map<string, AutoIndexRow>(AUTOINDEX_2026.map((r) => [r.model, r]));

type Row = { car: Car; ai: AutoIndexRow; rank: number; verdict: Verdict; levels: ReturnType<typeof familyVerdict>["levels"] };

const toRow = (car: Car): Row => {
  const ai = AI.get(car.autoindex)!;
  return { car, ai, rank: winterRank(car.autoindex), ...familyVerdict(car) };
};

const VERDICT: Record<Verdict, { label: string; cls: string }> = {
  fit: { label: "Passer", cls: "chip-positive" },
  borderline: { label: "Grense", cls: "chip-warning" },
  no: { label: "For liten", cls: "chip-must" },
};
const LEVEL_CLS: Record<Level, string> = {
  pass: "chip-positive",
  borderline: "chip-warning",
  fail: "chip-must",
  unknown: "chip-subtle",
};
const HEAT_PUMP: Record<HeatPump, string> = { standard: "Standard", optional: "Ekstrautstyr", varies: "Varierer", no: "Nei" };

type Sort = "rank" | "boot" | "cold" | "dc";
const SORTS: { key: Sort; label: string }[] = [
  { key: "rank", label: "Vinterrangering (VG)" },
  { key: "boot", label: "Bagasjerom" },
  { key: "cold", label: "Vinterrekkevidde (EVDB)" },
  { key: "dc", label: "Ladehastighet" },
];

const nf = (n: number | null, unit = "") => (n == null ? "—" : `${n.toLocaleString("nb-NO")}${unit}`);

/** Same filters as the ingest (electric, for sale, not leasing); 2024+ for the Volvo like the dashboard, 2022+ for the rest. */
const finnUrl = (car: Car) => {
  const qs = new URLSearchParams([
    ...car.finn.map((v): [string, string] => ["variant", v]),
    ["fuel", "4"],
    ["sales_form", "1"],
    ["year_from", car.id === BASELINE.id ? "2024" : "2022"],
  ]);
  return `https://www.finn.no/mobility/search/car?${qs}`;
};

export default function Compare() {
  const base = useMemo(() => toRow(BASELINE), []);
  const rows = useMemo(() => CARS.map(toRow), []);

  const [onlyFit, setOnlyFit] = useState(true);
  const [sort, setSort] = useState<Sort>("rank");
  // Default: family-fit cars that are realistic in a ~700k used budget (not the 1M+ Polestar 3 / iX).
  const [picked, setPicked] = useState<string[]>(["tesla-model-y", "hyundai-ioniq-5", "skoda-enyaq"]);

  const visible = useMemo(() => {
    const list = rows.filter((r) => !onlyFit || r.verdict !== "no");
    const key = (r: Row) =>
      sort === "boot" ? -(r.car.bootL ?? 0) : sort === "cold" ? -(r.car.coldKm ?? 0) : sort === "dc" ? -(r.car.dcKw ?? 0) : r.rank;
    return [...list].sort((a, b) => key(a) - key(b));
  }, [rows, onlyFit, sort]);

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= MAX_PICKS ? [...p.slice(1), id] : [...p, id]));

  const selected = [base, ...picked.map((id) => rows.find((r) => r.car.id === id)!)];
  const counts = {
    fit: rows.filter((r) => r.verdict === "fit").length,
    borderline: rows.filter((r) => r.verdict === "borderline").length,
    no: rows.filter((r) => r.verdict === "no").length,
  };

  return (
    <div className="space-y-4">
      {/* Caveats */}
      <section className="card px-4 py-4 text-sm sm:px-6">
        <p className="eyebrow mb-2">Les dette først</p>
        <ul className="list-disc space-y-1.5 pl-5 text-muted">
          <li>
            <span className="text-ink">Eiernes oppfatning, ikke målt rekkevidde.</span> Poengene (VG/AutoIndex 2026, ca. 3 900 norske eiere) viser hvor fornøyde eierne er med rekkevidden sommer og vinter. Høyere = mer fornøyd.
          </li>
          <li>
            <span className="text-ink">Årsmodell 2021–2025.</span> XC40 vurderes samlet med EX40 og er for det meste eldre biler med 69/78 kWh – ikke 2024+-bilene du søker på. Flere av de andre bilene er også endret siden.
          </li>
          <li>
            <span className="text-ink">Rangert etter vinterpoeng.</span> XC40 er nr. 26 av 39; de 25 over er listet her. Etter «forskjell sommer–vinter» er XC40 nr. 18 – annen måling.
          </li>
          <li>
            <span className="text-ink">Tekniske data fra EV Database</span> (ev-database.org, hentet 15.12.2026), valgt variant står på hver bil. «Kald rekkevidde» er EVDBs estimat ved −10 °C. Tomt felt (—) = ikke oppgitt, ikke gjettet. Priser i NOK finnes ikke der – bruk Finn-lenken.
          </li>
        </ul>
      </section>

      {/* Ranked list */}
      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div>
            <h2 className="text-lg font-bold">Bilene over XC40</h2>
            <p className="text-xs text-muted">
              Familie på 3–4: <span className="text-positive">{counts.fit} passer</span> · <span className="text-warning">{counts.borderline} grense</span> ·{" "}
              <span className="text-must">{counts.no} for liten</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setOnlyFit((v) => !v)} className={`btn ${onlyFit ? "btn-primary" : "btn-ghost"}`} aria-pressed={onlyFit}>
              {onlyFit ? "Skjuler «for liten»" : "Viser alle 25"}
            </button>
            <label className="sr-only" htmlFor="sort">
              Sorter
            </label>
            <select id="sort" className="select" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="eyebrow">
              <tr className="border-b border-line">
                <th className="px-4 py-2 font-semibold sm:pl-6">Vinter #</th>
                <th className="px-2 py-2 font-semibold">Bil</th>
                <th className="px-2 py-2 text-right font-semibold">Vinter</th>
                <th className="px-2 py-2 text-right font-semibold">Bagasje</th>
                <th className="px-2 py-2 text-right font-semibold">Kald km</th>
                <th className="px-2 py-2 text-right font-semibold">DC kW</th>
                <th className="px-2 py-2 font-semibold">Familie</th>
                <th className="px-4 py-2 sm:pr-6" />
              </tr>
            </thead>
            <tbody>
              <ListRow r={base} baseline picked={false} onToggle={() => {}} />
              {visible.map((r) => (
                <ListRow key={r.car.id} r={r} baseline={false} picked={picked.includes(r.car.id)} onToggle={() => toggle(r.car.id)} />
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <p className="p-6 text-sm text-muted">Ingen biler matcher.</p>}
      </section>

      {/* Side by side */}
      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3 sm:px-6">
          <h2 className="text-lg font-bold">Detaljert sammenligning</h2>
          <p className="text-xs text-muted">XC40 / EX40 er alltid med. Velg opptil {MAX_PICKS} biler i listen over. Beste verdi i hver rad er markert.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-36 bg-surface px-4 py-3 text-left sm:pl-6" />
                {selected.map((r, i) => (
                  <th key={r.car.id} className={`min-w-40 px-3 py-3 text-left align-bottom ${i === 0 ? "bg-raised/60" : ""}`}>
                    <span className="block text-base font-bold leading-tight">{r.car.name}</span>
                    <span className="block text-xs font-normal text-muted">{r.car.variant}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Group title="Eiernes vurdering (AutoIndex 2026)" cols={selected.length} />
              <Metric label="Vinter-rangering" selected={selected} get={(r) => r.rank} fmt={(v) => `#${v} av 39`} best="min" />
              <Metric label="Vinter-poeng" selected={selected} get={(r) => r.ai.winter} fmt={(v) => String(v)} best="max" />
              <Metric label="Sommer-poeng" selected={selected} get={(r) => r.ai.summer} fmt={(v) => String(v)} best="max" />
              <Metric label="Fall sommer→vinter" selected={selected} get={(r) => r.ai.summer - r.ai.winter} fmt={(v) => `−${v}`} best="min" />
              <Metric label="Lading (poeng)" selected={selected} get={(r) => r.ai.charging} fmt={(v) => v.toFixed(0)} best="max" />

              <Group title="Rekkevidde og lading (EV Database)" cols={selected.length} />
              <Metric label="Batteri (brukbart)" selected={selected} get={(r) => r.car.kwh} fmt={(v) => `${v} kWh`} best="max" />
              <Metric label="WLTP" selected={selected} get={(r) => r.car.wltp} fmt={(v) => `${v} km`} best="max" />
              <Metric label="Kaldt (−10 °C)" selected={selected} get={(r) => r.car.coldKm} fmt={(v) => `${v} km`} best="max" />
              <Metric label="DC-lading maks" selected={selected} get={(r) => r.car.dcKw} fmt={(v) => `${v} kW`} best="max" />

              <Group title="Familie og plass" cols={selected.length} />
              <Metric label="Bagasjerom" selected={selected} get={(r) => r.car.bootL} fmt={(v) => `${v} L`} best="max" />
              <Metric label="Maks (seter ned)" selected={selected} get={(r) => r.car.bootMaxL} fmt={(v) => `${v.toLocaleString("nb-NO")} L`} best="max" />
              <Metric label="Frunk" selected={selected} get={(r) => r.car.frunkL} fmt={(v) => (v ? `${v} L` : "Ingen")} best="max" />
              <Metric label="Akselavstand" selected={selected} get={(r) => r.car.wheelbaseMm} fmt={(v) => `${v.toLocaleString("nb-NO")} mm`} best="max" />
              <Metric label="Lengde" selected={selected} get={(r) => r.car.lengthMm} fmt={(v) => `${v.toLocaleString("nb-NO")} mm`} best={null} />
              <Metric label="ISOFIX bak" selected={selected} get={(r) => r.car.isofix} fmt={(v) => `${v} seter`} best="max" />
              <Metric label="Tilhengervekt" selected={selected} get={(r) => r.car.towKg} fmt={(v) => (v ? `${v.toLocaleString("nb-NO")} kg` : "Ingen")} best="max" />
              <Text label="Takrails" selected={selected} get={(r) => (r.car.roofRails == null ? "—" : r.car.roofRails ? "Ja" : "Nei")} />
              <Text label="Drift" selected={selected} get={(r) => r.car.drive} />
              <Text label="Varmepumpe" selected={selected} get={(r) => HEAT_PUMP[r.car.heatPump]} />

              <Group title="Passer familien?" cols={selected.length} />
              {CRITERIA.map((c) => (
                <tr key={c.key}>
                  <RowLabel title={c.rule}>{c.label}</RowLabel>
                  {selected.map((r) => (
                    <td key={r.car.id} className="border-t border-line px-3 py-2">
                      <span className={`chip ${LEVEL_CLS[r.levels[c.key]]}`}>{LEVEL_LABEL[r.levels[c.key]]}</span>
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <RowLabel>Samlet</RowLabel>
                {selected.map((r) => (
                  <td key={r.car.id} className="border-t border-line px-3 py-2">
                    <span className={`chip ${VERDICT[r.verdict].cls}`}>{VERDICT[r.verdict].label}</span>
                  </td>
                ))}
              </tr>

              <Group title="Videre" cols={selected.length} />
              <tr>
                <RowLabel>Lenker</RowLabel>
                {selected.map((r) => (
                  <td key={r.car.id} className="border-t border-line px-3 py-2 align-top text-xs">
                    <a className="block text-accent underline-offset-2 hover:underline" href={finnUrl(r.car)} target="_blank" rel="noreferrer">
                      Søk på Finn ↗
                    </a>
                    <a className="block text-muted underline-offset-2 hover:underline" href={r.car.source} target="_blank" rel="noreferrer">
                      Kilde: EV Database ↗
                    </a>
                  </td>
                ))}
              </tr>
              <tr>
                <RowLabel>Merknad</RowLabel>
                {selected.map((r) => (
                  <td key={r.car.id} className="border-t border-line px-3 py-2 align-top text-xs leading-relaxed text-muted">
                    {r.car.note ? <Linkified text={r.car.note} /> : "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Thresholds */}
      <section className="card px-4 py-4 text-sm sm:px-6">
        <p className="eyebrow mb-2">Slik vurderes «Passer familien?»</p>
        <p className="mb-2 text-muted">Passer = alle fire OK. For liten = minst ett for dårlig. Ellers Grense (også hvis et tall mangler). Grensene er et skjønn, og kan justeres i src/lib/family-fit.ts.</p>
        <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {CRITERIA.map((c) => (
            <div key={c.key}>
              <dt className="inline font-semibold">{c.label}: </dt>
              <dd className="inline text-muted">{c.rule}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

/** Notes cite sibling EVDB pages as bare "/car/1234" paths; make them clickable. */
function Linkified({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\/car\/\d+)/g).map((part, i) =>
        /^\/car\/\d+$/.test(part) ? (
          <a key={i} className="text-accent underline-offset-2 hover:underline" href={`https://ev-database.org${part}`} target="_blank" rel="noreferrer">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

const LEVEL_LABEL: Record<Level, string> = { pass: "OK", borderline: "Grense", fail: "For lite", unknown: "Ukjent" };

function ListRow({ r, baseline, picked, onToggle }: { r: Row; baseline: boolean; picked: boolean; onToggle: () => void }) {
  return (
    <tr className={`border-b border-line ${baseline ? "bg-raised/60" : ""}`}>
      <td className="num px-4 py-2.5 text-muted sm:pl-6">{r.rank}</td>
      <td className="px-2 py-2.5">
        <span className="font-semibold">{r.car.name}</span>
        <span className="block text-xs text-muted">{r.car.variant}</span>
      </td>
      <td className="num px-2 py-2.5 text-right">{r.ai.winter}</td>
      <td className="num px-2 py-2.5 text-right">{nf(r.car.bootL, " L")}</td>
      <td className="num px-2 py-2.5 text-right">{nf(r.car.coldKm)}</td>
      <td className="num px-2 py-2.5 text-right">{nf(r.car.dcKw)}</td>
      <td className="px-2 py-2.5">
        <span className={`chip ${VERDICT[r.verdict].cls}`}>{VERDICT[r.verdict].label}</span>
      </td>
      <td className="px-4 py-2.5 text-right sm:pr-6">
        {baseline ? (
          <span className="chip chip-subtle">Alltid med</span>
        ) : (
          <button type="button" onClick={onToggle} aria-pressed={picked} className={`btn min-h-9 px-3 text-xs ${picked ? "btn-primary" : "btn-ghost"}`}>
            {picked ? "Valgt ✓" : "Sammenlign"}
          </button>
        )}
      </td>
    </tr>
  );
}

function Group({ title, cols }: { title: string; cols: number }) {
  return (
    <tr>
      <td colSpan={cols + 1} className="eyebrow sticky left-0 border-t border-line-strong bg-ground/40 px-4 py-2 sm:pl-6">
        {title}
      </td>
    </tr>
  );
}

function RowLabel({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <th scope="row" title={title} className="sticky left-0 z-10 border-t border-line bg-surface px-4 py-2 text-left text-xs font-medium text-muted sm:pl-6">
      {children}
    </th>
  );
}

function Metric({
  label,
  selected,
  get,
  fmt,
  best,
}: {
  label: string;
  selected: Row[];
  get: (r: Row) => number | null;
  fmt: (v: number) => string;
  best: "max" | "min" | null;
}) {
  const vals = selected.map(get);
  const nums = vals.filter((v): v is number => v != null);
  const target = best && nums.length > 1 ? (best === "max" ? Math.max(...nums) : Math.min(...nums)) : null;
  return (
    <tr>
      <RowLabel>{label}</RowLabel>
      {selected.map((r, i) => {
        const v = vals[i];
        const isBest = target != null && v === target && nums.filter((n) => n === target).length < nums.length;
        return (
          <td key={r.car.id} className={`num border-t border-line px-3 py-2 ${isBest ? "font-bold text-positive" : ""}`}>
            {v == null ? <span className="text-muted">—</span> : fmt(v)}
          </td>
        );
      })}
    </tr>
  );
}

function Text({ label, selected, get }: { label: string; selected: Row[]; get: (r: Row) => string }) {
  return (
    <tr>
      <RowLabel>{label}</RowLabel>
      {selected.map((r) => (
        <td key={r.car.id} className="border-t border-line px-3 py-2">
          {get(r)}
        </td>
      ))}
    </tr>
  );
}
