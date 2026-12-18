# Dependency security review and update · 18 December 2026

## Result

- `npm audit`: **0 vulnerabilities** (0 info/low/moderate/high/critical).
- No `npm audit fix --force` was used. No major upgrade was done. React and React DOM stay at `19.3.1`.
- Verified backup before dependency changes: `~/Documents/MLS-PreLaunchFixes-mlsbk.35vV96` (repository copy without `node_modules`, `.next`, `tsbuildinfo`; `diff -rq` returned no differences). The earlier backups `~/Documents/MLS-PreLaunchAudit-bHiU7y` and `~/Documents/MLS-Recovery-3UwA6jqw` are untouched.

## Advisory verification

Official sources checked on 18 December 2026:

- Next.js security release post "December 2026 Security Release" (16 December 2026): patched versions `16.5.2` (Active LTS) and `15.5.31` (Maintenance LTS).
- GitHub advisory set dated 15 December 2026: `GHSA-4f2j-f7g9-g3gf`, `GHSA-rq6j-fh97-5944`, `GHSA-88fg-wmqf-r2vf`, `GHSA-8887-pcm3-cj28`, `GHSA-7v27-pfr2-q832` (high) and `GHSA-v7pf-f7p7-pj9g`, `GHSA-v3w4-h9c5-whmh`, `GHSA-ccxq-p9j9-rxm5` (medium), all affected `>=16.0.0, <=16.5.1` and patched in `16.5.2`.
- Earlier advisories from the 16 December review (15 total in `docs/migration/reports/next-advisories.md`) were patched in `16.4.5` or `16.5.2`. `16.5.2` therefore covers all of them.
- `next@16.5.3` (17 December 2026) is a bug-fix backport and lists no security fixes. The minimum compatible patched stable version is therefore **`16.5.2`**. It was installed with `--save-exact`.
- `semver` advisory `GHSA-rfgr-cjwv-66j6` / `CVE-2026-137201` (ReDoS in range parsing): affected `>=7.0.0, <7.8.6`; patched in `7.8.6`. It is a transitive dependency of `sharp`. The install updated `sharp` from `0.35.5` to compatible patch `0.35.6`, which requires `semver ^7.8.6`; `semver` is now `7.8.6`.
- `ws` advisory `GHSA-37g9-w4hg-h9qr` (memory exhaustion DoS): affected `7.0.0–7.5.13` and `8.0.0–8.22.2`. `npm audit fix` (without `--force`) updated only the dev-only Lighthouse tree: `ws` `7.5.13 → 7.5.15` and `puppeteer-core` `ws` `8.22.0 → 8.23.3`.

## Versions before and after

| Package | Before | After | Scope |
|---|---|---|---|
| `next` | `16.4.2` (`^16.0.0`) | **`16.5.2`** (exact) | production |
| `react` / `react-dom` | `19.3.1` | `19.3.1` | production |
| `sharp` | `0.35.5` | `0.35.6` | dev (image tooling) |
| `semver` | `7.8.5` | **`7.8.6`** | dev transitive |
| `ws` (`lighthouse`) | `7.5.13` | `7.5.15` | dev transitive |
| `ws` (`puppeteer-core`) | `8.22.0` | `8.23.3` | dev transitive |

Changed files: `package.json`, `package-lock.json`.

## Verification after the update

- `npm audit` → **0 vulnerabilities**.
- `npm run typecheck` → exit 0.
- `SITE_READY=false npm run build` → exit 0 (Next.js 16.5.2, 49 static outputs).
- `npm run qa` → pass (see `docs/qa/results.json` and the audit report).
- Manual checks after the update: route render, consent-gated ETO iframe load and dynamic resize (309 px), form prepared state, FAQ, fleet tabs, language selector, mobile menu.

## Remaining security work (not resolved by this update)

- Content Security Policy (CSP) and HSTS are still not set in `next.config.ts`; HSTS belongs at the hosting layer. A CSP needs an allow-list for `app.munichlimoservice.com`, Google Fonts/Maps (inside the ETO iframe), and GTranslate if translation stays.
- No `npm audit` findings remain locally. Re-run `npm audit` before deployment and after any future dependency change.
