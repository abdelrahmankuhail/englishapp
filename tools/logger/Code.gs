/* Receiver for the platform's anonymous usage log (Google Apps Script, bound to a Google Sheet).
   Setup steps: tools/logger/LOGGING.md. Every event becomes one row in the "events" sheet. */
const SHEET = 'events';
const COLS = ['server_time', 'client_time', 'device', 'session', 'event', 'audience', 'id', 'index', 'step_type', 'result', 'text', 'number', 'meta'];
const MAX_ROWS = 400000;      // stop writing before the sheet reaches Google's cell limit
const MAX_EVENTS = 60;        // events taken from one request
const EVENT_NAMES = /^(open|wel|tab|ls|ld|lq|rs|rd|qs|qd|go|step|err|rep|opt|reset)$/;

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (!raw || raw.length > 120000) return reply_('ignored');
    const body = JSON.parse(raw);
    const list = Array.isArray(body.ev) ? body.ev.slice(0, MAX_EVENTS) : [];
    const now = new Date(), rows = [];
    list.forEach(function (x) {
      if (!x || typeof x !== 'object' || !EVENT_NAMES.test(String(x.e))) return;
      rows.push([
        now.toISOString(),
        isNum_(x.t) && x.t > 1.6e12 && x.t < 4e12 ? new Date(x.t).toISOString() : '',
        str_(x.d, 16), str_(x.s, 16), String(x.e), str_(x.a, 6), str_(x.id, 48),
        isNum_(x.i) ? x.i : '', str_(x.st, 12), str_(x.r, 12), str_(x.x, 500),
        isNum_(x.n) ? x.n : '', str_(x.m, 600)
      ]);
    });
    if (!rows.length) return reply_('empty');
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sh = sheet_();
      const last = sh.getLastRow();
      if (last + rows.length > MAX_ROWS) return reply_('full');
      if (last + rows.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), Math.max(rows.length, 1000));
      /* plain-text cells: times stay ISO strings and nothing is turned into a date or a formula */
      sh.getRange(last + 1, 1, rows.length, COLS.length).setNumberFormat('@').setValues(rows);
    } finally {
      lock.releaseLock();
    }
    return reply_('ok');
  } catch (err) {
    return reply_('error');
  }
}

/* Opening the web app address in a browser shows "ok": a quick check that it is deployed. */
function doGet() { return reply_('ok'); }

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/* Text from learners is stored as plain text: a leading = + - @ would otherwise be read as a formula. */
function str_(v, n) {
  if (v === null || v === undefined) return '';
  let s = String(v).replace(/[\u0000-\u001f]/g, ' ').slice(0, n);
  if (/^[=+\-@\t]/.test(s)) s = "'" + s;
  return s;
}
function isNum_(v) { return typeof v === 'number' && isFinite(v); }
function reply_(t) { return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.TEXT); }
