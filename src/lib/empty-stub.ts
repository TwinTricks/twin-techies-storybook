/**
 * Empty stub for Node built-ins (node:fs, node:url, node:stream)
 * referenced by libraries that aren't actually used in the browser preview.
 *
 * Components in this Storybook avoid calling code paths that need these
 * modules (e.g., they use src/lib/pincode-browser.ts instead of the lib's
 * direct file-loading getByPincode).
 */
export function readFileSync(): string {
  throw new Error('node:fs is not available in the browser');
}
export function fileURLToPath(): string {
  throw new Error('node:url is not available in the browser');
}
export class Writable {
  constructor() {
    throw new Error('node:stream is not available in the browser');
  }
}
export default {};
