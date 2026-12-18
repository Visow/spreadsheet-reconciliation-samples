// Bound Google Sheets demo. All sample figures are fictional.
const HEADERS = ['Month', 'Visits', 'Leads', 'Conversion'];

function onOpen() {
  SpreadsheetApp.getUi().createMenu('KPI Demo')
    .addItem('Create demo tabs', 'setupDemo')
    .addItem('Lock Month', 'lockMonth')
    .addToUi();
}

function setupDemo() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (book.getSheetByName('Live') || book.getSheetByName('History')) {
    throw new Error('Use a fresh spreadsheet. Live or History already exists.');
  }
  const live = book.insertSheet('Live');
  const history = book.insertSheet('History');
  for (const tab of [live, history]) {
    tab.getRange('A1:D1').setValues([HEADERS]).setBackground('#173653')
      .setFontColor('#ffffff').setFontWeight('bold');
    tab.setFrozenRows(1);
    tab.setColumnWidths(1, 4, 135);
    tab.getRange('A2:A').setNumberFormat('@');
    tab.getRange('D2:D').setNumberFormat('0.00%');
  }
  live.getRange('A2:C2').setValues([['2026-01', 1200, 60]]).setBackground('#fff2cc');
  live.getRange('D2').setFormula('=C2/B2');
  live.getRange('A4').setValue('Edit the yellow cells only. Use KPI Demo → Lock Month to save.');
  book.setActiveSheet(live);
}

function lockMonth() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const result = saveMonth_(book, LockService.getDocumentLock());
  book.toast(result, 'KPI Demo', 7);
}

function saveMonth_(book, lock) {
  if (!lock.tryLock(5000)) return 'Busy. Try Lock Month again shortly.';
  try {
    const live = book.getSheetByName('Live');
    const history = book.getSheetByName('History');
    if (!live || !history) return 'Create the demo tabs first.';
    for (const tab of [live, history]) {
      const header = tab.getRange('A1:D1').getValues()[0];
      if (HEADERS.some((name, i) => header[i] !== name)) return 'Check the demo headers.';
    }

    // Read the entire row once. getValues returns the computed conversion.
    const row = live.getRange('A2:D2').getValues()[0];
    const [month, visits, leads, conversion] = row;
    if (typeof month !== 'string' || !/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month)) {
      return 'Enter a plain-text month in YYYY-MM format, e.g. 2026-01.';
    }
    if (!Number.isSafeInteger(visits) || visits <= 0 || !Number.isSafeInteger(leads)
        || leads < 0 || leads > visits || !Number.isFinite(conversion)
        || Math.abs(conversion - leads / visits) > 1e-10) {
      return 'Check Visits, Leads and the conversion formula in D2.';
    }

    const last = history.getLastRow();
    if (last > 1 && history.getRange(2, 1, last - 1, 1).getValues()
        .some(([key]) => key === month)) {
      return month + ' already saved. History unchanged.';
    }
    history.getRange(last + 1, 1, 1, 4).setValues([row]);
    SpreadsheetApp.flush(); // Commit before another button click can check History.
    return month + ' saved to History.';
  } finally {
    lock.releaseLock();
  }
}
