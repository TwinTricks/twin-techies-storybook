import { useMemo, useState } from 'react';
import {
  computeLine,
  GST_STATE_CODES,
  isSameState,
  type LineItem,
} from '@twin.techies/gst-invoice';

const GST_RATES = [0, 5, 12, 18, 28] as const;

const inr = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const STATE_OPTIONS = Object.entries(GST_STATE_CODES)
  .map(([code, name]) => ({ code, name }))
  .sort((a, b) => a.code.localeCompare(b.code));

export function TaxComputation() {
  const [sellerState, setSellerState] = useState('27');
  const [buyerState, setBuyerState] = useState('29');
  const [quantity, setQuantity] = useState(10);
  const [rate, setRate] = useState(1000);
  const [gstRate, setGstRate] = useState<(typeof GST_RATES)[number]>(18);

  const { line, isInterState } = useMemo(() => {
    const item: LineItem = {
      description: 'Demo line',
      hsn: '9983',
      quantity,
      rate,
      gstRate,
    };
    const inter = !isSameState(sellerState, buyerState);
    return { line: computeLine(item, inter), isInterState: inter };
  }, [sellerState, buyerState, quantity, rate, gstRate]);

  return (
    <div className="max-w-xl w-full space-y-6 text-gray-900">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-brand">Tax Computation</h2>
        <p className="text-sm text-gray-600">
          When seller and buyer are in the same state, GST splits as CGST + SGST. Different states get
          a single IGST charge. Try changing the dropdowns and watch the split flip live.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-sm">
          <span className="block font-medium text-gray-700">Seller state</span>
          <select
            value={sellerState}
            onChange={(e) => setSellerState(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {STATE_OPTIONS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="block font-medium text-gray-700">Buyer state</span>
          <select
            value={buyerState}
            onChange={(e) => setBuyerState(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {STATE_OPTIONS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-sm">
          <span className="block font-medium text-gray-700">Quantity</span>
          <input
            type="number"
            min={0}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 0)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="block font-medium text-gray-700">Rate (₹)</span>
          <input
            type="number"
            min={0}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </label>
      </section>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-gray-700">GST rate</legend>
        <div className="flex flex-wrap gap-2">
          {GST_RATES.map((r) => (
            <label
              key={r}
              className={`cursor-pointer px-3 py-1.5 rounded-md border text-sm font-medium transition ${
                gstRate === r
                  ? 'border-brand bg-brand text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-brand'
              }`}
            >
              <input
                type="radio"
                name="gst-rate"
                value={r}
                checked={gstRate === r}
                onChange={() => setGstRate(r)}
                className="sr-only"
              />
              {r}%
            </label>
          ))}
        </div>
      </fieldset>

      <section
        className={`rounded-lg border p-4 space-y-3 ${
          isInterState ? 'border-amber-300 bg-amber-50' : 'border-blue-300 bg-blue-50'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">Taxable Value</div>
          <div className="text-lg font-semibold">₹{inr.format(line.taxableValue)}</div>
        </div>
        <div
          className={`text-xs uppercase font-semibold tracking-wide ${
            isInterState ? 'text-amber-800' : 'text-blue-800'
          }`}
        >
          Tax type: {isInterState ? 'IGST (inter-state)' : 'CGST + SGST (intra-state)'}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          <BreakdownTile
            label={`CGST ${gstRate / 2}%`}
            value={line.cgst}
            active={!isInterState}
          />
          <BreakdownTile
            label={`SGST ${gstRate / 2}%`}
            value={line.sgst}
            active={!isInterState}
          />
          <BreakdownTile
            label={`IGST ${gstRate}%`}
            value={line.igst}
            active={isInterState}
          />
        </div>

        <div className="flex items-center justify-between border-t border-gray-300/60 pt-3">
          <div className="text-sm font-semibold text-gray-800">Grand Total</div>
          <div className="text-xl font-bold text-brand">₹{inr.format(line.lineTotal)}</div>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Code</h3>
        <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
{`import { computeLine, isSameState } from '@twin.techies/gst-invoice';

const isInterState = !isSameState('${sellerState}', '${buyerState}');

const line = computeLine({
  description: 'Demo line',
  hsn: '9983',
  quantity: ${quantity},
  rate: ${rate},
  gstRate: ${gstRate},
}, isInterState);

// line.cgst = ${inr.format(line.cgst)}
// line.sgst = ${inr.format(line.sgst)}
// line.igst = ${inr.format(line.igst)}
// line.lineTotal = ${inr.format(line.lineTotal)}`}
        </pre>
      </section>
    </div>
  );
}

function BreakdownTile({
  label,
  value,
  active,
}: {
  label: string;
  value: number;
  active: boolean;
}) {
  return (
    <div
      className={`rounded-md border p-2 text-center ${
        active
          ? 'border-gray-300 bg-white'
          : 'border-dashed border-gray-300 bg-gray-50 text-gray-400'
      }`}
    >
      <div className="text-[10px] uppercase tracking-wide font-medium">{label}</div>
      <div className={`text-sm font-semibold ${active ? 'text-gray-900' : 'text-gray-400'}`}>
        ₹{inr.format(value)}
      </div>
    </div>
  );
}
