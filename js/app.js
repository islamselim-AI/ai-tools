/* AI tools directory — renders cards from data.js, Arabic default, English at ?lang=en */
const TOOLS = window.TOOLS || [], CATS = window.CATS || [], HOMES = window.HOMES || {};
const PIN = { instinct: 1 };                     // pinned first inside its section
const GOOGLE = new Set(['gemini','googleflow','googlevids','nanobanana','notebooklm']); // Google tools lead the free-capable tools
const gFirst = t => (GOOGLE.has(t.id) && t.badge !== 'paid') ? 1 : 0;
const CHECKED = window.CHECKED;
const FEATURED = window.FEATURED || [];          // the four tools that open the home page
const NEWS = window.NEWS || [];                   // one item per day, newest first, from news.js
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtDate(iso, lang){
  const d = new Date(iso + 'T00:00:00');
  return lang === 'ar' ? `${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}`
                       : `${d.getDate()} ${EN_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
const LEADS = {
 code:{ar:'مساعدات برمجية داخل المحرر: تكمل الكود وتنفذ مهمة كاملة حتى طلب الدمج.',en:'Assistants inside the editor: they complete code and take a whole task through to a pull request.'},
 chat:{ar:'المساعدات العامة: كتابة وتحليل ملفات وصور، ولكل منها قدراتها.',en:'General assistants: writing, analysis, files and images, each with its own strengths.'},
 search:{ar:'محركات إجابات وواجهات بحث موجهة للذكاء الاصطناعي: تعيد مصادر أو مقتطفات جاهزة للنموذج.',en:'Answer engines and search APIs for AI: they return sources or ready context for a model.'},
 content:{ar:'الكتابة والتسويق وتصميم المحتوى: من الفكرة إلى منشور أو مقال أو تصميم جاهز.',en:'Writing, marketing and content design: from an idea to a post, an article or a finished design.'},
 images:{ar:'توليد الصور وتحريرها: نماذج تختلف في الأسلوب والسعر، وبعضها مدمج في الأدوات المستخدمة يوميًا.',en:'Image generation and editing: different styles and prices, some wired into the tools you already use.'},
 video:{ar:'توليد الفيديو من نص أو صورة، وشخصيات ناطقة، ومونتاج بمساعدة الذكاء الاصطناعي.',en:'Text- and image-to-video, talking avatars, and AI-assisted editing.'},
 present:{ar:'عروض تقديمية من فكرة أو ملف: شرائح تُصمم تلقائيًا، وبعضها يعمل داخل PowerPoint وSlides.',en:'Decks from a prompt or a file: slides that lay themselves out, some inside PowerPoint and Slides.'},
 edu:{ar:'أدوات للمعلم والطالب: إعداد الدروس، والتقييم، وتلخيص المصادر، والتغذية الراجعة.',en:'Tools for teachers and students: lesson prep, assessment, source summarising and feedback.'},
 games:{ar:'أصول ثلاثية الأبعاد وأفكار تصميم: من صورة إلى شخصية أو نموذج جاهز لمحرك اللعبة.',en:'Game assets, 3D and design help: from an image to a character or an engine-ready model.'},
 agents:{ar:'وكلاء وأتمتة: يربطون التطبيقات وينفذون الخطوات بدلًا من تنفيذها يدويًا.',en:'Agents and automation: they connect apps and run steps for you.'},
 web:{ar:'بناء المواقع والتطبيقات من وصف أو صورة: توليد الواجهة والنشر، وأغلبها خطة مجانية محدودة.',en:'Sites and apps built from a description or an image: interface, code and publishing, most with a limited free plan.'},
 prompts:{ar:'مكتبات وكتالوجات برومبتات جاهزة للبيع أو للاستخدام، ومنصات لتجربة البرومبت ومقارنته.',en:'Prompt libraries, marketplaces and testing tools: ready-made prompts you can use or buy.'}
};
const T = {
 'a11y.skip':{ar:'تخطَّ إلى المحتوى',en:'Skip to content'},
 'brand.name':{ar:'دليل أدوات الذكاء الاصطناعي',en:'AI tools directory'},
 'brand.tag':{ar:'إسلام سليم — بمساعدة Instinct',en:'Islam Selim — built with Instinct'},
 'nav.label':{ar:'الأقسام',en:'Sections'},
 'nav.all':{ar:'الكل',en:'All'},
 'hero.h1':{ar:'أدوات الذكاء الاصطناعي مصنّفة حسب الاستخدام الفعلي',en:'AI tools, sorted by what they actually do'},
 'hero.lead':{ar:'تُدرج كل أداة في القسم الذي يطابق استخدامها الأساسي. وتعرض بطاقة كل أداة وصفًا موجزًا لوظيفتها، وحدود الخطة المجانية بدقة، والباقات المدفوعة بأسعارها الفعلية، وتاريخ التحقق من السعر، ورابطًا يعمل.',en:'Each tool sits in the category that matches its main use. Every card carries a one-line description, the exact limits of the free plan, the paid plans at their real prices, the date the price was checked, and a working link.'},
 'hero.cardTitle':{ar:'منهج الدليل',en:'How this list is kept'},
 'hero.card1':{ar:'لا يُذكر سعر دون تاريخ تحقق.',en:'A price with no date is not written here.'},
 'hero.card2':{ar:'كل سعر مقروء من الصفحة الرسمية للأداة، لا من مقال أو مقارنة.',en:'Every price was read on the tool’s own page, not from an article or a comparison.'},
 'hero.card3':{ar:'الأداة التي تخدم استخدامين تُصنّف حسب استخدامها الأساسي، ويُذكر الثاني إلى جانبها.',en:'A tool that serves two jobs sits in its main one, with the second noted beside it.'},
 'filter.ph':{ar:'ابحث باسم الأداة أو بالاستخدام…',en:'Search a tool by name or use…'},
 'filter.free':{ar:'الخطط المجانية فقط',en:'Free options only'},
 'empty':{ar:'لا توجد أداة مطابقة.',en:'No tool matches that.'},
 'rule.title':{ar:'كيف يُحدَّث الدليل',en:'How it is kept current'},
 'rule.li1':{ar:'تحمل كل أداة تاريخ تحقق. ويشير التاريخ القديم إلى حاجة السعر إلى مراجعة.',en:'Every card carries a check date. An old date means the price needs another look.'},
 'rule.li2':{ar:'تُنقل الباقات كما ترد في صفحة الأداة: الخطة المجانية منفصلة، ولكل باقة سعرها.',en:'Plans are copied as the tool’s page states them: the free tier on its own, each paid plan with its price.'},
 'rule.li3':{ar:'الأسعار تتغير والحدود تتقلص: راجع صفحة الأداة قبل الاشتراك.',en:'Prices move and limits shrink: open the tool’s page before you pay.'},
 'rule.li4':{ar:'الأسعار بالدولار الأمريكي ما لم يُذكر غير ذلك، وهي أسعار اشتراك لا تشمل الضرائب.',en:'Amounts are in US dollars unless marked otherwise, and are subscription prices before tax.'},
 'foot.right':{ar:'الأسعار والحدود قابلة للتغيير: راجع صفحة الأداة قبل الاشتراك.',en:'Prices and limits move: check the tool’s page before subscribing.'},
 'badge.free':{ar:'مجاني',en:'Free'},
 'badge.tier':{ar:'خطة مجانية',en:'Free tier'},
 'badge.paid':{ar:'مدفوع فقط',en:'Paid only'},
 'legend.title':{ar:'لون البطاقة يدل على التسعير:',en:'Tile colour shows pricing:'},
 'legend.free':{ar:'مجاني بالكامل',en:'Free throughout'},
 'legend.tier':{ar:'خطة مجانية وباقات مدفوعة',en:'Free tier plus paid plans'},
 'legend.paid':{ar:'مدفوع فقط',en:'Paid only'},
 'free.label':{ar:'حدود الخطة المجانية',en:'The free plan allows'},
 'open':{ar:'زيارة الأداة',en:'Open tool'},
 'pricing':{ar:'صفحة الأسعار',en:'Pricing page'},
 'checked':{ar:'تاريخ التحقق',en:'Checked'},
 'also':{ar:'ويُستخدم أيضًا في:',en:'Also:'},
 'noprice':{ar:'لم يُقرأ السعر من الصفحة الرسمية',en:'Price not readable on the official page'},
 'tools':{ar:'أداة',en:'tools'},
 'home.featured':{ar:'أهم أربع أدوات',en:'The four that matter most'},
 'home.featuredSub':{ar:'ابدأ من هنا إن لم تكن تعرف من أين تبدأ.',en:'Start here if you do not know where to start.'},
 'news.title':{ar:'الجديد في عالم الذكاء الاصطناعي',en:'What is new in AI'},
 'news.sub':{ar:'خبر واحد كل يوم لمن يعمل على أدوات الذكاء الاصطناعي، مكتوب له مباشرة.',en:'One item a day, written for the people who work with these tools.'},
 'news.empty':{ar:'لا يوجد خبر منشور بعد.',en:'No item published yet.'},
 'news.new':{ar:'جديد',en:'New'},
 'news.tag':{ar:'يوميًا',en:'Daily'},
 'tip.label':{ar:'نصيحة استخدام',en:'How to use it well'},
 'home.open':{ar:'افتح البطاقة',en:'Open the card'},
 'stat.tools':{ar:'أداة في الدليل',en:'tools listed'},
 'stat.cats':{ar:'قسمًا',en:'categories'},
 'stat.free':{ar:'بخطة مجانية',en:'have a free tier'},
 'stat.paid':{ar:'مدفوعة فقط',en:'paid only'},
 'foot.left':{ar:'تم التحقق من جميع الأسعار من الصفحات الرسمية للأدوات بتاريخ',en:'Every price was read from the tools’ own pages on'}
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
  const legend = document.getElementById('legend');
  if (legend) legend.innerHTML = `<span class="legend-title">${t('legend.title')}</span>` +
    `<span class="lg"><i class="sw-free"></i>${t('legend.free')}</span>` +
    `<span class="lg"><i class="sw-tier"></i>${t('legend.tier')}</span>` +
    `<span class="lg"><i class="sw-paid"></i>${t('legend.paid')}</span>`;
}

function domainOf(x){
  try { return new URL(HOMES[x.id] || x.url).hostname.replace(/^www\./,''); } catch(e){ return ''; }
}
function logoSrc(x){
  if (x.icon) return x.icon;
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
      <img src="${logoSrc(x)}" alt="" data-explicit="${x.icon ? '1' : '0'}" loading="eager" onload="if(this.naturalWidth){this.parentElement.classList.add('is-loaded')}else{this.style.display='none';var m=this.parentElement.querySelector('.tile-mono');if(m)m.style.display='grid';this.parentElement.classList.add('is-loaded')}" onerror="this.onerror=null;this.src='${fallbackSrc(x)}'">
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
      ${x.tip ? `<div class="tip-box"><span class="tip-label">${t('tip.label')}</span><p>${x.tip[i]}</p></div>` : ''}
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

function featuredHTML(){
  const i = lang === 'ar' ? 0 : 1;
  const items = FEATURED.map(id => TOOLS.find(x => x.id === id)).filter(Boolean);
  if (!items.length) return '';
  return `<section class="home-block" id="home-top">
    <div class="cat-head"><h2>${t('home.featured')}</h2></div>
    <p class="cat-sub">${t('home.featuredSub')}</p>
    <div class="feature-row">${items.map(x => `
      <button type="button" class="feature-card is-${x.badge}" data-id="${x.id}">
        <span class="fc-logo"><img src="${logoSrc(x)}" alt="" loading="eager" onerror="this.onerror=null;this.src='${fallbackSrc(x)}'"></span>
        <span class="fc-body">
          <span class="fc-name">${x.name}</span>
          <span class="fc-what">${x.what[i]}</span>
          <span class="fc-price">${x.plans.length ? x.plans[0][i === 0 ? 1 : 2] : t('noprice')}</span>
        </span>
      </button>`).join('')}</div>
  </section>`;
}

function newsHTML(){
  if (!NEWS.length) return '';
  const k = lang === 'ar' ? 'ar' : 'en';
  const items = NEWS.slice().sort((a,b) => (a.d < b.d ? 1 : -1)).slice(0, 8);
  return `<section class="home-block" id="home-news">
    <div class="cat-head"><h2>${t('news.title')}</h2><span class="cat-count">${t('news.tag')}</span></div>
    <p class="cat-sub">${t('news.sub')}</p>
    <div class="news-list">${items.map((n, idx) => `
      <article class="news-card${idx === 0 ? ' is-new' : ''}">
        <div class="news-head">
          <span class="news-date">${fmtDate(n.d, lang)}</span>
          ${idx === 0 ? `<span class="news-flag">${t('news.new')}</span>` : ''}
        </div>
        <h3>${n[k].t}</h3>
        <p>${n[k].b}</p>
        ${n[k].l ? `<a class="news-link" href="${n[k].l}" target="_blank" rel="noopener">${n[k].lText || n[k].l}</a>` : ''}
      </article>`).join('')}</div>
  </section>`;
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
      .sort((a, b) => (PIN[b.id] || 0) - (PIN[a.id] || 0) || gFirst(b) - gFirst(a) || BADGE[a.badge] - BADGE[b.badge] || (RANK[b.id] || 3) - (RANK[a.id] || 3) || a.name.localeCompare(b.name))
      .filter(x => !q || (x.name + ' ' + x.what.join(' ') + ' ' + x.free.join(' ') + ' ' + x.cat + ' ' + (x.also||'')).toLowerCase().includes(q));
    if (!items.length) return;
    shown += items.length;
    html += `<section class="cat-block" id="cat-${c.id}">
      <div class="cat-head"><h2>${c[lang]}</h2><span class="cat-count">${items.length} ${t('tools')}</span></div>
      <p class="cat-sub">${LEADS[c.id][lang]}</p>
      <div class="icon-grid">${items.map(tile).join('')}</div>
    </section>`;
  });
  const homeTop = (route === 'all' && !q && !freeOnly) ? (featuredHTML() + newsHTML()) : '';
  document.getElementById('list').innerHTML = homeTop + html;
  document.getElementById('empty').style.display = shown ? 'none' : 'block';
  document.getElementById('count').textContent = `${shown} ${t('tools')}`;
}

document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName !== 'IMG') return;
  const mono = img.parentElement && img.parentElement.querySelector('.tile-mono');
  const explicit = img.getAttribute('data-explicit') === '1';
  if (mono && (img.src.indexOf('s2/favicons') !== -1 || explicit)) {
    img.style.display = 'none'; mono.style.display = 'grid';
    if (img.parentElement) img.parentElement.classList.add('is-loaded');
  }
}, true);
function render(){ applyStatic(); renderTabs(); renderStats(); renderList(); }
/* Sweep: any tile whose logo never arrived falls back to a clean monogram instead of an empty plate. */
function logoSweep(){
  document.querySelectorAll('.tool-tile').forEach(t => {
    const img = t.querySelector('img'), mono = t.querySelector('.tile-mono');
    if (!img || !mono) return;
    if (mono.style.display === 'grid') return;
    const dead = (img.complete && img.naturalWidth < 16) || (!img.complete && img.getAttribute('data-age') === 'late');
    if (dead) {
      img.style.display = 'none'; mono.style.display = 'grid';
      const p = t.querySelector('.tile-logo'); if (p) p.classList.add('is-loaded');
    }
  });
  document.querySelectorAll('.tool-tile img').forEach(i => { if (!i.complete) i.setAttribute('data-age','late'); });
}
setTimeout(logoSweep, 4000); setTimeout(logoSweep, 12000); setTimeout(logoSweep, 20000);

document.getElementById('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.set('lang','en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url.pathname + url.search + location.hash);
  render();
});
window.addEventListener('hashchange', () => { renderTabs(); renderList(); });
document.getElementById('list').addEventListener('click', e => {
  const f = e.target.closest('.feature-card');
  if (f) { openPanel(f.dataset.id); return; }
  const b = e.target.closest('.tool-tile');
  if (b) openPanel(b.dataset.id);
});
document.getElementById('scrim').addEventListener('click', closePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
document.getElementById('q').addEventListener('input', renderList);
document.getElementById('freeOnly').addEventListener('change', renderList);
render();
