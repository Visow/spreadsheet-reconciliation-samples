# Lock Month · Google Sheets demo

Save January, replace the live inputs with February, and keep both months in History. The example uses fictional traffic and lead counts.

## Try it in a blank spreadsheet

1. Open **Extensions → Apps Script**. Paste the contents of `Code.gs` into the bound project, save, then reload the spreadsheet.
2. Choose **KPI Demo → Create demo tabs**. Review the permissions if prompted. Setup stops if either tab already exists.
3. For a button, use **Insert → Drawing** on Live in a desktop browser. Add a shape labeled **Lock Month**, save it, then choose **Assign script** from the drawing menu. Enter `lockMonth` without parentheses. The **KPI Demo → Lock Month** menu runs the same function.
4. Click **Lock Month** with the January sample. Replace only the yellow cells **Live!A2:C2** with the February inputs below. Leave **D2** as `=C2/B2`. Click again.

History should now contain these two rows, with the calculated rates saved as values.

| Month | Visits | Leads | Conversion |
| --- | ---: | ---: | ---: |
| 2026-01 | 1200 | 60 | 5.00% |
| 2026-02 | 1500 | 90 | 6.00% |

Change February leads to 120 and click again. The duplicate warning should appear and History should still show 90.

Keep the month as plain text in `YYYY-MM` format (01–12). Enter whole counts with positive visits and leads between zero and visits. Each save checks for duplicates and appends under a document lock. Editors can still change History manually.

## Verification

Run `node verify.cjs` locally with Node.js, without installing packages. See `verification.txt` for the offline run. Google Sheets execution, permissions, drawing clicks and real concurrent sessions remain untested. A different workbook needs its ranges, formulas and month format mapped before use.
