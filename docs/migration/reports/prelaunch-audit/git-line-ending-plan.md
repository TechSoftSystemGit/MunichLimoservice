# Git line-ending inspection and normalization plan · 18 December 2026

Status: inspection only. **No normalization, no `.gitattributes` was added, and no Git configuration was changed.**

## Findings

- `.gitattributes` does not exist in the outer repository.
- No local or global `core.autocrlf`, `core.eol`, `core.safecrlf` or `core.whitespace` value is set for this repository.
- `git ls-files --eol` at HEAD shows: 104 tracked text files stored as LF in the index with CRLF in the worktree, 13 as LF/LF, 166 binary (`-text`), 1 none (deleted `components/BerlinMap.tsx`).
- Current modified tracked files: 102 CRLF, 16 LF, 6 binary, 1 deleted. No mixed line endings.
- `git diff --stat`: 125 files, 87,744 insertions / 85,236 deletions.
- `git diff --ignore-cr-at-eol --stat`: 31 files, 2,959 insertions / 451 deletions. Most of the 125-file diff is therefore line-ending-only noise from inherited CRLF worktree files.
- `git diff --check` exits 2 with 170,666 reported lines, nearly all "trailing whitespace" caused by the CR in CRLF lines because Git compares the LF index to the CRLF worktree. This is not new code damage.
- Genuine source whitespace: one "new blank line at EOF" in `components/StickyHeader.tsx` was fixed in this pass. `git -c core.whitespace=cr-at-eol diff --check` now exits 0 with no output.
- Work is protected: uncommitted changes and all untracked files remain in place; backups at `~/Documents/MLS-PreLaunchFixes-mlsbk.35vV96`, `~/Documents/MLS-PreLaunchAudit-bHiU7y` and `~/Documents/MLS-Recovery-3UwA6jqw`; the nested `MunichLimoservice/` checkout is untouched and clean.

Genuine changed areas (from the CR-ignoring diff) are source, CSS, metadata, docs, tests, package files and the two replaced Munich images. No line-ending-only file contains a source edit in this pass unless listed in the audit report.

## Proposed safe normalization plan (needs approval; not executed)

1. **Keep the backup current.** Confirm the verified backup covers all work (it does for this pass). Do not touch the nested repository.
2. **Add one repository-scoped `.gitattributes`** in the outer repository only. Proposed content:

   ```gitattributes
   * text=auto eol=lf
   *.ts text eol=lf
   *.tsx text eol=lf
   *.js text eol=lf
   *.mjs text eol=lf
   *.json text eol=lf
   *.css text eol=lf
   *.md text eol=lf
   *.svg text eol=lf
   *.csv text eol=lf
   *.webp binary
   *.png binary
   *.jpg binary
   *.jpeg binary
   *.gif binary
   *.ico binary
   *.woff binary
   *.woff2 binary
   *.ttf binary
   ```

   Adjust only if the client uses other text file types. Do not add rules for the nested repo.
3. **Review before staging.** Run `git add --renormalize` only on tracked files (use `git ls-files -z | xargs -0 ...` or `git add --renormalize .` after confirming `git status` shows no untracked nested files staged). First save a review patch of substantive changes: `git diff --ignore-cr-at-eol > ~/Documents/mls-substantive-before-normalize.patch`. The untracked files are not changed by renormalization.
4. **Check the normalization diff.** After `git add --renormalize .`, verify:
   - `git diff --cached --stat` shows CRLF-only files as line-ending changes;
   - `git diff --cached --ignore-cr-at-eol --stat` matches the substantive review patch (no accidental content change);
   - `git diff --cached --check` passes with no whitespace errors;
   - binary files keep identical checksums;
   - `MunichLimoservice/` remains clean and untouched;
   - file modes are not altered (`core.filemode=false` in outer repo; do not stage mode changes).
5. **Leave repo-local config unchanged** unless a temporary check is needed. A per-command `git -c core.whitespace=cr-at-eol diff --check` can be used for review without changing config. Do not change global Git settings.
6. **Re-verify after approval:** `npm run typecheck`, `SITE_READY=true NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build` (separate controlled port), `npm run qa`, `npm audit`, then commit only when the client approves a commit/deploy step.

## Current status of required checks

| Check | Result |
|---|---|
| `git diff --check` | **FAIL (exit 2)** due to pre-existing CRLF worktree/index difference. Cannot pass without the approved normalization step or a repo-local whitespace setting. |
| `git -c core.whitespace=cr-at-eol diff --check` | **PASS (exit 0)**; no genuine whitespace errors remain after the `StickyHeader.tsx` EOF blank-line fix. |
| Mass normalization / `.gitattributes` / global config | **Not performed** (waiting for approval). |
