import type { CollectionEntry } from 'astro:content';
import { formatQty } from './format';

type Recipe = CollectionEntry<'recipes'>['data'];
type Ingredient = Recipe['ingredients'][number];

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function qtySpan(ing: Pick<Ingredient, 'amount' | 'unit'>): string {
  if (ing.amount === undefined) return '';
  const unit = ing.unit ?? '';
  return `<span class="qty" data-amount="${ing.amount}" data-unit="${unit}">${escape(formatQty(ing.amount, ing.unit))}</span>`;
}

// Turns "Cook {pasta} until al dente" into HTML with the scaled amount and name filled in.
export function stepHtml(text: string, ingredients: Ingredient[]): string {
  const byKey = new Map(ingredients.filter((i) => i.key).map((i) => [i.key!, i]));
  return escape(text).replace(/\{([a-z0-9-]+)\}/g, (match, key: string) => {
    const ing = byKey.get(key);
    if (!ing) throw new Error(`Step mentions {${key}}, but no ingredient has key: ${key}`);
    const q = qtySpan(ing);
    return `<strong>${q ? q + ' ' : ''}${escape(ing.name)}</strong>`;
  });
}

export function plainStep(text: string, ingredients: Ingredient[]): string {
  const byKey = new Map(ingredients.filter((i) => i.key).map((i) => [i.key!, i]));
  return text.replace(/\{([a-z0-9-]+)\}/g, (_m, key: string) => {
    const ing = byKey.get(key);
    if (!ing) return key;
    const q = formatQty(ing.amount, ing.unit);
    return q ? `${q} ${ing.name}` : ing.name;
  });
}

// Splits a list into runs that share the same `group` value, in order.
export function grouped<T extends { group?: string }>(items: T[]): Array<{ group?: string; items: T[] }> {
  const out: Array<{ group?: string; items: T[] }> = [];
  for (const item of items) {
    const last = out[out.length - 1];
    if (last && last.group === item.group) last.items.push(item);
    else out.push({ group: item.group, items: [item] });
  }
  return out;
}

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
