# 1099-NEC 2026 Threshold & Payment-Rail Auditor

A zero-login, 100% browser-local readiness and diagnostic tool for U.S. Form 1099-NEC & 1099-MISC tax year 2026 audits—covering the One Big Beautiful Bill Act (OBBBA) $600 → $2,000 threshold shift, unchanged $600/$10/$5,000/$0.01+ exceptions, payment-rail splitting, 24% backup-withholding exposure, and the T.D. 9972 / IRS IRIS-only mandatory e-file threshold.

## Links

- **Live Web App (GitHub Pages):** https://haroldjpcastro.github.io/1099-rail-auditor/
- **Companion Guide & Worked Example:** https://haroldjpcastro.github.io/tools/1099-rail-auditor/
- **Portfolio:** https://haroldjpcastro.github.io/

## Privacy & Storage Boundaries

- **Zero server uploads:** Runs 100% client-side in your browser (`index.html`). No backend, no database, no login, and no external API calls send your CSV or ledger data anywhere.
- **In-memory PII/TIN stripping:** Columns matching `TIN`, `EIN`, `SSN`, `Tax ID`, `Account Number`, or `Routing Number` are stripped immediately during parsing into a boolean `tin_present` flag (and optional masked last-4 display only if toggled). Raw digits are **never** saved to `localStorage` or rendered unmasked.
- **Local persistence:** Only your UI theme preference (`app_theme`) is saved in `localStorage`. Uploaded ledgers stay strictly in browser memory and clear on refresh.
- **CSV injection defense:** All exported CSV cells starting with `=`, `+`, `-`, `@`, tab, or CR are prefixed with `'` to prevent spreadsheet formula execution.

## Inputs & Outputs

- **Inputs:** CSV upload, drag-and-drop, or direct paste (Excel/Google Sheets TSV or RFC-4180 CSV) with adaptive column mapping for QuickBooks Online, Xero, Wave, Excel, and generic GL exports. Includes a 1-click 14-vendor sample ledger (`SAMPLE DATA` watermarked).
- **Controls:** Tax Year toggle (`2025 ($600)` ↔ `2026 ($2,000)`), W-2 count input (for 10-return aggregate IRIS mandate), Early-Warning W-9 Chase `%` slider, manual payment-rail overrides for ambiguous rails (`LawPay`, `PayPal`, `Venmo`, blank/portal), and late-filing penalty tier selector (`$60` / `$130` / `$340` / `$690`).
- **Outputs:**
  1. **W-9 Chase List CSV** (formula-neutralized)
  2. **Accountant Handoff Brief** (printable/PDF view + downloadable `.md`)
  3. **Full Audit Table CSV** (rail breakdown + deterministic reason codes)
  4. **Optional BYOS Google Drive W-9 Tracker** (copyable Google Apps Script snippet to run in your own Drive)

## Statutory Sources

- [IRS 2026 Publication 1099](https://www.irs.gov/pub/irs-pdf/p1099.pdf)
- [IRS Instructions for Forms 1099-MISC & 1099-NEC (12/2026)](https://www.irs.gov/instructions/i1099mec)
- Mandatory e-file rule: T.D. 9972 (10+ aggregate returns; IRS IRIS only, legacy FIRE retired)

## Honest Limitations & Disclaimer

> **Readiness & diagnostic tool only — not tax, legal, or accounting advice.** Verify final filings, entity classifications, and **state-specific reporting thresholds (many states remain at $600 even where federal 1099-NEC moved to $2,000)** with your CPA or IRS IRIS. This tool does **not** e-file returns to the IRS.
