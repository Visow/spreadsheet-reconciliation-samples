// Run the actual menu handler with an in-memory spreadsheet and document lock.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const header = ['Month', 'Visits', 'Leads', 'Conversion'];
const rows = [header];
let inputs = ['2026-01', 1200, 60];
let held = false, message, flushed = false, failWrite = false;
const lock = {
  tryLock() { if (held) return false; return held = true; },
  releaseLock() { assert.ok(held); held = false; }
};
const read = values => ({ getValues: () => values });
const live = {
  getRange(range) {
    if (range === 'A1:D1') return read([header]);
    assert.equal(range, 'A2:D2');
    return read([[...inputs, inputs[2] / inputs[1]]]);
  }
};
const history = {
  getLastRow() { return rows.length; },
  getRange(start, col, height, width) {
    assert.ok(held);
    if (start === 'A1:D1') return read([header]);
    if (width === 1) {
      assert.deepEqual([start, col, height], [2, 1, rows.length - 1]);
      return read(rows.slice(1).map(r => [r[0]]));
    }
    assert.deepEqual([start, col, height, width], [rows.length + 1, 1, 1, 4]);
    return { setValues([row]) {
      if (failWrite) throw Error('simulated write failure');
      rows.push([...row]);
    }};
  }
};
const book = {
  getSheetByName: name => ({ Live: live, History: history })[name],
  toast(text) { message = text; }
};
const click = vm.runInNewContext(fs.readFileSync(__dirname + '/Code.gs', 'utf8') + '\nlockMonth', {
  SpreadsheetApp: { getActiveSpreadsheet: () => book, flush() { assert.ok(held); flushed = true; } },
  LockService: { getDocumentLock: () => lock }
});
console.log('Offline Node.js simulation only. Google Sheets was not run.');
click();
assert.ok(flushed && !held);
const jan = ['2026-01', 1200, 60, 0.05];
inputs = ['2026-02', 1500, 90];
assert.deepEqual(rows, [header, jan]);
click();
const expected = [header, jan, ['2026-02', 1500, 90, 0.06]];
assert.deepEqual(rows, expected);
console.log('PASS  January stayed at 60 leads (5%) after February saved at 90 (6%).');
inputs[2] = 120;
click();
assert.match(message, /already saved/);
assert.deepEqual(rows, expected);
console.log('PASS  Re-saving February with 120 leads was rejected. Both rows unchanged.');
for (const month of ['', '2026-2', '2026-00', '2026-13', new Date(0)]) {
  inputs[0] = month;
  click();
  assert.match(message, /YYYY-MM/);
}
assert.deepEqual(rows, expected);
console.log('PASS  Blank, malformed, out-of-range and non-text months rejected.');
inputs[0] = '2026-03';
held = true;
click();
assert.match(message, /Busy/);
assert.ok(held);
assert.deepEqual(rows, expected);
console.log('PASS  A simulated competing click could not write or release the existing lock.');
held = false;
failWrite = true;
assert.throws(click, /simulated write failure/);
assert.ok(!held);
assert.deepEqual(rows, expected);
console.log('PASS  A simulated write error released the lock.');
