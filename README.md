# Twin Techies — Library Demos (Storybook)

Interactive Storybook playgrounds for the npm libraries published under [`@twin.techies`](https://www.npmjs.com/~twintechies).

**🚀 [Live demo →](https://6a132a7cd42582454e1f297c-tfbgytflvw.chromatic.com/)**

## What's inside

### 📍 [`@twin.techies/india-pincode`](https://www.npmjs.com/package/@twin.techies/india-pincode) — 4 stories
- **Pincode Lookup** — type a pincode, see state/district/post offices instantly
- **City Search** — search by city name with fuzzy/prefix matching
- **Form Autofill** — checkout-form pattern with auto-filled address fields
- **Format Validation** — pure validator with examples

### 🧾 [`@twin.techies/gst-invoice`](https://www.npmjs.com/package/@twin.techies/gst-invoice) — 5 stories
- **GSTIN Validator** — checksum-validated GSTIN input with state extraction
- **Tax Computation** — live CGST/SGST vs IGST split based on seller/buyer states
- **Invoice Builder** — full form → HTML preview with computed totals
- **Template Gallery** — visual mocks of all 5 PDF templates
- **E-Invoice JSON Export** — NIC IRP v1.1 schema export

> **Note:** PDF download is intentionally disabled in this browser preview because PDF generation requires Node.js. Real PDFs are generated when you use the libraries in your own Next.js / Node / Bun app — the example code shown in each story works as-is.

## Run locally

```bash
bun install
bun run storybook
```

Storybook opens at http://localhost:6006.

## Build for deployment

```bash
bun run build-storybook
```

Outputs to `storybook-static/` — a fully static site you can host anywhere.

## Deploy to Chromatic

Already deployed — see live URL at the top. To push a new build after changes:

```powershell
# Windows PowerShell
$env:CHROMATIC_PROJECT_TOKEN = "chpt_xxxxxxxxxxxxxxx"
bun run chromatic
```

```bash
# macOS / Linux
CHROMATIC_PROJECT_TOKEN=chpt_xxxxxxxxxxxxxxx bun run chromatic
```

Get the token from https://www.chromatic.com → your project → Manage → Project Token.

> **Security note:** never commit the project token to git. It's stored as an env var.

## CI auto-deploy

Set up a GitHub Action to auto-publish on every push to `master`:

1. In your GitHub repo: **Settings → Secrets → Actions** → add `CHROMATIC_PROJECT_TOKEN`
2. Create `.github/workflows/chromatic.yml`:

```yaml
name: Chromatic
on: push
jobs:
  chromatic:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - uses: chromaui/action@latest
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
```

## Alternative: Deploy to Vercel

```bash
bunx vercel deploy --prebuilt
```

Or in Vercel project settings: Build Command = `bun run build-storybook`, Output Directory = `storybook-static`.

## Tech stack

- **Storybook 10** with the `react-vite` framework
- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- Uses the **published npm packages** as dependencies — the demos reflect the real consumer experience

## Browser compatibility shim

The npm packages target Node.js but this Storybook runs in browsers. Two small adapters bridge the gap:

- `src/lib/pincode-browser.ts` — wraps `@twin.techies/india-pincode` so the bundled JSON loads via Vite import instead of Node's `fs.readFileSync`
- `src/lib/pdfkit-stub.ts` — stubs out `pdfkit` so the rest of the gst-invoice library (tax math, validators, JSON export) can be imported safely

Real applications using Node (Next.js server actions, Express, Bun scripts) don't need either adapter — they use the published packages directly.

## License

MIT
