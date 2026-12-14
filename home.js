(() => {
const { labels, player, external, bind, find } = fieldMedia;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const film = document.querySelector('.hero-film');
const origin = 'https://www.youtube-nocookie.com';
// 두 현장을 같은 그리드 칸에 배치해 긴 제목에 맞춰 높이를 확보한다.
const pairs = [
  ['7xTBTR9cNz8', '36cPU5Ue2kc'],
  ['ntsHWE8hDDk', 'ACqCK0UZCUY'],
  ['K12KtaUPbeA', 'EJSu142axtE']
];
for (const pair of pairs) {
  const key = find(pair[0])[1];
  const card = document.querySelector('#case-' + key);
  card.innerHTML = `<div class="case-bar"><strong>${labels[key]}</strong></div>
    <div class="case-track"></div>
    <div class="case-links"><a data-case="${pair[0]}" href="contact.html?part=${key}#form">비슷한 공사 문의</a>${external(pair[0])}</div>`;
  const track = card.querySelector('.case-track');
  pair.forEach((id, i) => {
    const item = find(id);
    const [, , , title, place] = item;
    const slide = document.createElement('div');
    slide.className = 'case-body';
    slide.inert = i !== 0;
    slide.innerHTML = `${player(item)}<h3>${place}</h3><p class="case-title-text">${title}</p>`;
    track.append(slide);
    bind(slide);
  });
}
const grid = document.querySelector('.case-grid');
const controls = document.querySelector('.case-controls');
const [back, forward, toggle] = controls.querySelectorAll('button');
let current = 0;
let automatic = !still;
let timer;
function schedule() {
  clearTimeout(timer);
  if (!automatic || document.hidden || !visible) return;
  timer = setTimeout(() => {
    if (grid.querySelector('iframe, .case-body:focus-within, .case-links:focus-within, .case-links:hover') || document.querySelector('#apply[open]')) {
      schedule();
      return;
    }
    advance(1);
  }, 6000);
}
function advance(direction) {
  current = (current + direction + 2) % 2;
  controls.querySelector('span').textContent = current ? '02 / 02' : '01 / 02';
  for (const track of grid.querySelectorAll('.case-track')) {
    const old = track.children[1-current];
    const next = track.children[current];
    const frame = old.querySelector('iframe');
    if (frame) {
      frame.remove();
      old.querySelector('button').hidden = false;
    }
    old.inert = true;
    next.inert = false;
    const id = next.querySelector('[data-film]').dataset.film;
    const links = track.parentElement.querySelector('.case-links');
    links.querySelector('[data-case]').dataset.case = id;
    links.querySelector('.film-external').href = 'https://www.youtube.com/watch?v=' + id;
    if (!still) {
      next.animate([{transform:'translateX('+direction*100+'%)'},{transform:'translateX(0)'}],{duration:480,easing:'ease-out'});
      old.animate([{visibility:'visible',transform:'translateX(0)'},{visibility:'visible',transform:'translateX('+(-direction*100)+'%)'}],{duration:480,easing:'ease-out'});
    }
  }
  schedule();
}
function updateToggle() {
  toggle.setAttribute('aria-label', automatic ? '자동 전환 일시정지' : '자동 전환 시작');
  toggle.querySelector('path').setAttribute('d', automatic ? 'M8 5v14M16 5v14' : 'M7 4v16l12-8z');
  schedule();
}
let visible = false;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(grid);
document.addEventListener('visibilitychange', schedule);
back.onclick = () => advance(-1);
forward.onclick = () => advance(1);
toggle.onclick = () => { automatic = !automatic; updateToggle(); };
updateToggle();
bind(film);
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) film.querySelector('iframe')?.contentWindow.postMessage(
    JSON.stringify({event:'command', func:'pauseVideo', args:[]}), origin);
}).observe(film);

// 다른 영상을 재생하면 이전 플레이어를 표지로 되돌린다.
document.querySelector('main').addEventListener('click', event => {
  if (!event.target.closest('button[data-film]')) return;
  const previous = document.querySelector('main .film-player iframe');
  if (previous) {
    previous.previousElementSibling.hidden = false;
    previous.remove();
  }
}, true);

