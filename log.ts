const DEFAULT_LABEL = "entry";

export function label(name: string = DEFAULT_LABEL): string {
  return `[${name}]`;
}

export function pluralize(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? "" : "s"}`;
}

export function report(name: string, detail: string): string {
  return `${label(name)} ${detail}`;
}