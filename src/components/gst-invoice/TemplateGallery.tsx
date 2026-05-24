import type { BuiltinTemplate } from '@twin.techies/gst-invoice';

const MOCK_ROWS = [
  { d: 'Consulting services', q: 40, r: 2500, t: 100000 },
  { d: 'Onboarding kit', q: 1, r: 5000, t: 5000 },
  { d: 'Support retainer', q: 3, r: 8000, t: 24000 },
];

const TEMPLATES: {
  id: BuiltinTemplate;
  blurb: string;
  Render: () => React.JSX.Element;
}[] = [
  {
    id: 'modern',
    blurb: 'Bold blue accent bar with alternating row colors. Great default for SaaS.',
    Render: ModernMock,
  },
  {
    id: 'classic',
    blurb: 'Bordered, serif "TAX INVOICE" header — feels familiar to chartered accountants.',
    Render: ClassicMock,
  },
  {
    id: 'minimal',
    blurb: 'Pure black on white with generous whitespace. No chrome, just data.',
    Render: MinimalMock,
  },
  {
    id: 'corporate',
    blurb: 'Dark filled header bar with formal structure. Suited for enterprise.',
    Render: CorporateMock,
  },
  {
    id: 'compact',
    blurb: 'Dense layout that fits more line items per page — perfect for long invoices.',
    Render: CompactMock,
  },
];

export function TemplateGallery() {
  return (
    <div className="max-w-6xl w-full mx-auto p-6 space-y-6 text-gray-900">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-brand">PDF Template Gallery</h2>
        <p className="text-sm text-gray-600">
          The library ships with 5 built-in PDF templates. Below are HTML mockups that approximate
          the look. Pass <code className="font-mono bg-gray-100 px-1 rounded">template: '&lt;name&gt;'</code>{' '}
          to <code className="font-mono bg-gray-100 px-1 rounded">generateInvoicePDF()</code> to use
          one in your app.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {TEMPLATES.map(({ id, blurb, Render }) => (
          <article
            key={id}
            className="rounded-lg border border-gray-200 bg-white overflow-hidden flex flex-col"
          >
            <header className="px-4 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="text-base font-semibold capitalize text-gray-800">{id}</h3>
              <p className="text-xs text-gray-600 mt-0.5">{blurb}</p>
            </header>

            <div className="p-3 bg-gray-100 flex-1 flex items-stretch">
              <div className="w-full aspect-[7/9] bg-white overflow-hidden shadow-inner">
                <Render />
              </div>
            </div>

            <footer className="px-4 py-3 border-t border-gray-200 bg-gray-900">
              <pre className="text-[11px] font-mono text-gray-100 overflow-x-auto leading-snug">
{`await generateInvoicePDFToFile(
  invoice,
  'out.pdf',
  { template: '${id}' }
);`}
              </pre>
            </footer>
          </article>
        ))}
      </div>

      <div className="rounded-md bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
        ⚠ These are visual mockups for browser preview only. The real PDFs are pixel-perfect and
        generated server-side via pdfkit.
      </div>
    </div>
  );
}

/* ---------------- Mock template renderers ---------------- */

