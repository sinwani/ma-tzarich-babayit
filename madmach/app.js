/* מבוא למדמ"ח — מנוע אתר הלימוד. בלי שרת ובלי Claude: הכול רץ בדפדפן. */
'use strict';
const C = window.COURSE;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const STORE_KEY = 'madmach76639.v1';

/* ---------- טקסט: עברית עם קוד מבודד ---------- */
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
// צביעת תחביר פשוטה בסגנון העורך של Spyder (רק לתצוגה)
const PY_KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const PY_BI = new Set('print input len range int float str list dict set tuple type bool abs min max sum sorted reversed enumerate zip map filter round open isinstance iter next super object repr ord chr any all eval divmod id hash format'.split(' '));
function hl(code) {
  const re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rbfRBF]{0,2}"(?:\\.|[^"\\\n])*"|[rbfRBF]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?(?:e[-+]?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
  let out = '', last = 0, m, prevDef = false;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index)); last = re.lastIndex;
    const t = m[0];
    if (m[1]) out += `<span class="hc">${esc(t)}</span>`;
    else if (m[2]) out += `<span class="hs">${esc(t)}</span>`;
    else if (m[3]) out += `<span class="hn">${esc(t)}</span>`;
    else if (prevDef) { out += `<span class="hf">${esc(t)}</span>`; prevDef = false; continue; }
    else if (PY_KW.has(t)) { out += `<span class="hk">${esc(t)}</span>`; prevDef = t === 'def' || t === 'class'; continue; }
    else if (PY_BI.has(t)) out += `<span class="hb">${esc(t)}</span>`;
    else out += esc(t);
    prevDef = false;
  }
  return out + esc(code.slice(last));
}
// קוד לקריאה בלבד: פאנל כהה עם מספרי שורות
function codeView(code, cls = '') {
  const lines = String(code ?? '').replace(/\n$/, '').split('\n');
  const html = hl(lines.join('\n')).split('\n');
  return `<pre class="cv ${cls}" dir="ltr">${html.map(l => `<span class="l">${l || ' '}</span>`).join('')}</pre>`;
}
const pre = code => codeView(code);
function inline(s) {
  const codes = [];
  return esc(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; })
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code dir="ltr">${codes[+i]}</code>`);
}
// טקסט קצר: שורות חדשות נשמרות
function fmt(s) {
  if (!s) return '';
  const parts = String(s).split(/```(?:python)?\n?([\s\S]*?)```/g);
  return parts.map((p, i) => i % 2 ? codeView(p) : inline(p).replace(/\n/g, '<br>')).join('');
}
// טקסט ארוך (teach / walkthrough / פתיח): פסקאות, רשימות, בלוקי קוד, כותרות
function md(s) {
  if (!s) return '';
  const parts = String(s).split(/```[a-zA-Z]*\n?([\s\S]*?)```/g);
  return '<div class="md">' + parts.map((p, i) => {
    if (i % 2) return codeView(p);
    let html = '', para = [], list = null;
    const flushP = () => { if (para.length) html += `<p>${para.map(inline).join('<br>')}</p>`; para = []; };
    const flushL = () => { if (list) html += `<${list.t}>${list.items.map(x => `<li>${inline(x)}</li>`).join('')}</${list.t}>`; list = null; };
    for (const raw of p.split('\n')) {
      const line = raw.replace(/\s+$/, '');
      let m;
      if (!line.trim()) { flushP(); flushL(); continue; }
      if ((m = line.match(/^\s*#{1,4}\s+(.*)$/))) { flushP(); flushL(); html += `<h4>${inline(m[1])}</h4>`; continue; }
      if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) { flushP(); if (!list || list.t !== 'ul') { flushL(); list = { t: 'ul', items: [] }; } list.items.push(m[1]); continue; }
      if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { flushP(); if (!list || list.t !== 'ol') { flushL(); list = { t: 'ol', items: [] }; } list.items.push(m[1]); continue; }
      if (list && /^\s{2,}/.test(raw)) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
      flushL(); para.push(line);
    }
    flushP(); flushL();
    return html;
  }).join('') + '</div>';
}
const ICON = {
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  run: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
  hint: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  sol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
};

/* ---------- מצב והתקדמות ---------- */
function loadState() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
}
// שדות: ex (התקדמות לפי מזהה), code (טיוטות), settings, updated, lastPos (התרגיל האחרון שנגעת בו), hints (כמה רמזים נפתחו)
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
const isDone = id => ['done', 'review'].includes(statusOf(id));
function touch(id) { // "המשך מאיפה שעצרת"
  if (!EX[id]) return;
  if (S.lastPos && S.lastPos.id === id && Date.now() - S.lastPos.t < 5000) return;
  S.lastPos = { id, t: Date.now() }; save(false);
}
function lastPos() {
  let best = S.lastPos && EX[S.lastPos.id] ? S.lastPos : null;
  for (const [id, r] of Object.entries(S.ex)) if (EX[id] && (r.t || 0) > ((best && best.t) || 0)) best = { id, t: r.t };
  return best;
}

/* ---------- אינדקס תרגילים ---------- */
const EX = {}; // id -> {ex, ch, si, i}
C.chapters.forEach(ch => ch.steps.forEach((st, si) => st.exercises.forEach((ex, i) => { EX[ex.id] = { ex, ch, si, i }; })));
function stepProgress(st) { const n = st.exercises.length, d = st.exercises.filter(e => isDone(e.id)).length; return { n, d, full: n > 0 && d === n }; }
function chapterProgress(ch) {
  let n = 0, d = 0;
  ch.steps.forEach(st => { const p = stepProgress(st); n += p.n; d += p.d; });
  return { n, d, pct: n ? Math.round(100 * d / n) : 0, full: n > 0 && d === n };
}
function mistakes(onlyDue) {
  return Object.entries(S.ex).filter(([id, r]) => EX[id] && (r.status === 'failed' || r.status === 'review') && (!onlyDue || (r.due || 0) <= Date.now()))
    .sort((a, b) => (a[1].due || 0) - (b[1].due || 0)).map(([id]) => id);
}
function updateBadge() { const n = mistakes(true).length; const b = $('#mistakeCount'); if (b) b.textContent = n || ''; }

/* ---------- פייתון בדפדפן (Pyodide בתוך Worker, כדי שלולאה אינסופית לא תתקע את הדף) ---------- */
const PY = (() => {
  const URL_ = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/'; // הגרסאות הישנות (0.26/0.27) קורסות בדפדפנים עדכניים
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
import { loadPyodide } from '${URL_}pyodide.mjs';
let py = null;
const ready = (async () => {
  try { py = await loadPyodide({indexURL: '${URL_}'}); py.runPython(${JSON.stringify(harness)}); postMessage({ready: true}); }
  catch (err) { postMessage({failed: String(err && err.message || err)}); throw err; }
})();
onmessage = async (e) => { try { await ready; } catch (_) { return; } try { try { await py.loadPackagesFromImports(e.data.src); } catch (_) {} const r = py.globals.get('run_job')(JSON.stringify(e.data)); postMessage({id: e.data.id, res: JSON.parse(r)}); } catch (err) { postMessage({id: e.data.id, res: {err: String(err)}}); } };`;
  let worker = null, readyP = null, seq = 0;
  const pending = {};
  function status(t) { const el = $('#pyStatus'); if (el) el.textContent = 'פייתון: ' + t; }
  function start() {
    worker = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' })), { type: 'module' });
    status('נטען… (בפעם הראשונה עד חצי דקה)');
    const w = worker;
    readyP = new Promise((res, rej) => {
      const giveUp = setTimeout(() => { status('לא נטען. בדוק את החיבור לאינטרנט ורענן את הדף'); rej(new Error('load-timeout')); }, 90000);
      w.onmessage = e => {
        if (e.data.ready) { clearTimeout(giveUp); status('מוכן ✓'); res(); return; }
        if (e.data.failed) { clearTimeout(giveUp); status('נכשל בטעינה: ' + e.data.failed); rej(new Error(e.data.failed)); return; }
        const p = pending[e.data.id]; if (p) { clearTimeout(p.timer); delete pending[e.data.id]; p.res(e.data.res); }
      };
      w.onerror = e => { clearTimeout(giveUp); status('לא נטען — צריך חיבור לאינטרנט בפעם הראשונה'); rej(e); };
    });
    readyP.catch(() => { if (worker === w) { w.terminate(); worker = null; } });
    return readyP;
  }
  async function call(job, ms = 8000) {
    if (!worker) start();
    try { await readyP; } catch (e) { return { err: 'פייתון לא נטען' + (e && e.message ? ' (' + e.message + ')' : '') + '. צריך חיבור לאינטרנט בפעם הראשונה. בדוק את החיבור ורענן את הדף.' }; }
    const id = ++seq; job.id = id;
    return new Promise(res => {
      const timer = setTimeout(() => { // כנראה לולאה אינסופית: עוצרים ומתחילים מחדש
        delete pending[id]; if (worker) worker.terminate(); worker = null;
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
const NUM_RE = /(-?\d+(?:\.\d+)?(?:e[-+]?\d+)?)/i;
// מספר עשרוני: מתקבל אם קרוב יחסית (1e-6), או אם המשתמש כתב לפחות 4 ספרות אחרי הנקודה והערך מעוגל נכון
function numClose(u, e) {
  if (!/[.e]/i.test(e)) return u === e;
  if (!/[.e]/i.test(u)) return false; // 3 אינו 3.0 — ההבדל בין int ל־float חשוב
  const a = +u, b = +e;
  if (!isFinite(a) || !isFinite(b)) return u === e;
  if (Math.abs(a - b) <= 1e-6 * Math.max(Math.abs(b), 1e-12)) return true;
  const m = u.match(/\.(\d+)$/);
  if (m && m[1].length >= 4) { const d = m[1].length; return Math.abs(a - +b.toFixed(d)) < Math.pow(10, -d) / 2; }
  return false;
}
function looseEq(u, e) {
  const pu = u.split(NUM_RE), pe = e.split(NUM_RE);
  if (pu.length !== pe.length || pe.length < 2) return false;
  for (let i = 0; i < pe.length; i++) {
    if (i % 2) { if (!numClose(pu[i], pe[i])) return false; }
    else if (pu[i].replace(/\s+/g, ' ') !== pe[i].replace(/\s+/g, ' ')) return false;
  }
  return true;
}
function sameAns(user, ex) {
  const cands = [ex.answer].concat(ex.accept || []);
  const u = normAns(user), u2 = u.replace(/"/g, "'"), u3 = u.replace(/\s+/g, ' ');
  const strip = s => /^(['"])[^'"]*\1$/.test(s) ? s.slice(1, -1) : s;
  return cands.some(a => {
    const n = normAns(a);
    return u === n || u2 === n.replace(/"/g, "'") || u3 === n.replace(/\s+/g, ' ') || (strip(n) !== n && u === strip(n)) || looseEq(u2, n.replace(/"/g, "'"));
  });
}

/* ---------- רכיבים: עורך, קונסולה, כפתורים ---------- */
function button(label, icon, cls, fn) {
  const b = document.createElement('button'); b.type = 'button';
  b.className = 'tb ' + (cls || ''); b.innerHTML = (icon ? ICON[icon] : '') + `<span>${label}</span>`;
  b.onclick = fn; return b;
}
function setLabel(b, label) { const s = $('span', b); if (s) s.innerHTML = label; }
// עורך קוד: textarea עם מספרי שורות, גובה שגדל עם הקוד, Tab = 4 רווחים, Enter שומר הזחה
function editor(value, { name = 'main.py', minRows = 4, onInput, onRun } = {}) {
  const wrap = document.createElement('div'); wrap.className = 'pane ed';
  wrap.innerHTML = `<div class="pane-h" dir="ltr"><span class="tab">${esc(name)}</span></div><div class="ed-body" dir="ltr"><div class="gut" aria-hidden="true"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" dir="ltr" aria-label="עורך קוד"></textarea></div>`;
  const ta = $('textarea', wrap), gut = $('.gut', wrap);
  let escMode = false;
  const sync = () => {
    const n = Math.max(ta.value.split('\n').length, minRows);
    gut.innerHTML = Array.from({ length: n }, (_, i) => i + 1).join('<br>');
    ta.rows = n;
  };
  ta.value = value || ''; sync();
  ta.addEventListener('input', () => { sync(); onInput && onInput(ta.value); });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Escape') { escMode = true; return; }
    if (e.key === 'Tab' && !escMode && !e.shiftKey) { e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); return; }
    escMode = false;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun && onRun(); return; }
    if (e.key === 'Enter' && !e.shiftKey) {
      const p = ta.selectionStart, line = ta.value.slice(ta.value.lastIndexOf('\n', p - 1) + 1, p);
      let ind = (line.match(/^\s*/) || [''])[0];
      if (/:\s*$/.test(line)) ind += '    ';
      e.preventDefault(); ta.setRangeText('\n' + ind, p, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input'));
    }
  });
  return { el: wrap, ta, get: () => ta.value, set: v => { ta.value = v; sync(); onInput && onInput(v); } };
}
// קונסולה בסגנון IPython של Spyder
function consolePane() {
  const el = document.createElement('div'); el.className = 'pane con'; el.hidden = true;
  el.innerHTML = `<div class="pane-h"><span class="tab">קונסולה</span></div><pre class="con-out" dir="ltr"></pre>`;
  const out = $('.con-out', el);
  let n = 0;
  return {
    el,
    show(text, err, label) {
      el.hidden = false; n++;
      out.innerHTML = `<span class="pr">In [${n}]:</span> <span class="muted">${esc(label || 'run')}</span>\n` + esc(text || '') + (err ? `<span class="er">${esc((text && !text.endsWith('\n') ? '\n' : '') + err)}</span>` : '') + (!text && !err ? '<span class="muted">(אין פלט)</span>' : '');
    },
    busy(msg) { el.hidden = false; out.innerHTML = `<span class="muted">${esc(msg)}</span>`; },
  };
}
async function runInto(con, src, stdin, label) {
  con.busy('מריץ… (בפעם הראשונה פייתון נטען, זה לוקח כמה שניות)');
  const r = await PY.call({ kind: 'run', src, stdin });
  if (r.timeout) con.show('', 'הקוד רץ יותר מדי זמן. כנראה לולאה שלא נגמרת.', label);
  else if (r.err && r.out === undefined) con.show('', r.err, label);
  else con.show(r.out, r.err, label);
}

/* ---------- רינדור תרגיל ---------- */
let examMode = null; // כשמצב מבחן פעיל: בלי רמזים ובלי תשובות
const TYPE_LABEL = { predict: 'מה יודפס?', value: 'מה הערך?', match: 'השלמה', choice: 'בחירה', multi: 'בחירה מרובה', code: 'כתיבת קוד' };
const LVL = ['', 'פשוט', 'בסיסי', 'בינוני', 'רמת קוויז', 'רמת מבחן'];
function statusBadge(st) {
  return st === 'done' ? '<span class="st st-done">✓ הושלם</span>' : st === 'review' ? '<span class="st st-done">✓ הושלם · בחזרה</span>' :
    st === 'failed' ? '<span class="st st-bad">לחזרה</span>' : '';
}
function paintStatus(div, id) {
  const st = statusOf(id);
  div.classList.toggle('done', st === 'done' || st === 'review');
  div.classList.toggle('failed', st === 'failed');
  $('.st-slot', div).innerHTML = statusBadge(st);
}
function exCard(ex, label) {
  const div = document.createElement('article');
  div.className = 'ex';
  div.dataset.id = ex.id;
  div.id = 'ex-' + ex.id;
  const lvl = LVL[ex.level || 1] || '';
  div.innerHTML = `<header class="ex-h"><span class="ex-num">${esc(label)}</span><span class="ex-type">${TYPE_LABEL[ex.type] || ''}</span>
      <span class="lvl l${ex.level || 1}">${lvl}</span><span class="grow"></span>${ex.src ? `<span class="src">${esc(ex.src)}</span>` : ''}<span class="st-slot"></span></header>
    <div class="ex-b"><div class="q">${fmt(ex.text)}</div>${ex.setup ? `<p class="lbl">הקוד הזה כבר רץ לפני השאלה:</p>${codeView(ex.setup)}` : ''}${ex.code ? codeView(ex.code) : ''}${ex.stdin && ex.type === 'predict' ? `<p class="small">המשתמש מקליד: ${ex.stdin.map(x => `<code dir="ltr">${esc(x)}</code>`).join(' ואז ')}. בפלט מופיע מה שהוקלד, מיד אחרי ההודעה של <code dir="ltr">input</code>.</p>` : ''}
    <div class="body"></div><div class="toolbar" role="toolbar"></div><div class="hints"></div><div class="fb" aria-live="polite"></div><div class="sol"></div></div>`;
  paintStatus(div, ex.id);
  const body = $('.body', div), fb = $('.fb', div), bar = $('.toolbar', div), hintsBox = $('.hints', div), solBox = $('.sol', div);
  const add = b => (bar.appendChild(b), b);
  if (!examMode) { div.addEventListener('focusin', () => touch(ex.id)); div.addEventListener('pointerdown', () => touch(ex.id)); }
  const walk = () => ex.walkthrough ? `<div class="walk"><h4>הסבר הפתרון, שלב אחרי שלב</h4>${md(ex.walkthrough)}</div>` : '';
  const done = (ok, msg, extra = '') => {
    if (examMode) { examMode.answers[ex.id] = ok; fb.innerHTML = `<div class="result info">התשובה נשמרה.</div>`; return; }
    record(ex.id, ok);
    paintStatus(div, ex.id); refreshNav();
    const left = (ex.hints || []).length - hintN;
    fb.innerHTML = `<div class="result ${ok ? 'ok' : 'no'}">${ok ? '<b>✓ נכון!</b>' : '<b>✗ לא נכון.</b> נסה שוב.' + (left > 0 ? ' אפשר לפתוח רמז.' : '')} ${msg || ''}</div>` + extra +
      (ok ? (ex.explain ? `<div class="result info">${fmt(ex.explain)}</div>` : '') + walk() : '');
    if (ok) solBox.innerHTML = '';
  };

  if (ex.type === 'predict' || ex.type === 'value') {
    if (ex.type === 'predict') {
      body.innerHTML = `<label class="lbl">הפלט שלך — כתוב בדיוק מה יודפס, שורה אחרי שורה:</label><div class="pane con con-in"><textarea class="ans" rows="3" dir="ltr" spellcheck="false" autocapitalize="off" aria-label="הפלט שלך"></textarea></div>`;
    } else {
      body.innerHTML = `<label class="lbl">הערך — כמו שפייתון מציגה אותו (מחרוזת עם גרשיים):</label><input class="ans" dir="ltr" spellcheck="false" autocapitalize="off" aria-label="הערך">`;
    }
    const inp = $('.ans', body);
    const check = () => done(sameAns(inp.value, ex), '');
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && (ex.type === 'value' || e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); } });
    add(button('בדוק', 'check', 'primary', check));
    if (ex.type === 'predict' && !examMode) {
      const con = consolePane(); body.after(con.el);
      add(button('הרץ את הקוד', 'run', '', () => runInto(con, ex.code, ex.stdin, 'הקוד של השאלה')));
    }
  } else if (ex.type === 'choice' || ex.type === 'multi') {
    const multi = ex.type === 'multi';
    body.innerHTML = `<p class="lbl">${multi ? 'סמן את כל התשובות הנכונות' : 'בחר תשובה אחת'}</p><div class="opts" role="${multi ? 'group' : 'radiogroup'}">` +
      ex.options.map((o, i) => `<button type="button" class="opt" role="${multi ? 'checkbox' : 'radio'}" aria-checked="false" data-i="${i}"><span class="mark ${multi ? 'sq' : ''}"></span><span class="opt-t">${o.code ? (String(o.text).includes('\n') ? codeView(o.text, 'mini') : `<code dir="ltr" class="optc">${esc(o.text)}</code>`) : fmt(o.text)}</span></button>`).join('') + '</div>';
    $$('.opt', body).forEach(b => b.onclick = () => {
      if (!multi) $$('.opt', body).forEach(x => x.setAttribute('aria-checked', 'false'));
      b.setAttribute('aria-checked', multi ? String(b.getAttribute('aria-checked') !== 'true') : 'true');
    });
    add(button('בדוק', 'check', 'primary', () => {
      const chosen = $$('.opt[aria-checked="true"]', body).map(x => +x.dataset.i);
      if (!chosen.length) { fb.innerHTML = '<div class="result info">עוד לא בחרת תשובה.</div>'; return; }
      const right = ex.options.map((o, i) => o.correct ? i : -1).filter(i => i >= 0);
      done(chosen.length === right.length && chosen.every(i => right.includes(i)), '');
    }));
  } else if (ex.type === 'match') {
    const anyFree = ex.items.some(it => !it.options);
    body.innerHTML = `<p class="lbl">${anyFree ? 'השלם כל שורה. מחרוזת כותבים עם גרשיים.' : 'בחר תשובה בכל שורה.'}</p><div class="match">` + ex.items.map((it, i) => `<div class="mrow${String(it.prompt).includes('\n') || String(it.answer).includes('\n') ? ' stack' : ''}" data-row="${i}"><div class="mq">${String(it.prompt).includes('\n') ? codeView(it.prompt, 'mini') : /[֐-׿]/.test(it.prompt) ? fmt(it.prompt) : `<code dir="ltr">${esc(it.prompt)}</code>`}</div><div class="ma">` +
      (it.options ? `<div class="chips" role="radiogroup">${it.options.map(o => `<button type="button" class="chip" role="radio" aria-checked="false" dir="auto">${esc(o)}</button>`).join('')}</div>` :
        String(it.answer).includes('\n') ? `<textarea class="ans" rows="${String(it.answer).split('\n').length}" data-i="${i}" dir="ltr" spellcheck="false" aria-label="תשובה"></textarea>` : `<input class="ans" data-i="${i}" dir="ltr" spellcheck="false" autocapitalize="off" aria-label="תשובה">`) +
      `</div><span class="mk" aria-hidden="true"></span></div>`).join('') + `</div>`;
    $$('.chips', body).forEach(g => $$('.chip', g).forEach(c => c.onclick = () => { $$('.chip', g).forEach(x => x.setAttribute('aria-checked', 'false')); c.setAttribute('aria-checked', 'true'); }));
    const check = () => {
      let all = true;
      ex.items.forEach((it, i) => {
        const row = $(`[data-row="${i}"]`, body);
        const val = it.options ? (($('.chip[aria-checked="true"]', row) || {}).textContent ?? '') : $('.ans', row).value;
        const ok = val !== '' && sameAns(val, { answer: it.answer, accept: it.accept });
        all = all && ok;
        if (!examMode) { $('.mk', row).textContent = ok ? '✓' : '✗'; row.classList.toggle('ok', ok); row.classList.toggle('no', !ok); }
      });
      done(all, all ? '' : 'השורות המסומנות ב־✗ לא נכונות.');
    };
    $$('input.ans', body).forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } }));
    add(button('בדוק', 'check', 'primary', check));
  } else if (ex.type === 'code') {
    const saved = S.code[ex.id];
    if (ex.constraints && ex.constraints.length) body.insertAdjacentHTML('beforeend', `<p class="small"><b>מגבלות:</b> ${ex.constraints.map(fmt).join(' · ')}</p>`);
    const con = consolePane();
    let runTests;
    const ed = editor(saved ?? (ex.starter || (ex.signature ? ex.signature + '\n    ' : '')), {
      name: ex.id + '.py', minRows: 6,
      onInput: v => { S.code[ex.id] = v; save(false); }, onRun: () => runTests(false),
    });
    ed.ta.addEventListener('focus', () => PY.warm(), { once: true });
    body.append(ed.el, con.el);
    runTests = async (onlyRun) => {
      S.code[ex.id] = ed.get(); save(false);
      if (onlyRun) return runInto(con, ed.get(), (ex.tests[0] || {}).stdin, ex.id + '.py');
      fb.innerHTML = '<div class="result info">בודק… (בפעם הראשונה פייתון נטען, זה לוקח כמה שניות)</div>';
      const r = await PY.call({ kind: 'test', src: ed.get(), tests: ex.tests, forbidden: ex.forbidden });
      if (r.timeout) { fb.innerHTML = '<div class="result no">הקוד רץ יותר מדי זמן. כנראה לולאה שלא נגמרת.</div>'; return; }
      if (r.syntax) { fb.innerHTML = `<div class="result no">${esc(r.syntax)}</div>`; return; }
      if (r.err) { fb.innerHTML = `<div class="result no">${esc(r.err)}</div>`; return; }
      const passed = r.results.filter(x => x.ok).length, total = r.results.length;
      const forb = r.forbidden && r.forbidden.length;
      const ok = passed === total && !forb;
      const rows = r.results.map(x => `<tr class="${x.ok ? 'ok' : 'no'}"><td>${x.ok ? '✓' : '✗'}</td><td class="code" dir="ltr">${esc(x.call)}</td><td class="code" dir="ltr">${esc(x.got)}</td><td class="code" dir="ltr">${esc(x.exp ?? '')}</td></tr>`).join('');
      done(ok, `עברו ${passed} מתוך ${total} בדיקות.` + (forb ? ` השתמשת במשהו שאסור בתרגיל הזה: ${r.forbidden.join(', ')}.` : ''),
        examMode ? '' : `<div class="tests-wrap"><table class="tests"><thead><tr><th></th><th>בדיקה</th><th>קיבלתי</th><th>ציפיתי</th></tr></thead><tbody>${rows}</tbody></table></div>`);
      if (examMode) fb.innerHTML = `<div class="result info">נשמר. עברו ${passed} מתוך ${total} בדיקות.</div>`;
    };
    add(button('בדוק מול הבדיקות', 'check', 'primary', () => runTests(false)));
    add(button('הרץ', 'run', '', () => runTests(true)));
  }

  // רמזים: אחד בכל לחיצה, "רמז 1 מתוך N"
  const hints = (!examMode && ex.hints) || [];
  S.hints = S.hints || {};
  let hintN = Math.min(S.hints[ex.id] || 0, hints.length);
  let hb = null;
  const showHint = i => hintsBox.insertAdjacentHTML('beforeend', `<div class="hint"><b>רמז ${i + 1} מתוך ${hints.length}:</b> ${fmt(hints[i])}</div>`);
  const paintHintBtn = () => {
    if (!hb) return;
    if (hintN < hints.length) { setLabel(hb, `רמז ${hintN + 1} מתוך ${hints.length}`); hb.disabled = false; }
    else { setLabel(hb, hints.length === 1 ? 'הרמז פתוח' : `כל ${hints.length} הרמזים פתוחים`); hb.disabled = true; }
  };
  const openHint = () => { if (hintN < hints.length) { showHint(hintN); hintN++; S.hints[ex.id] = hintN; save(false); } paintHintBtn(); };
  if (hints.length) {
    for (let i = 0; i < hintN; i++) showHint(i);
    hb = add(button('', 'hint', '', openHint)); paintHintBtn();
  }

  // פתרון: אישור רק אם נשארו רמזים שלא נפתחו
  if (!examMode && (ex.solution || ex.answer !== undefined || ex.items || ex.options)) {
    const solHtml = () => {
      let h = '';
      if (ex.solution) h += codeView(ex.solution) + (ex.solution_note ? `<p class="small muted">${esc(ex.solution_note)}</p>` : '');
      else if (ex.items) h += '<div class="sol-items">' + ex.items.map(it => `<div class="si"><div>${String(it.prompt).includes('\n') ? codeView(it.prompt, 'mini') : /[֐-׿]/.test(it.prompt) ? fmt(it.prompt) : `<code dir="ltr">${esc(it.prompt)}</code>`}</div><div class="arrow">←</div><div>${String(it.answer).includes('\n') ? codeView(it.answer, 'mini') : `<code dir="ltr" class="ansv">${esc(it.answer)}</code>`}</div></div>`).join('') + '</div>';
      else if (ex.options) h += ex.options.filter(o => o.correct).map(o => `<div class="sol-opt">✓ ${o.code ? codeView(o.text, 'mini') : fmt(o.text)}</div>`).join('');
      else h += `<p class="lbl">${ex.type === 'predict' ? 'הפלט:' : 'הערך:'}</p>` + codeView(ex.answer, 'out');
      if (ex.explain) h += `<div class="expl">${fmt(ex.explain)}</div>`;
      return `<div class="solpanel"><h4>${ICON.sol} הפתרון</h4>${h}${walk()}</div>`;
    };
    let shown = false;
    const solB = add(button('הצג פתרון', 'sol', 'ghost', () => {
      if (shown) { solBox.innerHTML = ''; shown = false; setLabel(solB, 'הצג פתרון'); return; }
      const left = hints.length - hintN;
      if (left > 0 && !solBox.querySelector('.confirm')) {
        solBox.innerHTML = `<div class="confirm"><span>${left === hints.length ? `יש לתרגיל הזה ${left === 1 ? 'רמז אחד' : left + ' רמזים'}, ועוד לא פתחת אותם.` : `נשארו ${left === 1 ? 'רמז אחד שלא פתחת' : left + ' רמזים שלא פתחת'}.`} כדאי לנסות קודם רמז.</span></div>`;
        const c = $('.confirm', solBox);
        c.append(button(`פתח את רמז ${hintN + 1}`, 'hint', '', () => { solBox.innerHTML = ''; openHint(); }),
          button('הצג את הפתרון בכל זאת', 'sol', 'ghost', () => { solBox.innerHTML = solHtml(); shown = true; setLabel(solB, 'הסתר פתרון'); }));
        return;
      }
      solBox.innerHTML = solHtml(); shown = true; setLabel(solB, 'הסתר פתרון');
    }));
  }
  return div;
}

