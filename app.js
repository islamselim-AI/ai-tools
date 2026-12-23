/* AI tools directory — renders cards from data.js, Arabic default, English at ?lang=en */
const TOOLS = window.TOOLS || [], CATS = window.CATS || [], HOMES = window.HOMES || {};
const CHECKED = window.CHECKED;
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtDate(iso, lang){
  const d = new Date(iso + 'T00:00:00');
  return lang === 'ar' ? `${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}`
                       : `${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
const LEADS = {
 code:{ar:'مساعدين جداد جوه المحرر: بيكمّلوا الكود، وبياخدوا مهمة كاملة ويعملوا pull request.',en:'Assistants inside the editor: they complete code and take a whole task through to a pull request.'},
 chat:{ar:'المساعدين العامّين: كتابة وتحليل وملفات وصور، وكل واحد بقدراته.',en:'General assistants: writing, analysis, files and images, each with its own strengths.'},
 search:{ar:'محرّكات إجابات وواجهات بحث للـAI: بترجع مصادر أو مقتطفات جاهزة للموديل.',en:'Answer engines and search APIs for AI: they return sources or ready context for a model.'},
 content:{ar:'كتابة وتسويق وتصميم محتوى: من فكرة لبوست أو مقال أو تصميم جاهز.',en:'Writing, marketing and content design: from an idea to a post, an article or a finished design.'},
 images:{ar:'توليد وتعديل الصور: موديلات مختلفة في الأسلوب والسعر، وبعضها بيدمج في أدواتك.',en:'Image generation and editing: different styles and prices, some wired into the tools you already use.'},
 video:{ar:'توليد فيديو من نص أو صورة، وأفاتار ناطق، ومونتاج بالـAI.',en:'Text- and image-to-video, talking avatars, and AI-assisted editing.'},
 present:{ar:'عروض تقديمية من فكرة أو ملف: سلايدات بتتصمم لوحدها وبقت تشتغل جوه PowerPoint وSlides.',en:'Decks from a prompt or a file: slides that lay themselves out, some inside PowerPoint and Slides.'},
 edu:{ar:'أدوات للمعلم والطالب: تحضير دروس، تقييم، تلخيص مصادر، وتغذية راجعة.',en:'Tools for teachers and students: lesson prep, assessment, source summarising and feedback.'},
 games:{ar:'أصول و3D وأفكار ألعاب: من صورة لشخصية أو موديل جاهز للمحرك.',en:'Game assets, 3D and design help: from an image to a character or an engine-ready model.'},
 agents:{ar:'وكلاء وأتمتة: بيربطوا التطبيقات وينفّذوا خطوات لوحدهم بدل ما تعملها بإيدك.',en:'Agents and automation: they connect apps and run steps for you.'}
};
const T = {
 'a11y.skip':{ar:'تخطَّ إلى المحتوى',en:'Skip to content'},
 'brand.name':{ar:'دليل أدوات AI',en:'AI tools directory'},
 'brand.tag':{ar:'كل أداة بمجانيها وباقاتها وسعرها وتاريخ فحصه',en:'Every tool with its free tier, plans, prices and check date'},
 'nav.label':{ar:'الأقسام',en:'Sections'},
 'nav.all':{ar:'الكل',en:'All'},
 'hero.h1':{ar:'أدوات الذكاء الاصطناعي، مرتّبة حسب اللي بتعمله فعلًا',en:'AI tools, sorted by what they actually do'},
 'hero.lead':{ar:'كل أداة في القسم اللي بتشتغل فيه أساسًا، وكل كارت فيه: بتعمل إيه في سطر، والمجاني بيسمح بإيه بالظبط، والباقات المدفوعة بسعرها الحقيقي، وتاريخ فحص السعر، ولينك شغّال.',en:'Each tool sits in the category it really works in. Every card carries: what it does in one line, what the free tier actually allows, the paid plans at their real prices, the date the price was checked, and a working link.'},
 'hero.cardTitle':{ar:'قاعدة الدليل',en:'How this list is kept'},
 'hero.card1':{ar:'السعر من غير تاريخ مابيتكتبش هنا.',en:'A price with no date is not written here.'},
 'hero.card2':{ar:'كل رقم اتقرأ من صفحة الأداة نفسها، مش من مقال أو مقارنة.',en:'Every number was read on the tool’s own page, not from an article or a comparison.'},
 'hero.card3':{ar:'الأداة اللي بتخدم حاجتين بتتحط في استخدامها الأساسي، والتاني بيتكتب جنبها.',en:'A tool that serves two jobs sits in its main one, with the second noted beside it.'},
 'filter.ph':{ar:'دوّر على أداة بالاسم أو بالاستخدام…',en:'Search a tool by name or use…'},
 'filter.free':{ar:'اللي فيه مجاني بس',en:'Free options only'},
 'empty':{ar:'مفيش أداة بالاسم ده.',en:'No tool matches that.'},
 'rule.title':{ar:'إزاي بيتحدّث',en:'How it is kept current'},
 'rule.li1':{ar:'كل أداة ليها تاريخ فحص على الكارت. التاريخ القديم معناه إن السعر محتاج مراجعة.',en:'Every card carries a check date. An old date means the price needs another look.'},
 'rule.li2':{ar:'الباقات بتتكتب زي ما هي على صفحة الأداة: المجاني لوحده، وكل باقة بسعرها.',en:'Plans are copied as the tool’s page states them: the free tier on its own, each paid plan with its price.'},
 'rule.li3':{ar:'الأسعار بتتغير والحدود بتتقلّص: افتح صفحة الأداة قبل ما تدفع.',en:'Prices move and limits shrink: open the tool’s page before you pay.'},
 'rule.li4':{ar:'الأرقام بالدولار إلا لو مكتوب غير كده، وده سعر الاشتراك مش الضرايب.',en:'Amounts are in US dollars unless marked otherwise, and are subscription prices before tax.'},
 'foot.right':{ar:'الأسعار والحدود بتتغير: راجع صفحة الأداة قبل الاشتراك.',en:'Prices and limits move: check the tool’s page before subscribing.'},
 'badge.free':{ar:'مجاني',en:'Free'},
 'badge.tier':{ar:'فيه مجاني',en:'Free tier'},
 'badge.paid':{ar:'مدفوع بس',en:'Paid only'},
 'free.label':{ar:'المجاني بيسمح بـ',en:'The free tier allows'},
 'open':{ar:'افتح الأداة',en:'Open tool'},
 'pricing':{ar:'صفحة الأسعار',en:'Pricing page'},
 'checked':{ar:'فُحص',en:'Checked'},
 'also':{ar:'كمان:',en:'Also:'},
 'noprice':{ar:'السعر مش مقروء من الصفحة الرسمية',en:'Price not readable on the official page'},
 'tools':{ar:'أداة',en:'tools'},
 'stat.tools':{ar:'أداة في الدليل',en:'tools listed'},
 'stat.cats':{ar:'قسم',en:'categories'},
 'stat.free':{ar:'فيها باقة مجانية',en:'have a free tier'},
 'stat.paid':{ar:'مدفوعة بالكامل',en:'paid only'},
 'foot.left':{ar:'كل الأسعار اتقرأت من صفحات الأدوات يوم',en:'Every price was read from the tools’ own pages on'}
};
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar';
const t = k => (T[k] && T[k][lang]) || k;

function applyStatic(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = lang === 'ar' ? 'English' : 'العربية';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(',').forEach(pair => {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
  document.getElementById('heroEyebrow').textContent = (lang === 'ar' ? 'آخر فحص: ' : 'Last check: ') + fmtDate(CHECKED, lang);
  document.getElementById('footLeft').textContent = t('foot.left') + ' ' + fmtDate(CHECKED, lang) + (lang === 'ar' ? '.' : '.');
}

function renderTabs(){
  const nav = document.getElementById('tabs');
  const cur = (location.hash.replace('#/','') || 'all');
  nav.innerHTML = ['all', ...CATS.map(c => c.id)].map(id => {
    const c = CATS.find(x => x.id === id); const label = id === 'all' ? t('nav.all') : (lang === 'ar' ? c.tab : c.en);
    return `<a href="#/${id === 'all' ? '' : id}" data-route="${id}" class="tab${cur === id ? ' is-active' : ''}">${label}</a>`;
  }).join('');
}

function renderStats(){
  const freeCount = TOOLS.filter(x => x.badge !== 'paid').length;
  const paidCount = TOOLS.filter(x => x.badge === 'paid').length;
  const tiles = [
    [TOOLS.length, t('stat.tools')],
    [CATS.length, t('stat.cats')],
    [freeCount, t('stat.free')],
    [paidCount, t('stat.paid')]
  ];
  document.getElementById('stats').innerHTML = tiles.map(([n, l]) =>
    `<div class="stat-tile"><span class="stat-num">${n}</span><span class="stat-label">${l}</span></div>`).join('');
}

function domainOf(x){
  try { return new URL(HOMES[x.id] || x.url).hostname.replace(/^www\./,''); } catch(e){ return ''; }
}
function logoSrc(x){
  const d = domainOf(x);
  return d ? `https://${d}/apple-touch-icon.png` : '';
}
function fallbackSrc(x){
  const d = domainOf(x);
  return d ? `https://www.google.com/s2/favicons?domain=${d}&sz=256` : '';
}
function monogram(x){
  const n = (x.name || '?').replace(/[^A-Za-z0-9\u0600-\u06FF]/g,'');
  return (n[0] || '?').toUpperCase();
}
function tile(x){
  const i = lang === 'ar' ? 0 : 1;
  return `<button type="button" class="tool-tile is-${x.badge}" data-id="${x.id}" title="${x.name}" aria-label="${x.name}">
    <span class="tile-free" aria-hidden="true"></span>
    <span class="tile-logo">
      <img src="${logoSrc(x)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSrc(x)}'">
      <span class="tile-mono">${monogram(x)}</span>
    </span>
    <span class="tile-name">${x.name}</span>
  </button>`;
}

