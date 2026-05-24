import { useEffect, useMemo, useState } from 'react';
import { searchByCity, type PostOffice } from '../../lib/pincode-browser';

export function CitySearch() {
  const [query, setQuery] = useState('');
  const [fuzzy, setFuzzy] = useState(true);
  const [limit, setLimit] = useState(10);

  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const handle = setTimeout(() => setDebouncedQuery(query), 200);
    return () => clearTimeout(handle);
  }, [query]);

  const results: PostOffice[] = useMemo(() => {
    const q = debouncedQuery.trim();
    if (q.length < 2) return [];
    try {
      return searchByCity(q, { fuzzy, limit });
    } catch {
      return [];
    }
  }, [debouncedQuery, fuzzy, limit]);

  const handleLimit = (raw: string) => {
    const n = Number(raw);
    if (Number.isNaN(n)) return;
    setLimit(Math.max(1, Math.min(50, Math.floor(n))));
  };

  const snippet = `import { searchByCity } from '@twin.techies/india-pincode';\nsearchByCity('${debouncedQuery || 'mumbai'}', { fuzzy: ${fuzzy}, limit: ${limit} });`;

  return (
    <div className="max-w-3xl w-full space-y-4 text-gray-900">
      <div className="rounded-lg border border-gray-200 p-4 bg-white space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search by city name (min 2 chars)
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try mumbai, pune, bangalore"
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <div className="text-sm font-medium text-gray-700 mb-1">Match mode</div>
            <div className="inline-flex rounded-md border border-gray-300 overflow-hidden">
              <button
                type="button"
                onClick={() => setFuzzy(true)}
                className={`px-3 py-1.5 text-sm ${
                  fuzzy ? 'bg-brand text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                Fuzzy
              </button>
              <button
                type="button"
                onClick={() => setFuzzy(false)}
                className={`px-3 py-1.5 text-sm border-l border-gray-300 ${
                  !fuzzy ? 'bg-brand text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                Prefix only
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Result limit (1-50)
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={limit}
              onChange={(e) => handleLimit(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-28 focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white">
        <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100 text-sm text-gray-600">
          <span>
            {debouncedQuery.trim().length < 2
              ? 'Type at least 2 characters to search.'
              : `${results.length} result${results.length === 1 ? '' : 's'} (limit ${limit})`}
          </span>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {results.length === 0 && debouncedQuery.trim().length >= 2 && (
            <div className="px-4 py-6 text-sm text-gray-500 text-center">
              No matches for "{debouncedQuery}".
            </div>
          )}
          {results.length > 0 && (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Pincode</th>
                  <th className="px-3 py-2 text-left font-medium">Post Office</th>
                  <th className="px-3 py-2 text-left font-medium">City</th>
                  <th className="px-3 py-2 text-left font-medium">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results.map((r, i) => (
                  <tr key={`${r.pincode}-${r.name}-${i}`} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-mono text-brand">{r.pincode}</td>
                    <td className="px-3 py-2">{r.name}</td>
                    <td className="px-3 py-2 text-gray-600">{r.city}</td>
                    <td className="px-3 py-2 text-gray-600">{r.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
        {snippet}
      </pre>
    </div>
  );
}
