import { useMemo, useState } from 'react';
import { isValidPincode } from '../../lib/pincode-browser';

interface Example {
  input: string;
  display: string;
  note: string;
}

const EXAMPLES: Example[] = [
  { input: '110001', display: "'110001'", note: 'Standard 6-digit pincode' },
  { input: '010001', display: "'010001'", note: 'Starts with 0 (invalid)' },
  { input: 'abc', display: "'abc'", note: 'Non-numeric' },
  { input: '11001', display: "'11001'", note: 'Too short (5 digits)' },
  { input: ' 110001 ', display: "' 110001 '", note: 'Whitespace (trimmed)' },
  { input: '1234567', display: "'1234567'", note: 'Too long (7 digits)' },
];

export function FormatValidation() {
  const [input, setInput] = useState('');

  const trimmed = input.trim();
  const hasInput = trimmed.length > 0;
  const valid = useMemo(() => (hasInput ? isValidPincode(trimmed) : null), [trimmed, hasInput]);

  return (
    <div className="max-w-3xl w-full space-y-4 text-gray-900">
      <div className="rounded-lg border border-gray-200 p-4 bg-white space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Test any string against isValidPincode()
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type anything..."
          className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
        />

        <div className="flex items-center justify-center py-4">
          {!hasInput && (
            <div className="text-gray-400 text-sm">Type something to validate</div>
          )}
          {valid === true && (
            <div className="flex items-center gap-3">
              <span className="text-5xl text-green-600 font-bold leading-none">✓</span>
              <div>
                <div className="text-green-700 font-semibold">Valid pincode</div>
                <div className="text-xs text-gray-500 font-mono">isValidPincode() → true</div>
              </div>
            </div>
          )}
          {valid === false && (
            <div className="flex items-center gap-3">
              <span className="text-5xl text-red-600 font-bold leading-none">✗</span>
              <div>
                <div className="text-red-700 font-semibold">Invalid format</div>
                <div className="text-xs text-gray-500 font-mono">isValidPincode() → false</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
        <div className="px-4 py-2 border-b border-gray-100 text-sm font-medium text-gray-700">
          Examples
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Input</th>
              <th className="px-3 py-2 text-left font-medium">Result</th>
              <th className="px-3 py-2 text-left font-medium">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {EXAMPLES.map((ex) => {
              const result = isValidPincode(ex.input);
              return (
                <tr key={ex.display} className="hover:bg-gray-50">
                  <td className="px-3 py-2 font-mono text-gray-800">{ex.display}</td>
                  <td className="px-3 py-2">
                    {result ? (
                      <span className="inline-flex items-center gap-1 text-green-700 font-medium">
                        <span>✓</span> true
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                        <span>✗</span> false
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-gray-600">{ex.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
        {`import { isValidPincode } from '@twin.techies/india-pincode';

isValidPincode('110001'); // true
isValidPincode('010001'); // false (starts with 0)
isValidPincode('abc');    // false
isValidPincode(' 110001 '); // true (whitespace trimmed)`}
      </pre>
    </div>
  );
}
