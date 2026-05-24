export function Welcome() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8 text-gray-900">
      <header className="space-y-3 border-b border-gray-200 pb-6">
        <h1 className="text-4xl font-bold text-brand">Twin Techies — Library Demos</h1>
        <p className="text-lg text-gray-600">
          Interactive playgrounds for our Indian developer-tooling npm libraries.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="?path=/story/pincode-lookup--default"
          className="block p-6 rounded-lg border border-gray-200 hover:border-brand hover:shadow-md transition"
        >
          <div className="text-xs font-mono text-brand mb-2">@twin.techies/india-pincode</div>
          <h2 className="text-xl font-semibold mb-2">India Pincode Lookup</h2>
          <p className="text-sm text-gray-600 mb-4">
            Offline lookup of 23,915 pincodes and 39,736 post offices across India.
            Synchronous API, zero runtime dependencies.
          </p>
          <div className="text-xs text-gray-500">
            npm install <code className="bg-gray-100 px-1.5 py-0.5 rounded">@twin.techies/india-pincode</code>
          </div>
        </a>

        <a
          href="?path=/story/gst-invoice-tax-computation--default"
          className="block p-6 rounded-lg border border-gray-200 hover:border-brand hover:shadow-md transition"
        >
          <div className="text-xs font-mono text-brand mb-2">@twin.techies/gst-invoice</div>
          <h2 className="text-xl font-semibold mb-2">GST Invoice Generator</h2>
          <p className="text-sm text-gray-600 mb-4">
            Indian GST invoice library — automatic CGST/SGST vs IGST tax split,
            5 PDF templates, NIC e-invoice JSON schema export.
          </p>
          <div className="text-xs text-gray-500">
            npm install <code className="bg-gray-100 px-1.5 py-0.5 rounded">@twin.techies/gst-invoice</code>
          </div>
        </a>
      </section>

      <section className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
        <strong>Note:</strong> PDF download is disabled in this browser preview because
        PDF generation requires Node.js. The full library generates real PDFs when used
        in your Next.js / Node app — try the example code shown in each story.
      </section>

      <footer className="text-xs text-gray-500 border-t border-gray-200 pt-4 space-y-1">
        <div>
          npm:{' '}
          <a className="text-brand hover:underline" href="https://www.npmjs.com/~twintechies">
            @twin.techies
          </a>{' '}
          · GitHub:{' '}
          <a className="text-brand hover:underline" href="https://github.com/TwinTricks">
            TwinTricks
          </a>
        </div>
      </footer>
    </div>
  );
}
