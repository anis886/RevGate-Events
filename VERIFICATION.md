# Verification record

- Node.js: v22.16.0; npm: 10.9.2.
- `npm view @angular/core@21 version --fetch-retries=0 --fetch-timeout=10000`: failed with `EAI_AGAIN` (registry.npmjs.org DNS lookup).
- `npm install --fetch-retries=0 --fetch-timeout=8000 --no-audit --no-fund`: did not finish within the execution timeout; dependencies not installed.
- `npm run build`: attempted; failed with exit 127, `ng: not found` because Angular CLI could not be installed.
- TypeScript syntax/transpilation using the available global TypeScript 5.8.3: 19 source files, zero reported syntax/transpilation errors. This is not Angular template compilation or full type checking.
- JSON configs parsed successfully; all statically referenced local image and video assets exist.
- Individual hero and event photo assets inspected; low-resolution reference crops are intentionally temporary.
- No actual Angular build or browser rendering has been verified. Visual fidelity, runtime functionality and Angular template checking remain unverified until dependencies can be installed. No production-ready build is claimed.

## Local acceptance checks

After running `npm install` and `npm run build`, run `npm start` and test at 1536×864, 1024×768, and 390×844. Check all navigation links, search, filtering, carousel, individual detail routes, gallery, ticket event selector, video playback/close, keyboard navigation and reduced-motion settings. Replace all demo content and imagery before launch.