// 견적 신청 창: 이 페이지의 contact.html#form 링크는 페이지를 떠나지 않고 창을 띄운다
const dialog = document.querySelector('#apply');
const form = dialog.querySelector('form');
let selected;
function updateContext() {
  const context = dialog.querySelector('#case-context');
  context.hidden = !selected || form.elements.type.value !== 'quote' || form.elements.part.value !== selected[1];
}
form.addEventListener('change', updateContext);

function openApply(url, caseId) {
  const video = document.querySelector('main .film-player iframe');
  video?.contentWindow.postMessage(JSON.stringify({event:'command', func:'pauseVideo', args:[]}), origin);
  const context = dialog.querySelector('#case-context');
  selected = find(caseId);
  context.textContent = selected ? '참고 현장 · ' + selected[4] + ' / ' + labels[selected[1]] : '';
  for (const select of form.querySelectorAll('select')) {
    const choice = url.searchParams.get(select.name);
    select.value = [...select.options].some(option => option.value === choice) ? choice : select.options[0].value;
    select.dispatchEvent(new Event('change'));
  }
  updateContext();
  dialog.showModal();
  dialog.scrollTop = 0;
}
function closeApply() {
  if (dialog.classList.contains('closing')) return;
  dialog.classList.add('closing');
  setTimeout(() => {
    dialog.close();
    dialog.classList.remove('closing');
    form.reset();
  }, still ? 0 : 280);
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const url = new URL(link.href);
  if (!url.pathname.endsWith('/contact.html') || url.hash !== '#form') return;
  event.preventDefault();
  openApply(url, link.dataset.case);
});
dialog.addEventListener('cancel', event => { event.preventDefault(); closeApply(); });
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('[data-close]')) closeApply();
});

})();

// 4초마다 왼쪽으로 넘겨 다음 분야를 보여 주고, 화살표로 직접 고를 수도 있다.
(() => {
  const intro = document.querySelector('.intro-text');
  const title = intro.querySelector('h1');
  const description = intro.querySelector('p');
  const link = intro.querySelector('a');
  const label = intro.querySelector('.kicker');
  const controls = document.querySelector('.slide-nav');
  const slides = [
    ['', label.textContent, title.innerHTML, description.textContent, link.firstChild.data, '#tech'],
    ['hero-facade.jpg', 'AIREKA', '외벽의 작은 균열도<br>드론으로 찾습니다', '드론 촬영과 AI 분석으로 균열 위치와 길이를 확인하고 보수 범위를 정합니다.', '프로젝트 50 보기 ', '#project'],
    ['hero-floor.jpg', 'FLOOR SYSTEM', '사람과 차가 다니는<br>바닥을 더 안전하게', '주차장 바닥재부터 보행로 미끄럼 방지 포장까지, 현장에 맞는 공법을 확인하세요.', '바닥 공법 보기 ', '#floor']
  ];
  let index = 0;
  function move(step) {
    index = (index + step + slides.length) % slides.length;
    const [image, category, heading, copy, action, target] = slides[index];
    const city = document.querySelector('.city:not(.leaving)');
    const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 지금 배경을 복제해 밀어내고 새 배경을 반대쪽에서 들여온다(다음은 왼쪽으로, 이전은 오른쪽으로).
    document.querySelectorAll('.city.leaving').forEach(old => old.remove());
    if (motion) {
      const old = city.cloneNode();
      old.classList.add('leaving');
      city.before(old);
      const slide = {duration: 600, easing: 'cubic-bezier(.4,0,.2,1)'};
      old.animate([{transform: 'none'}, {transform: `translateX(${-step * 100}%)`}], slide).onfinish = () => old.remove();
      city.animate([{transform: `translateX(${step * 100}%)`}, {transform: 'none'}], slide);
    }
    city.style.backgroundImage = image ? 'url(' + image + ')' : '';
    label.textContent = category;
    title.innerHTML = heading;
    description.textContent = copy;
    link.firstChild.data = action;
    link.href = target;
    controls.querySelector('span').textContent = String(index + 1).padStart(2, '0');
    controls.style.setProperty('--progress', (index + 1) / slides.length * 100 + '%');
    if (motion) {
      intro.animate([{opacity:0,transform:`translateX(${step * 60}px)`},{opacity:1,transform:'none'}],{duration:500,delay:150,easing:'ease-out',fill:'backwards'});
    }
  }
  // 배너에 마우스나 키보드 포커스가 있거나 신청 창이 열려 있거나 탭이 숨겨지면 넘기지 않고,
  // 화살표를 누르면 다시 4초를 센다. 재생/일시정지 버튼으로 자동 전환을 끄고 켠다(동작 줄이기 설정이면 꺼진 채 시작).
  const banner = document.querySelector('.intro');
  const [back, forward, toggle] = controls.querySelectorAll('button');
  let automatic = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;
  function schedule() {
    clearTimeout(timer);
    if (!automatic || document.hidden) return;
    timer = setTimeout(() => {
      // 마우스로 누른 버튼에 남은 포커스는 빼고, 키보드 포커스(:focus-visible)만 멈춤으로 본다
      if (banner.matches(':hover') || banner.querySelector(':focus-visible') || document.querySelector('#apply[open]')) return schedule();
      intro.setAttribute('aria-live', 'off'); // 자동 전환은 화면 읽기 프로그램이 매번 읽지 않게 한다
      move(1);
      schedule();
    }, 4000);
  }
  function updateToggle() {
    toggle.setAttribute('aria-label', automatic ? '자동 전환 일시정지' : '자동 전환 시작');
    toggle.querySelector('path').setAttribute('d', automatic ? 'M8 5v14M16 5v14' : 'M7 4v16l12-8z');
    schedule();
  }
  const pick = step => { intro.setAttribute('aria-live', 'polite'); move(step); schedule(); };
  back.onclick = () => pick(-1);
  forward.onclick = () => pick(1);
  toggle.onclick = () => { automatic = !automatic; updateToggle(); };
  document.addEventListener('visibilitychange', schedule);
  updateToggle();
})();