function panelHTML(x){
  const i = lang === 'ar' ? 0 : 1;
  const badgeLabel = t('badge.' + x.badge);
  const alsoCat = x.also ? `<span class="also">${t('also')} ${x.also}</span>` : '';
  const plans = x.plans.length
    ? x.plans.map(p => `<li class="plan"><span class="plan-n">${p[0]}</span><span class="plan-p">${p[lang === 'ar' ? 1 : 2]}</span></li>`).join('')
    : `<li class="plan"><span class="plan-n">${t('noprice')}</span></li>`;
  const note = x.note ? `<p class="tool-note">${x.note[i]}</p>` : '';
  return `<div class="panel-head">
      <span class="panel-logo"><img src="${logoSrc(x)}" alt="" onerror="this.onerror=null;this.src='${fallbackSrc(x)}'"></span>
      <div class="panel-title"><h2>${x.name}</h2><span class="badge is-${x.badge}">${badgeLabel}</span></div>
      <button type="button" class="panel-close" aria-label="${lang==='ar'?'إغلاق':'Close'}">×</button>
    </div>
    <div class="panel-body">
      <p class="tool-what">${x.what[i]}</p>
      ${alsoCat}
      <div class="free-box"><span class="fb-label">${t('free.label')}</span><p>${x.free[i]}</p></div>
      <ul class="plans">${plans}</ul>
      ${note}
      <p class="chk">${t('checked')} ${fmtDate(x.chk, lang)}</p>
      <div class="panel-foot">
        <a class="btn btn-primary" href="${HOMES[x.id] || x.url}" target="_blank" rel="noopener">${t('open')}</a>
        <a class="btn btn-ghost" href="${x.url}" target="_blank" rel="noopener">${t('pricing')}</a>
      </div>
    </div>`;
}

