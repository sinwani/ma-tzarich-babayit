'use strict';

(function () {
  const C = Object.assign({ firebase: null, photo: '' }, window.APP_CONFIG || {});
  const REMOTE = !!(C.firebase && C.firebase.projectId && window.firebase);
  const LISTS = { now: 'מיידי', projects: 'לבית', dreams: 'חלומות שנגשים יום אחד', shabbat: 'לפני שבת' };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const K_LOCAL = 'mtb-local-v2';   // מצב ניסיון: כל הנתונים
  const HISTORY_PAGE = 20;
  const SHABBAT_DEFAULTS = ['חלות', 'נרות', 'יין לקידוש', 'פלטה', 'פרחים לשולחן', 'שעון שבת'];
  // אפשר לראות את "לפני שבת" גם באמצע השבוע, עם ?shabbat=1 בסוף הכתובת
  const FORCE_SHABBAT = /[?&]shabbat=1\b/.test(location.search);

  const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#ffffff" stroke-width="1.8" aria-hidden="true"><path d="M2 6.5l2.6 2.5L10 3"/></svg>';
  const GRIP = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 5h10M3 8h10M3 11h10"/></svg>';

  let fs = null;          // החיבור ל-Firestore
  let items = [];         // המטלות
  let history = [];       // מה שבוצע, לפי תאריך
  let remote = null;      // מה שהגיע אחרון מהמאגר
  let target = 'now';
  let showAllHistory = false;
  let editingId = null;
  let deleteArmed = false;
  let pendingWrites = false;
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
      nextDue: it.nextDue || ''
    };
  }
  function normHist(h) {
    return { id: String(h.id), itemId: h.itemId || '', text: String(h.text || ''), list: h.list || 'now', doneOn: h.doneOn || '', createdAt: h.createdAt || '' };
  }
  const data = (o) => { const c = Object.assign({}, o); delete c.id; return c; };

  /* ---------- שמירה ---------- */

  // כל שינוי הוא אחת מארבע פעולות
  const opItem = (it) => ({ col: 'items', id: it.id, set: data(it) });
  const opDelItem = (id) => ({ col: 'items', id, del: true });
  const opHist = (h) => ({ col: 'history', id: h.id, set: data(h) });
  const opDelHist = (id) => ({ col: 'history', id, del: true });

  function commit(ops) {
    if (!ops.length) return;
    if (!REMOTE) { write(K_LOCAL, { items, history }); return; }
    // Firestore שומר קודם בטלפון ושולח כשיש חיבור, לבד
    const batch = fs.batch();
    ops.forEach((op) => {
      const ref = fs.collection(op.col).doc(op.id);
      if (op.del) batch.delete(ref); else batch.set(ref, op.set);
    });
    batch.commit().then(() => { lastError = false; status(); }).catch((e) => {
      console.warn('שמירה נכשלה', e);
      lastError = true;
      status();
    });
  }

  const sig = (its, hs) => JSON.stringify([
    its.map(normItem).sort((x, y) => (x.id < y.id ? -1 : 1)),
    hs.map((h) => h.id).sort()
  ]);

  // מה שמגיע מהמאגר (גם שינויים מהטלפון השני) נכנס למסך, אבל לא באמצע אנימציה
  function applyRemote() {
    if (!remote || !remote.items || !remote.history || busy.size) return;
    if (sig(remote.items, remote.history) !== sig(items, history)) {
      items = remote.items.map(normItem);
      history = remote.history.map(normHist);
      render();
    }
    reopenDue();
  }

  function status() {
    const el = $('#sync');
    let t = '';
    if (!REMOTE) t = 'מצב ניסיון: הרשימה נשמרת רק במכשיר הזה';
    else if (lastError) t = 'השמירה נכשלה. כדאי לבדוק את ההגדרות של Firebase';
    else if (!navigator.onLine) t = 'אין חיבור כרגע. השינויים יישמרו כשיחזור';
    else if (pendingWrites) t = 'שומר…';
    el.textContent = t;
    el.classList.toggle('err', lastError || (REMOTE && !navigator.onLine));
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
    if (!isShabbatTime()) {
      // באמצע השבוע: רק כמה פריטים יש, והרשימה נפתחת בשישי
      $('#shabbat-count').textContent = all.length + ' פריטים';
      return;
    }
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
    setTimeout(applyRemote, 0);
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

  // באמצע השבוע "לפני שבת" מקופלת; פותחים אותה כדי לערוך
  function openShabbat(open) {
    const sec = $('#shabbat');
    sec.classList.toggle('open', open);
    const btn = $('#sh-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'לסגור' : 'עריכה';
  }

  function add(text) {
    if (target === 'shabbat' && !isShabbatTime()) openShabbat(true);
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

    $('#sh-open').addEventListener('click', () => openShabbat(!$('#shabbat').classList.contains('open')));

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
    const recheck = () => { applyShabbatVisibility(); shabbatCount(); reopenDue(); status(); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) recheck(); });
    window.addEventListener('online', status);
    window.addEventListener('offline', status);
    setInterval(recheck, 60000);
  }

  /* ---------- חיבור ל-Firebase ---------- */

  function startRemote() {
    firebase.initializeApp(C.firebase);
    fs = firebase.firestore();
    // שמירה בטלפון: האפליקציה נפתחת מיד ועובדת גם בלי אינטרנט
    fs.enablePersistence({ synchronizeTabs: true }).catch(() => { /* דפדפן בלי תמיכה: ממשיכים בלי */ });
    remote = { items: null, history: null };
    status();

    fs.collection('items').onSnapshot({ includeMetadataChanges: true }, (snap) => {
      remote.items = snap.docs.map((d) => normItem(Object.assign({}, d.data(), { id: d.id })));
      pendingWrites = snap.metadata.hasPendingWrites;
      // פעם ראשונה בכלל, כשהמאגר ריק: מכניסים את רשימת "לפני שבת" הבסיסית
      if (!snap.metadata.fromCache && snap.empty) {
        const batch = fs.batch();
        SHABBAT_DEFAULTS.forEach((text, i) => {
          batch.set(fs.collection('items').doc('shabbat-' + (i + 1)), data(normItem({ id: 'x', text, list: 'shabbat', sort: i })));
        });
        batch.commit().catch((e) => console.warn(e));
      }
      lastError = false;
      status();
      applyRemote();
    }, (e) => { console.warn('קריאה נכשלה', e); lastError = true; status(); });

    fs.collection('history').orderBy('doneOn', 'desc').limit(1000).onSnapshot((snap) => {
      remote.history = snap.docs.map((d) => normHist(Object.assign({}, d.data(), { id: d.id })));
      applyRemote();
    }, (e) => { console.warn('קריאה נכשלה', e); lastError = true; status(); });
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

  /* ---------- התקנה על הטלפון ---------- */

  function setupInstall() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* בלי עבודה אופליין */ });
    const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (installed) return;
    const box = $('#install');
    const btn = $('#install-btn');
    const hint = $('#install-hint');
    const ua = navigator.userAgent;
    const ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let deferred = null;

    // הכפתור תמיד מופיע. אם הדפדפן מאפשר התקנה ישירה, הוא מתקין; אחרת מסביר איך
    box.hidden = false;
    btn.hidden = false;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferred = e;
    });
    btn.addEventListener('click', async () => {
      if (deferred) {
        deferred.prompt();
        const choice = await deferred.userChoice;
        deferred = null;
        if (choice && choice.outcome === 'accepted') box.hidden = true;
        return;
      }
      if (ios) hint.textContent = 'באייפון מתקינים מספארי: לוחצים על כפתור השיתוף (ריבוע עם חץ למעלה) ← "הוספה למסך הבית".';
      else if (/samsungbrowser/i.test(ua)) hint.textContent = 'בדפדפן של סמסונג: לוחצים על התפריט (שלושה קווים למטה) ← "הוספת עמוד אל" ← "מסך הבית".';
      else if (/android/i.test(ua)) hint.textContent = 'בכרום: לוחצים על שלוש הנקודות למעלה ← "התקנת אפליקציה" או "הוספה למסך הבית".';
      else hint.textContent = 'בתפריט של הדפדפן מחפשים "התקנה" או "הוספה למסך הבית".';
    });
    window.addEventListener('appinstalled', () => { box.hidden = true; });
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
    setupInstall();

    if (REMOTE) { startRemote(); return; }

    const st = read(K_LOCAL, null) || sample();
    items = (st.items || []).map(normItem);
    history = (st.history || []).map(normHist);
    write(K_LOCAL, { items, history });
    render();
    reopenDue();
    status();
  }

  init();
})();
