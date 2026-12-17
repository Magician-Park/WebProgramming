// 상단 메뉴: 6개 묶음. [메뉴 이름, 눌렀을 때 갈 곳, [하위 이름, 주소]...]
const menu = [
  ['회사소개', 'ceo.html', [['CEO 인사말','ceo.html'],['회사소개','company.html'],['연혁','history.html'],['회사비전','vision.html'],['ESG 경영','esg.html'],['회사VR','vr.html']]],
  ['기술공법', 'method.html', [['루프가드 (지붕방수)','method.html#roofguard'],['월터가드 (외벽보수방수)','method.html#wallguard'],['펜터가드 (지하주차장 포장)','method.html#penterguard'],['로드가드 (미끄럼방지 포장)','method.html#roadguard'],['폴리우레아 (친환경 방수재)','method.html#polyurea'],['특허 및 인증','cert.html']]],
  ['시공사례', 'videos.html', [['전체 영상','videos.html#all'],['지붕방수(루프가드)','videos.html#roof'],['외벽보수/방수(월터가드)','videos.html#wall'],['바닥재(펜터가드/로드가드)','videos.html#floor'],['에어레카(드론 검사)','videos.html#air'],['회사 소개 영상','videos.html#company'],['관급 시공사례 <small class="gov">조달청</small>','public.html']]],
  ['시공문의', 'contact.html', [['ROOF GUARD 시방서','spec.html'],['견적 문의','contact.html#form'],['E-카탈로그','catalog.html'],['자주 묻는 질문','faq.html']]],
  ['협력기업', 'partner.html', [['협약사 리스트','partner.html#list'],['협약 문의','partner-contact.html']]],
  ['소식', 'news.html', [['소식','news.html'],['언론보도','press.html']]]
];
const file = href => href.split(/[?#]/)[0];
const page = location.pathname.split('/').pop() || 'index.html';
const here = page === 'article.html' ? 'press.html' : page; // 기사 상세는 언론보도 메뉴로 표시
const group = menu.find(([, top, items]) => top === here || items.some(([, href]) => file(href) === here));
const quoteLink = '<a class="quote" href="contact.html#form">견적 문의</a>';
// KR | EN 전환: 고른 언어는 localStorage에 남겨 다른 페이지에서도 유지한다.
const lang = localStorage.getItem('lang') === 'en' ? 'en' : 'ko';
// 영어 화면은 공식 영문 사이트의 PENTECH 로고를 쓴다.
const logo = lang === 'en' ? '<img src="logo-en.webp" alt="펜테크 홈" width="146" height="29">' : '<img src="logo.webp" alt="펜테크 홈" width="146" height="38">';
const langSwitch = `<div class="lang" role="group" aria-label="언어 선택">${[['ko', 'KR', '한국어'], ['en', 'EN', 'English']].map(([code, label, name]) =>
  `<button type="button" data-lang="${code}" lang="${code}" aria-label="${name}" aria-pressed="${code === lang}">${label}</button>`).join('')}</div>`;
document.querySelector('header').innerHTML = `<div class="headrow wrap">
<a href="index.html">${logo}</a>
<nav id="navigation" aria-label="주 메뉴">${menu.map(entry => `<div class="menu"><a class="top" href="${entry[1]}" ${entry === group ? 'aria-current="page"' : ''}>${entry[0]}</a>
<div class="sub">${entry[2].map(([label, href], i) => `<a href="${href}" style="--i:${i}">${label}</a>`).join('')}</div></div>`).join('')}</nav>
<div class="actions">${quoteLink}${langSwitch}
<button id="toggle" aria-label="메뉴" aria-expanded="false" aria-controls="navigation"><i></i><i></i></button></div></div>`;

// 하위 페이지 머리 그림 아래에 같은 묶음의 페이지 탭을 붙인다.
const cover = document.querySelector('.info-cover, .video-cover');
if (cover && group && !document.querySelector('.field-tabs:not([hidden])')) {
  const items = group[2];
  cover.insertAdjacentHTML('afterend', `<nav class="wrap subnav" aria-label="${group[0]} 메뉴">${items.map(item =>
    `<a href="${item[1]}">${item[0]}</a>`).join('')}</nav>`);
  // 같은 페이지 안에서 탭을 눌러 #위치가 바뀌면 선택 표시도 따라간다.
  const markTab = () => {
    // 공법 안내의 분야 주소(#roof 등)는 대표 공법 탭에 표시하고, 에어레카(#air·#aireka)는 메뉴에 없어 표시하지 않는다.
    // 시공 사례(영상)는 쪽 번호(#roof/2)를 떼고 보며, 주소에 분류가 없으면 '전체 영상'이다.
    const hash = here === 'videos.html' ? location.hash.split('/')[0] || '#all' : location.hash;
    const alias = here === 'method.html' && { '#roof': '#roofguard', '#wall': '#wallguard', '#floor': '#penterguard', '#air': '-', '#aireka': '-' }[hash];
    const current = items.find(([, href]) => href === here + (alias || hash)) || (alias === '-' ? null : items.find(([, href]) => file(href) === here));
    document.querySelectorAll('.subnav a').forEach((link, i) => items[i] === current ? link.setAttribute('aria-current', 'page') : link.removeAttribute('aria-current'));
    // 휴대폰에서 한 줄로 밀리는 탭 바는 선택된 탭이 보이게 옆으로 옮겨 둔다
    const nav = document.querySelector('.subnav'), on = nav.querySelector('[aria-current]');
    if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 20;
  };
  markTab();
  window.addEventListener('hashchange', markTab);
}

const trigger = document.querySelector('#toggle');
function setMenu(open){
  trigger.setAttribute('aria-expanded',String(open));
  document.querySelector('#navigation').classList.toggle('expanded',open);
  if(open) document.querySelector('#navigation a').focus();
}
trigger.onclick = () => setMenu(trigger.getAttribute('aria-expanded')==='false');
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && trigger.getAttribute('aria-expanded')==='true'){
    setMenu(false);
    trigger.focus();
  }
});
// 탭·필터·페이지 번호로 내용이 바뀔 때: 내용을 바로 바꾸고, 화면 안에 보이는 새 내용을 아래에서 떠오르게 한다.
// 카드 목록(영상·기사·질문)은 카드를 왼쪽부터 차례로, 그 밖의 내용(공법 설명·협약사 표)은 영역째 올린다. 움직임 줄이기 설정이면 바로 바꾼다.
function riseSwap(targets, update) {
  update();
  const els = [].concat(targets).filter(Boolean);
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const CARDS = '.film-card, .press-card, .questions details';
  const inView = el => { const r = el.getBoundingClientRect(); return r.height && r.top < innerHeight && r.bottom > 0; };
  // 스크롤 등장(.rise)이 붙고(MutationObserver) 쪽 번호 이동 스크롤(pagination.js)이 끝난 다음 프레임에서 화면 안의 것만 직접 올린다(두 번 떠오르지 않게).
  requestAnimationFrame(() => {
    const cards = els.flatMap(el => el.matches(CARDS) ? [el]
      : el.matches('.field-body') && !el.firstElementChild?.matches('.film-grid') ? [] // 공법 설명 뒤에 붙은 영상 카드는 영역째 올린다
      : [...el.querySelectorAll(CARDS)]).filter(el => !el.hidden && inView(el));
    (cards.length ? cards : els.filter(el => !el.hidden && inView(el))).forEach((el, k) => {
      el.classList.remove('rise', 'risen');
      el.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay: Math.min(k, 5) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  });
}
// 오른쪽 아래에 늘 떠 있는 맨 위로 버튼
document.body.insertAdjacentHTML('beforeend', `<button type="button" class="to-top" aria-label="맨 위로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>TOP</button>`);
document.querySelector('.to-top').addEventListener('click', () => scrollTo({ top: 0 }));
document.querySelector('footer').innerHTML = `<div class="wrap footrow">
<a class="footlogo" href="index.html">${logo}</a>
<div class="footinfo"><dl>
<div><dt>본사 &amp; 기업부설연구소</dt><dd>인천광역시 서해구 보도진로73번길 10</dd></div>
<div><dt>제2공장</dt><dd>인천광역시 서해구 백범로810번길 27-1</dd></div>
<div><dt>고객문의</dt><dd><a href="tel:1599-7041">1599-7041</a></dd></div>
</dl><small>Copyright 펜테크. All rights reserved.</small></div>
<div class="footsns">
<a href="https://blog.naver.com/p5727804" target="_blank" rel="noopener" aria-label="펜테크 네이버 블로그"><svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true"><path fill="#5aac33" d="M10 2h28a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H29l-5 11-5-11h-9a8 8 0 0 1-8-8V10a8 8 0 0 1 8-8z"/><text x="24" y="26" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-weight="900" font-size="17" letter-spacing="-.5">blog</text></svg></a>
<a href="https://www.youtube.com/@roofmanTV" target="_blank" rel="noopener" aria-label="옥상남TV 유튜브"><svg width="28" height="22" viewBox="0 0 28 20" aria-hidden="true"><path fill="#ff0000" d="M27.4 3.1A3.5 3.5 0 0 0 25 .6C22.8 0 14 0 14 0S5.2 0 3 .6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9A3.5 3.5 0 0 0 3 19.4c2.2.6 11 .6 11 .6s8.8 0 11-.6a3.5 3.5 0 0 0 2.4-2.5c.6-2.2.6-6.9.6-6.9s0-4.7-.6-6.9Z"/><path fill="white" d="M11.2 14.3V5.7L18.5 10z"/></svg></a>
</div></div>`;

document.addEventListener('focusin', event => {
  if (!event.target.closest('.headrow')) setMenu(false);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.headrow')) setMenu(false);
});

document.querySelectorAll('.lang button').forEach(button => button.onclick = () => {
  if (button.dataset.lang === lang) return;
  localStorage.setItem('lang', button.dataset.lang);
  location.reload();
});

// 영어 화면: en.js 사전(한국어 원문 → 영어)으로 글자·속성을 바꾼다. 나중에 JS가 그리는 내용은 MutationObserver로 따라 바꾼다.
const HANGUL = /[가-힣]/;
const INLINE = /^(A|B|STRONG|EM|I|U|BR|SMALL|SPAN|MARK|SUP|SUB)$/;
const ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];
const norm = text => text.replace(/\s+/g, ' ').trim();
// 글자와 굵은 글씨·링크가 섞인 문장은 문장 단위(innerHTML)로 바꿔야 영어 어순이 자연스럽다.
const rich = el => [...el.childNodes].some(n => n.nodeType === 3 && HANGUL.test(n.data)) && el.children.length > 0 && [...el.querySelectorAll('*')].every(c => INLINE.test(c.tagName) && !c.id); // id가 있는 칸은 JS가 붙잡고 있으므로 통째로 바꾸지 않는다
function translate(node, dict) {
  if (node.nodeType === 3) {
    const key = norm(node.data);
    if (!HANGUL.test(key)) return;
    const rule = (window.EN_RULES || []).find(([pattern]) => pattern.test(key));
    const value = dict[key] || (rule && key.replace(...rule));
    if (value) node.data = node.data.match(/^\s*/)[0] + value + node.data.match(/\s*$/)[0];
    return;
  }
  if (node.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(node.tagName) || node.getAttribute('translate') === 'no') return;
  ATTRS.forEach(name => {
    const key = norm(node.getAttribute(name) || '');
    if (!HANGUL.test(key)) return;
    if (dict[key]) node.setAttribute(name, dict[key]);
  });
  if (rich(node)) {
    const key = norm(node.innerHTML);
    if (dict[key]) return node.innerHTML = dict[key];
  }
  [...node.childNodes].forEach(child => translate(child, dict));
}

// 다른 페이지로 넘어오면 첫 화면에 보이는 글씨(제목·설명·탭·버튼 등)가 위에서부터 차례로 아래에서 떠오른다. 사진·배경은 그대로 둔다.
// 글 덩어리 단위로 묶어 올리고(문단 안의 굵은 글씨·링크는 문단째), 스크롤 등장(.rise)을 기다리는 것은 건너뛴다.
// #polyurea 같은 바로가기는 브라우저가 그 위치로 스크롤한 뒤에 화면 안을 재도록 다음 프레임(그리기 직전)에 잰다.
function enterText() { requestAnimationFrame(() => {
  const root = document.documentElement;
  if (!document.querySelector('.intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let target = null; try { if (location.hash) target = document.querySelector(decodeURIComponent(location.hash)); } catch {}
    target?.scrollIntoView({ behavior: 'instant' }); // 바로가기 위치로 먼저 옮겨야 그 화면의 글씨를 띄운다
    // 머리글(과 붙어 있는 탭 바) 뒤에 가려진 글씨는 빼고 잰다
    const head = document.querySelector('body>header').getBoundingClientRect().bottom, sub = document.querySelector('.subnav')?.getBoundingClientRect();
    const covered = sub && sub.top <= head + 1 ? sub.bottom : head;
    const BLOCK = 'h1,h2,h3,h4,h5,h6,p,li,a,button,summary,figcaption,dt,dd,th,td,label,blockquote';
    const seen = new Set(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, // 머리글·꼬리말·맨 위로 버튼·스크립트는 빼고
      { acceptNode: n => n.data.trim() && !n.parentElement.closest('body>header, body>footer, .to-top, script, style, dialog') ? 1 : 2 });
    while (walk.nextNode()) { const p = walk.currentNode.parentElement; seen.add(p.closest(BLOCK) || p); }
    [...seen].filter(el => ![...seen].some(o => o !== el && o.contains(el)) && !el.closest('.rise, [hidden]'))
      .map(el => [el, el.getBoundingClientRect()]).filter(([, r]) => r.height && r.top < innerHeight && r.bottom > covered)
      .sort(([, a], [, b]) => a.top - b.top || a.left - b.left)
      // 한 줄씩 천천히: 1.1초 동안 50px 올라오고, 다음 글씨는 0.11초 뒤에 이어서(11번째부터는 함께)
      .forEach(([el], k) => el.animate([{ opacity: 0, transform: 'translateY(50px)' }, { opacity: 1, transform: 'none' }],
        { duration: 1100, delay: 120 + Math.min(k, 10) * 110, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' }));
  }
  root.classList.add('entered');
}); }
if (lang !== 'en') document.addEventListener('DOMContentLoaded', enterText); // defer 스크립트라 아직 안 지났다. 다른 스크립트가 본문을 다 그린 뒤에 잰다

if (lang === 'en') {
  document.documentElement.lang = 'en';
  document.documentElement.classList.add('en-wait');
  const script = document.createElement('script');
  script.src = 'en.js?v=91';
  const loaded = new Promise(done => { script.onload = script.onerror = done; });
  document.head.append(script);
  const ready = new Promise(done => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', done) : done());
  Promise.all([loaded, ready]).then(() => {
    const dict = window.EN || {};
    document.title = dict[norm(document.title)] || document.title;
    translate(document.body, dict);
    new MutationObserver(changes => changes.forEach(change => {
      // 부모째 다시 보면 <br>이 섞인 문장(슬라이드 제목 등)도 문장 단위로 바뀐다.
      if (change.type === 'childList') translate(change.target, dict);
      else if (change.type === 'characterData') translate(change.target, dict);
      else {
        const key = norm(change.target.getAttribute(change.attributeName) || '');
        if (dict[key]) change.target.setAttribute(change.attributeName, dict[key]);
      }
    })).observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRS });
    document.documentElement.classList.remove('en-wait');
    enterText();
  });
}

// 스크롤 등장: 카드·목록이 화면에 들어오면 아래에서 올라온다. 같이 들어온 것끼리 왼쪽부터 차례로.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.addEventListener('DOMContentLoaded', () => {
  const RISE = ['.fields a', '#project .hero-grid > *', '.band .panel', '.case-grid article', '.patents p', '.quick a', '.steps li', '.cert-grid figure', '.cards .card',
    '.esg-row', '.esg-list li', '.esg-circles li', '.co-row', '.ceo-gallery > *', '.vs-cards li', '.hist-year',
    'section.case', '.spec-features li', '.spec-steps li', '.spec-checks li', '.spec-files .file',
    '.press-card', '.film-card', '.rg-defects li', '.rg-cases', '.questions details'].join();
  const seen = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).map(e => e.target)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
      .forEach((el, k) => { el.style.setProperty('--i', Math.min(k, 5)); el.classList.add('risen'); seen.unobserve(el); });
  }, {threshold: .15});
  // 다 올라오면 클래스를 떼어 카드 자체의 hover 전환이 그대로 동작하게 한다
  document.addEventListener('transitionend', e => {
    if (e.propertyName === 'opacity' && e.target.classList.contains('risen')) { e.target.classList.remove('rise', 'risen'); e.target.style.removeProperty('--i'); }
  });
  const hide = (el, first) => {
    const box = el.getBoundingClientRect();
    // 처음부터 화면에 보이는 카드는 따로 띄우지 않는다: 하위 페이지는 본문 전체가 떠오르고(style.css page-rise) 겹치면 두 번 뜬다.
    // 첫 화면(본문 등장 효과 없음)의 영상 카드와 분야 바로가기만 첫 화면에서도 띄운다.
    if (first && box.height && box.top < innerHeight && box.bottom > 0 && !(document.querySelector('.intro') && el.matches('.film-card, .fields a'))) return;
    el.classList.add('rise'); seen.observe(el);
  };
  document.querySelectorAll(RISE).forEach(el => hide(el, true));
  // 탭·페이지를 바꿔 새로 그린 카드도 올린다
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches(RISE)) hide(n);
    n.querySelectorAll(RISE).forEach(el => hide(el));
  }))).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });

  // 탭·필터·페이지 번호로 내용이 바뀔 때의 전환은 riseSwap(위) 하나만 쓴다.
});

