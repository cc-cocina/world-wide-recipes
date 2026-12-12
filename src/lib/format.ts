// Shared by the server render and the in-browser servings scaler.

const FRACTIONS: Array<[number, string]> = [
  [0, ''], [1 / 8, '1/8'], [1 / 4, '1/4'], [1 / 3, '1/3'], [3 / 8, '3/8'],
  [1 / 2, '1/2'], [5 / 8, '5/8'], [2 / 3, '2/3'], [3 / 4, '3/4'], [7 / 8, '7/8'], [1, ''],
];

const METRIC = new Set(['g', 'kg', 'ml', 'l']);

export function formatNumber(n: number, unit?: string): string {
  if (unit && METRIC.has(unit)) {
    if (n >= 10) return String(Math.round(n));
    return String(Math.round(n * 10) / 10);
  }
  let whole = Math.floor(n);
  const frac = n - whole;
  let best = FRACTIONS[0];
  for (const f of FRACTIONS) if (Math.abs(frac - f[0]) < Math.abs(frac - best[0])) best = f;
  if (Math.abs(frac - best[0]) > 0.04) return String(Math.round(n * 100) / 100);
  if (best[0] === 1) { whole += 1; best = FRACTIONS[0]; }
  if (whole === 0 && best[1] === '') return '0';
  if (whole === 0) return best[1];
  return best[1] ? `${whole} ${best[1]}` : String(whole);
}

const UNIT_LABELS: Record<string, [string, string]> = {
  g: ['g', 'g'], kg: ['kg', 'kg'], ml: ['ml', 'ml'], l: ['L', 'L'],
  tsp: ['tsp', 'tsp'], tbsp: ['tbsp', 'tbsp'], cup: ['cup', 'cups'],
  fl_oz: ['fl oz', 'fl oz'], oz: ['oz', 'oz'], lb: ['lb', 'lb'], pinch: ['pinch', 'pinches'],
};

export function formatQty(amount: number | undefined, unit?: string): string {
  if (amount === undefined) return '';
  const num = formatNumber(amount, unit);
  if (!unit) return num;
  const [one, many] = UNIT_LABELS[unit] ?? [unit, unit];
  return `${num} ${amount > 1 ? many : one}`;
}
