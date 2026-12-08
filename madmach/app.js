/* מבוא למדמ"ח — מנוע אתר הלימוד. בלי שרת ובלי Claude: הכול רץ בדפדפן. */
'use strict';
const C = window.COURSE;
const $ = (s, el = document) => el.querySelector(s);
const STORE_KEY = 'madmach76639.v1';

/* ---------- טקסט: עברית עם קוד מבודד ---------- */
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function fmt(s) {
  if (!s) return '';
  const parts = String(s).split(/```(?:python)?\n?([\s\S]*?)```/g);
  return parts.map((p, i) => i % 2 ? `<pre dir="ltr">${esc(p.replace(/\n$/, ''))}</pre>` :
    (() => { const codes = []; return esc(p).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; })
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\n/g, '<br>').replace(/\u0000(\d+)\u0000/g, (_, i) => `<code dir="ltr">${codes[+i]}</code>`); })()).join('');
}
const pre = code => `<pre dir="ltr">${esc(code)}</pre>`;

/* ---------- מצב והתקדמות ---------- */
function loadState() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
}
let S = Object.assign({ ex: {}, code: {}, settings: {}, updated: 0 }, loadState());
// כתובת הסנכרון של ידידיה: כל מכשיר שפותח את האתר מסתנכרן אוטומטית
const DEFAULT_SYNC = 'https://script.google.com/macros/s/AKfycbyKcamfPzc0rIyGQLRktJ0vjJ3Z_hkILm6NSds50uCBiTBi_1Pv2uYaBz7P60bLs4f6/exec';
S.settings = S.settings || {};
if (!S.settings.syncUrl) S.settings.syncUrl = DEFAULT_SYNC;
function save(sync = true) {
  S.updated = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { }
  updateBadge();
  if (sync) Sync.push();
}
const DAY = 864e5;
function record(id, ok) {
  const r = S.ex[id] || { tries: 0 };
  r.tries++; r.t = Date.now();
  if (ok) {
    if (r.status === 'failed' || r.stage) { // תרגיל ממחברת הטעויות
      r.stage = (r.stage || 0) + 1;
      if (r.stage >= 3) { delete r.stage; delete r.due; r.status = 'done'; }
      else { r.status = 'review'; r.due = Date.now() + (r.stage === 1 ? 1 : 3) * DAY; }
    } else r.status = 'done';
  } else { r.status = 'failed'; r.stage = 0; r.due = Date.now(); }
  S.ex[id] = r; save();
}
const statusOf = id => (S.ex[id] || {}).status;

/* ---------- אינדקס תרגילים ---------- */
const EX = {}; // id -> {ex, chap, step}
C.chapters.forEach(ch => ch.steps.forEach((st, si) => st.exercises.forEach(ex => { EX[ex.id] = { ex, ch, si }; })));
function chapterProgress(ch) {
  let n = 0, d = 0;
  ch.steps.forEach(st => st.exercises.forEach(ex => { n++; const s = statusOf(ex.id); if (s === 'done' || s === 'review') d++; }));
  return { n, d, pct: n ? Math.round(100 * d / n) : 0 };
}
function mistakes(onlyDue) {
  return Object.entries(S.ex).filter(([id, r]) => EX[id] && (r.status === 'failed' || r.status === 'review') && (!onlyDue || (r.due || 0) <= Date.now()))
    .sort((a, b) => (a[1].due || 0) - (b[1].due || 0)).map(([id]) => id);
}
function updateBadge() { const n = mistakes(true).length; $('#mistakeCount').textContent = n || ''; }