// 탭 아래 파란 바: 바 하나를 두고, 선택이 바뀌거나 마우스·키보드로 다른 탭에 가면 그 자리로 미끄러지게 옮긴다.
// 상단 메뉴, 하위 페이지 탭(.subnav), 분야 탭(.field-tabs)에 쓴다. 탭 내용이 나중에 그려져도 다시 붙는다.
function glide(nav, current, itemOf) {
  const bar = document.createElement('i');
  bar.className = 'glide';
  bar.setAttribute('aria-hidden', 'true');
  nav.classList.add('gliding');
  let hover = null;
  const place = () => {
    if (!bar.isConnected) nav.append(bar);
    const el = hover || nav.querySelector(current);
    if (!el || !el.offsetWidth) { bar.style.opacity = 0; return; }
    if (bar.style.opacity !== '1') bar.classList.remove('ready'); // 숨어 있다가 나타날 때는 미끄러지지 않고 그 자리에서 나타난다
    const n = nav.getBoundingClientRect(), r = el.getBoundingClientRect();
    bar.style.width = r.width + 'px';
    bar.style.transform = `translate(${r.left - n.left + nav.scrollLeft}px,${r.bottom - n.top - bar.offsetHeight}px)`;
    bar.style.opacity = 1;
    bar.offsetWidth;
    bar.classList.add('ready');
  };
  nav.addEventListener('pointerover', e => { const el = itemOf(e.target); if (el && el !== hover) { hover = el; place(); } });
  nav.addEventListener('pointerleave', () => { hover = null; place(); });
  nav.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { hover = itemOf(e.target); place(); } });
  nav.addEventListener('focusout', () => { hover = null; place(); });
  new MutationObserver(place).observe(nav, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-current'] });
  new ResizeObserver(place).observe(nav);
  document.fonts?.ready.then(place);
  place();
}
const mainMenu = document.querySelector('#navigation');
if (mainMenu) glide(mainMenu, '.top[aria-current]', t => t.closest('.menu')?.querySelector('.top'));
document.querySelectorAll('.subnav, .field-tabs').forEach(nav => glide(nav, 'a[aria-current]', t => t.closest('a')));