function ModernMock() {
  return (
    <div className="h-full w-full p-3 text-[7px] flex flex-col">
      <div className="h-1.5 bg-blue-600 rounded-sm mb-2" />
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="text-blue-700 font-bold text-[10px]">Acme Consulting</div>
          <div className="text-gray-500">27AAPFU0939F1ZV</div>
        </div>
        <div className="text-right">
          <div className="font-bold text-[10px] text-blue-700">INVOICE</div>
          <div className="text-gray-600">INV-2026-001</div>
        </div>
      </div>
      <div className="bg-blue-50 px-1.5 py-1 mb-1.5 text-blue-800 font-semibold">Bill to: Globex Pvt Ltd</div>
      <table className="w-full">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="text-left px-1 py-0.5">Item</th>
            <th className="text-right px-1 py-0.5">Qty</th>
            <th className="text-right px-1 py-0.5">Amt</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_ROWS.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
              <td className="px-1 py-0.5">{r.d}</td>
              <td className="text-right px-1 py-0.5">{r.q}</td>
              <td className="text-right px-1 py-0.5">{r.t.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto pt-2 border-t border-blue-200 text-right font-bold text-blue-700">
        Total ₹1,52,220
      </div>
    </div>
  );
}

function ClassicMock() {
  return (
    <div className="h-full w-full p-3 text-[7px] font-serif border-2 border-gray-800 flex flex-col">
      <div className="text-center border-b border-gray-700 pb-1 mb-2">
        <div className="text-[11px] font-bold tracking-widest">TAX INVOICE</div>
        <div className="text-[6px] text-gray-600">Original for recipient</div>
      </div>
      <div className="grid grid-cols-2 gap-1 mb-2 border border-gray-400 p-1">
        <div>
          <div className="font-bold">Acme Consulting</div>
          <div>GSTIN: 27AAPFU0939F...</div>
        </div>
        <div>
          <div className="font-bold">Globex Pvt Ltd</div>
          <div>GSTIN: 29AAACB1234A...</div>
        </div>
      </div>
      <table className="w-full border border-gray-700">
        <thead>
          <tr className="border-b border-gray-700 font-bold">
            <th className="text-left px-1 py-0.5">Description</th>
            <th className="text-right px-1 py-0.5">Qty</th>
            <th className="text-right px-1 py-0.5">Amt</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_ROWS.map((r, i) => (
            <tr key={i} className="border-b border-gray-300">
              <td className="px-1 py-0.5">{r.d}</td>
              <td className="text-right px-1 py-0.5">{r.q}</td>
              <td className="text-right px-1 py-0.5">{r.t.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto text-right font-bold pt-1">Grand Total ₹1,52,220</div>
    </div>
  );
}

function MinimalMock() {
  return (
    <div className="h-full w-full p-4 text-[7px] flex flex-col">
      <div className="text-[12px] font-light tracking-widest mb-1">INVOICE</div>
      <div className="text-gray-500 mb-4">INV-2026-001 · 23 May 2026</div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-[6px] uppercase tracking-wider text-gray-500">
        <div>
          <div>From</div>
          <div className="text-gray-900 normal-case tracking-normal text-[8px] mt-1">
            Acme Consulting
          </div>
        </div>
        <div>
          <div>To</div>
          <div className="text-gray-900 normal-case tracking-normal text-[8px] mt-1">
            Globex Pvt Ltd
          </div>
        </div>
      </div>

      <div className="space-y-1">
        {MOCK_ROWS.map((r, i) => (
          <div key={i} className="flex justify-between">
            <span>{r.d}</span>
            <span>₹{r.t.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 flex justify-between text-[10px] font-light">
        <span>Total</span>
        <span>₹1,52,220</span>
      </div>
    </div>
  );
}

function CorporateMock() {
  return (
    <div className="h-full w-full text-[7px] flex flex-col">
      <div className="bg-slate-800 text-white p-3 flex justify-between items-start">
        <div>
          <div className="text-[11px] font-bold uppercase">Acme Consulting LLP</div>
          <div className="text-slate-300 text-[6px]">GSTIN 27AAPFU0939F1ZV</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-bold">TAX INVOICE</div>
          <div className="text-slate-300">INV-2026-001</div>
        </div>
      </div>
      <div className="p-2 bg-slate-100 border-b border-slate-300">
        <span className="text-slate-700 font-semibold">Billed to: </span>Globex Pvt Ltd · Bengaluru
      </div>
      <div className="p-2 flex-1">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-200 text-slate-800">
              <th className="text-left px-1 py-0.5">Item</th>
              <th className="text-right px-1 py-0.5">Qty</th>
              <th className="text-right px-1 py-0.5">Amt</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ROWS.map((r, i) => (
              <tr key={i} className="border-b border-slate-200">
                <td className="px-1 py-0.5">{r.d}</td>
                <td className="text-right px-1 py-0.5">{r.q}</td>
                <td className="text-right px-1 py-0.5">{r.t.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-slate-800 text-white p-2 flex justify-between font-bold">
        <span>GRAND TOTAL</span>
        <span>₹1,52,220</span>
      </div>
    </div>
  );
}

function CompactMock() {
  const rows = [...MOCK_ROWS, ...MOCK_ROWS, ...MOCK_ROWS];
  return (
    <div className="h-full w-full p-2 text-[6px] flex flex-col">
      <div className="flex justify-between mb-1">
        <span className="font-bold">Acme Consulting · 27AAPFU0939F1ZV</span>
        <span>INV-2026-001 · 23/05/2026</span>
      </div>
      <div className="text-[5px] mb-1">To: Globex Pvt Ltd · 29AAACB1234A1ZF · Bengaluru</div>
      <table className="w-full">
        <thead>
          <tr className="border-y border-gray-500 font-bold">
            <th className="text-left">#</th>
            <th className="text-left">Item</th>
            <th className="text-right">Qty</th>
            <th className="text-right">Rate</th>
            <th className="text-right">Amt</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-gray-200">
              <td>{i + 1}</td>
              <td className="truncate">{r.d}</td>
              <td className="text-right">{r.q}</td>
              <td className="text-right">{r.r}</td>
              <td className="text-right">{r.t.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto pt-1 border-t border-gray-500 text-right font-bold">
        Total ₹4,56,660
      </div>
    </div>
  );
}
