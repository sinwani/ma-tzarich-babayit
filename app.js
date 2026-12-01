'use strict';

(function () {
  const C = Object.assign({ scriptUrl: '', key: '', subtitle: '', photo: '' }, window.APP_CONFIG || {});
  const REMOTE = !!C.scriptUrl;
  const LISTS = { now: 'מיידי ושוטף', projects: 'פרויקטים לבית', dreams: 'חלומות', shabbat: 'לפני שבת' };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const K_LOCAL = 'mtb-items-v1';   // מצב ניסיון: כל הנתונים
  const K_CACHE = 'mtb-cache-v1';   // מצב מחובר: עותק אחרון, כדי שהמסך ייפתח מיד
  const K_QUEUE = 'mtb-queue-v1';   // שינויים שעוד לא הגיעו לגיליון
  const HISTORY_PAGE = 20;

  const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#faf5ea" stroke-width="1.8" aria-hidden="true"><path d="M2 6.5l2.6 2.5L10 3"/></svg>';
  const GRIP = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 5h10M3 8h10M3 11h10"/></svg>';

  let items = [];
  let target = 'now';
  let showAllHistory = false;
  let editingId = null;
  let deleteArmed = false;
  let lastError = false;
  const fresh = new Set();  // פריטים שזה עתה הגיעו למקומם (לאנימציה)
  const busy = new Set();   // פריטים באמצע אנימציה

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => ymd(new Date());
  const dm = (s) => { if (!s) return ''; const d = parse(s); return d.getDate() + '.' + (d.getMonth() + 1); };
  const monthYear = (s) => { if (!s) return ''; const d = parse(s); return MONTHS[d.getMonth()] + ' ' + d.getFullYear(); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* אין אחסון — ממשיכים בלי */ } };

  /* ---------- תאריכים של משימות חוזרות ---------- */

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

  function norm(it) {
    return {
      id: String(it.id),
      text: String(it.text || ''),
      list: LISTS[it.list] ? it.list : 'now',
      pinned: it.pinned === true || it.pinned === 'true' || it.pinned === 'TRUE',
      order: Number(it.order) || 0,
      status: it.status === 'done' ? 'done' : 'open',
      doneAt: String(it.doneAt || ''),
      repeat: it.repeat === 'weekly' || it.repeat === 'monthly' ? it.repeat : 'none',
      repeatDay: it.repeatDay == null ? '' : String(it.repeatDay),
      nextDue: String(it.nextDue || ''),
      createdAt: String(it.createdAt || '')
    };
  }

  // מחזיר לרשימה משימות חוזרות שהגיע זמנן, ומאפס את "לפני שבת" ביום ראשון
  function refresh(all) {
    const t = today(), sun = lastSunday(t);
    all.forEach((it) => {
      if (it.status !== 'done') return;
      const shabbatReset = it.list === 'shabbat' && it.doneAt < sun;
      const due = it.repeat !== 'none' && it.nextDue && it.nextDue <= t;
      if (shabbatReset || due) { it.status = 'open'; it.doneAt = ''; it.nextDue = ''; }
    });
  }

  function applyOp(all, action, p) {
    if (action === 'add') {
      if (!all.some((x) => x.id === p.item.id)) all.push(norm(p.item));
    } else if (action === 'update') {
      const it = all.find((x) => x.id === p.id);
      if (!it) return;
      Object.assign(it, p.fields);
      if (p.fields.status === 'done' && it.repeat !== 'none') it.nextDue = nextDue(it.repeat, it.repeatDay, it.doneAt || today());
      Object.assign(it, norm(it));
    } else if (action === 'delete') {
      const i = all.findIndex((x) => x.id === p.id);
      if (i >= 0) all.splice(i, 1);
    } else if (action === 'reorder') {
      p.ids.forEach((id, i) => { const it = all.find((x) => x.id === id); if (it) it.order = i; });
    }
  }

  /* ---------- שמירה: גוגל שיטס או מצב ניסיון ---------- */

  async function call(action, p) {
    if (!REMOTE) {
      const all = read(K_LOCAL, null);
      const list = all ? all.map(norm) : sample();
      refresh(list);
      if (action !== 'list') applyOp(list, action, p);
      write(K_LOCAL, list);
      return list.map((x) => Object.assign({}, x));
    }
    const res = await fetch(C.scriptUrl, {
      method: 'POST',
      // text/plain כדי שהדפדפן לא ישלח בקשת בדיקה מקדימה שגוגל לא עונה עליה
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ key: C.key, action }, p || {}))
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'שגיאה');
    return data.items.map(norm);
  }

  const queue = REMOTE ? read(K_QUEUE, []) : [];
  let flushing = false;

  function send(action, p) {
    applyOp(items, action, p);      // קודם מעדכנים את המסך
    queue.push({ action, p });      // ואז שולחים ברקע
    if (REMOTE) { write(K_QUEUE, queue); write(K_CACHE, items); }
    flush();
  }

  async function flush() {
    if (flushing) return;
    flushing = true;
    while (queue.length) {
      status();
      try {
        const srv = await call(queue[0].action, queue[0].p);
        queue.shift();
        if (REMOTE) write(K_QUEUE, queue);
        lastError = false;
        if (!queue.length) receive(srv);
      } catch (e) {
        lastError = true;
        status();
        flushing = false;
        setTimeout(flush, 8000);
        return;
      }
    }
    flushing = false;
    status();
  }

  const sig = (arr) => JSON.stringify(arr.map(norm).sort((a, b) => (a.id < b.id ? -1 : 1)));

  function receive(srv) {
    if (queue.length || busy.size) return;
    if (REMOTE) write(K_CACHE, srv);
    if (sig(srv) !== sig(items)) { items = srv; render(); }
  }

  async function pull() {
    if (queue.length || busy.size || document.hidden) return;
    try { const srv = await call('list'); lastError = false; receive(srv); }
    catch (e) { lastError = true; }
    status();
  }

  function status() {
    const el = $('#sync');
    let t = '';
    if (lastError) t = 'אין חיבור כרגע. השינויים יישמרו כשיחזור';
    else if (queue.length) t = 'שומר…';
    else if (!REMOTE) t = 'מצב ניסיון: הרשימה נשמרת רק במכשיר הזה';
    el.textContent = t;
    el.classList.toggle('err', lastError);
  }

  /* ---------- ציור המסך ---------- */

  const openIn = (l) => items.filter((i) => i.list === l && i.status === 'open')
    .sort((a, b) => (b.pinned - a.pinned) || (a.order - b.order));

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
    const rows = items.filter((i) => i.list === 'shabbat').sort((a, b) => a.order - b.order);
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
    $('#shabbat-count').textContent = !all.length ? '' : left === 0 ? 'הכול מוכן' : 'נשארו ' + left;
  }

  function renderWon() {
    const rows = items.filter((i) => i.list === 'dreams' && i.status === 'done').sort((a, b) => b.doneAt.localeCompare(a.doneAt));
    $('#won-box').hidden = !rows.length;
    $('#list-won').innerHTML = rows.map((it) =>
      '<li class="won' + (fresh.has(it.id) ? ' fresh' : '') + '" data-id="' + esc(it.id) + '">' +
      '<span>' + esc(it.text) + '</span><span class="lead"></span><span class="wd">' + monthYear(it.doneAt) + '</span>' +
      '<button type="button" class="back" aria-label="להחזיר לחלומות: ' + esc(it.text) + '">להחזיר</button></li>'
    ).join('');
  }

  function renderHistory() {
    const rows = items.filter((i) => i.status === 'done' && (i.list === 'now' || i.list === 'projects'))
      .sort((a, b) => b.doneAt.localeCompare(a.doneAt));
    const shown = showAllHistory ? rows : rows.slice(0, HISTORY_PAGE);
    $('#list-history').innerHTML = shown.length ? shown.map((it) =>
      '<li class="hist' + (fresh.has(it.id) ? ' fresh' : '') + '" data-id="' + esc(it.id) + '">' +
      '<span class="date">' + dm(it.doneAt) + '</span>' +
      '<span class="htxt">' + esc(it.text) + '</span>' +
      (it.repeat !== 'none' && it.nextDue ? '<span class="ret">חוזרת ב־' + dm(it.nextDue) + '</span>' : '') +
      '<button type="button" class="back" aria-label="להחזיר לרשימה: ' + esc(it.text) + '">להחזיר</button></li>'
    ).join('') : '<li class="empty">עוד לא סימנו כלום</li>';
    const more = $('#more');
    more.hidden = rows.length <= HISTORY_PAGE;
    more.textContent = showAllHistory ? 'להציג פחות' : 'להציג הכול (' + rows.length + ')';
  }

  function render() {
    renderList('now', 'אין כרגע כלום. איזה כיף');
    renderList('projects', 'אין פרויקטים פתוחים');
    renderList('dreams', 'מה עוד היינו רוצים?');
    renderShabbat();
    renderWon();
    renderHistory();
  }

  function flash(id) {
    fresh.add(id);
    setTimeout(() => fresh.delete(id), 1600);
  }

  /* ---------- פעולות ---------- */

  function complete(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      busy.delete(id);
      flash(id);
      send('update', { id, fields: { status: 'done', doneAt: today() } });
      render();
    }, 1100);
  }

  function restore(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      busy.delete(id);
      flash(id);
      send('update', { id, fields: { status: 'open', doneAt: '', nextDue: '' } });
      render();
    }, 420);
  }

  function toggleShabbat(btn) {
    const id = btn.closest('li').dataset.id;
    const it = items.find((x) => x.id === id);
    if (!it) return;
    const done = it.status !== 'done';
    btn.classList.toggle('on', done);
    btn.classList.toggle('just', done);
    btn.setAttribute('aria-pressed', String(done));
    send('update', { id, fields: done ? { status: 'done', doneAt: today() } : { status: 'open', doneAt: '' } });
    shabbatCount();
  }

  function topOrder(list) {
    const orders = items.filter((i) => i.list === list).map((i) => i.order);
    return orders.length ? Math.min.apply(null, orders) - 1 : 0;
  }
  function bottomOrder(list) {
    const orders = items.filter((i) => i.list === list).map((i) => i.order);
    return orders.length ? Math.max.apply(null, orders) + 1 : 0;
  }

  function add(text) {
    const it = norm({
      id: uid(), text, list: target,
      order: target === 'shabbat' ? bottomOrder(target) : topOrder(target),
      status: 'open', createdAt: today()
    });
    flash(it.id);
    send('add', { item: it });
    render();
  }

  /* ---------- גרירה לשינוי סדר ---------- */

  let drag = null;

  function dragStart(e, grip) {
    const row = grip.closest('.row');
    const ul = row.parentElement;
    const rows = Array.from(ul.querySelectorAll('.row'));
    drag = {
      row, ul, rows,
      rects: rows.map((r) => r.getBoundingClientRect()),
      startY: e.clientY,
      from: rows.indexOf(row),
      to: rows.indexOf(row)
    };
    try { grip.setPointerCapture(e.pointerId); } catch (err) { /* לא נתמך */ }
    row.classList.add('dragging');
  }

  function dragMove(e) {
    const d = drag;
    const dy = e.clientY - d.startY;
    d.row.style.transform = 'translateY(' + dy + 'px)';
    const r0 = d.rects[d.from];
    const center = r0.top + r0.height / 2 + dy;
    const mid = (i) => d.rects[i].top + d.rects[i].height / 2;
    let to = d.from;
    for (let i = d.from + 1; i < d.rows.length; i++) if (center > mid(i)) to = i;
    for (let i = d.from - 1; i >= 0; i--) if (center < mid(i)) to = i;
    d.to = to;
    d.rows.forEach((r, i) => {
      if (r === d.row) return;
      let shift = 0;
      if (i > d.from && i <= to) shift = -r0.height;
      else if (i < d.from && i >= to) shift = r0.height;
      r.style.transform = shift ? 'translateY(' + shift + 'px)' : '';
    });
  }

  function dragEnd() {
    const d = drag;
    drag = null;
    if (d.to === d.from) {
      d.row.classList.remove('dragging');
      d.rows.forEach((r) => { r.style.transform = ''; });
      return;
    }
    const ids = d.rows.map((r) => r.dataset.id);
    const [moved] = ids.splice(d.from, 1);
    ids.splice(d.to, 0, moved);
    send('reorder', { ids });
    render();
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
    const it = items.find((x) => x.id === id);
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
    const it = items.find((x) => x.id === editingId);
    if (!it) return closeEdit();
    const text = $('#e-text').value.trim();
    if (!text) { $('#e-text').focus(); return; }
    const list = getRadio('e-list') || it.list;
    let repeat = list === 'shabbat' ? 'none' : getRadio('e-rep') || 'none';
    const fields = {
      text, list,
      pinned: $('#e-pin').checked,
      repeat,
      repeatDay: repeat === 'weekly' ? $('#e-wday').value : repeat === 'monthly' ? $('#e-mday').value : ''
    };
    if (list !== it.list) fields.order = list === 'shabbat' ? bottomOrder(list) : topOrder(list);
    if (repeat === 'none') fields.nextDue = '';
    const id = it.id;
    closeEdit();
    if (list !== it.list) flash(id);
    send('update', { id, fields });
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
    send('delete', { id });
    render();
  }

  /* ---------- חיבור האירועים ---------- */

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
      if (!chip) return;
      target = chip.dataset.list;
      document.querySelectorAll('.chip').forEach((c) => {
        const sel = c === chip;
        c.classList.toggle('sel', sel);
        c.setAttribute('aria-pressed', String(sel));
      });
      $('#new-text').placeholder = target === 'dreams' ? 'על מה אנחנו חולמים?' : target === 'shabbat' ? 'מה עוד צריך לשבת?' : 'מה צריך?';
    });

    let suppressClick = false;

    document.addEventListener('click', (e) => {
      if (suppressClick) { suppressClick = false; e.preventDefault(); return; }
      const t = e.target;
      let el;
      if ((el = t.closest('.row .chk'))) return complete(el.closest('.row'));
      if ((el = t.closest('.row .item'))) return openEdit(el.closest('.row').dataset.id);
      if ((el = t.closest('.hist .back, .won .back'))) return restore(el.closest('li'));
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

    // שומרים על הרשימה מעודכנת כששנינו עובדים עליה
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { flush(); pull(); } });
    window.addEventListener('online', flush);
    setInterval(pull, 25000);
  }

  /* ---------- נתוני דוגמה למצב ניסיון ---------- */

  function sample() {
    const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    return [
      { id: 'n1', text: 'נורה למרפסת', list: 'now', pinned: true, order: 0 },
      { id: 'n2', text: 'חלב, לחם, ביצים', list: 'now', order: 1 },
      { id: 'n3', text: 'להוציא פחים', list: 'now', order: 2, repeat: 'weekly', repeatDay: '2' },
      { id: 'n4', text: 'לשלם ועד בית', list: 'now', order: 3, repeat: 'monthly', repeatDay: '10' },
      { id: 'p1', text: 'לצבוע את מעקה הברזל', list: 'projects', order: 0 },
      { id: 'p2', text: 'מדפי אורן בחדר העבודה', list: 'projects', order: 1 },
      { id: 'p3', text: 'לתקן את הרובה בין אבני החצר', list: 'projects', order: 2 },
      { id: 'd1', text: 'פרגולה מעץ בחצר האחורית', list: 'dreams', order: 0 },
      { id: 'd2', text: 'עץ לימון גדול בעציץ', list: 'dreams', order: 1 },
      { id: 'w1', text: 'שולחן אוכל מעץ מלא', list: 'dreams', status: 'done', doneAt: ago(100) },
      { id: 'h1', text: 'גז לבלון', list: 'now', status: 'done', doneAt: ago(1) },
      { id: 'h2', text: 'לשמן את ציר השער', list: 'projects', status: 'done', doneAt: ago(3) },
      { id: 's1', text: 'חלות', list: 'shabbat', order: 0 },
      { id: 's2', text: 'נרות', list: 'shabbat', order: 1 },
      { id: 's3', text: 'יין לקידוש', list: 'shabbat', order: 2 },
      { id: 's4', text: 'פלטה', list: 'shabbat', order: 3 },
      { id: 's5', text: 'פרחים לשולחן', list: 'shabbat', order: 4 },
      { id: 's6', text: 'שעון שבת', list: 'shabbat', order: 5 }
    ].map((x) => norm(Object.assign({ status: 'open', createdAt: ago(7) }, x)));
  }

  /* ---------- התחלה ---------- */

  function init() {
    const sub = $('#subtitle');
    if (C.subtitle) sub.textContent = C.subtitle; else $('#byline').hidden = true;

    if (C.photo) {
      const img = $('#photo-img');
      img.onload = () => { $('#photo').hidden = false; };
      img.src = C.photo;
    }

    const mday = $('#e-mday');
    for (let i = 1; i <= 31; i++) mday.insertAdjacentHTML('beforeend', '<option value="' + i + '">' + i + '</option>');

    bind();

    if (REMOTE) {
      items = read(K_CACHE, []).map(norm);
      queue.forEach((q) => applyOp(items, q.action, q.p));
      render();
      status();
      if (queue.length) flush(); else pull();
    } else {
      call('list').then((list) => { items = list; render(); status(); });
    }
  }

  init();
})();