/* ---------- פייתון בדפדפן (Pyodide בתוך Worker, כדי שלולאה אינסופית לא תתקע את הדף) ---------- */
const PY = (() => {
  const URL_ = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const harness = String.raw`
import sys, io, ast, json, builtins, traceback
def _forbidden(src, names):
    if not names: return []
    used = set()
    tree = ast.parse(src)
    special = {'for': (ast.For, ast.comprehension), 'while': (ast.While,), '*': (ast.Mult,), '**': (ast.Pow,), 'import': (ast.Import, ast.ImportFrom)}
    for n in ast.walk(tree):
        for k, types in special.items():
            if k in names and isinstance(n, types): used.add(k)
        if isinstance(n, ast.Name): used.add(n.id)
        elif isinstance(n, ast.Attribute): used.add(n.attr)
        elif isinstance(n, (ast.Import, ast.ImportFrom)):
            for a in n.names: used.add(a.name.split('.')[0])
            if isinstance(n, ast.ImportFrom) and n.module: used.add(n.module.split('.')[0])
    return sorted(used & set(names))
def _exec(src, stdin_lines, ns):
    lines = list(stdin_lines or [])
    out = io.StringIO()
    def _inp(prompt=''):
        out.write(str(prompt))
        if not lines: raise EOFError('input() נקראה יותר פעמים ממה שיש קלט בבדיקה')
        v = lines.pop(0); out.write(v + '\n'); return v
    old = sys.stdout; sys.stdout = out
    old_in = builtins.input; builtins.input = _inp
    err = None
    try:
        exec(compile(src, '<הקוד שלך>', 'exec'), ns)
    except BaseException as e:
        err = ''.join(traceback.format_exception_only(type(e), e)).strip()
    finally:
        sys.stdout = old; builtins.input = old_in
    return out.getvalue(), err
def _norm(s):
    return '\n'.join(l.rstrip() for l in str(s).replace('\r','').strip('\n').split('\n')).rstrip()
def run_job(job):
    job = json.loads(job)
    kind = job['kind']; src = job['src']
    if kind == 'run':
        out, err = _exec(src, job.get('stdin'), {'__name__': '__main__'})
        return json.dumps({'out': out, 'err': err})
    try:
        bad = _forbidden(src, job.get('forbidden'))
    except SyntaxError as e:
        return json.dumps({'syntax': f'שגיאת תחביר בשורה {e.lineno}: {e.msg}'})
    results = []
    for t in job['tests']:
        ns = {'__name__': '__test__'}
        if 'call' in t and 'stdout' in t:  # מריצים קריאה ומשווים את מה שהודפס (כמו הבודק של המודל)
            if t.get('pre'): _exec(t['pre'], None, ns)
            out, err = _exec(src, None, ns)
            out2 = ''
            if not err:
                out2, err = _exec(t['call'], t.get('stdin'), ns)
            got = (out2 if not err else out2 + err)
            results.append({'ok': (not err) and _norm(out2) == _norm(t['stdout']), 'call': t['call'] + (('  ⟵ קלט: ' + ' | '.join(t['stdin'])) if t.get('stdin') else ''), 'got': got, 'exp': t['stdout']})
        elif 'call' in t:
            if t.get('pre'): _exec(t['pre'], None, ns)
            out, err = _exec(src, None, ns)
            if err:
                results.append({'ok': False, 'call': t['call'], 'got': err}); continue
            buf = io.StringIO(); old = sys.stdout; sys.stdout = buf
            try:
                got = eval(t['call'], ns); exp = eval(t['expected'], {})
                ok = (got == exp) and (type(got) == type(exp) or not t.get('strict_type'))
                if isinstance(exp, float) and isinstance(got, (int, float)) and not ok:
                    ok = abs(got - exp) < 1e-9
                results.append({'ok': bool(ok), 'call': t['call'], 'got': repr(got), 'exp': t['expected'], 'printed': buf.getvalue()})
            except BaseException as e:
                results.append({'ok': False, 'call': t['call'], 'got': ''.join(traceback.format_exception_only(type(e), e)).strip(), 'exp': t['expected']})
            finally:
                sys.stdout = old
        else:  # בדיקת פלט של תוכנית שלמה
            ns = {'__name__': '__main__'}
            if t.get('pre'): _exec(t['pre'], None, ns)
            out, err = _exec(src, t.get('stdin'), ns)
            got = out + (('\n' + err) if err else '')
            results.append({'ok': (not err) and _norm(out) == _norm(t['stdout']), 'call': 'קלט: ' + ' | '.join(t.get('stdin') or []) if t.get('stdin') else 'הרצה', 'got': got, 'exp': t['stdout']})
    return json.dumps({'forbidden': bad, 'results': results})
`;
  const workerSrc = `
importScripts('${URL_}pyodide.js');
let py = null;
const ready = (async () => { py = await loadPyodide({indexURL: '${URL_}'}); py.runPython(${JSON.stringify(harness)}); postMessage({ready: true}); })();
onmessage = async (e) => { await ready; try { try { await py.loadPackagesFromImports(e.data.src); } catch (_) {} const r = py.globals.get('run_job')(JSON.stringify(e.data)); postMessage({id: e.data.id, res: JSON.parse(r)}); } catch (err) { postMessage({id: e.data.id, res: {err: String(err)}}); } };`;
  let worker = null, readyP = null, seq = 0;
  const pending = {};
  function status(t) { $('#pyStatus').textContent = 'פייתון: ' + t; }
  function start() {
    worker = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' })));
    status('נטען… (בפעם הראשונה זה לוקח כמה שניות)');
    readyP = new Promise((res, rej) => {
      worker.onmessage = e => {
        if (e.data.ready) { status('מוכן ✓'); res(); return; }
        const p = pending[e.data.id]; if (p) { clearTimeout(p.timer); delete pending[e.data.id]; p.res(e.data.res); }
      };
      worker.onerror = e => { status('לא נטען — צריך חיבור לאינטרנט בפעם הראשונה'); rej(e); };
    });
    return readyP;
  }
  async function call(job, ms = 6000) {
    if (!worker) start();
    await readyP;
    const id = ++seq; job.id = id;
    return new Promise(res => {
      const timer = setTimeout(() => { // כנראה לולאה אינסופית: עוצרים ומתחילים מחדש
        delete pending[id]; worker.terminate(); worker = null;
        res({ timeout: true });
      }, ms);
      pending[id] = { res, timer };
      worker.postMessage(job);
    });
  }
  return { call, warm: () => { if (!worker) start(); } };
})();

