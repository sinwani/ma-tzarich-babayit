'use strict';

(function () {
  const C = Object.assign({ store: '', photo: '' }, window.APP_CONFIG || {});
  const K_STORE = 'mtb-store-v1';     // כתובת מקום הנתונים, אם נפתח מהטלפון הזה
  const STORE = C.store || (function () { try { return JSON.parse(localStorage.getItem(K_STORE) || '""'); } catch (e) { return ''; } })();
  const REMOTE = !!STORE;
  const SETUP = !REMOTE && /[?&]setup=1\b/.test(location.search);
  const LISTS = { now: 'מיידי ושוטף', projects: 'פרויקטים לבית', dreams: 'חלומות ליום אחד', shabbat: 'לפני שבת' };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const K_LOCAL = 'mtb-local-v2';     // מצב ניסיון: כל הנתונים
  const K_CACHE = 'mtb-cache-v3';     // מצב מחובר: עותק בטלפון, כדי שהמסך ייפתח מיד ויעבוד גם בלי אינטרנט
  const K_MIGRATED = 'mtb-migrated-v1';
  const HISTORY_PAGE = 20;
  const SHABBAT_DEFAULTS = ['חלות', 'נרות', 'יין לקידוש', 'פלטה', 'פרחים לשולחן', 'שעון שבת'];
  // אפשר לראות את "לפני שבת" גם באמצע השבוע, עם ?shabbat=1 בסוף הכתובת
  const FORCE_SHABBAT = /[?&]shabbat=1\b/.test(location.search);

  const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#ffffff" stroke-width="1.8" aria-hidden="true"><path d="M2 6.5l2.6 2.5L10 3"/></svg>';
  const GRIP = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 5h10M3 8h10M3 11h10"/></svg>';

  let items = [];         // המטלות
  let history = [];       // מה שבוצע, לפי תאריך
  let target = 'now';
  let showAllHistory = false;
  let editingId = null;
  let deleteArmed = false;
  let lastError = false;
  const fresh = new Set();  // שורות שזה עתה הגיעו למקומן (לאנימציה)
  const busy = new Set();   // שורות באמצע אנימציה

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => ymd(new Date());
  const dm = (s) => { if (!s) return ''; const d = parse(s); return d.getDate() + '.' + (d.getMonth() + 1); };
  const monthYear = (s) => { if (!s) return ''; const d = parse(s); return MONTHS[d.getMonth()] + ' ' + d.getFullYear(); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* אין אחסון, ממשיכים בלי */ } };

  /* ---------- ימים ותאריכים ---------- */

  const isShabbatTime = () => FORCE_SHABBAT || [5, 6].includes(new Date().getDay());

  function applyShabbatVisibility() {
    const on = isShabbatTime();
    document.body.classList.toggle('is-shabbat', on);
    if (!on && target === 'shabbat') selectTarget('now');
  }

  // המועד הבא אחרי `from` שבו המשימה צריכה לחזור
  function nextDue(repeat, day, from) {
    const d = parse(from);
    day = Number(day);
    if (repeat === 'weekly') {
      do { d.setDate(d.getDate() + 1); } while (d.getDay() !== day);
      return ymd(d);
    }
    if (repeat === 'monthly') {
      const dayIn = (y, m) => Math.min(day, new Date(y, m + 1, 0).getDate());
      let y = d.getFullYear(), m = d.getMonth();
      if (d.getDate() < dayIn(y, m)) return ymd(new Date(y, m, dayIn(y, m)));
      m += 1; if (m > 11) { m = 0; y += 1; }
      return ymd(new Date(y, m, dayIn(y, m)));
    }
    return '';
  }

  function lastSunday(t) { const d = parse(t); d.setDate(d.getDate() - d.getDay()); return ymd(d); }

  /* ---------- צורת הנתונים ---------- */

  function normItem(it) {
    return {
      id: String(it.id),
      text: String(it.text || ''),
      list: LISTS[it.list] ? it.list : 'now',
      pinned: !!it.pinned,
      sort: Number(it.sort) || 0,
      status: it.status === 'done' ? 'done' : 'open',
      doneOn: it.doneOn || '',
      repeat: it.repeat === 'weekly' || it.repeat === 'monthly' ? it.repeat : 'none',
      repeatDay: it.repeatDay === '' || it.repeatDay == null ? '' : String(it.repeatDay),
      nextDue: it.nextDue || '',
      updatedAt: Number(it.updatedAt) || 0
    };
  }
  function normHist(h) {
    return {
      id: String(h.id), itemId: h.itemId || '', text: String(h.text || ''), list: h.list || 'now',
      doneOn: h.doneOn || '', createdAt: h.createdAt || '', updatedAt: Number(h.updatedAt) || 0
    };
  }
  function normDoc(d) {
    d = d || {};
    return {
      items: (d.items || []).map(normItem),
      history: (d.history || []).map(normHist),
      tombstones: Object.assign({}, d.tombstones || {}),
      seeded: !!d.seeded   // כבר הוכנסה רשימת "לפני שבת" הבסיסית
    };
  }
  const byId = (x, y) => (x.id < y.id ? -1 : 1);
  const canon = (d) => JSON.stringify([
    d.items.slice().sort(byId), d.history.slice().sort(byId),
    Object.keys(d.tombstones).sort().map((k) => [k, d.tombstones[k]]),
    !!d.seeded
  ]);

  /* ---------- שמירה ---------- */

  // כל שינוי הוא אחת מארבע פעולות
  const opItem = (it) => ({ col: 'items', id: it.id });
  const opDelItem = (id) => ({ col: 'items', id, del: true });
  const opHist = (h) => ({ col: 'history', id: h.id });
  const opDelHist = (id) => ({ col: 'history', id, del: true });

  let tombstones = {};  // מה נמחק ומתי, כדי שמחיקה לא "תחזור" מהטלפון השני
  let dirty = false;    // יש שינוי שעוד לא נשמר במאגר
  let syncing = false;
  let again = false;
  let syncTimer = null;
  let pendingDoc = null;

  let seeded = false;
  const localDoc = () => ({ items, history, tombstones, seeded });
  function saveLocal() { write(REMOTE ? K_CACHE : K_LOCAL, localDoc()); }

  function commit(ops) {
    if (!ops.length) return;
    const now = Date.now();
    ops.forEach((op) => {
      if (op.del) { tombstones[op.id] = now; return; }
      const o = (op.col === 'items' ? items : history).find((x) => x.id === op.id);
      if (o) o.updatedAt = now;
    });
    saveLocal();
    if (REMOTE) { dirty = true; status(); scheduleSync(600); }
  }

  // מיזוג של שני עותקים: לכל שורה נשאר העדכון האחרון, ומחיקה גוברת על מה שנכתב לפניה
  function merge(a, b) {
    a = normDoc(a);
    b = normDoc(b);
    const tomb = Object.assign({}, a.tombstones);
    Object.keys(b.tombstones).forEach((id) => { tomb[id] = Math.max(tomb[id] || 0, b.tombstones[id]); });
    const old = Date.now() - 90 * 864e5;
    Object.keys(tomb).forEach((id) => { if (tomb[id] < old) delete tomb[id]; });
    const pick = (x, y) => {
      const m = new Map();
      x.concat(y).forEach((o) => { const cur = m.get(o.id); if (!cur || o.updatedAt > cur.updatedAt) m.set(o.id, o); });
      return Array.from(m.values()).filter((o) => !(tomb[o.id] >= o.updatedAt));
    };
    return { items: pick(a.items, b.items), history: pick(a.history, b.history), tombstones: tomb, seeded: a.seeded || b.seeded };
  }

  const seedShabbat = () => SHABBAT_DEFAULTS.map((text, i) => normItem({ id: 'shabbat-' + (i + 1), text, list: 'shabbat', sort: i, updatedAt: 1 }));

  function scheduleSync(ms) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(sync, ms);
  }

  // סנכרון: קוראים את המאגר, ממזגים עם מה שבטלפון, ושומרים בחזרה אם משהו השתנה
  async function sync() {
    if (!REMOTE) return;
    if (syncing) { again = true; return; }
    syncing = true;
    try {
      const res = await fetch(STORE, { headers: { Accept: 'application/json' }, cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const remoteDoc = normDoc(await res.json());
      const merged = merge(remoteDoc, localDoc());
      if (!merged.seeded) { merged.items = merged.items.concat(seedShabbat()); merged.seeded = true; }
      if (canon(merged) !== canon(remoteDoc)) {
        const put = await fetch(STORE, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(merged)
        });
        if (!put.ok) throw new Error('HTTP ' + put.status);
      }
      dirty = false;
      lastError = false;
      applyDoc(merged);
    } catch (e) {
      console.warn('סנכרון נכשל', e);
      lastError = true;
      scheduleSync(10000);
    } finally {
      syncing = false;
      status();
      if (again) { again = false; scheduleSync(50); }
    }
  }

  // מה שמגיע מהמאגר (גם שינויים מהטלפון השני) נכנס למסך, אבל לא באמצע אנימציה
  function applyDoc(doc) {
    if (busy.size) { pendingDoc = doc; return; }
    pendingDoc = null;
    const final = merge(doc, localDoc());
    if (canon(final) !== canon(doc)) { dirty = true; scheduleSync(300); }
    const changed = canon(final) !== canon(normDoc(localDoc()));
    items = final.items;
    history = final.history;
    tombstones = final.tombstones;
    seeded = final.seeded;
    saveLocal();
    if (changed) render();
    reopenDue();
  }

  function status() {
    const el = $('#sync');
    let t = '';
    if (!REMOTE) t = 'מצב ניסיון: הרשימה נשמרת רק במכשיר הזה';
    else if (!navigator.onLine) t = 'אין חיבור כרגע. השינויים יישמרו כשיחזור';
    else if (lastError) t = 'לא הצלחתי לשמור. מנסה שוב…';
    else if (dirty) t = 'שומר…';
    el.textContent = t;
    el.classList.toggle('err', REMOTE && (lastError || !navigator.onLine));
  }

  // משימות חוזרות שהגיע זמנן חוזרות לרשימה; "לפני שבת" מתאפסת ביום ראשון
  function reopenDue() {
    const t = today(), sun = lastSunday(t);
    const ops = [];
    items.forEach((it) => {
      if (it.status !== 'done') return;
      const shabbatReset = it.list === 'shabbat' && it.doneOn < sun;
      const due = it.repeat !== 'none' && it.nextDue && it.nextDue <= t;
      if (shabbatReset || due) {
        it.status = 'open'; it.doneOn = ''; it.nextDue = '';
        ops.push(opItem(it));
      }
    });
    if (ops.length) { commit(ops); render(); }
  }

  /* ---------- ציור המסך ---------- */

  const openIn = (l) => items.filter((i) => i.list === l && i.status === 'open')
    .sort((a, b) => (b.pinned - a.pinned) || (a.sort - b.sort));

  function repeatLabel(it) {
    if (it.repeat === 'weekly') return 'כל ' + DAYS[Number(it.repeatDay)];
    if (it.repeat === 'monthly') return 'ב־' + it.repeatDay + ' בחודש';
    return '';
  }

  function rowHtml(it) {
    const note = repeatLabel(it);
    return '<li class="row' + (fresh.has(it.id) ? ' fresh' : '') + '" data-id="' + esc(it.id) + '">' +
      '<button type="button" class="chk" aria-label="' + (it.list === 'dreams' ? 'סימון כהוגשם: ' : 'סימון כבוצע: ') + esc(it.text) + '"><span class="box">' + CHECK + '</span></button>' +
      '<button type="button" class="item"><span class="txt">' + esc(it.text) + '<span class="strike"></span></span>' +
      (note ? '<span class="lead"></span><span class="note">' + esc(note) + '</span>' : '') + '</button>' +
      (it.pinned ? '<span class="pin">נעוץ</span>' : '') +
      '<button type="button" class="grip" aria-label="גרירה לשינוי הסדר">' + GRIP + '</button>' +
      '</li>';
  }

  function renderList(key, emptyText) {
    const rows = openIn(key);
    $('#list-' + key).innerHTML = rows.length ? rows.map(rowHtml).join('') : '<li class="empty">' + emptyText + '</li>';
  }

  function renderShabbat() {
    const rows = items.filter((i) => i.list === 'shabbat').sort((a, b) => a.sort - b.sort);
    $('#list-shabbat').innerHTML = rows.map((it) => {
      const on = it.status === 'done';
      return '<li data-id="' + esc(it.id) + '"' + (fresh.has(it.id) ? ' class="fresh"' : '') + '>' +
        '<button type="button" class="sh' + (on ? ' on' : '') + '" aria-pressed="' + on + '">' +
        '<span class="box">' + CHECK + '</span><span class="txt">' + esc(it.text) + '<span class="strike"></span></span></button></li>';
    }).join('');
    shabbatCount();
  }

  function shabbatCount() {
    const all = items.filter((i) => i.list === 'shabbat');
    const left = all.filter((i) => i.status !== 'done').length;
    $('#shabbat-count').textContent = !all.length ? '' : left === 0 ? 'הכול מוכן. שבת שלום' : 'נשארו ' + left;
  }

  function renderWon() {
    const rows = items.filter((i) => i.list === 'dreams' && i.status === 'done').sort((a, b) => b.doneOn.localeCompare(a.doneOn));
    $('#won-box').hidden = !rows.length;
    $('#list-won').innerHTML = rows.map((it) =>
      '<li class="won' + (fresh.has(it.id) ? ' fresh' : '') + '" data-id="' + esc(it.id) + '">' +
      '<span>' + esc(it.text) + '</span><span class="lead"></span><span class="wd">' + monthYear(it.doneOn) + '</span>' +
      '<button type="button" class="back" aria-label="להחזיר לחלומות: ' + esc(it.text) + '">להחזיר</button></li>'
    ).join('');
  }

  function renderHistory() {
    const rows = history.filter((h) => h.list !== 'dreams')
      .sort((a, b) => b.doneOn.localeCompare(a.doneOn) || String(b.createdAt).localeCompare(String(a.createdAt)));
    const shown = showAllHistory ? rows : rows.slice(0, HISTORY_PAGE);
    $('#list-history').innerHTML = shown.length ? shown.map((h) => {
      const it = items.find((x) => x.id === h.itemId);
      const ret = it && it.status === 'done' && it.repeat !== 'none' && it.nextDue && it.doneOn === h.doneOn
        ? '<span class="ret">חוזרת ב־' + dm(it.nextDue) + '</span>' : '';
      return '<li class="hist' + (fresh.has(h.id) ? ' fresh' : '') + '" data-id="' + esc(h.id) + '">' +
        '<span class="date">' + dm(h.doneOn) + '</span>' +
        '<span class="htxt">' + esc(h.text) + '</span>' + ret +
        '<button type="button" class="back" aria-label="להחזיר לרשימה: ' + esc(h.text) + '">להחזיר</button></li>';
    }).join('') : '<li class="empty">עוד לא סימנו כלום</li>';
    const more = $('#more');
    more.hidden = rows.length <= HISTORY_PAGE;
    more.textContent = showAllHistory ? 'להציג פחות' : 'להציג הכול (' + rows.length + ')';
  }

  function render() {
    renderList('now', 'אין כרגע כלום. איזה כיף');
    renderList('projects', 'אין פרויקטים פתוחים');
    renderList('dreams', 'על מה עוד אנחנו חולמים?');
    renderShabbat();
    renderWon();
    renderHistory();
  }

  function flash(id) {
    fresh.add(id);
    setTimeout(() => fresh.delete(id), 1600);
  }

  /* ---------- פעולות ---------- */

  const findItem = (id) => items.find((x) => x.id === id);

  function topSort(list) {
    const s = items.filter((i) => i.list === list).map((i) => i.sort);
    return s.length ? Math.min.apply(null, s) - 1 : 0;
  }
  function bottomSort(list) {
    const s = items.filter((i) => i.list === list).map((i) => i.sort);
    return s.length ? Math.max.apply(null, s) + 1 : 0;
  }

  // סיום אנימציה: מעדכנים, ואז בודקים אם הגיע משהו מהטלפון השני בינתיים
  function settle(key) {
    busy.delete(key);
    if (pendingDoc && !busy.size) setTimeout(() => { if (pendingDoc) applyDoc(pendingDoc); }, 0);
  }

  function complete(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      const it = findItem(id);
      if (it) {
        const t = today();
        it.status = 'done';
        it.doneOn = t;
        it.nextDue = it.repeat !== 'none' ? nextDue(it.repeat, it.repeatDay, t) : '';
        const h = normHist({ id: uid(), itemId: it.id, text: it.text, list: it.list, doneOn: t, createdAt: new Date().toISOString() });
        history.unshift(h);
        flash(it.id);
        flash(h.id);
        commit([opItem(it), opHist(h)]);
      }
      render();
      settle(id);
    }, 1100);
  }

  // החזרה מההיסטוריה: השורה נמחקת מההיסטוריה והמטלה חוזרת לרשימה
  function restoreHistory(li) {
    const hid = li.dataset.id;
    if (busy.has(hid)) return;
    busy.add(hid);
    li.classList.add('leaving');
    setTimeout(() => {
      const h = history.find((x) => x.id === hid);
      if (h) {
        history = history.filter((x) => x.id !== hid);
        let it = findItem(h.itemId);
        if (it) {
          it.status = 'open'; it.doneOn = ''; it.nextDue = '';
        } else {
          it = normItem({ id: h.itemId || uid(), text: h.text, list: h.list, sort: topSort(h.list) });
          items.push(it);
        }
        flash(it.id);
        commit([opDelHist(hid), opItem(it)]);
      }
      render();
      settle(hid);
    }, 420);
  }

  function restoreDream(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      const it = findItem(id);
      if (it) {
        const ops = [];
        const h = history.find((x) => x.itemId === id && x.doneOn === it.doneOn);
        if (h) { history = history.filter((x) => x !== h); ops.push(opDelHist(h.id)); }
        it.status = 'open'; it.doneOn = '';
        ops.push(opItem(it));
        flash(id);
        commit(ops);
      }
      render();
      settle(id);
    }, 420);
  }

  function toggleShabbat(btn) {
    const it = findItem(btn.closest('li').dataset.id);
    if (!it) return;
    const done = it.status !== 'done';
    it.status = done ? 'done' : 'open';
    it.doneOn = done ? today() : '';
    btn.classList.toggle('on', done);
    btn.classList.toggle('just', done);
    btn.setAttribute('aria-pressed', String(done));
    commit([opItem(it)]);
    shabbatCount();
  }

  function add(text) {
    const it = normItem({ id: uid(), text, list: target, sort: target === 'shabbat' ? bottomSort(target) : topSort(target) });
    items.push(it);
    flash(it.id);
    commit([opItem(it)]);
    render();
  }

  /* ---------- גרירה: לשנות סדר, או להעביר לרשימה אחרת ---------- */

  let drag = null;
  const EDGE = 90; // כמה קרוב לקצה המסך כדי שיתחיל לגלול לבד

  function dragStart(e, grip) {
    const row = grip.closest('.row');
    const ul = row.parentElement;
    const rows = Array.from(ul.querySelectorAll('.row'));
    const sy = window.scrollY;
    drag = {
      row, ul, rows,
      // המיקומים נשמרים ביחס לעמוד, כדי שגלילה בזמן הגרירה לא תבלבל
      tops: rows.map((r) => { const b = r.getBoundingClientRect(); return { top: b.top + sy, h: b.height }; }),
      startPageY: e.clientY + sy,
      x: e.clientX, y: e.clientY,
      from: rows.indexOf(row), to: rows.indexOf(row),
      target: null, targetIndex: 0, mark: null, raf: 0
    };
    busy.add('drag');
    try { grip.setPointerCapture(e.pointerId); } catch (err) { /* לא נתמך */ }
    row.classList.add('dragging');
    row.style.pointerEvents = 'none';
    drag.raf = requestAnimationFrame(autoScroll);
  }

  // כשהאצבע ליד הקצה העליון או התחתון, המסך גולל לבד
  function autoScroll() {
    if (!drag) return;
    const vh = window.innerHeight;
    let v = 0;
    if (drag.y < EDGE) v = -Math.ceil((EDGE - drag.y) / 6);
    else if (drag.y > vh - EDGE) v = Math.ceil((drag.y - (vh - EDGE)) / 6);
    if (v) { window.scrollBy(0, v); dragUpdate(); }
    drag.raf = requestAnimationFrame(autoScroll);
  }

  function dragMove(e) {
    drag.x = e.clientX;
    drag.y = e.clientY;
    dragUpdate();
  }

  function clearMark(d) {
    if (d.mark) { d.mark.classList.remove('drop-before', 'drop-after'); d.mark = null; }
  }

  function dragUpdate() {
    const d = drag;
    const dy = d.y + window.scrollY - d.startPageY;
    d.row.style.transform = 'translateY(' + dy + 'px)';

    // מעל איזו רשימה האצבע עכשיו?
    const under = document.elementFromPoint(d.x, d.y);
    const card = under && under.closest('.card');
    const ul = card && card.querySelector('.rows');
    document.querySelectorAll('.card.drop-target').forEach((c) => { if (c !== card) c.classList.remove('drop-target'); });
    clearMark(d);

    if (ul && ul !== d.ul) {
      // רשימה אחרת: המקורית חוזרת למקומה, ובחדשה מסמנים איפה המטלה תנחת
      d.rows.forEach((r) => { if (r !== d.row) r.style.transform = ''; });
      d.target = ul;
      d.to = d.from;
      card.classList.add('drop-target');
      const rows = Array.from(ul.querySelectorAll('.row'));
      let idx = rows.length;
      for (let i = 0; i < rows.length; i++) {
        const b = rows[i].getBoundingClientRect();
        if (d.y < b.top + b.height / 2) { idx = i; break; }
      }
      d.targetIndex = idx;
      if (rows.length) {
        d.mark = idx < rows.length ? rows[idx] : rows[rows.length - 1];
        d.mark.classList.add(idx < rows.length ? 'drop-before' : 'drop-after');
      }
      return;
    }

    // אותה רשימה: השורות האחרות זזות כדי לפנות מקום
    d.target = null;
    const r0 = d.tops[d.from];
    const center = r0.top + r0.h / 2 + dy;
    const mid = (i) => d.tops[i].top + d.tops[i].h / 2;
    let to = d.from;
    for (let i = d.from + 1; i < d.rows.length; i++) if (center > mid(i)) to = i;
    for (let i = d.from - 1; i >= 0; i--) if (center < mid(i)) to = i;
    d.to = to;
    d.rows.forEach((r, i) => {
      if (r === d.row) return;
      let shift = 0;
      if (i > d.from && i <= to) shift = -r0.h;
      else if (i < d.from && i >= to) shift = r0.h;
      r.style.transform = shift ? 'translateY(' + shift + 'px)' : '';
    });
  }

  function dragEnd() {
    const d = drag;
    drag = null;
    cancelAnimationFrame(d.raf);
    clearMark(d);
    document.querySelectorAll('.card.drop-target').forEach((c) => c.classList.remove('drop-target'));
    d.row.style.pointerEvents = '';

    // הועברה לרשימה אחרת
    if (d.target) {
      const it = findItem(d.row.dataset.id);
      const list = d.target.id.replace('list-', '');
      if (it && LISTS[list]) {
        const ids = Array.from(d.target.querySelectorAll('.row')).map((r) => r.dataset.id);
        ids.splice(d.targetIndex, 0, it.id);
        it.list = list;
        const ops = [];
        ids.forEach((id, i) => {
          const x = findItem(id);
          if (x && (x.sort !== i || x === it)) { x.sort = i; ops.push(opItem(x)); }
        });
        flash(it.id);
        commit(ops);
      }
      render();
      settle('drag');
      return;
    }

    if (d.to === d.from) {
      d.row.classList.remove('dragging');
      d.rows.forEach((r) => { r.style.transform = ''; });
      settle('drag');
      return;
    }
    const ids = d.rows.map((r) => r.dataset.id);
    const [moved] = ids.splice(d.from, 1);
    ids.splice(d.to, 0, moved);
    const ops = [];
    ids.forEach((id, i) => {
      const it = findItem(id);
      if (it && it.sort !== i) { it.sort = i; ops.push(opItem(it)); }
    });
    commit(ops);
    render();
    settle('drag');
  }

  /* ---------- חלון עריכה ---------- */

  const sheet = $('#sheet');

  function setRadio(name, value) {
    document.querySelectorAll('input[name="' + name + '"]').forEach((r) => { r.checked = r.value === value; });
  }
  function getRadio(name) {
    const r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  }
  function syncRepeat() {
    const rep = getRadio('e-rep');
    $('#e-weekly').hidden = rep !== 'weekly';
    $('#e-monthly').hidden = rep !== 'monthly';
  }
  function syncListDependent() {
    $('#e-rep-box').hidden = getRadio('e-list') === 'shabbat';
  }

  function openEdit(id) {
    const it = findItem(id);
    if (!it) return;
    editingId = id;
    deleteArmed = false;
    $('#e-delete').textContent = 'מחיקה';
    $('#e-text').value = it.text;
    setRadio('e-list', it.list);
    $('#e-pin').checked = it.pinned;
    setRadio('e-rep', it.repeat);
    $('#e-wday').value = it.repeat === 'weekly' ? it.repeatDay : String(new Date().getDay());
    $('#e-mday').value = it.repeat === 'monthly' ? it.repeatDay : String(new Date().getDate());
    syncRepeat();
    syncListDependent();
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
  }

  function closeEdit() {
    editingId = null;
    if (sheet.close) sheet.close(); else sheet.removeAttribute('open');
  }

  function saveEdit() {
    const it = findItem(editingId);
    if (!it) return closeEdit();
    const text = $('#e-text').value.trim();
    if (!text) { $('#e-text').focus(); return; }
    const list = getRadio('e-list') || it.list;
    const repeat = list === 'shabbat' ? 'none' : getRadio('e-rep') || 'none';
    if (list !== it.list) {
      it.sort = list === 'shabbat' ? bottomSort(list) : topSort(list);
      flash(it.id);
    }
    it.text = text;
    it.list = list;
    it.pinned = $('#e-pin').checked;
    it.repeat = repeat;
    it.repeatDay = repeat === 'weekly' ? $('#e-wday').value : repeat === 'monthly' ? $('#e-mday').value : '';
    if (repeat === 'none') it.nextDue = '';
    closeEdit();
    commit([opItem(it)]);
    render();
  }

  function deleteEdit() {
    if (!deleteArmed) {
      deleteArmed = true;
      $('#e-delete').textContent = 'בטוח? עוד לחיצה';
      return;
    }
    const id = editingId;
    closeEdit();
    items = items.filter((x) => x.id !== id);
    commit([opDelItem(id)]);
    render();
  }

  /* ---------- חיבור האירועים ---------- */

  function selectTarget(list) {
    target = list;
    document.querySelectorAll('.chip').forEach((c) => {
      const sel = c.dataset.list === list;
      c.classList.toggle('sel', sel);
      c.setAttribute('aria-pressed', String(sel));
    });
    $('#new-text').placeholder = list === 'dreams' ? 'על מה אנחנו חולמים?' : list === 'shabbat' ? 'מה עוד צריך לשבת?' : 'מה צריך?';
  }

  function bind() {
    $('#adder').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#new-text');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      input.value = '';
      add(text);
      input.focus();
    });

    $('#chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) selectTarget(chip.dataset.list);
    });

    let suppressClick = false;

    document.addEventListener('click', (e) => {
      if (suppressClick) { suppressClick = false; e.preventDefault(); return; }
      const t = e.target;
      let el;
      if ((el = t.closest('.row .chk'))) return complete(el.closest('.row'));
      if ((el = t.closest('.row .item'))) return openEdit(el.closest('.row').dataset.id);
      if ((el = t.closest('.hist .back'))) return restoreHistory(el.closest('li'));
      if ((el = t.closest('.won .back'))) return restoreDream(el.closest('li'));
      if ((el = t.closest('.sh'))) return toggleShabbat(el);
      if (t.closest('#more')) { showAllHistory = !showAllHistory; renderHistory(); }
    });

    // לחיצה ארוכה על פריט ב"לפני שבת" פותחת עריכה
    let pressTimer = null;
    document.addEventListener('pointerdown', (e) => {
      const grip = e.target.closest('.grip');
      if (grip) { e.preventDefault(); dragStart(e, grip); return; }
      const sh = e.target.closest('.sh');
      if (sh) {
        pressTimer = setTimeout(() => {
          pressTimer = null;
          suppressClick = true;
          openEdit(sh.closest('li').dataset.id);
        }, 550);
      }
    });
    document.addEventListener('pointermove', (e) => { if (drag) dragMove(e); });
    const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
    document.addEventListener('pointerup', () => { cancelPress(); if (drag) dragEnd(); });
    document.addEventListener('pointercancel', () => { cancelPress(); if (drag) dragEnd(); });
    document.addEventListener('contextmenu', (e) => { if (e.target.closest('.sh, .grip')) e.preventDefault(); });

    // חלון העריכה
    $('#e-save').addEventListener('click', saveEdit);
    $('#e-cancel').addEventListener('click', closeEdit);
    $('#e-delete').addEventListener('click', deleteEdit);
    $('#sheet-form').addEventListener('submit', (e) => { e.preventDefault(); saveEdit(); });
    document.querySelectorAll('input[name="e-rep"]').forEach((r) => r.addEventListener('change', syncRepeat));
    document.querySelectorAll('input[name="e-list"]').forEach((r) => r.addEventListener('change', syncListDependent));
    sheet.addEventListener('click', (e) => { if (e.target === sheet) closeEdit(); });

    // כשחוזרים לאפליקציה, או כשעובר יום: לבדוק מה צריך לחזור ואם הגיע יום שישי
    const recheck = () => { applyShabbatVisibility(); reopenDue(); status(); sync(); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) recheck(); });
    window.addEventListener('online', () => { status(); sync(); });
    window.addEventListener('offline', status);
    setInterval(recheck, 60000);
  }

  /* ---------- חיבור למאגר הנתונים ---------- */

  function startRemote() {
    const doc = normDoc(read(K_CACHE, null));
    // מעבר ממצב ניסיון: מה שהכנסתם באמת עובר למאגר, בלי רשימות הדוגמה
    const trial = read(K_LOCAL, null);
    if (trial && !read(K_MIGRATED, false)) {
      const s = sample();
      const sampleIds = new Set(s.items.map((i) => i.id).concat(s.history.map((h) => h.id)));
      const t = normDoc(trial);
      const now = Date.now();
      t.items.filter((i) => !sampleIds.has(i.id)).forEach((i) => { i.updatedAt = now; doc.items.push(i); });
      t.history.filter((h) => !sampleIds.has(h.id) && !sampleIds.has(h.itemId)).forEach((h) => { h.updatedAt = now; doc.history.push(h); });
      write(K_MIGRATED, true);
      dirty = true;
    }
    items = doc.items;
    history = doc.history;
    tombstones = doc.tombstones;
    seeded = doc.seeded;
    render();
    status();
    sync();
    setInterval(() => { if (!document.hidden) sync(); }, 15000);
  }

  /* ---------- פתיחת מקום משותף לנתונים (פעם אחת, מהטלפון) ---------- */

  async function createStore() {
    const out = $('#setup-out');
    const btn = $('#setup-btn');
    btn.disabled = true;
    out.textContent = 'פותח…';
    try {
      const res = await fetch('https://jsonblob.com/api/jsonBlob', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ items: [], history: [], tombstones: {}, seeded: false })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      let id = res.headers.get('X-jsonblob-id') || res.headers.get('X-jsonblob');
      const loc = res.headers.get('Location');
      if (!id && loc) id = loc.split('/').pop();
      if (!id) throw new Error('השירות לא החזיר כתובת');
      const url = 'https://jsonblob.com/api/jsonBlob/' + id;
      write(K_STORE, url);
      out.innerHTML = 'נפתח. זו הכתובת, תעתיק ותשלח אותה לקלוד:<br><code dir="ltr">' + esc(url) + '</code>';
      try { await navigator.clipboard.writeText(url); out.insertAdjacentHTML('beforeend', '<br>(הכתובת כבר הועתקה)'); } catch (e) { /* בלי העתקה אוטומטית */ }
      btn.removeEventListener('click', createStore);
      btn.textContent = 'להמשיך לאפליקציה';
      btn.disabled = false;
      btn.addEventListener('click', () => { location.href = location.pathname; });
    } catch (e) {
      out.textContent = 'לא הצליח: ' + e.message + '. אפשר לצלם את זה ולשלוח לקלוד.';
      btn.disabled = false;
    }
  }

  /* ---------- נתוני דוגמה למצב ניסיון ---------- */

  function sample() {
    const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const its = [
      { id: 'n1', text: 'נורה למרפסת', list: 'now', pinned: true, sort: 0 },
      { id: 'n2', text: 'חלב, לחם, ביצים', list: 'now', sort: 1 },
      { id: 'n3', text: 'להוציא פחים', list: 'now', sort: 2, repeat: 'weekly', repeatDay: '2' },
      { id: 'n4', text: 'לשלם ועד בית', list: 'now', sort: 3, repeat: 'monthly', repeatDay: '10' },
      { id: 'p1', text: 'לצבוע את מעקה הברזל', list: 'projects', sort: 0 },
      { id: 'p2', text: 'מדפי אורן בחדר העבודה', list: 'projects', sort: 1 },
      { id: 'p3', text: 'לתקן את הרובה בין אבני החצר', list: 'projects', sort: 2 },
      { id: 'd1', text: 'פרגולה מעץ בחצר האחורית', list: 'dreams', sort: 0 },
      { id: 'd2', text: 'עץ לימון גדול בעציץ', list: 'dreams', sort: 1 },
      { id: 'w1', text: 'שולחן אוכל מעץ מלא', list: 'dreams', status: 'done', doneOn: ago(100) },
      { id: 'h1', text: 'גז לבלון', list: 'now', status: 'done', doneOn: ago(1) },
      { id: 'h2', text: 'לשמן את ציר השער', list: 'projects', status: 'done', doneOn: ago(3) }
    ].concat(SHABBAT_DEFAULTS.map((text, i) => ({ id: 'shabbat-' + (i + 1), text, list: 'shabbat', sort: i }))).map(normItem);
    const hist = its.filter((i) => i.status === 'done').map((i) => normHist({
      id: 'hist-' + i.id, itemId: i.id, text: i.text, list: i.list, doneOn: i.doneOn, createdAt: i.doneOn + 'T12:00:00Z'
    }));
    return { items: its, history: hist };
  }

  /* ---------- התחלה ---------- */

  function init() {
    if (C.photo) {
      const img = new Image();
      img.onload = () => { $('#hero-photo').style.backgroundImage = 'url("' + C.photo + '")'; };
      img.src = C.photo;
    }

    const mday = $('#e-mday');
    for (let i = 1; i <= 31; i++) mday.insertAdjacentHTML('beforeend', '<option value="' + i + '">' + i + '</option>');

    applyShabbatVisibility();
    bind();

    if (SETUP) {
      $('#setup').hidden = false;
      $('#setup-btn').addEventListener('click', createStore);
    }
    if (REMOTE) { startRemote(); return; }

    const st = read(K_LOCAL, null) || sample();
    items = (st.items || []).map(normItem);
    history = (st.history || []).map(normHist);
    tombstones = Object.assign({}, st.tombstones || {});
    saveLocal();
    render();
    reopenDue();
    status();
  }

  init();
})();