function openPanel(id){
  const x = TOOLS.find(v => v.id === id); if (!x) return;
  const p = document.getElementById('panel');
  p.innerHTML = panelHTML(x);
  p.classList.add('is-open');
  document.getElementById('scrim').classList.add('is-open');
  document.body.classList.add('panel-open');
  document.querySelectorAll('.tool-tile.is-open').forEach(e => e.classList.remove('is-open'));
  const tileEl = document.querySelector(`.tool-tile[data-id="${id}"]`); if (tileEl) tileEl.classList.add('is-open');
  p.querySelector('.panel-close').addEventListener('click', closePanel);
  p.querySelector('.panel-body').scrollTop = 0;
  history.replaceState(null, '', location.pathname + location.search + location.hash);
}
function closePanel(){
  document.getElementById('panel').classList.remove('is-open');
  document.getElementById('scrim').classList.remove('is-open');
  document.body.classList.remove('panel-open');
  document.querySelectorAll('.tool-tile.is-open').forEach(e => e.classList.remove('is-open'));
}

function renderList(){
  const route = location.hash.replace('#/','') || 'all';
  const q = (document.getElementById('q').value || '').trim().toLowerCase();
  const freeOnly = document.getElementById('freeOnly').checked;
  const cats = route === 'all' ? CATS : CATS.filter(c => c.id === route);
  let shown = 0, html = '';
  cats.forEach(c => {
    const BADGE = { free: 0, tier: 1, paid: 2 };
    const items = TOOLS.filter(x => x.cat === c.id)
      .filter(x => !freeOnly || x.badge !== 'paid')
      .sort((a, b) => (RANK[b.id] || 3) - (RANK[a.id] || 3) || BADGE[a.badge] - BADGE[b.badge] || a.name.localeCompare(b.name))
      .filter(x => !q || (x.name + ' ' + x.what.join(' ') + ' ' + x.free.join(' ') + ' ' + x.cat + ' ' + (x.also||'')).toLowerCase().includes(q));
    if (!items.length) return;
    shown += items.length;
    html += `<section class="cat-block" id="cat-${c.id}">
      <div class="cat-head"><h2>${c[lang]}</h2><span class="cat-count">${items.length} ${t('tools')}</span></div>
      <p class="cat-sub">${LEADS[c.id][lang]}</p>
      <div class="icon-grid">${items.map(tile).join('')}</div>
    </section>`;
  });
  document.getElementById('list').innerHTML = html;
  document.getElementById('empty').style.display = shown ? 'none' : 'block';
  document.getElementById('count').textContent = `${shown} ${t('tools')}`;
}

document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName !== 'IMG') return;
  const mono = img.parentElement && img.parentElement.querySelector('.tile-mono');
  if (mono && img.src.indexOf('s2/favicons') !== -1) { img.style.display = 'none'; mono.style.display = 'grid'; }
}, true);
function render(){ applyStatic(); renderTabs(); renderStats(); renderList(); }

document.getElementById('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.set('lang','en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url.pathname + url.search + location.hash);
  render();
});
window.addEventListener('hashchange', () => { renderTabs(); renderList(); });
document.getElementById('list').addEventListener('click', e => {
  const b = e.target.closest('.tool-tile');
  if (b) openPanel(b.dataset.id);
});
document.getElementById('scrim').addEventListener('click', closePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
document.getElementById('q').addEventListener('input', renderList);
document.getElementById('freeOnly').addEventListener('change', renderList);
render();
