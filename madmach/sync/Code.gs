// Apps Script לסנכרון ההתקדמות של אתר מבוא למדמ"ח.
// שומר את כל ההתקדמות כטקסט JSON בתא A1 של הגיליון, ומחזיר אותו כשהאתר מבקש.
function doGet() {
  const v = SpreadsheetApp.getActiveSheet().getRange('A1').getValue() || '{}';
  return ContentService.createTextOutput(v).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const incoming = JSON.parse(e.postData.contents);
    const current = JSON.parse(sheet.getRange('A1').getValue() || '{"ex":{},"code":{}}');
    // מיזוג: לכל תרגיל נשמר הרישום העדכני יותר
    current.ex = current.ex || {}; current.code = Object.assign(current.code || {}, incoming.code || {});
    Object.keys(incoming.ex || {}).forEach(function (id) {
      const r = incoming.ex[id];
      if (!current.ex[id] || (r.t || 0) > (current.ex[id].t || 0)) current.ex[id] = r;
    });
    current.updated = Date.now();
    sheet.getRange('A1').setValue(JSON.stringify(current));
    sheet.getRange('B1').setValue(new Date());
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
