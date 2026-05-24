import { useMemo, useState } from 'react';
import {
  computeInvoice,
  amountInWordsINR,
  GST_STATE_CODES,
  InvoiceError,
  type ComputedInvoice,
  type InvoiceInput,
} from '@twin.techies/gst-invoice';

interface LineRow {
  description: string;
  hsn: string;
  quantity: number;
  rate: number;
  gstRate: number;
}

const STATE_OPTIONS = Object.entries(GST_STATE_CODES)
  .map(([code, name]) => ({ code, name }))
  .sort((a, b) => a.code.localeCompare(b.code));

const inr = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inputClass =
  'border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-brand';

export function InvoiceBuilder() {
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001');
  const [invoiceDate, setInvoiceDate] = useState('2026-05-23');

  const [sellerName, setSellerName] = useState('Acme Consulting LLP');
  const [sellerGstin, setSellerGstin] = useState('27AAPFU0939F1ZV');
  const [sellerState, setSellerState] = useState('27');
  const [sellerCity, setSellerCity] = useState('Mumbai');

  const [buyerName, setBuyerName] = useState('Globex Pvt Ltd');
  const [buyerGstin, setBuyerGstin] = useState('29AAACB1234A1ZF');
  const [buyerState, setBuyerState] = useState('29');
  const [buyerCity, setBuyerCity] = useState('Bengaluru');

  const [items, setItems] = useState<LineRow[]>([
    {
      description: 'Consulting services — Q2',
      hsn: '9983',
      quantity: 40,
      rate: 2500,
      gstRate: 18,
    },
  ]);

  const updateItem = <K extends keyof LineRow>(idx: number, key: K, value: LineRow[K]) => {
    setItems((curr) => curr.map((it, i) => (i === idx ? { ...it, [key]: value } : it)));
  };

  const addItem = () =>
    setItems((curr) => [
      ...curr,
      { description: '', hsn: '9983', quantity: 1, rate: 0, gstRate: 18 },
    ]);

  const removeItem = (idx: number) =>
    setItems((curr) => (curr.length > 1 ? curr.filter((_, i) => i !== idx) : curr));

  const input: InvoiceInput = useMemo(
    () => ({
      meta: {
        invoiceNumber,
        invoiceDate,
      },
      seller: {
        name: sellerName,
        gstin: sellerGstin || undefined,
        stateCode: sellerState,
        address: {
          line1: '—',
          city: sellerCity,
          state: GST_STATE_CODES[sellerState] ?? '',
          pincode: '400001',
        },
      },
      buyer: {
        name: buyerName,
        gstin: buyerGstin || undefined,
        stateCode: buyerState,
        address: {
          line1: '—',
          city: buyerCity,
          state: GST_STATE_CODES[buyerState] ?? '',
          pincode: '560001',
        },
      },
      items,
    }),
    [
      invoiceNumber,
      invoiceDate,
      sellerName,
      sellerGstin,
      sellerState,
      sellerCity,
      buyerName,
      buyerGstin,
      buyerState,
      buyerCity,
      items,
    ]
  );

  const computed = useMemo<
    { ok: true; value: ComputedInvoice } | { ok: false; error: string }
  >(() => {
    try {
      return { ok: true, value: computeInvoice(input) };
    } catch (e) {
      if (e instanceof InvoiceError) {
        return { ok: false, error: `${e.code}: ${e.message}` };
      }
      return { ok: false, error: e instanceof Error ? e.message : 'Unknown error' };
    }
  }, [input]);

  return (
    <div className="max-w-6xl w-full mx-auto p-6 space-y-6 text-gray-900">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold text-brand">Invoice Builder</h2>
        <p className="text-sm text-gray-600">
          Edit the form on the left, watch the invoice update live on the right. Seller is in
          Maharashtra (27) and buyer in Karnataka (29) by default — so you'll see an IGST split.
          Change the buyer state to 27 to flip to CGST + SGST.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* FORM */}
        <div className="space-y-5 rounded-lg border border-gray-200 bg-white p-5">
          <section className="grid grid-cols-2 gap-3">
            <Field label="Invoice #">
              <input
                className={inputClass}
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
              />
            </Field>
            <Field label="Invoice date">
              <input
                type="date"
                className={inputClass}
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
              />
            </Field>
          </section>

          <PartyForm
            title="Seller"
            name={sellerName}
            gstin={sellerGstin}
            stateCode={sellerState}
            city={sellerCity}
            onChangeName={setSellerName}
            onChangeGstin={setSellerGstin}
            onChangeState={setSellerState}
            onChangeCity={setSellerCity}
          />

          <PartyForm
            title="Buyer"
            name={buyerName}
            gstin={buyerGstin}
            stateCode={buyerState}
            city={buyerCity}
            onChangeName={setBuyerName}
            onChangeGstin={setBuyerGstin}
            onChangeState={setBuyerState}
            onChangeCity={setBuyerCity}
          />

          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Line items
              </h3>
              <button
                type="button"
                onClick={addItem}
                className="text-xs bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-dark"
              >
                + Add row
              </button>
            </div>
            <div className="space-y-2">
              {items.map((it, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-2 items-end rounded-md border border-gray-200 p-2 bg-gray-50"
                >
                  <div className="col-span-12 sm:col-span-4">
                    <Field label="Description" small>
                      <input
                        className={inputClass}
                        value={it.description}
                        onChange={(e) => updateItem(idx, 'description', e.target.value)}
                      />
                    </Field>
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <Field label="HSN" small>
                      <input
                        className={inputClass}
                        value={it.hsn}
                        onChange={(e) => updateItem(idx, 'hsn', e.target.value)}
                      />
                    </Field>
                  </div>
                  <div className="col-span-3 sm:col-span-1">
                    <Field label="Qty" small>
                      <input
                        type="number"
                        min={0}
                        className={inputClass}
                        value={it.quantity}
                        onChange={(e) => updateItem(idx, 'quantity', Number(e.target.value) || 0)}
                      />
                    </Field>
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <Field label="Rate" small>
                      <input
                        type="number"
                        min={0}
                        className={inputClass}
                        value={it.rate}
                        onChange={(e) => updateItem(idx, 'rate', Number(e.target.value) || 0)}
                      />
                    </Field>
                  </div>
                  <div className="col-span-2 sm:col-span-2">
                    <Field label="GST%" small>
                      <select
                        className={inputClass}
                        value={it.gstRate}
                        onChange={(e) => updateItem(idx, 'gstRate', Number(e.target.value))}
                      >
                        {[0, 5, 12, 18, 28].map((r) => (
                          <option key={r} value={r}>
                            {r}%
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <button
                      type="button"
                      aria-label="Remove row"
                      disabled={items.length === 1}
                      onClick={() => removeItem(idx)}
                      className="text-red-600 disabled:text-gray-300 px-2 py-2 hover:bg-red-50 rounded"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* PREVIEW */}
        <div className="space-y-4">
          {computed.ok ? (
            <InvoicePreview invoice={computed.value} />
          ) : (
            <div className="rounded-lg border border-red-300 bg-red-50 p-6">
              <h3 className="text-red-800 font-semibold mb-2">Cannot generate invoice</h3>
              <pre className="text-sm text-red-900 whitespace-pre-wrap">{computed.error}</pre>
              <p className="text-xs text-red-700 mt-2">
                Fix the highlighted issue in the form to see the live preview.
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Equivalent code
        </h3>
        <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
{`import { computeInvoice } from '@twin.techies/gst-invoice';

const invoice = computeInvoice(${JSON.stringify(input, null, 2)});`}
        </pre>
      </section>

      <div className="rounded-md bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
        💡 In your own app, pass this invoice object to <code className="font-mono bg-amber-100 px-1 rounded">generateInvoicePDF(invoice)</code>{' '}
        to download a PDF — see the gst-invoice README for details.
      </div>
    </div>
  );
}

function Field({
  label,
  small,
  children,
}: {
  label: string;
  small?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span
        className={`block font-medium text-gray-700 ${
          small ? 'text-[11px] uppercase tracking-wide' : 'text-sm'
        }`}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

function PartyForm({
  title,
  name,
  gstin,
  stateCode,
  city,
  onChangeName,
  onChangeGstin,
  onChangeState,
  onChangeCity,
}: {
  title: string;
  name: string;
  gstin: string;
  stateCode: string;
  city: string;
  onChangeName: (v: string) => void;
  onChangeGstin: (v: string) => void;
  onChangeState: (v: string) => void;
  onChangeCity: (v: string) => void;
}) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Name">
          <input className={inputClass} value={name} onChange={(e) => onChangeName(e.target.value)} />
        </Field>
        <Field label="GSTIN">
          <input
            className={`${inputClass} font-mono uppercase`}
            value={gstin}
            onChange={(e) => onChangeGstin(e.target.value.toUpperCase())}
          />
        </Field>
        <Field label="State">
          <select
            className={inputClass}
            value={stateCode}
            onChange={(e) => onChangeState(e.target.value)}
          >
            {STATE_OPTIONS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="City">
          <input className={inputClass} value={city} onChange={(e) => onChangeCity(e.target.value)} />
        </Field>
      </div>
    </section>
  );
}

function InvoicePreview({ invoice }: { invoice: ComputedInvoice }) {
  const { meta, seller, buyer, items, totals, isInterState } = invoice;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm font-serif text-gray-900">
      <header className="text-center border-b border-gray-300 pb-3 mb-4">
        <h2 className="text-xl font-bold tracking-wide">TAX INVOICE</h2>
        <div className="text-xs text-gray-600 mt-1">
          {isInterState ? 'Inter-state supply (IGST)' : 'Intra-state supply (CGST + SGST)'}
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4 text-sm mb-4">
        <div>
          <div className="text-[10px] uppercase text-gray-500 font-sans">From (Seller)</div>
          <div className="font-semibold">{seller.name}</div>
          {seller.gstin && <div className="text-xs">GSTIN: {seller.gstin}</div>}
          <div className="text-xs">
            {seller.address.city}, {seller.address.state} ({seller.stateCode})
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase text-gray-500 font-sans">Bill to (Buyer)</div>
          <div className="font-semibold">{buyer.name}</div>
          {buyer.gstin && <div className="text-xs">GSTIN: {buyer.gstin}</div>}
          <div className="text-xs">
            {buyer.address.city}, {buyer.address.state} ({buyer.stateCode})
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 text-xs mb-4 border-y border-gray-200 py-2">
        <div>
          <span className="text-gray-500">Invoice #: </span>
          <span className="font-semibold">{meta.invoiceNumber}</span>
        </div>
        <div className="text-right">
          <span className="text-gray-500">Date: </span>
          <span className="font-semibold">{meta.invoiceDate}</span>
        </div>
      </section>

      <table className="w-full text-xs mb-4">
        <thead className="border-b border-gray-300 font-sans">
          <tr className="text-left text-gray-600 uppercase text-[10px]">
            <th className="py-2">#</th>
            <th className="py-2">Description</th>
            <th className="py-2">HSN</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Rate</th>
            <th className="py-2 text-right">Taxable</th>
            <th className="py-2 text-right">Tax</th>
            <th className="py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((it, idx) => (
            <tr key={idx}>
              <td className="py-2">{idx + 1}</td>
              <td className="py-2">{it.description || <em className="text-gray-400">—</em>}</td>
              <td className="py-2">{it.hsn}</td>
              <td className="py-2 text-right">{it.quantity}</td>
              <td className="py-2 text-right">₹{inr.format(it.rate)}</td>
              <td className="py-2 text-right">₹{inr.format(it.taxableValue)}</td>
              <td className="py-2 text-right">₹{inr.format(it.totalTax)}</td>
              <td className="py-2 text-right font-semibold">₹{inr.format(it.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="ml-auto w-full max-w-xs text-sm space-y-1 font-sans">
        <Row label="Taxable value" value={totals.taxableValue} />
        {isInterState ? (
          <Row label="IGST" value={totals.igst} />
        ) : (
          <>
            <Row label="CGST" value={totals.cgst} />
            <Row label="SGST" value={totals.sgst} />
          </>
        )}
        {totals.cess > 0 && <Row label="Cess" value={totals.cess} />}
        {totals.roundOff !== 0 && <Row label="Round off" value={totals.roundOff} />}
        <div className="flex justify-between border-t border-gray-300 pt-2 mt-1">
          <span className="font-bold">Grand total</span>
          <span className="font-bold text-brand">₹{inr.format(totals.grandTotal)}</span>
        </div>
      </section>

      <section className="border-t border-gray-200 mt-4 pt-3 text-xs text-gray-700 font-sans">
        <div className="text-[10px] uppercase text-gray-500">Amount in words</div>
        <div className="italic">{amountInWordsINR(totals.grandTotal)}</div>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-600">{label}</span>
      <span>₹{inr.format(value)}</span>
    </div>
  );
}
