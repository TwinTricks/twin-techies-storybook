/**
 * Browser adapter for @twin.techies/india-pincode.
 *
 * The published library uses Node's fs.readFileSync to load the bundled
 * pincodes.json — which doesn't work in browsers. This adapter:
 *   1. Imports the same JSON dataset directly via Vite (zero network calls)
 *   2. Reimplements the lookup logic using the lib's exact data structure
 *   3. Re-exports the lib's pure helpers (isValidPincode, normalizePincode)
 *
 * Components in this Storybook should import from here, not directly from
 * the npm package. The npm package still works perfectly in Node/Next.js
 * server-side environments — this is just for the browser preview.
 */

import pincodesData from '@twin.techies/india-pincode/data/pincodes.json';
export { isValidPincode, normalizePincode, PincodeError } from '@twin.techies/india-pincode';
export type { PincodeResult, PostOffice } from '@twin.techies/india-pincode';

import { isValidPincode, normalizePincode, PincodeError, type PincodeResult, type PostOffice } from '@twin.techies/india-pincode';

interface CompactDataset {
  version: number;
  generatedAt: string;
  states: string[];
  pincodes: Record<string, [number, string, [string, string][]]>;
  cityIndex: Record<string, string[]>;
}

const dataset = pincodesData as unknown as CompactDataset;

function buildResult(pin: string, entry: [number, string, [string, string][]]): PincodeResult {
  const [stateIdx, district, offices] = entry;
  const state = dataset.states[stateIdx]!;
  return {
    pincode: pin,
    state,
    district,
    offices: offices.map(([name, city]) => ({ name, city, district, state, pincode: pin })),
  };
}

export function getByPincode(pincode: string | number): PincodeResult {
  const pin = normalizePincode(pincode);
  if (!isValidPincode(pin)) {
    throw new PincodeError('INVALID_FORMAT', `"${pin}" is not a valid 6-digit Indian pincode`);
  }
  const entry = dataset.pincodes[pin];
  if (!entry) {
    throw new PincodeError('NOT_FOUND', `Pincode ${pin} not found in dataset`);
  }
  return buildResult(pin, entry);
}

export function findByPincode(pincode: string | number): PincodeResult | null {
  try {
    return getByPincode(pincode);
  } catch (err) {
    if (err instanceof PincodeError && err.code === 'NOT_FOUND') return null;
    throw err;
  }
}

export interface SearchOptions {
  limit?: number;
  fuzzy?: boolean;
}

export function searchByCity(query: string, options: SearchOptions = {}): PostOffice[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const limit = options.limit ?? 50;
  const fuzzy = options.fuzzy !== false;

  const matchedCities: string[] = [];
  for (const city of Object.keys(dataset.cityIndex)) {
    if (fuzzy ? city.includes(q) : city.startsWith(q)) {
      matchedCities.push(city);
    }
    if (matchedCities.length >= limit * 2) break;
  }

  const seen = new Set<string>();
  const results: PostOffice[] = [];
  for (const city of matchedCities) {
    const pins = dataset.cityIndex[city]!;
    for (const pin of pins) {
      const entry = dataset.pincodes[pin];
      if (!entry) continue;
      const [stateIdx, district, offices] = entry;
      const state = dataset.states[stateIdx]!;
      for (const [name, officeCity] of offices) {
        const key = `${pin}|${name}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (officeCity.toLowerCase() !== city) continue;
        results.push({ name, city: officeCity, district, state, pincode: pin });
        if (results.length >= limit) return results;
      }
    }
  }
  return results;
}

export function listStates(): string[] {
  return [...dataset.states];
}

export function listPincodesByCity(city: string): string[] {
  const pins = dataset.cityIndex[city.trim().toLowerCase()];
  return pins ? [...pins] : [];
}

export function getDatasetMeta() {
  return {
    version: dataset.version,
    generatedAt: dataset.generatedAt,
    states: dataset.states.length,
    pincodes: Object.keys(dataset.pincodes).length,
  };
}
