# Next.js 16.4.2 advisory review · 16 December 2026

The [Vercel Next.js advisory feed](https://github.com/vercel/next.js/security/advisories) returned 87 records through 15 December 2026. Fifteen distinct published advisories have explicit bounded ranges covering the installed version and a later fix on the 16.x line. Five are high and ten medium. Seven list 16.4.5 and eight list 16.5.2. A version match does not demonstrate exploitability here. This is a direct framework review only. No packages changed.

Excluded duplicate branch records and older open-ended entries listing earlier fixes, including CVE-2025-55182. Some older ranges use nonstandard syntax or incomplete patch labels. Reconcile them with the reviewed package advisory database during a separately approved upgrade. Check the full dependency tree again before launch.

| Advisory | CVE | Severity | Issue | Affected range | Patched release |
|---|---|---|---|---|---|
| [GHSA-7v27-pfr2-q832](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832) | — | high | Denial of service in self-hosted Next.js image optimization | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-ccxq-p9j9-rxm5](https://github.com/vercel/next.js/security/advisories/GHSA-ccxq-p9j9-rxm5) | — | medium | Turbopack font fetching trusts compromised certificate authorities | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-8887-pcm3-cj28](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28) | — | high | Denial of service in Next.js Image Optimization via crafted TIFF image | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-v7pf-f7p7-pj9g](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g) | — | medium | Cross-site scripting via cross-origin link prefetch in Next.js App Router | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-88fg-wmqf-r2vf](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf) | — | high | Unauthenticated denial of service in Next.js automatic HEAD handling of streaming Route Handlers | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-rq6j-fh97-5944](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944) | — | high | Unsafe distDir exposes private build artifacts and Server Action encryption keys | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-v3w4-h9c5-whmh](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh) | — | medium | Authorization bypass in Next.js middleware (proxy) via duplicate query parameters | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-pc58-hwjq-p385](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385) | CVE-2026-119348 | medium | Cross-client response injection and disclosure in self-hosted Next.js applications forwarding fetched responses | >= 16.0.0, <= 16.4.4 | 16.4.5 |
| [GHSA-rhh4-g77r-r9qj](https://github.com/vercel/next.js/security/advisories/GHSA-rhh4-g77r-r9qj) | CVE-2026-119349 | medium | Cross-user cache disclosure and poisoning in Next.js use cache with binary arguments | >= 16.0.0, <= 16.4.4 | 16.4.5 |
| [GHSA-vvgp-ww4w-46vf](https://github.com/vercel/next.js/security/advisories/GHSA-vvgp-ww4w-46vf) | CVE-2026-119350 | medium | Cache poisoning of shared fallback shells in Cache Components via request-supplied placeholder route params | >= 16.4.0, <= 16.4.4 | 16.4.5 |
| [GHSA-7qx7-33qx-rqx2](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2) | CVE-2026-119347 | medium | SVG rejection bypass in Next.js image optimization | >= 16.0.0, <= 16.4.4 | 16.4.5 |
| [GHSA-mfr8-8qww-v76h](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h) | CVE-2026-119790 | medium | Information disclosure across root params in Next.js when a 'use cache' function is called through unstable_cache() | >= 16.3.0, <= 16.4.4 | 16.4.5 |
| [GHSA-vc7v-qv4w-wrv8](https://github.com/vercel/next.js/security/advisories/GHSA-vc7v-qv4w-wrv8) | CVE-2026-119351 | medium | Cache leak across root param values in nested 'use cache' functions via delayed inner stream metadata | >= 16.2.0, <= 16.4.4 | 16.4.5 |
| [GHSA-4f2j-f7g9-g3gf](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf) | — | high | Platform credential disclosure via Server Action redirect chains in Next.js App Router | >= 16.0.0, <= 16.5.1 | 16.5.2 |
| [GHSA-f3mh-rxg3-f5g2](https://github.com/vercel/next.js/security/advisories/GHSA-f3mh-rxg3-f5g2) | CVE-2026-119346 | medium | HttpOnly cookie exposure through internal response header on Next.js Edge runtime routes | >= 16.0.0, <= 16.4.4 | 16.4.5 |