// 패널이 올라온 뒤 첫 카운트와 동시에 숫자를 공개한다.
if (document.documentElement.classList.contains('count-stats')) {
  const count = new IntersectionObserver(entries => {
    let immediate = 0;
    for (const {isIntersecting, target} of entries) {
      if (!isIntersecting) continue;
      count.unobserve(target);
      const panel = target.closest('.panel');
      // 처음부터 보이는 패널은 공통 등장 효과가 생략되므로 간격만 따로 준다.
      const delay = panel && !panel.classList.contains('rise') ? immediate++ * 171 : 0;
      const start = () => {
        if (document.documentElement.classList.contains('en-wait') || target.closest('.rise')) {
          requestAnimationFrame(start);
          return;
        }
        const text = target.textContent;
        const [first, last] = text.match(/\d+/g).map(Number);
        const t0 = performance.now();
        const tick = now => {
          const progress = Math.min(1, Math.max(0, (now - t0) / (panel ? 786 : 1400)));
          if (progress === 1) {
            target.textContent = text;
            return;
          }
          // 범위는 두 수의 간격을 유지하고, 1일은 소수 단위로 센다.
          const value = panel
            ? text.replace(/\d+/g, n => first === 1
                ? (Math.floor(progress * 10) / 10).toFixed(1)
                : Math.floor(first * progress) + (last ? Number(n) - first : 0))
            : text.replace(/\d+/g, n => Math.max(1, Math.round(n * (1 - (1 - progress) ** 3))));
          if (target.textContent !== value) target.textContent = value;
          requestAnimationFrame(tick);
        };
        tick(t0);
        panel?.classList.add('lit');
      };
      if (delay) setTimeout(start, delay);
      else start();
    }
  }, {threshold: .6});
  // 영어 번역이 배너 제목을 통째로 바꾸며 <b>를 새로 만들므로, 번역이 끝난 뒤의 요소를 지켜본다.
  const watch = () => document.documentElement.classList.contains('en-wait')
    ? requestAnimationFrame(watch)
    : document.querySelectorAll('#campaign b, .stat b').forEach(b => count.observe(b));
  watch();
}
