export function tag(label: string): string {
  return `[${label}]`;
}

export function count(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? "" : "s"}`;
}

export function line(label: string, detail: string): string {
  return `${tag(label)} ${detail}`;
}