/* ---------- השוואת תשובות טקסט ---------- */
function normAns(s) { return String(s ?? '').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '').trim(); }
function sameAns(user, ex) {
  const cands = [ex.answer].concat(ex.accept || []);
  const u = normAns(user), u2 = u.replace(/"/g, "'"), u3 = u.replace(/\s+/g, ' ');
  const strip = s => /^(['"])[^'"]*\1$/.test(s) ? s.slice(1, -1) : s;
  return cands.some(a => { const n = normAns(a); return u === n || u2 === n.replace(/"/g, "'") || u3 === n.replace(/\s+/g, ' ') || (strip(n) !== n && u === strip(n)); });
}

/* ---------- רינדור תרגיל ---------- */
let examMode = null; // כשמצב מבחן פעיל: בלי רמזים ובלי תשובות
function exCard(ex, label) {
  const st = statusOf(ex.id);
  const div = document.createElement('div');
  div.className = 'card ex' + (st === 'done' ? ' done' : st === 'failed' ? ' failed' : '');
  div.dataset.id = ex.id;
  const lvl = ['', 'פשוט', 'בסיסי', 'בינוני', 'רמת קוויז/תרגיל', 'רמת מבחן'][ex.level || 1];
  div.innerHTML = `<div class="head"><span class="num">${esc(label)}</span>
    <span>${ex.src ? `<span class="tag src">${esc(ex.src)}</span>` : ''}<span class="lvl">${lvl}</span>${st === 'done' ? ' ✓' : ''}</span></div>
    <div class="q">${fmt(ex.text)}</div>${ex.setup ? `<p class="small muted">הקוד הזה כבר רץ לפני השאלה:</p>${pre(ex.setup)}` : ''}${ex.code ? pre(ex.code) : ''}${ex.stdin && ex.type === 'predict' ? `<p class="small">המשתמש מקליד: ${ex.stdin.map(x => `<code dir="ltr">${esc(x)}</code>`).join(' ואז ')}. בפלט מופיע מה שהוקלד, מיד אחרי ההודעה של <code dir="ltr">input</code>.</p>` : ''}<div class="body"></div><div class="fb"></div>`;
  const body = $('.body', div), fb = $('.fb', div);
  const hintsBox = document.createElement('div');
  let hintN = 0;
  const btns = document.createElement('div'); btns.className = 'btns';
  const addBtn = (t, cls, fn) => { const b = document.createElement('button'); b.textContent = t; if (cls) b.className = cls; b.onclick = fn; btns.appendChild(b); return b; };
  const done = (ok, msg) => {
    if (examMode) { examMode.answers[ex.id] = ok; fb.innerHTML = `<div class="result info">נשמר.</div>`; return; }
    record(ex.id, ok);
    div.classList.toggle('done', ok); div.classList.toggle('failed', !ok);
    fb.innerHTML = `<div class="result ${ok ? 'ok' : 'no'}">${ok ? '✓ נכון.' : '✗ לא נכון.'} ${msg || ''}</div>` + (ok && ex.explain ? `<div class="result info">${fmt(ex.explain)}</div>` : '');
  };

  if (ex.type === 'predict' || ex.type === 'value') {
    body.innerHTML = `<p class="muted small">${ex.type === 'predict' ? 'מה יודפס? כתוב את הפלט בדיוק, שורה אחרי שורה. אם יש שגיאה, מספיק לכתוב את שם השגיאה בשורה שלה.' : 'מה הערך? מחרוזת כותבים עם גרשיים, כמו שפייתון מציגה אותה. אם יש שגיאה, כותבים את שם השגיאה.'}</p>
      ${ex.type === 'predict' ? '<textarea class="code ans" rows="3" dir="ltr"></textarea>' : '<input class="ans" dir="ltr">'}`;
    const inp = $('.ans', body);
    addBtn('בדוק', 'primary', () => done(sameAns(inp.value, ex), ''));
    if (ex.type === 'predict' && !examMode) addBtn('הרץ את הקוד', '', async () => {
      fb.innerHTML = '<div class="result info">מריץ…</div>';
      const r = await PY.call({ kind: 'run', src: ex.code, stdin: ex.stdin });
      fb.innerHTML = r.timeout ? '<div class="result no">הקוד רץ יותר מדי זמן.</div>' :
        `<div class="result info"><b>הפלט האמיתי:</b>${pre((r.out || '') + (r.err ? '\n' + r.err : ''))}</div>`;
    });
  } else if (ex.type === 'choice' || ex.type === 'multi') {
    const multi = ex.type === 'multi';
    body.innerHTML = `<p class="muted small">${multi ? 'סמן את כל התשובות הנכונות' : 'בחר תשובה אחת'}</p><div class="opts">` +
      ex.options.map((o, i) => `<label><input type="${multi ? 'checkbox' : 'radio'}" name="o${ex.id}" value="${i}"><span class="${o.code ? 'code' : ''}">${o.code ? esc(o.text) : fmt(o.text)}</span></label>`).join('') + '</div>';
    addBtn('בדוק', 'primary', () => {
      const chosen = [...body.querySelectorAll('input:checked')].map(x => +x.value);
      const right = ex.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
      done(chosen.length === right.length && chosen.every(i => right.includes(i)), '');
    });
  } else if (ex.type === 'match') {
    body.innerHTML = `<p class="muted small">מחרוזת כותבים עם גרשיים. אם יש שגיאה, כותבים את שם השגיאה.</p><table class="match">` + ex.items.map((it, i) => `<tr><td>${String(it.prompt).includes('\n') ? pre(it.prompt) : `<code dir="ltr">${esc(it.prompt)}</code>`}</td><td>` +
      (it.options ? `<select data-i="${i}"><option value="">בחר…</option>${it.options.map(o => `<option>${esc(o)}</option>`).join('')}</select>` :
        String(it.answer).includes('\n') ? `<textarea class="code ans" rows="${String(it.answer).split('\n').length}" data-i="${i}" dir="ltr"></textarea>` : `<input class="ans" data-i="${i}" dir="ltr">`) +
      `</td><td class="mk"></td></tr>`).join('') + `</table>`;
    addBtn('בדוק', 'primary', () => {
      let all = true;
      ex.items.forEach((it, i) => {
        const el = body.querySelector(`[data-i="${i}"]`);
        const ok = sameAns(el.value, { answer: it.answer, accept: it.accept });
        all = all && ok;
        if (!examMode) body.querySelectorAll('.mk')[i].textContent = ok ? '✓' : '✗';
      });
      done(all, all ? '' : 'השורות עם ✗ לא נכונות.');
    });
  } else if (ex.type === 'code') {
    const saved = S.code[ex.id];
    body.innerHTML = `${ex.constraints && ex.constraints.length ? `<p class="small"><b>מגבלות:</b> ${ex.constraints.map(fmt).join(' · ')}</p>` : ''}
      <textarea class="code" spellcheck="false" dir="ltr"></textarea>`;
    const ta = $('textarea', body);
    ta.value = saved ?? (ex.starter || (ex.signature ? ex.signature + '\n    ' : ''));
    ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const p = ta.selectionStart; ta.setRangeText('    ', p, ta.selectionEnd, 'end'); } });
    ta.addEventListener('input', () => { S.code[ex.id] = ta.value; save(false); });
    ta.addEventListener('focus', () => PY.warm(), { once: true });
    const runTests = async (onlyRun) => {
      fb.innerHTML = '<div class="result info">מריץ… (בפעם הראשונה פייתון נטען, זה לוקח כמה שניות)</div>';
      S.code[ex.id] = ta.value; save(false);
      if (onlyRun) {
        const r = await PY.call({ kind: 'run', src: ta.value, stdin: (ex.tests[0] || {}).stdin });
        fb.innerHTML = r.timeout ? '<div class="result no">הקוד רץ יותר מ־6 שניות. כנראה לולאה שלא נגמרת.</div>' : `<div class="result info">${pre((r.out || '(אין פלט)') + (r.err ? '\n' + r.err : ''))}</div>`;
        return;
      }
      const r = await PY.call({ kind: 'test', src: ta.value, tests: ex.tests, forbidden: ex.forbidden });
      if (r.timeout) { fb.innerHTML = '<div class="result no">הקוד רץ יותר מ־6 שניות. כנראה לולאה שלא נגמרת.</div>'; return; }
      if (r.syntax) { fb.innerHTML = `<div class="result no">${esc(r.syntax)}</div>`; return; }
      if (r.err) { fb.innerHTML = `<div class="result no">${esc(r.err)}</div>`; return; }
      const passed = r.results.filter(x => x.ok).length, total = r.results.length;
      const forb = r.forbidden && r.forbidden.length;
      const ok = passed === total && !forb;
      const rows = r.results.map(x => `<tr><td>${x.ok ? '✓' : '✗'}</td><td class="code">${esc(x.call)}</td><td class="code">${esc(x.got)}</td><td class="code">${esc(x.exp ?? '')}</td></tr>`).join('');
      done(ok, `עברו ${passed} מתוך ${total} בדיקות.` + (forb ? ` השתמשת במשהו שאסור בתרגיל הזה: ${r.forbidden.join(', ')}.` : ''));
      if (!examMode) fb.innerHTML += `<table class="tests"><tr><th></th><th>בדיקה</th><th>קיבלתי</th><th>ציפיתי</th></tr>${rows}</table>`;
    };
    addBtn('הרץ', '', () => runTests(true));
    addBtn('בדוק מול הבדיקות', 'primary', () => runTests(false));
  }
  if (!examMode && ex.hints && ex.hints.length) {
    const hb = addBtn(`רמז (${ex.hints.length})`, '', () => {
      if (hintN < ex.hints.length) { hintsBox.insertAdjacentHTML('beforeend', `<div class="hint">רמז ${hintN + 1}: ${fmt(ex.hints[hintN])}</div>`); hintN++; }
      hb.textContent = hintN < ex.hints.length ? `רמז נוסף (${ex.hints.length - hintN})` : 'אין עוד רמזים'; hb.disabled = hintN >= ex.hints.length;
    });
  }
  if (!examMode && (ex.solution || ex.answer !== undefined || ex.items || ex.options)) {
    const solB = addBtn('הצג פתרון', '', () => {
      if (!solB.dataset.sure) { solB.dataset.sure = 1; solB.textContent = 'בטוח? כדאי קודם עוד רמז. לחץ שוב'; return; }
      let h = '';
      if (ex.solution) h += pre(ex.solution);
      else if (ex.items) h += '<table class="match">' + ex.items.map(it => `<tr><td><code dir="ltr">${esc(it.prompt)}</code></td><td><code dir="ltr">${esc(it.answer)}</code></td></tr>`).join('') + '</table>';
      else if (ex.options) h += ex.options.filter(o => o.correct).map(o => o.code ? `<code dir="ltr">${esc(o.text)}</code>` : fmt(o.text)).join('<br>');
      else h += pre(ex.answer);
      if (ex.explain) h += `<div>${fmt(ex.explain)}</div>`;
      fb.innerHTML = `<div class="result info"><b>פתרון:</b>${h}</div>`;
    });
  }
  div.insertBefore(hintsBox, fb); div.insertBefore(btns, fb);
  return div;
}

/* ---------- עמודים ---------- */
const app = $('#app');
function home() {
  const all = C.chapters.reduce((a, ch) => { const p = chapterProgress(ch); a.n += p.n; a.d += p.d; return a; }, { n: 0, d: 0 });
  const due = mistakes(true).length;
  // הצעד הבא: התרגיל הראשון שלא נפתר
  let next = null;
  for (const ch of C.chapters) { for (let si = 0; si < ch.steps.length && !next; si++) for (const ex of ch.steps[si].exercises) if (!statusOf(ex.id)) { next = { ch, si }; break; } if (next) break; }
  app.innerHTML = `<h1>מבוא למדמ"ח — לומדים ועושים</h1>
    <div class="card"><div class="row" style="display:flex;justify-content:space-between"><b>התקדמות כללית</b><span>${all.d} / ${all.n} תרגילים</span></div>
    <div class="bar"><i style="width:${all.n ? 100 * all.d / all.n : 0}%"></i></div>
    ${next ? `<p>הצעד הבא: <a href="#ch-${next.ch.id}-${next.si}">${fmt(next.ch.title)} · ${esc(next.ch.steps[next.si].title)}</a></p>` : '<p>סיימת את כל התרגילים 🎉</p>'}
    ${due ? `<p>במחברת הטעויות מחכים לך <a href="#mistakes">${due} תרגילים לחזרה</a>.</p>` : ''}</div>
    ${C.intro ? `<div class="card">${fmt(C.intro)}</div>` : ''}
    <h2>פרקים</h2><div class="chapters">` + C.chapters.map(ch => {
      const p = chapterProgress(ch);
      return `<a class="card chap" href="#ch-${ch.id}-0"><div class="row"><span><b>${fmt(ch.title)}</b>${ch.heavy ? '<span class="tag heavy">נושא כבד במבחנים</span>' : ''}</span><span class="muted small">${p.d}/${p.n}</span></div>
        <div class="muted small">${esc(ch.lecture || '')}</div><div class="bar"><i style="width:${p.pct}%"></i></div></a>`;
    }).join('') + '</div>';
}
function chapter(id, si) {
  const ch = C.chapters.find(c => c.id === id); if (!ch) return home();
  si = Math.min(+si || 0, ch.steps.length - 1);
  const st = ch.steps[si];
  app.innerHTML = `<p class="small"><a href="#home">← פרקים</a></p><h1>${fmt(ch.title)}</h1>
    <p class="muted small">${esc(ch.lecture || '')}</p>
    <div class="btns">${ch.steps.map((s, i) => { const p = s.exercises.filter(e => ['done', 'review'].includes(statusOf(e.id))).length; return `<a href="#ch-${ch.id}-${i}"><button class="${i === si ? 'primary' : ''}">${i + 1}. ${fmt(s.title)} <span class="small">${p}/${s.exercises.length}</span></button></a>`; }).join('')}</div>`;
  if (si === 0 && ch.intro) {
    const it = ch.intro;
    app.insertAdjacentHTML('beforeend', `<div class="card"><h2>הגדרות, מושגים ועקרונות שימוש</h2>
      ${ch.goal ? `<div class="goal"><b>היעד של הפרק:</b> ${fmt(ch.goal)}</div>` : ''}
      ${it.defs ? `<dl class="defs">${it.defs.map(d => `<dt>${fmt(d.term)}</dt><dd>${fmt(d.def)} ${d.src ? `<span class="tag src">${esc(d.src)}</span>` : ''}</dd>`).join('')}</dl>` : ''}
      ${it.text ? fmt(it.text) : ''}
      ${it.pitfalls && it.pitfalls.length ? `<h3>מלכודות נפוצות</h3><ul>${it.pitfalls.map(p => `<li>${fmt(p.text)} ${p.src ? `<span class="tag src">${esc(p.src)}</span>` : ''}</li>`).join('')}</ul>` : ''}</div>`);
  }
  app.insertAdjacentHTML('beforeend', `<div class="card"><h2>שלב ${si + 1}: ${fmt(st.title)}</h2>
    ${st.goal ? `<div class="goal"><b>היעד:</b> ${fmt(st.goal)}</div>` : ''}${st.explain ? `<div>${fmt(st.explain)}</div>` : ''}</div>`);
  st.exercises.forEach((ex, i) => app.appendChild(exCard(ex, `תרגיל ${si + 1}.${i + 1}`)));
  const nav = document.createElement('div'); nav.className = 'btns';
  nav.innerHTML = (si > 0 ? `<a href="#ch-${ch.id}-${si - 1}"><button>→ השלב הקודם</button></a>` : '') +
    (si < ch.steps.length - 1 ? `<a href="#ch-${ch.id}-${si + 1}"><button class="primary">השלב הבא ←</button></a>` : nextChapterLink(ch));
  app.appendChild(nav);
  window.scrollTo(0, 0);
}
function nextChapterLink(ch) { const i = C.chapters.indexOf(ch); const n = C.chapters[i + 1]; return n ? `<a href="#ch-${n.id}-0"><button class="primary">לפרק הבא: ${fmt(n.title)} ←</button></a>` : ''; }
function mistakesPage() {
  const due = mistakes(true), all = mistakes(false);
  app.innerHTML = `<h1>מחברת טעויות</h1><p class="muted">תרגיל שטעית בו חוזר לכאן. פותרים אותו נכון היום, שוב אחרי יום ושוב אחרי שלושה ימים, ואז הוא יוצא מהמחברת.</p>
    <h2>לחזרה עכשיו (${due.length})</h2>`;
  if (!due.length) app.insertAdjacentHTML('beforeend', '<p class="muted">אין כרגע תרגילים לחזרה.</p>');
  due.forEach(id => { const { ex, ch, si } = EX[id]; const card = exCard(ex, `${ch.title} · שלב ${si + 1}`); app.appendChild(card); });
  const later = all.filter(id => !due.includes(id));
  if (later.length) app.insertAdjacentHTML('beforeend', `<h2>מחכים לחזרה מאוחר יותר (${later.length})</h2><ul>` + later.map(id => { const r = S.ex[id]; const { ex, ch } = EX[id]; return `<li>${fmt(ch.title)} — ${esc(ex.src || ex.id)} <span class="muted small">(חזרה ב־${new Date(r.due).toLocaleDateString('he-IL')})</span></li>`; }).join('') + '</ul>');
}
function examPage() {
  const pool = Object.values(EX).filter(x => (x.ex.level || 1) >= 4);
  const chs = C.chapters.filter(ch => pool.some(x => x.ch === ch));
  app.innerHTML = `<h1>מצב מבחן</h1>${C.examInfo ? `<div class="card">${fmt(C.examInfo)}</div>` : ''}
    <div class="card"><p>בוחרים פרקים, מספר שאלות וזמן. אין רמזים ואין פתרונות עד הסוף.</p>
    <div>${chs.map(ch => `<label style="display:block"><input type="checkbox" class="exch" value="${ch.id}" checked> ${fmt(ch.title)}</label>`).join('')}</div>
    <p>מספר שאלות: <input id="exN" type="number" min="3" max="40" value="10" style="width:5em"> · דקות: <input id="exT" type="number" min="5" max="180" value="${C.examMinutes || 60}" style="width:5em"></p>
    <button class="primary" id="go">התחל</button></div>`;
  $('#go').onclick = () => {
    const sel = [...document.querySelectorAll('.exch:checked')].map(x => x.value);
    const items = pool.filter(x => sel.includes(x.ch.id)).sort(() => Math.random() - .5).slice(0, +$('#exN').value);
    if (!items.length) { $('#go').textContent = 'אין שאלות ברמת מבחן בפרקים שבחרת'; return; }
    examMode = { answers: {}, end: Date.now() + 60000 * +$('#exT').value, items };
    app.innerHTML = `<h1>מבחן</h1><p class="timer" id="tmr"></p>`;
    items.forEach((x, i) => app.appendChild(exCard(x.ex, `שאלה ${i + 1}`)));
    const fin = document.createElement('div'); fin.className = 'btns'; fin.innerHTML = '<button class="primary" id="fin">סיים והצג ציון</button>'; app.appendChild(fin);
    const tick = setInterval(() => { const ms = examMode.end - Date.now(); if (ms <= 0) { finish(); return; } $('#tmr').textContent = `נשארו ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`; }, 500);
    function finish() {
      clearInterval(tick);
      const m = examMode; examMode = null;
      let ok = 0; m.items.forEach(x => { const a = m.answers[x.ex.id]; if (a !== undefined) record(x.ex.id, a); if (a) ok++; });
      app.innerHTML = `<h1>ציון: ${Math.round(100 * ok / m.items.length)}</h1><p>${ok} נכונות מתוך ${m.items.length}. שאלות שטעית בהן נכנסו למחברת הטעויות.</p>
        <ul>${m.items.map((x, i) => `<li>שאלה ${i + 1}: ${m.answers[x.ex.id] ? '✓' : '✗'} — <a href="#ch-${x.ch.id}-${x.si}">${fmt(x.ch.title)}</a> <span class="muted small">${esc(x.ex.src || '')}</span></li>`).join('')}</ul>`;
    }
    $('#fin').onclick = finish;
  };
}
function settingsPage() {
  app.innerHTML = `<h1>הגדרות</h1>
    <div class="card"><h2>סנכרון בין הטלפון למחשב</h2>
    <p>ההתקדמות נשמרת בדפדפן. כדי שהטלפון והמחשב יראו את אותה התקדמות, מדביקים כאן את כתובת ה־Apps Script של הגיליון (ההוראות בקובץ <code dir="ltr">sync/README.md</code>), בשני המכשירים.</p>
    <input class="ans" id="url" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(S.settings.syncUrl || '')}">
    <div class="btns"><button class="primary" id="saveUrl">שמור וסנכרן</button></div><p id="syncMsg" class="muted small"></p></div>
    <div class="card"><h2>גיבוי ידני</h2><div class="btns"><button id="exp">העתק גיבוי</button><label><button id="impB">טען קובץ גיבוי</button><input type="file" id="imp" accept=".json" hidden></label></div></div>
    <div class="card"><h2>איפוס</h2><button id="reset">מחק את כל ההתקדמות</button></div>`;
  $('#saveUrl').onclick = async () => { S.settings.syncUrl = $('#url').value.trim(); save(false); $('#syncMsg').textContent = await Sync.pull(true); };
  $('#exp').onclick = async () => { const txt = JSON.stringify(S); try { await navigator.clipboard.writeText(txt); $('#syncMsg').textContent = 'הגיבוי הועתק. הדבק אותו בקובץ טקסט ושמור.'; } catch (_) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = 'madmach-progress.json'; a.click(); } };
  $('#impB').onclick = () => $('#imp').click();
  $('#imp').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); S = Sync.merge(S, d); save(); $('#syncMsg').textContent = 'הגיבוי נטען ✓'; } catch (_) { $('#syncMsg').textContent = 'הקובץ לא תקין.'; } };
  $('#reset').onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'בטוח? אי אפשר לבטל. לחץ שוב למחיקה'; return; } S = { ex: {}, code: {}, settings: S.settings, updated: 0 }; save(); b.textContent = 'נמחק'; };
}

