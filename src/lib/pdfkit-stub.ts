/**
 * pdfkit stub for browser builds.
 *
 * The @twin.techies/gst-invoice package imports pdfkit for PDF generation.
 * pdfkit depends on Node-only modules (fs, stream) so it cannot be bundled
 * for the browser. This stub satisfies the import so the rest of the lib
 * (tax math, validators, e-invoice JSON, etc.) can be used in Storybook.
 *
 * If anyone calls generateInvoicePDF() from this Storybook, they'll see
 * a clear error message — by design. PDF generation works in real apps
 * using Node.js or Next.js server actions, just not in this browser preview.
 */

const ERROR_MESSAGE =
  'PDF generation requires a Node.js environment (Next.js server actions, Express API routes, etc.). ' +
  'This Storybook is a browser preview — for downloadable PDFs, copy the example code into your own app.';

class PDFDocumentStub {
  constructor() {
    throw new Error(ERROR_MESSAGE);
  }
}

export default PDFDocumentStub;
