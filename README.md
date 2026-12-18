# Spreadsheet Cleanup, Inventory Reconciliation & Apps Script Samples

> **Simulated Sample Notice:** All files in this repository use **fictional / simulated data**. No real customer, store, order, or past client data is shown. Outputs are AI-assisted and verified before delivery.

## Included Samples

1. **Two-Sheet Inventory Reconciliation (`inventory-reconciliation/`)**
   - `01_warehouse_export_SIMULATED.csv` & `02_shopify_export_SIMULATED.csv`: Simulated warehouse and storefront exports (preserving leading-zero SKUs like `00620`).
   - `03_Reconciliation_Workbook_SAMPLE.xlsx`: Summary, Differences (live formulas), row-level trace (`WH_Rows`, `SH_Rows`), and Exceptions.
   - `04_Preview_OnePager_SAMPLE.pdf`: One-page reconciliation summary.

2. **Google Sheets Monthly KPI Lock (`google-sheets-kpi-lock/`)**
   - `Code.gs`: Google Apps Script to append values-only monthly KPI snapshots to a `History` tab under a document lock, preventing accidental overwrites of prior months.
   - `verify.cjs` & `verification.txt`: Offline Node.js verification suite (5 passing simulation checks; live Google Sheets permissions/UI not run in this offline test).

## Fixed-Scope Service Options

- **Excel / CSV Data Cleaning ($19 fixed, up to 500 rows):** Trim spaces, standardize headers/case, preserve leading zeros, flag duplicates and blanks, plus change log.
- **Two-Table Inventory Reconciliation ($39 fixed, 2 files up to 500 rows each, 1 warehouse, 1 revision):** Full discrepancy workbook with row-level traceability, exceptions list, and one-page PDF summary.
- **Google Sheets Apps Script / Snapshot Lock ($49 fixed):** Custom script + documented verification tests.
