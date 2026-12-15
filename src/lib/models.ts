/** Which car family a listing belongs to. Volvo is the default so rows ingested before multi-model support still work. */
export type ModelFamily = "volvo" | "ev6" | "mach-e";

export const MODEL_FAMILIES: { key: ModelFamily; label: string }[] = [
  { key: "volvo", label: "XC40 / EX40" },
  { key: "ev6", label: "Kia EV6" },
  { key: "mach-e", label: "Mustang Mach-E" },
];

/** `model` is Finn's model field ("XC40", "EX40", "EV6", "Mustang Mach-E"). */
export function modelFamily(model: string | null | undefined): ModelFamily {
  if (/ev6/i.test(model ?? "")) return "ev6";
  if (/mach/i.test(model ?? "")) return "mach-e";
  return "volvo";
}
