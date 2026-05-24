import { useMemo, useState } from 'react';
import {
  isValidGSTIN,
  extractStateCodeFromGSTIN,
  getStateName,
} from '@twin.techies/gst-invoice';

const EXAMPLES: { gstin: string; note: string }[] = [
  { gstin: '27AAPFU0939F1ZV', note: 'Maharashtra firm' },
  { gstin: '29AAACB1234A1ZF', note: 'Karnataka company' },
  { gstin: '27AAPFU0939F1ZX', note: 'Bad checksum digit' },
  { gstin: 'INVALID', note: 'Wrong format / length' },
  { gstin: '00AAPFU0939F1ZV', note: 'Unknown state code 00' },
  { gstin: '07AAACH7409R1ZZ', note: 'Delhi company' },
];

export function GSTINValidator() {
  const [value, setValue] = useState('27AAPFU0939F1ZV');

  const result = useMemo(() => {
    const trimmed = value.trim().toUpperCase();
    const valid = isValidGSTIN(trimmed);
    const stateCode = valid ? extractStateCodeFromGSTIN(trimmed) : null;
    const stateName = stateCode ? getStateName(stateCode) : undefined;
    return { trimmed, valid, stateCode, stateName };
  }, [value]);

  return (
    <div className="max-w-xl w-full space-y-6 text-gray-900">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-brand">GSTIN Validator</h2>
        <p className="text-sm text-gray-600">
          Real checksum validation using the GSTIN mod-36 algorithm — not just a regex check.
          Try editing the GSTIN below.
        </p>
      </header>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="gstin-input">
          GSTIN
        </label>
        <input
          id="gstin-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Try 27AAPFU0939F1ZV"
          spellCheck={false}
          autoComplete="off"
          className="border border-gray-300 rounded-md px-3 py-2 w-full font-mono tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </div>

      <div
        className={`rounded-lg border p-4 ${
          result.valid
            ? 'border-green-300 bg-green-50'
            : 'border-red-300 bg-red-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`text-3xl ${
              result.valid ? 'text-green-600' : 'text-red-600'
            }`}
            aria-hidden
          >
            {result.valid ? '✓' : '✗'}
          </span>
          <div>
            <div
              className={`text-lg font-semibold ${
                result.valid ? 'text-green-800' : 'text-red-800'
              }`}
            >
              {result.valid ? 'Valid GSTIN' : 'Invalid GSTIN'}
            </div>
            {result.valid && result.stateCode && (
              <div className="text-sm text-gray-700">
                State code <span className="font-mono font-semibold">{result.stateCode}</span> —{' '}
                {result.stateName ?? 'Unknown'}
              </div>
            )}
            {!result.valid && (
              <div className="text-sm text-gray-700">
                Fails format, state-code, or checksum verification.
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Examples
        </h3>
        <div className="rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-xs uppercase text-gray-600">
              <tr>
                <th className="px-3 py-2 font-medium">GSTIN</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {EXAMPLES.map((ex) => {
                const ok = isValidGSTIN(ex.gstin);
                return (
                  <tr
                    key={ex.gstin}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => setValue(ex.gstin)}
                  >
                    <td className="px-3 py-2 font-mono text-xs">{ex.gstin}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                          ok
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {ok ? '✓ Valid' : '✗ Invalid'}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-gray-600">{ex.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">Click any row to test that GSTIN.</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Code
        </h3>
        <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
{`import {
  isValidGSTIN,
  extractStateCodeFromGSTIN,
  getStateName,
} from '@twin.techies/gst-invoice';

const gstin = '27AAPFU0939F1ZV';

isValidGSTIN(gstin);                     // true
extractStateCodeFromGSTIN(gstin);        // '27'
getStateName('27');                      // 'Maharashtra'`}
        </pre>
      </section>
    </div>
  );
}
