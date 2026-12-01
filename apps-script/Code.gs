/**
 * מה צריך בבית: השרת הקטן שיושב בתוך הגיליון.
 *
 * האפליקציה שולחת לכאן בקשות (להוסיף, לעדכן, למחוק, לסדר מחדש),
 * והקוד הזה כותב אותן לגיליון "items" ומחזיר את הרשימה המעודכנת.
 */

const SHEET_NAME = 'items';
const HEAD = ['id', 'text', 'list', 'pinned', 'order', 'status', 'doneAt', 'repeat', 'repeatDay', 'nextDue', 'createdAt'];
const EDITABLE = ['text', 'list', 'pinned', 'order', 'status', 'doneAt', 'repeat', 'repeatDay', 'nextDue'];
const LISTS = ['now', 'projects', 'dreams', 'shabbat'];
const TZ = 'Asia/Jerusalem';

/** להריץ פעם אחת ידנית: יוצר את הגיליון ומכניס את רשימת "לפני שבת" הבסיסית. */
function setup() {
  const sh = sheet_();
  if (sh.getLastRow() < 2) {
    const t = today_();
    ['חלות', 'נרות', 'יין לקידוש', 'פלטה', 'פרחים לשולחן', 'שעון שבת'].forEach(function (text, i) {
      sh.appendRow(row_({ id: 'shabbat-' + (i + 1), text: text, list: 'shabbat', pinned: false, order: i, status: 'open', repeat: 'none', createdAt: t }));
    });
  }
  if (!PropertiesService.getScriptProperties().getProperty('KEY')) {
    Logger.log('שימו לב: עוד לא הגדרתם KEY בהגדרות הפרויקט (Script Properties).');
  }
  Logger.log('מוכן. בגיליון יש ' + (sh.getLastRow() - 1) + ' שורות.');
}

function doGet(e) {
  return json_(handle_({ key: e.parameter.key, action: 'list' }));
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad-json' }); }
  return json_(handle_(req));
}

function handle_(req) {
  const key = PropertiesService.getScriptProperties().getProperty('KEY');
  if (key && req.key !== key) return { ok: false, error: 'key' };

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const items = read_(sh);
    refresh_(sh, items);

    if (req.action === 'add' && req.item && req.item.id) {
      if (!items.some(function (x) { return x.id === String(req.item.id); })) {
        const it = clean_(req.item);
        sh.appendRow(row_(it));
      }
    } else if (req.action === 'update' && req.id) {
      const it = find_(items, req.id);
      if (it) {
        const f = req.fields || {};
        EDITABLE.forEach(function (k) { if (k in f) it[k] = f[k]; });
        if (f.status === 'done' && it.repeat !== 'none') it.nextDue = nextDue_(it.repeat, it.repeatDay, it.doneAt || today_());
        write_(sh, clean_(it), it._row);
      }
    } else if (req.action === 'delete' && req.id) {
      const it = find_(items, req.id);
      if (it) sh.deleteRow(it._row);
    } else if (req.action === 'reorder' && Array.isArray(req.ids)) {
      const col = HEAD.indexOf('order') + 1;
      req.ids.forEach(function (id, i) {
        const it = find_(items, id);
        if (it && Number(it.order) !== i) sh.getRange(it._row, col).setValue(String(i));
      });
    }

    return { ok: true, items: read_(sh).map(function (x) { delete x._row; return x; }) };
  } finally {
    lock.releaseLock();
  }
}

/** משימות חוזרות שהגיע זמנן חוזרות לרשימה; "לפני שבת" מתאפסת בכל יום ראשון. */
function refresh_(sh, items) {
  const t = today_();
  const sun = lastSunday_(t);
  items.forEach(function (it) {
    if (it.status !== 'done') return;
    const shabbatReset = it.list === 'shabbat' && it.doneAt < sun;
    const due = it.repeat !== 'none' && it.nextDue && it.nextDue <= t;
    if (shabbatReset || due) {
      it.status = 'open'; it.doneAt = ''; it.nextDue = '';
      write_(sh, it, it._row);
    }
  });
}

function nextDue_(repeat, day, from) {
  const d = new Date(from + 'T12:00:00Z');
  day = Number(day);
  if (repeat === 'weekly') {
    do { d.setUTCDate(d.getUTCDate() + 1); } while (d.getUTCDay() !== day);
    return iso_(d);
  }
  if (repeat === 'monthly') {
    const dayIn = function (y, m) { return Math.min(day, new Date(Date.UTC(y, m + 1, 0)).getUTCDate()); };
    let y = d.getUTCFullYear(), m = d.getUTCMonth();
    if (d.getUTCDate() < dayIn(y, m)) return iso_(new Date(Date.UTC(y, m, dayIn(y, m), 12)));
    m += 1; if (m > 11) { m = 0; y += 1; }
    return iso_(new Date(Date.UTC(y, m, dayIn(y, m), 12)));
  }
  return '';
}

/* ---------- עזרים ---------- */

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
  }
  // הכול נשמר כטקסט, כדי שגוגל שיטס לא יהפוך תאריכים ומספרים למשהו אחר
  sh.getRange(1, 1, sh.getMaxRows(), HEAD.length).setNumberFormat('@');
  return sh;
}

function read_(sh) {
  const last = sh.getLastRow();
  if (last < 2) return [];
  const vals = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
  const out = [];
  vals.forEach(function (r, i) {
    if (r[0] === '' || r[0] === null) return;
    const o = { _row: i + 2 };
    HEAD.forEach(function (h, j) {
      const v = r[j];
      o[h] = v instanceof Date ? Utilities.formatDate(v, TZ, 'yyyy-MM-dd') : String(v);
    });
    o.pinned = o.pinned === 'true' || o.pinned === 'TRUE';
    o.order = Number(o.order) || 0;
    if (o.repeat !== 'weekly' && o.repeat !== 'monthly') o.repeat = 'none';
    out.push(o);
  });
  return out;
}

function clean_(it) {
  return {
    id: String(it.id),
    text: String(it.text || '').slice(0, 300),
    list: LISTS.indexOf(it.list) >= 0 ? it.list : 'now',
    pinned: it.pinned === true || it.pinned === 'true',
    order: Number(it.order) || 0,
    status: it.status === 'done' ? 'done' : 'open',
    doneAt: String(it.doneAt || ''),
    repeat: it.repeat === 'weekly' || it.repeat === 'monthly' ? it.repeat : 'none',
    repeatDay: it.repeatDay == null ? '' : String(it.repeatDay),
    nextDue: String(it.nextDue || ''),
    createdAt: String(it.createdAt || today_())
  };
}

function row_(it) {
  return HEAD.map(function (h) { return h === 'pinned' ? String(!!it.pinned) : it[h] == null ? '' : String(it[h]); });
}

function write_(sh, it, rowNum) {
  sh.getRange(rowNum, 1, 1, HEAD.length).setValues([row_(it)]);
}

function find_(items, id) {
  id = String(id);
  for (let i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
  return null;
}

function today_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
function iso_(d) { return d.toISOString().slice(0, 10); }
function lastSunday_(t) {
  const d = new Date(t + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return iso_(d);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