/* ---------- סנכרון לגוגל שיטס דרך Apps Script ---------- */
const Sync = {
  merge(a, b) {
    const out = Object.assign({}, a, { ex: Object.assign({}, a.ex), code: Object.assign({}, a.code, b.code || {}) });
    for (const [id, r] of Object.entries(b.ex || {})) if (!out.ex[id] || (r.t || 0) > (out.ex[id].t || 0)) out.ex[id] = r;
    out.settings = a.settings; return out;
  },
  timer: null,
  push() {
    const url = S.settings && S.settings.syncUrl; if (!url) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      try {
        const body = JSON.stringify({ ex: S.ex, code: S.code, updated: S.updated });
        await fetch(url, { method: 'POST', body, headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
        $('#syncStatus').textContent = 'מסונכרן ✓ ' + new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
      } catch (e) { $('#syncStatus').textContent = 'הסנכרון נכשל — נשמר במכשיר'; }
    }, 1500);
  },
  async pull(report) {
    const url = S.settings && S.settings.syncUrl; if (!url) return 'אין כתובת סנכרון.';
    try {
      const r = await fetch(url); const d = await r.json();
      S = this.merge(S, d); save(false); this.push(); route();
      return 'סונכרן ✓';
    } catch (e) { return 'לא הצלחתי להתחבר לגיליון. בדוק את הכתובת ושההרשאה היא "Anyone".'; }
  }
};

/* ---------- ניתוב ---------- */
function route() {
  if (examMode && location.hash !== '#exam') examMode = null;
  const h = location.hash.replace(/^#/, '').split('-');
  if (h[0] === 'ch') chapter(h[1], h[2]);
  else if (h[0] === 'mistakes') mistakesPage();
  else if (h[0] === 'exam') examPage();
  else if (h[0] === 'prefs') settingsPage();
  else home();
  updateBadge();
}
window.addEventListener('hashchange', route);
route();
Sync.pull();
