import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

type Json = Record<string, unknown>;
type Lang = 'kk' | 'ru' | 'en';

const langs: Lang[] = ['kk', 'ru', 'en'];

function load(lang: Lang): Json {
  const raw = readFileSync(resolve(process.cwd(), `src/i18n/${lang}.json`), 'utf8');
  return JSON.parse(raw) as Json;
}

function flattenEntries(value: unknown, prefix = ''): [string, unknown][] {
  if (value === null || typeof value !== 'object') return [[prefix, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => flattenEntries(item, `${prefix}.${i}`));
  }
  const obj = value as Json;
  return Object.entries(obj).flatMap(([k, v]) =>
    flattenEntries(v, prefix ? `${prefix}.${k}` : k),
  );
}

function main(): void {
  const dicts = langs.map((lang) => ({ lang, entries: flattenEntries(load(lang)) }));
  const maps = dicts.map((d) => new Map(d.entries));
  const allKeys = [...new Set(dicts.flatMap((d) => d.entries.map(([k]) => k)))];

  let failed = false;

  for (const [i, { lang, entries }] of dicts.entries()) {
    const map = maps[i];
    const missing = allKeys.filter((k) => !map.has(k));
    if (missing.length > 0) {
      failed = true;
      console.error(`[${lang}] missing keys (${missing.length}):`);
      for (const key of missing) console.error(`  - ${key}`);
    }

    const invalid = entries
      .filter(([k, v]) => typeof v !== 'string' || (v as string).trim() === '')
      .map(([k]) => k);
    if (invalid.length > 0) {
      failed = true;
      console.error(`[${lang}] empty or non-string values (${invalid.length}):`);
      for (const key of invalid) console.error(`  - ${key}`);
    }
  }

  if (failed) {
    console.error('i18n check FAILED');
    process.exit(1);
  }
  console.log(`i18n check OK: ${allKeys.length} keys, all present and non-empty in kk/ru/en`);
}

main();
