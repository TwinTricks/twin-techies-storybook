import { useMemo, useState } from 'react';
import {
  computeInvoice,
  toEInvoiceJSON,
  InvoiceError,
  type InvoiceInput,
} from '@twin.techies/gst-invoice';

const inputClass =
  'border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-brand';

export function EInvoiceExport() {
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-042');
  const [sellerGstin, setSellerGstin] = useState('27AAPFU0939F1ZV');
  const [buyerGstin, setBuyerGstin] = useState('29AAACB1234A1ZF');
  const [description, setDescription] = useState('Consulting services — May 2026');
  const [hsn, setHsn] = useState('9983');
  const [quantity, setQuantity] = useState(10);
  const [rate, setRate] = useState(5000);
  const [gstRate, setGstRate] = useState(18);
  const [copied, setCopied] = useState(false);

  const input: InvoiceInput = useMemo(
    () => ({
      meta: { invoiceNumber, invoiceDate: '2026-05-23' },
      seller: {
        name: 'Acme Consulting LLP',
        gstin: sellerGstin,
        stateCode: sellerGstin.slice(0, 2),
        address: {
          line1: '1st Floor, BKC',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
        },
      },
      buyer: {
        name: 'Globex Pvt Ltd',
        gstin: buyerGstin,
        stateCode: buyerGstin.slice(0, 2),
        address: {
          line1: 'Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
        },
      },
      items: [{ description, hsn, quantity, rate, gstRate }],
    }),
    [invoiceNumber, sellerGstin, buyerGstin, description, hsn, quantity, rate, gstRate]
  );

  const result = useMemo(() => {
    try {
      const computed = computeInvoice(input);
      const json = toEInvoiceJSON(computed);
      return { ok: true as const, json };
    } catch (e) {
      const message =
        e instanceof InvoiceError
          ? `${e.code}: ${e.message}`
          : e instanceof Error
          ? e.message
          : 'Unknown error';
      return { ok: false as const, error: message };
    }
  }, [input]);

  const pretty = result.ok ? JSON.stringify(result.json, null, 2) : '';

  const copy = async () => {
    if (!result.ok) return;
    try {
      await navigator.clipboard.writeText(pretty);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="max-w-6xl w-full mx-auto p-6 space-y-6 text-gray-900">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-brand">E-Invoice JSON Export</h2>
        <p className="text-sm text-gray-600">
          Convert any computed invoice into a NIC IRP–compliant JSON payload, ready to upload to
          the e-invoice portal.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="rounded-lg border border-gray-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Invoice fields
          </h3>
          <Labeled label="Invoice number">
            <input
              className={inputClass}
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
            />
          </Labeled>
          <div className="grid grid-cols-2 gap-3">
            <Labeled label="Seller GSTIN">
              <input
                className={`${inputClass} font-mono uppercase`}
                value={sellerGstin}
                onChange={(e) => setSellerGstin(e.target.value.toUpperCase())}
              />
            </Labeled>
            <Labeled label="Buyer GSTIN">
              <input
                className={`${inputClass} font-mono uppercase`}
                value={buyerGstin}
                onChange={(e) => setBuyerGstin(e.target.value.toUpperCase())}
              />
            </Labeled>
          </div>

          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide pt-2">
            Line item
          </h3>
          <Labeled label="Description">
            <input
              className={inputClass}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Labeled>
          <div className="grid grid-cols-4 gap-3">
            <Labeled label="HSN">
              <input
                className={inputClass}
                value={hsn}
                onChange={(e) => setHsn(e.target.value)}
              />
            </Labeled>
            <Labeled label="Qty">
              <input
                type="number"
                min={0}
                className={inputClass}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) || 0)}
              />
            </Labeled>
            <Labeled label="Rate">
              <input
                type="number"
                min={0}
                className={inputClass}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value) || 0)}
              />
            </Labeled>
            <Labeled label="GST%">
              <select
                className={inputClass}
                value={gstRate}
                onChange={(e) => setGstRate(Number(e.target.value))}
              >
                {[0, 5, 12, 18, 28].map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>
            </Labeled>
          </div>

          <div className="rounded-md bg-blue-50 border border-blue-200 p-3 text-xs text-blue-900">
            <strong>Note:</strong> This JSON conforms to NIC IRP schema v1.1 and can be uploaded to{' '}
            <a
              href="https://einvoice1.gst.gov.in"
              className="underline"
              target="_blank"
              rel="noreferrer"
            >
              einvoice1.gst.gov.in
            </a>{' '}
            or sent via your GSP.
          </div>
        </div>

        {/* JSON output */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              E-invoice JSON output
            </h3>
            <button
              type="button"
              onClick={copy}
              disabled={!result.ok}
              className="text-xs bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-dark disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {copied ? '✓ Copied' : 'Copy JSON'}
            </button>
          </div>
          {result.ok ? (
            <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto max-h-[520px] overflow-y-auto leading-relaxed">
              {pretty}
            </pre>
          ) : (
            <div className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800">
              <strong>Cannot generate JSON: </strong>
              {result.error}
              <p className="text-xs text-red-700 mt-1">
                Both GSTINs must pass checksum validation. Try{' '}
                <code className="font-mono bg-red-100 px-1 rounded">27AAPFU0939F1ZV</code> and{' '}
                <code className="font-mono bg-red-100 px-1 rounded">29AAACB1234A1ZF</code>.
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Code
        </h3>
        <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
{`import {
  computeInvoice,
  toEInvoiceJSON,
} from '@twin.techies/gst-invoice';

const computed = computeInvoice(input);
const eInvoice = toEInvoiceJSON(computed);

// POST eInvoice to https://einvoice1.gst.gov.in or your GSP`}
        </pre>
      </section>
    </div>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="block text-xs font-medium text-gray-700 uppercase tracking-wide">
        {label}
      </span>
      {children}
    </label>
  );
}