/* ---------- הדגמה חיה ---------- */
function demoBox(d, i) {
  const box = document.createElement('section'); box.className = 'demo';
  box.innerHTML = `<div class="demo-h"><span class="pill">הדגמה ${i + 1}</span> <b>${fmt(d.title || '')}</b></div>${d.note ? `<div class="demo-note">${md(d.note)}</div>` : ''}`;
  const con = consolePane();
  const ed = editor(d.code, { name: 'demo' + (i + 1) + '.py', minRows: 3, onRun: () => run() });
  const run = () => runInto(con, ed.get(), d.stdin, 'demo' + (i + 1) + '.py');
  const bar = document.createElement('div'); bar.className = 'toolbar';
  const reset = button('החזר לקוד המקורי', 'reset', 'ghost', () => { ed.set(d.code); con.el.hidden = true; });
  bar.append(button('הרץ', 'run', 'primary', run), reset);
  if (d.stdin && d.stdin.length) bar.insertAdjacentHTML('beforeend', `<span class="small muted">קלט: ${d.stdin.map(x => `<code dir="ltr">${esc(x)}</code>`).join(' , ')}</span>`);
  box.append(ed.el, bar, con.el);
  ed.ta.addEventListener('focus', () => PY.warm(), { once: true });
  return box;
}

