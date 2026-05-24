import { useMemo, useState } from 'react';
import {
  getByPincode,
  isValidPincode,
  PincodeError,
  type PincodeResult,
} from '../../lib/pincode-browser';

type LookupState =
  | { kind: 'idle' }
  | { kind: 'ok'; data: PincodeResult }
  | { kind: 'invalid'; message: string }
  | { kind: 'not-found'; message: string }
  | { kind: 'error'; message: string };

export function PincodeLookup() {
  const [input, setInput] = useState('');

  const state: LookupState = useMemo(() => {
    const trimmed = input.trim();
    if (trimmed.length === 0) return { kind: 'idle' };
    if (trimmed.length < 6) return { kind: 'idle' };
    if (!isValidPincode(trimmed)) {
      return {
        kind: 'invalid',
        message: 'Pincode must be exactly 6 digits and cannot start with 0.',
      };
    }
    try {
      const data = getByPincode(trimmed);
      return { kind: 'ok', data };
    } catch (err) {
      if (err instanceof PincodeError) {
        if (err.code === 'NOT_FOUND') {
          return { kind: 'not-found', message: err.message };
        }
        if (err.code === 'INVALID_FORMAT') {
          return { kind: 'invalid', message: err.message };
        }
      }
      return {
        kind: 'error',
        message: err instanceof Error ? err.message : 'Unknown error',
      };
    }
  }, [input]);

  const handleChange = (value: string) => {
    // Only allow digits, limit 6
    const cleaned = value.replace(/\D/g, '').slice(0, 6);
    setInput(cleaned);
  };

  const snippetInput = input.trim() || '400001';

  return (
    <div className="max-w-xl w-full space-y-4 text-gray-900">
      <div className="rounded-lg border border-gray-200 p-4 bg-white space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Enter a 6-digit Indian pincode
        </label>
        <input
          type="text"
          inputMode="numeric"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Try 400001, 110001, 560001"
          className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
        />
        <p className="text-xs text-gray-500">
          Lookup happens automatically once 6 digits are entered.
        </p>
      </div>

      {state.kind === 'idle' && (
        <div className="rounded-lg border border-dashed border-gray-300 p-4 bg-gray-50 text-sm text-gray-500 text-center">
          Results will appear here.
        </div>
      )}

      {state.kind === 'invalid' && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {state.message}
        </div>
      )}

      {state.kind === 'not-found' && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {state.message}
        </div>
      )}

      {state.kind === 'error' && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {state.message}
        </div>
      )}

      {state.kind === 'ok' && (
        <div className="rounded-lg border border-gray-200 p-4 bg-white space-y-3">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">State</div>
              <div className="font-semibold text-brand">{state.data.state}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">District</div>
              <div className="font-semibold">{state.data.district}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Post Offices</div>
              <div className="font-semibold">{state.data.offices.length}</div>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">
              All post offices
            </div>
            <ul className="max-h-48 overflow-y-auto divide-y divide-gray-100 border border-gray-100 rounded-md">
              {state.data.offices.map((office) => (
                <li
                  key={`${office.name}-${office.city}`}
                  className="px-3 py-2 text-sm flex justify-between gap-3"
                >
                  <span className="font-medium text-gray-800 truncate">{office.name}</span>
                  <span className="text-gray-500 text-xs whitespace-nowrap">{office.city}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
        {`import { getByPincode } from '@twin.techies/india-pincode';\ngetByPincode('${snippetInput}')`}
      </pre>
    </div>
  );
}
