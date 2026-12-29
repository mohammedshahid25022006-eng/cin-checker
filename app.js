const $ = s => document.querySelector(s);
const MAX = 5000, PAGE = 100;
let results = [], filter = 'all', shown = PAGE, timer;

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

function run() {
  const lines = $('#input').value.split(/\r?\n/).filter(l => l.trim());
  const seen = new Set();
  results = lines.slice(0, MAX).map(l => {
    const r = decode(l);
    if (seen.has(r.id)) r.warnings.push('Duplicate of an earlier line.');
    seen.add(r.id);
    return r;
  });
  $('#limit').textContent = lines.length > MAX ? `Showing the first ${MAX} of ${lines.length} lines. Check the rest in a second batch.` : '';
  shown = PAGE;
  render();
}

function card(r, i) {
  const c = el('li', 'card ' + (r.valid ? 'good' : 'bad'));
  const head = el('div', 'head');
  head.append(el('span', 'badge', r.valid ? '✓ Valid' : '✕ Not valid'), el('span', 'meta', `#${i+1}` + (r.kind === 'Unknown' ? '' : ` ${r.kind}`)));
  c.append(head);
  if (r.parts.length) {
    const strip = el('div', 'strip');
    r.parts.forEach(p => { const s = el('span', p.ok ? 'seg' : 'seg wrong'); s.append(el('b', '', p.text), el('small', '', p.name)); strip.append(s); });
    c.append(strip);
  } else c.append(el('div', 'raw', r.input.length > 60 ? r.input.slice(0,60) + '…' : r.input));
  if (r.valid) {
    const dl = el('dl');
    for (const [k,v] of Object.entries(r.fields)) { const d = el('div'); d.append(el('dt','',k), el('dd','',v)); dl.append(d); }
    c.append(dl);
  }
  r.errors.forEach(m => c.append(el('p', 'err', m)));
  r.warnings.forEach(m => c.append(el('p', 'warn', m)));
  return c;
}

function render() {
  const valid = results.filter(r => r.valid).length;
  const counts = {all: results.length, valid, invalid: results.length - valid};
  $('#empty').hidden = results.length > 0;
  $('#bar').hidden = !results.length;
  document.querySelectorAll('[data-filter]').forEach(b => {
    const f = b.dataset.filter;
    b.textContent = `${f === 'all' ? 'All' : f === 'valid' ? 'Valid' : 'Not valid'} ${counts[f]}`;
    b.setAttribute('aria-pressed', f === filter);
  });
  const list = results.map((r,i) => [r,i]).filter(([r]) => filter === 'all' || r.valid === (filter === 'valid'));
  $('#list').replaceChildren(...list.slice(0, shown).map(([r,i]) => card(r,i)));
  $('#more').hidden = list.length <= shown;
  $('#none').hidden = !results.length || list.length > 0;
}

function download() {
  // Prefix formula-like text so spreadsheets do not execute it.
  const q = v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g,'""')}"`;
  const keys = ['Listed','State','Year of incorporation','Type'];
  const rows = [['Input','Valid','Kind',...keys,'Problems','Warnings'], ...results.map(r => [r.input, r.valid ? 'Yes' : 'No', r.kind, ...keys.map(k => r.fields[k]), r.errors.join(' '), r.warnings.join(' ')])];
  const a = el('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n')], {type:'text/csv'}));
  a.download = 'cin-check.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

$('#input').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 250); });
$('#example').onclick = () => { $('#input').value = 'L17110MH1973PLC019786\nAAA-1234\nU72200KA2015PTC082000\nU72200XX2015PTC08200O\nAAB1234'; filter = 'all'; run(); };
$('#clear').onclick = () => { $('#input').value = ''; filter = 'all'; run(); $('#input').focus(); };
$('#more').onclick = () => { shown += PAGE; render(); };
$('#csv').onclick = download;
document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; shown = PAGE; render(); });
run();