/* ---------- ניווט צד (כמו סייר הקבצים ב־Spyder) ---------- */
let CUR = { ch: null, si: 0 };
function sideHtml() {
  return `<div class="side-h">פרקים</div><ol class="chlist">` + C.chapters.map(ch => {
    const p = chapterProgress(ch), active = CUR.ch === ch.id;
    return `<li class="${p.full ? 'complete' : ''} ${active ? 'active' : ''}"><a href="#ch-${ch.id}-0" ${active ? 'aria-current="true"' : ''}><span class="chk">${p.full ? '✓' : ''}</span><span class="t">${fmt(ch.title)}</span><span class="cnt">${p.d}/${p.n}</span></a>` +
      (active ? `<ol class="steplist">${ch.steps.map((s, i) => { const sp = stepProgress(s); return `<li class="${sp.full ? 'complete' : ''} ${i === CUR.si ? 'cur' : ''}"><a href="#ch-${ch.id}-${i}" ${i === CUR.si ? 'aria-current="step"' : ''}><span class="sn">${sp.full ? '✓' : i + 1}</span><span class="t">${fmt(s.title)}</span><span class="cnt">${sp.d}/${sp.n}</span></a></li>`; }).join('')}</ol>` : '') + '</li>';
  }).join('') + '</ol>';
}
function stepChipsHtml(ch) {
  return ch.steps.map((s, i) => { const sp = stepProgress(s); return `<a class="schip ${sp.full ? 'complete' : ''} ${i === CUR.si ? 'cur' : ''}" href="#ch-${ch.id}-${i}" ${i === CUR.si ? 'aria-current="step"' : ''}><span class="sn">${sp.full ? '✓' : i + 1}</span> ${fmt(s.title)} <span class="cnt">${sp.d}/${sp.n}</span></a>`; }).join('');
}
function refreshNav() {
  const side = $('#side'); if (side) { const sc = side.scrollTop; side.innerHTML = sideHtml(); side.scrollTop = sc; }
  const chips = $('#stepchips'); const ch = C.chapters.find(c => c.id === CUR.ch);
  if (chips && ch) chips.innerHTML = stepChipsHtml(ch);
}

