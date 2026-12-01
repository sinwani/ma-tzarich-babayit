'use strict';

(function () {
  const C = Object.assign({ supabaseUrl: '', supabaseKey: '', subtitle: '', photo: '' }, window.APP_CONFIG || {});
  const REMOTE = !!(C.supabaseUrl && C.supabaseKey && window.supabase);
  const LISTS = { now: 'מיידי ושוטף', projects: 'פרויקטים לבית', dreams: 'חלומות', shabbat: 'לפני שבת' };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const K_LOCAL = 'mtb-local-v2';   // מצב ניסיון: כל הנתונים
  const K_CACHE = 'mtb-cache-v2';   // מצב מחובר: עותק אחרון, כדי שהמסך ייפתח מיד
  const K_QUEUE = 'mtb-queue-v2';   // שינויים שעוד לא הגיעו למאגר
  const HISTORY_PAGE = 20;

  const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#faf5ea" stroke-width="1.8" aria-hidden="true"><path d="M2 6.5l2.6 2.5L10 3"/></svg>';
  const GRIP = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 5h10M3 8h10M3 11h10"/></svg>';

  let db = null;          // החיבור ל-Supabase
  let items = [];         // המטלות
  let history = [];       // מה שבוצע, לפי תאריך
  let target = 'now';
  let showAllHistory = false;
  let editingId = null;
  let deleteArmed = false;
  let lastError = false;
  let started = false;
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

  /* ---------- צורת הנתונים: באפליקציה ובמאגר ---------- */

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
    return { id: String(h.id), itemId: h.itemId || '', text: String(h.text || ''), list: h.list, doneOn: h.doneOn || '', createdAt: h.createdAt || '' };
  }

  const itemToRow = (it) => ({
    id: it.id, text: it.text, list: it.list, pinned: it.pinned, sort: it.sort, status: it.status,
    done_on: it.doneOn || null, repeat: it.repeat,
    repeat_day: it.repeatDay === '' ? null : Number(it.repeatDay),
    next_due: it.nextDue || null
  });
  const rowToItem = (r) => normItem({
    id: r.id, text: r.text, list: r.list, pinned: r.pinned, sort: r.sort, status: r.status,
    doneOn: r.done_on, repeat: r.repeat, repeatDay: r.repeat_day, nextDue: r.next_due
  });
  const histToRow = (h) => ({ id: h.id, item_id: h.itemId || null, text: h.text, list: h.list, done_on: h.doneOn, created_at: h.createdAt });
  const rowToHist = (r) => normHist({ id: r.id, itemId: r.item_id, text: r.text, list: r.list, doneOn: r.done_on, createdAt: r.created_at });

  /* ---------- שמירה ---------- */

  // כל שינוי הוא אחת מארבע פעולות, וכולן בטוחות לשליחה חוזרת
  const opItem = (it) => ({ t: 'item', row: itemToRow(it) });
  const opDelItem = (id) => ({ t: 'delItem', id });
  const opHist = (h) => ({ t: 'hist', row: histToRow(h) });
  const opDelHist = (id) => ({ t: 'delHist', id });

  const queue = REMOTE ? read(K_QUEUE, []) : [];
  let flushing = false;

  function commit(ops) {
    if (!REMOTE) { write(K_LOCAL, { items, history }); return; }
    queue.push.apply(queue, ops);
    write(K_QUEUE, queue);
    write(K_CACHE, { items, history });
    flush();
  }

  async function exec(op) {
    let res;
    if (op.t === 'item') res = await db.from('items').upsert(op.row);
    else if (op.t === 'delItem') res = await db.from('items').delete().eq('id', op.id);
    else if (op.t === 'hist') res = await db.from('history').upsert(op.row);
    else if (op.t === 'delHist') res = await db.from('history').delete().eq('id', op.id);
    if (res && res.error) throw res.error;
  }

  async function flush() {
    if (flushing || !db) return;
    flushing = true;
    while (queue.length) {
      status();
      try {
        await exec(queue[0]);
        queue.shift();
        write(K_QUEUE, queue);
        lastError = false;
      } catch (e) {
        console.warn('שמירה נכשלה', e);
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

  async function fetchAll() {
    const [a, b] = await Promise.all([
      db.from('items').select('*'),
      db.from('history').select('*').order('done_on', { ascending: false }).order('created_at', { ascending: false }).limit(1000)
    ]);
    if (a.error) throw a.error;
    if (b.error) throw b.error;
    return { items: a.data.map(rowToItem), history: b.data.map(rowToHist) };
  }

  const sig = (st) => JSON.stringify([
    st.items.map(normItem).sort((x, y) => (x.id < y.id ? -1 : 1)),
    st.history.map((h) => h.id).sort()
  ]);

  function receive(st) {
    if (queue.length || busy.size) return;
    write(K_CACHE, st);
    if (sig(st) !== sig({ items, history })) {
      items = st.items;
      history = st.history;
      render();
    }
    reopenDue();
  }

  async function pull() {
    if (!REMOTE || !db || queue.length || busy.size || document.hidden) return;
    try { receive(await fetchAll()); lastError = false; }
    catch (e) { console.warn('טעינה נכשלה', e); lastError = true; }
    status();
  }

  let pullTimer = null;
  const schedulePull = () => { clearTimeout(pullTimer); pullTimer = setTimeout(pull, 400); };

  function status() {
    const el = $('#sync');
    let t = '';
    if (lastError) t = 'אין חיבור כרגע. השינויים יישמרו כשיחזור';
    else if (queue.length) t = 'שומר…';
    else if (!REMOTE) t = 'מצב ניסיון: הרשימה נשמרת רק במכשיר הזה';
    el.textContent = t;
    el.classList.toggle('err', lastError);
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
    $('#shabbat-count').textContent = !all.length ? '' : left === 0 ? 'הכול מוכן' : 'נשארו ' + left;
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

  const findItem = (id) => items.find((x) => x.id === id);

  function topSort(list) {
    const s = items.filter((i) => i.list === list).map((i) => i.sort);
    return s.length ? Math.min.apply(null, s) - 1 : 0;
  }
  function bottomSort(list) {
    const s = items.filter((i) => i.list === list).map((i) => i.sort);
    return s.length ? Math.max.apply(null, s) + 1 : 0;
  }

  function complete(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      busy.delete(id);
      const it = findItem(id);
      if (!it) return render();
      const t = today();
      it.status = 'done';
      it.doneOn = t;
      it.nextDue = it.repeat !== 'none' ? nextDue(it.repeat, it.repeatDay, t) : '';
      const h = normHist({ id: uid(), itemId: it.id, text: it.text, list: it.list, doneOn: t, createdAt: new Date().toISOString() });
      history.unshift(h);
      flash(it.id);
      flash(h.id);
      commit([opItem(it), opHist(h)]);
      render();
    }, 1100);
  }

  // החזרה מההיסטוריה: השורה נמחקת מההיסטוריה והמטלה חוזרת לרשימה
  function restoreHistory(li) {
    const hid = li.dataset.id;
    if (busy.has(hid)) return;
    busy.add(hid);
    li.classList.add('leaving');
    setTimeout(() => {
      busy.delete(hid);
      const h = history.find((x) => x.id === hid);
      if (!h) return render();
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
      render();
    }, 420);
  }

  function restoreDream(li) {
    const id = li.dataset.id;
    if (busy.has(id)) return;
    busy.add(id);
    li.classList.add('leaving');
    setTimeout(() => {
      busy.delete(id);
      const it = findItem(id);
      if (!it) return render();
      const ops = [];
      const h = history.find((x) => x.itemId === id && x.doneOn === it.doneOn);
      if (h) { history = history.filter((x) => x !== h); ops.push(opDelHist(h.id)); }
      it.status = 'open'; it.doneOn = '';
      ops.push(opItem(it));
      flash(id);
      commit(ops);
      render();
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

  /* ---------- גרירה לשינוי סדר ---------- */

  let drag = null;

  function dragStart(e, grip) {
    const row = grip.closest('.row');
    const rows = Array.from(row.parentElement.querySelectorAll('.row'));
    drag = { row, rows, rects: rows.map((r) => r.getBoundingClientRect()), startY: e.clientY, from: rows.indexOf(row), to: rows.indexOf(row) };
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
    const ops = [];
    ids.forEach((id, i) => {
      const it = findItem(id);
      if (it && it.sort !== i) { it.sort = i; ops.push(opItem(it)); }
    });
    commit(ops);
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

    // כשחוזרים לאפליקציה: לשלוח מה שחיכה, לטעון שינויים ולבדוק מה צריך לחזור היום
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return;
      reopenDue();
      flush();
      pull();
    });
    window.addEventListener('online', flush);
    setInterval(pull, 60000);
  }

  /* ---------- כניסה לחשבון הבית ---------- */

  function showLogin() {
    $('#login').hidden = false;
    $('#l-email').focus();
  }

  function bindLogin() {
    $('#login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = $('#login-err');
      err.textContent = '';
      const btn = $('.login-btn');
      btn.disabled = true;
      const { error } = await db.auth.signInWithPassword({ email: $('#l-email').value.trim(), password: $('#l-pass').value });
      btn.disabled = false;
      if (error) { err.textContent = 'המייל או הסיסמה לא נכונים'; return; }
      $('#login').hidden = true;
      startRemote();
    });
    $('#logout').addEventListener('click', async () => {
      await db.auth.signOut();
      try { [K_CACHE, K_QUEUE].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* */ }
      location.reload();
    });
  }

  async function startRemote() {
    if (started) return;
    started = true;
    $('#foot').hidden = false;
    const cache = read(K_CACHE, null);
    if (cache) {
      items = (cache.items || []).map(normItem);
      history = (cache.history || []).map(normHist);
      render();
    }
    status();
    db.channel('house')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'items' }, schedulePull)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'history' }, schedulePull)
      .subscribe();
    await flush();
    await pull();
    reopenDue();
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
      { id: 'h2', text: 'לשמן את ציר השער', list: 'projects', status: 'done', doneOn: ago(3) },
      { id: 's1', text: 'חלות', list: 'shabbat', sort: 0 },
      { id: 's2', text: 'נרות', list: 'shabbat', sort: 1 },
      { id: 's3', text: 'יין לקידוש', list: 'shabbat', sort: 2 },
      { id: 's4', text: 'פלטה', list: 'shabbat', sort: 3 },
      { id: 's5', text: 'פרחים לשולחן', list: 'shabbat', sort: 4 },
      { id: 's6', text: 'שעון שבת', list: 'shabbat', sort: 5 }
    ].map(normItem);
    const hist = its.filter((i) => i.status === 'done').map((i) => normHist({
      id: 'hist-' + i.id, itemId: i.id, text: i.text, list: i.list, doneOn: i.doneOn, createdAt: i.doneOn + 'T12:00:00Z'
    }));
    return { items: its, history: hist };
  }

  /* ---------- התחלה ---------- */

  async function init() {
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

    if (!REMOTE) {
      const st = read(K_LOCAL, null) || sample();
      items = (st.items || []).map(normItem);
      history = (st.history || []).map(normHist);
      write(K_LOCAL, { items, history });
      render();
      reopenDue();
      status();
      return;
    }

    db = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true }
    });
    bindLogin();
    const { data } = await db.auth.getSession();
    if (data && data.session) startRemote(); else showLogin();
  }

  init();
})();
