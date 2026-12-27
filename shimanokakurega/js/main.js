{
const HTML_LANG = { ja: 'ja', en: 'en', tc: 'zh-Hant', sc: 'zh-Hans', ko: 'ko' };
const $ = (id) => document.getElementById(id);
const box = $('lang'), btn = $('langBtn'), list = $('langList');
let lang = 'ja', hover = false;

// ---- 言語 ----
const firstLang = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (TEXT[q]) return q;
  try { const s = localStorage.getItem('lang'); if (TEXT[s]) return s; } catch (e) {}
  const n = (navigator.language || 'ja').toLowerCase();
  if (n.startsWith('ko')) return 'ko';
  if (/^zh-(tw|hk|mo|hant)/.test(n)) return 'tc';
  if (n.startsWith('zh')) return 'sc';
  if (n.startsWith('en')) return 'en';
  return 'ja';
};
const setLang = (next, save) => {
  lang = next;
  document.documentElement.lang = HTML_LANG[lang];
  for (const el of document.querySelectorAll('[data-i]')) {
    el.replaceChildren(...TEXT[lang][el.dataset.i].split('\n').flatMap((s, i) => i ? [document.createElement('br'), s] : [s]));
  }
  for (const b of list.querySelectorAll('[data-lang]')) {
    const on = b.dataset.lang === lang;
    b.setAttribute('aria-pressed', on);
    if (on) $('langNow').replaceChildren(b.querySelector('svg').cloneNode(true));
  }
  if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
  drawColumn();
};
const open = (on) => { list.hidden = !on; btn.setAttribute('aria-expanded', on); };
btn.addEventListener('click', () => open(hover || list.hidden));
box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; open(true); } });
box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; open(false); } });
box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); btn.focus(); } });
document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) open(false); });
list.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]');
  if (b) { setLang(b.dataset.lang, true); open(false); }
});

// ---- 日替わりコラム（1日3本・日本時間で切り替え。最後まで行ったら最初に戻る） ----
function drawColumn() {
  const DAY = 86400000, sets = COLUMNS.length / 3;
  const n = Math.max(0, Math.floor((Date.now() + 9 * 3600000 - Date.parse(COL_START)) / DAY));
  const now = n % sets, out = n >= sets ? COLUMNS.length : (now + 1) * 3;   // out = もう出した本数
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const href = (c) => 'column/' + c.id + '.html' + (lang === 'ja' ? '' : '#' + lang);
  $('colDate').textContent = new Date().toLocaleDateString(HTML_LANG[lang], { timeZone: 'Asia/Tokyo', month: 'long', day: 'numeric', weekday: 'short' });
  $('colToday').replaceChildren(...COLUMNS.slice(now * 3, now * 3 + 3).map((c) => {
    const li = el('li');
    li.append(el('p', COL_CAT[c.cat][lang], 'cat'), el('h3', c[lang][0]), el('p', c[lang][1]));
    if (lang === 'ja') { const a = el('a', TEXT.ja.c_read); a.href = href(c); a.append(document.querySelector('.arw').cloneNode(true)); li.append(a); }
    return li;
  }));
  const past = COLUMNS.slice(0, out).filter((c, i) => Math.floor(i / 3) !== now).reverse().slice(0, 6);
  $('colList').replaceChildren(...past.map((c) => { const li = el('li'), a = el('a', c[lang][0]); a.href = href(c); li.append(a); return li; }));
  document.querySelector('[data-i=c_more]').hidden = $('colList').hidden = !past.length;
}
setLang(firstLang(), false);

// ---- すべてのメニュー（#all で始まるリンクのときだけ表示） ----
const topView = $('top'), allView = $('all-menu');
const route = () => {
  const target = document.getElementById(location.hash.slice(1));
  const all = !!target && allView.contains(target);
  if (allView.hidden !== all) return;            // 同じ画面の中の移動はブラウザにまかせる
  allView.hidden = !all; topView.hidden = all;
  if (all && target === allView) scrollTo({ top: 0, behavior: 'instant' });
  else (target || topView).scrollIntoView({ behavior: 'instant' });
};
addEventListener('hashchange', route);
route();

// ---- メニュー（三本線） ----
const burger = $('burger'), drawer = $('drawer');
const menu = (on) => { drawer.hidden = !on; burger.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; };
burger.addEventListener('click', () => menu(drawer.hidden));
drawer.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) { menu(false); burger.focus(); } });

// ---- スクロールでふわっと表示 ----
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of document.querySelectorAll('.up')) seen.observe(el);
}
}