/* ---------- עמודים ---------- */
const app = $('#app');
function exLabel(id) { const x = EX[id]; return x ? `תרגיל ${x.si + 1}.${x.i + 1}` : ''; }
function home() {
  CUR = { ch: null, si: 0 };
  const all = C.chapters.reduce((a, ch) => { const p = chapterProgress(ch); a.n += p.n; a.d += p.d; return a; }, { n: 0, d: 0 });
  const due = mistakes(true).length;
  let next = null;
  for (const ch of C.chapters) { for (let si = 0; si < ch.steps.length && !next; si++) for (const ex of ch.steps[si].exercises) if (!isDone(ex.id)) { next = { ch, si, ex }; break; } if (next) break; }
  const lp = lastPos();
  const cont = lp ? (() => { const x = EX[lp.id]; return `<a class="continue" href="#ch-${x.ch.id}-${x.si}-${x.ex.id}">${ICON.play}<span><b>המשך מאיפה שעצרת</b><small>${fmt(x.ch.title)} · שלב ${x.si + 1}: ${fmt(x.ch.steps[x.si].title)} · ${exLabel(lp.id)}</small></span></a>`; })()
    : `<a class="continue" href="#ch-${C.chapters[0].id}-0">${ICON.play}<span><b>מתחילים ללמוד</b><small>${fmt(C.chapters[0].title)} · שלב 1</small></span></a>`;
  app.innerHTML = `<div class="page-h"><h1>מבוא למדמ"ח — לומדים ועושים</h1></div>
    <div class="dash">
      ${cont}
      <div class="panel stat"><div class="row"><b>התקדמות כללית</b><span class="num">${all.d} / ${all.n}</span></div>
        <div class="bar"><i style="width:${all.n ? 100 * all.d / all.n : 0}%"></i></div>
        ${next ? `<p class="small">התרגיל הבא שעוד לא פתרת: <a href="#ch-${next.ch.id}-${next.si}-${next.ex.id}">${fmt(next.ch.title)} · שלב ${next.si + 1} · ${exLabel(next.ex.id)}</a></p>` : '<p class="small">סיימת את כל התרגילים.</p>'}
        ${due ? `<p class="small">במחברת הטעויות מחכים לך <a href="#mistakes">${due} תרגילים לחזרה</a>.</p>` : ''}</div>
    </div>
    ${C.intro ? `<details class="panel howto"><summary>איך האתר עובד</summary>${md(C.intro)}</details>` : ''}
    <h2>פרקים</h2><ol class="chapters">` + C.chapters.map((ch, ci) => {
      const p = chapterProgress(ch);
      return `<li><a class="chap ${p.full ? 'complete' : ''} ${p.d && !p.full ? 'started' : ''}" href="#ch-${ch.id}-0"><span class="cn">${p.full ? '✓' : ci + 1}</span><span class="cbody"><span class="ct">${fmt(ch.title)}${ch.heavy ? '<span class="tag heavy">נושא כבד במבחנים</span>' : ''}</span>
        <span class="cm">${esc(ch.lecture || '')}</span><span class="bar"><i style="width:${p.pct}%"></i></span></span><span class="cnt">${p.full ? 'הושלם' : `${p.d}/${p.n}`}</span></a></li>`;
    }).join('') + '</ol>';
  refreshNav();
}
function chapter(id, si, focusId) {
  const ch = C.chapters.find(c => c.id === id); if (!ch) return home();
  si = Math.max(0, Math.min(+si || 0, ch.steps.length - 1));
  CUR = { ch: ch.id, si };
  const st = ch.steps[si];
  const sp = stepProgress(st);
  app.innerHTML = `<nav class="crumbs small"><a href="#home">פרקים</a> <span aria-hidden="true">‹</span> <span>${fmt(ch.title)}</span></nav>
    <div class="page-h"><h1>${fmt(ch.title)}</h1><span class="muted small">${esc(ch.lecture || '')}</span></div>
    <nav id="stepchips" class="stepchips" aria-label="שלבים">${stepChipsHtml(ch)}</nav>`;
  if (si === 0 && ch.intro) {
    const it = ch.intro;
    app.insertAdjacentHTML('beforeend', `<section class="panel intro"><h2>הגדרות, מושגים ועקרונות שימוש</h2>
      ${ch.goal ? `<div class="goal"><b>היעד של הפרק:</b> ${fmt(ch.goal)}</div>` : ''}
      ${it.text ? md(it.text) : ''}
      ${it.defs ? `<dl class="defs">${it.defs.map(d => `<div><dt>${fmt(d.term)}</dt><dd>${fmt(d.def)} ${d.src ? `<span class="src">${esc(d.src)}</span>` : ''}</dd></div>`).join('')}</dl>` : ''}
      ${it.pitfalls && it.pitfalls.length ? `<h3>מלכודות נפוצות</h3><ul class="pits">${it.pitfalls.map(p => `<li>${fmt(p.text)} ${p.src ? `<span class="src">${esc(p.src)}</span>` : ''}</li>`).join('')}</ul>` : ''}</section>`);
  }
  app.insertAdjacentHTML('beforeend', `<section class="panel stephead ${sp.full ? 'complete' : ''}"><div class="row"><h2>שלב ${si + 1} מתוך ${ch.steps.length}: ${fmt(st.title)}</h2><span class="cnt">${sp.full ? '✓ השלב הושלם' : `${sp.d}/${sp.n} תרגילים`}</span></div>
    ${st.goal ? `<div class="goal"><b>היעד:</b> ${fmt(st.goal)}</div>` : ''}
    ${st.teach ? `<div class="teach">${md(st.teach)}</div>` : ''}${st.explain && !st.teach ? `<div class="teach">${md(st.explain)}</div>` : ''}</section>`);
  if (st.demos && st.demos.length) {
    const sec = document.createElement('section'); sec.className = 'demos';
    sec.innerHTML = `<h3>הדגמות — הרץ, שנה, הרץ שוב</h3>`;
    st.demos.forEach((d, i) => sec.appendChild(demoBox(d, i)));
    app.appendChild(sec);
  }
  if (st.exercises.length) app.insertAdjacentHTML('beforeend', `<h3 class="exs-h">תרגילים</h3>`);
  st.exercises.forEach((ex, i) => app.appendChild(exCard(ex, `תרגיל ${si + 1}.${i + 1}`)));
  const nav = document.createElement('nav'); nav.className = 'stepnav';
  nav.innerHTML = (si > 0 ? `<a class="btn" href="#ch-${ch.id}-${si - 1}">→ השלב הקודם</a>` : '<span></span>') +
    (si < ch.steps.length - 1 ? `<a class="btn primary" href="#ch-${ch.id}-${si + 1}">השלב הבא ←</a>` : nextChapterLink(ch));
  app.appendChild(nav);
  refreshNav();
  const target = focusId && document.getElementById('ex-' + focusId);
  if (target) {
    requestAnimationFrame(() => { target.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 2600); });
  } else window.scrollTo(0, 0);
  const cur = $('#side .steplist .cur'); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  const chip = $('#stepchips .cur'); if (chip) chip.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function nextChapterLink(ch) { const i = C.chapters.indexOf(ch); const n = C.chapters[i + 1]; return n ? `<a class="btn primary" href="#ch-${n.id}-0">לפרק הבא: ${fmt(n.title)} ←</a>` : ''; }
function mistakesPage() {
  CUR = { ch: null, si: 0 };
  const due = mistakes(true), all = mistakes(false);
  app.innerHTML = `<div class="page-h"><h1>מחברת טעויות</h1></div><p class="muted">תרגיל שטעית בו חוזר לכאן. פותרים אותו נכון היום, שוב אחרי יום ושוב אחרי שלושה ימים, ואז הוא יוצא מהמחברת.</p>
    <h2>לחזרה עכשיו (${due.length})</h2>`;
  if (!due.length) app.insertAdjacentHTML('beforeend', '<p class="panel muted">אין כרגע תרגילים לחזרה.</p>');
  due.forEach(id => { const { ex, ch, si } = EX[id]; app.appendChild(exCard(ex, `${ch.title} · שלב ${si + 1}`)); });
  const later = all.filter(id => !due.includes(id));
  if (later.length) app.insertAdjacentHTML('beforeend', `<h2>מחכים לחזרה מאוחר יותר (${later.length})</h2><ul class="panel later">` + later.map(id => { const r = S.ex[id]; const { ex, ch, si } = EX[id]; return `<li><a href="#ch-${ch.id}-${si}-${ex.id}">${fmt(ch.title)} · ${exLabel(id)}</a> <span class="src">${esc(ex.src || ex.id)}</span> <span class="muted small">(חזרה ב־${new Date(r.due).toLocaleDateString('he-IL')})</span></li>`; }).join('') + '</ul>');
  refreshNav();
}
let examTick = null;
function examPage() {
  CUR = { ch: null, si: 0 };
  clearInterval(examTick);
  const pool = Object.values(EX).filter(x => (x.ex.level || 1) >= 4);
  const chs = C.chapters.filter(ch => pool.some(x => x.ch === ch));
  app.innerHTML = `<div class="page-h"><h1>מצב מבחן</h1></div>${C.examInfo ? `<div class="panel">${md(C.examInfo)}</div>` : ''}
    <div class="panel"><p>בוחרים פרקים, מספר שאלות וזמן. אין רמזים ואין פתרונות עד הסוף.</p>
    <div class="chips wrap" role="group" aria-label="פרקים למבחן">${chs.map(ch => `<button type="button" class="chip exch" role="checkbox" aria-checked="true" data-id="${ch.id}">${fmt(ch.title)} <span class="cnt">${pool.filter(x => x.ch === ch).length}</span></button>`).join('')}</div>
    <div class="exopts"><label>מספר שאלות <input id="exN" type="number" min="3" max="40" value="10" dir="ltr"></label><label>דקות <input id="exT" type="number" min="5" max="180" value="${C.examMinutes || 60}" dir="ltr"></label></div>
    <div class="toolbar"></div></div>`;
  $$('.exch').forEach(b => b.onclick = () => b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true')));
  const go = button('התחל מבחן', 'play', 'primary', () => {
    const sel = $$('.exch[aria-checked="true"]').map(x => x.dataset.id);
    const items = pool.filter(x => sel.includes(x.ch.id)).sort(() => Math.random() - .5).slice(0, +$('#exN').value);
    if (!items.length) { setLabel(go, 'אין שאלות ברמת מבחן בפרקים שבחרת'); return; }
    examMode = { answers: {}, end: Date.now() + 60000 * +$('#exT').value, items };
    app.innerHTML = `<div class="page-h examh"><h1>מבחן</h1><span class="timer" id="tmr"></span></div>`;
    items.forEach((x, i) => app.appendChild(exCard(x.ex, `שאלה ${i + 1}`)));
    const fin = document.createElement('div'); fin.className = 'stepnav'; app.appendChild(fin);
    fin.append(button('סיים והצג ציון', 'check', 'primary', finish));
    examTick = setInterval(() => { const ms = examMode ? examMode.end - Date.now() : 0; if (ms <= 0) { finish(); return; } const t = $('#tmr'); if (t) t.textContent = `נשארו ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`; }, 500);
    function finish() {
      clearInterval(examTick);
      const m = examMode; examMode = null; if (!m) return;
      let ok = 0; m.items.forEach(x => { const a = m.answers[x.ex.id]; if (a !== undefined) record(x.ex.id, a); if (a) ok++; });
      app.innerHTML = `<div class="page-h"><h1>ציון: ${Math.round(100 * ok / m.items.length)}</h1></div><p>${ok} נכונות מתוך ${m.items.length}. שאלות שטעית בהן נכנסו למחברת הטעויות.</p>
        <ul class="panel later">${m.items.map((x, i) => `<li>שאלה ${i + 1}: ${m.answers[x.ex.id] ? '<b class="good">✓</b>' : '<b class="bad">✗</b>'} — <a href="#ch-${x.ch.id}-${x.si}-${x.ex.id}">${fmt(x.ch.title)} · ${exLabel(x.ex.id)}</a> <span class="src">${esc(x.ex.src || '')}</span></li>`).join('')}</ul>`;
      refreshNav();
    }
  });
  $('.panel:last-child .toolbar', app).append(go);
  refreshNav();
}
function settingsPage() {
  CUR = { ch: null, si: 0 };
  app.innerHTML = `<div class="page-h"><h1>הגדרות</h1></div>
    <div class="panel"><h2>סנכרון בין הטלפון למחשב</h2>
    <p>ההתקדמות נשמרת בדפדפן. כדי שהטלפון והמחשב יראו את אותה התקדמות, מדביקים כאן את כתובת ה־Apps Script של הגיליון (ההוראות בקובץ <code dir="ltr">sync/README.md</code>), בשני המכשירים.</p>
    <input class="ans" id="url" dir="ltr" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(S.settings.syncUrl || '')}">
    <div class="toolbar"><button class="tb primary" id="saveUrl">שמור וסנכרן</button></div><p id="syncMsg" class="muted small"></p></div>
    <div class="panel"><h2>גיבוי ידני</h2><div class="toolbar"><button class="tb" id="exp">העתק גיבוי</button><button class="tb" id="impB">טען קובץ גיבוי</button><input type="file" id="imp" accept=".json" hidden></div></div>
    <div class="panel"><h2>איפוס</h2><div class="toolbar"><button class="tb danger" id="reset">מחק את כל ההתקדמות</button></div></div>`;
  $('#saveUrl').onclick = async () => { S.settings.syncUrl = $('#url').value.trim(); save(false); $('#syncMsg').textContent = await Sync.pull(true); };
  $('#exp').onclick = async () => { const txt = JSON.stringify(S); try { await navigator.clipboard.writeText(txt); $('#syncMsg').textContent = 'הגיבוי הועתק. הדבק אותו בקובץ טקסט ושמור.'; } catch (_) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = 'madmach-progress.json'; a.click(); } };
  $('#impB').onclick = () => $('#imp').click();
  $('#imp').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); S = Sync.merge(S, d); save(); $('#syncMsg').textContent = 'הגיבוי נטען ✓'; } catch (_) { $('#syncMsg').textContent = 'הקובץ לא תקין.'; } };
  $('#reset').onclick = e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'בטוח? אי אפשר לבטל. לחץ שוב למחיקה'; return; } S = { ex: {}, code: {}, settings: S.settings, updated: 0 }; save(); b.textContent = 'נמחק'; refreshNav(); };
  refreshNav();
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
      const before = JSON.stringify(S.ex);
      S = this.merge(S, d); save(false); this.push();
      if (report || JSON.stringify(S.ex) !== before) route(); // לא מרנדרים מחדש בלי צורך (שומר גלילה וטקסט שהוקלד)
      return 'סונכרן ✓';
    } catch (e) { return 'לא הצלחתי להתחבר לגיליון. בדוק את הכתובת ושההרשאה היא "Anyone".'; }
  }
};

/* ---------- ניתוב ---------- */
function route() {
  if (examMode && location.hash !== '#exam') { examMode = null; clearInterval(examTick); }
  const h = location.hash.replace(/^#/, '');
  const m = h.match(/^ch-([^-]+)-(\d+)(?:-(.+))?$/) || h.match(/^ch-([^-]+)$/);
  const page = m ? 'ch' : h.split('-')[0];
  if (m) chapter(m[1], m[2], m[3] && decodeURIComponent(m[3]));
  else if (page === 'mistakes') mistakesPage();
  else if (page === 'exam') examPage();
  else if (page === 'prefs') settingsPage();
  else home();
  $$('.top nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (m ? 'home' : page || 'home') || (!m && !['mistakes', 'exam', 'prefs'].includes(page) && a.getAttribute('href') === '#home')));
  updateBadge();
}
window.addEventListener('hashchange', route);
route();
Sync.pull();
