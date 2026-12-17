(() => {
  const {films, topics, labels, player, external, bind, bullets, more, quote, find} = fieldMedia;
  const page = document.querySelector('.field-page');
  const tabs = page.querySelector('.field-tabs');
  const body = page.querySelector('.field-body');
  const gallery = page.dataset.page === 'videos';
  const groups = gallery ? {all:'전체', ...labels, company:'회사'} : labels;
  const keys = Object.keys(groups);
  const filtered = key => films.filter(f => key === 'all' || f[1] === key);
  // 상단 메뉴의 공법별 주소(method.html#roofguard 등)를 해당 탭과 글로 연결한다.
  const anchors = {'루프가드':'roofguard','월터가드':'wallguard','펜터가드':'penterguard','로드가드':'roadguard','폴리우레아':'polyurea','드론 · AI 균열 진단':'aireka'};
  const picks = {
    roof:['7xTBTR9cNz8','D3QtLHcFpRU','wRLu0gqleZE'],
    wall:['ntsHWE8hDDk','ACqCK0UZCUY','RK4e4IPsM9w'],
    floor:['EJSu142axtE','K12KtaUPbeA','FCAdFuHo1nE'],
    air:['gWuzqYtswSY','SAQTZVQ9Ebg','b615Dmhrm4k']
  };
  const guide = [
    '슁글·슬라브·기와·칼라강판 지붕에 시트를 붙이고 방수액을 스며들게 한 뒤 차열 상도로 마감합니다.',
    'ALC·적벽돌·노출 콘크리트·타일·드라이비트 외벽의 균열을 보수하고 방수 도료로 마감합니다.',
    '차량이 드나드는 지하주차장에 적용하는 저취 바닥재입니다.',
    '사람이 걷는 길에 골재가 드러나는 표면을 만들어 미끄러짐을 줄입니다.',
    '옥상부터 수조까지 복잡한 형태의 바탕에 액상 방수재를 분사합니다.',
    '드론으로 촬영한 아파트 외벽을 3D 단지 모형으로 살펴보고, 동별 보수 결과를 확인합니다.'
  ];
  // public.html(관급 시공사례)에 실린 영상: 목록에서도 관급 현장임을 썸네일에 표시한다. public.html 영상을 바꾸면 여기도 바꾼다.
  const publicFilms = ['wRLu0gqleZE','sOnqqD5pO6A','m5jXJ_SRzWg','wSZ9GYbHfoA','byK9A3CIBiQ','FCAdFuHo1nE','K12KtaUPbeA'];
  // 에어레카 분류 영상은 모두 주황 띠로 표시하고, 프로젝트 50(아파트 외벽 드론·AI 진단)을 공개하거나 실제 아파트에 쓴 영상은 이름도 밝힌다.
  const projectFilms = ['b615Dmhrm4k','n2dcunpMXis','gWuzqYtswSY','X99L_lvLhLU'];
  function card(film) {
    const [id,key,,title,place] = film;
    const flag = publicFilms.includes(id) ? '<span class="gov-flag">관급 시공사례</span>' : projectFilms.includes(id) ? '<span class="gov-flag p50-flag">에어레카 프로젝트 50</span>' : key === 'air' ? '<span class="gov-flag p50-flag">에어레카</span>' : '';
    return `<article class="film-card">${player(film)}${flag}
      <div class="film-caption"><span>${groups[key] || labels[key]}${place ? ' · '+place : ''}</span>${external(id)}</div>
      <h3>${title}</h3>
      ${gallery && labels[key] ? `<a class="film-quote" href="contact.html?part=${key}#form">견적 문의하기</a>` : ''}
    </article>`;
  }
  const grid = entries => `<div class="film-grid">${entries.map(card).join('')}</div>`;
  function method(key) {
    // method.html에 <template id="공법-detail">이 있으면 그 상세 내용을 그대로 쓴다.
    const detail = name => document.getElementById(anchors[name]+'-detail');
    const details = topics.map(([part,name,,, ,points],i) => part !== key ? '' : detail(name) ?
      `<article class="rg" id="${anchors[name]}">${detail(name).innerHTML}</article>` :
      `<article class="field-method" ${anchors[name] ? `id="${anchors[name]}"` : ''}><h2>${name}</h2><div><p>${guide[i]}</p>${bullets(points)}</div></article>`).join('');
    return `${details}<div class="field-related"><h2>관련 시공 영상</h2>${more(key)}</div>
      ${grid(picks[key].map(find))}<div class="film-actions">${quote(key)}</div>`;
  }
  tabs.innerHTML = keys.map(key => `<a href="#${key}">${groups[key]}${gallery ? ' <small>'+filtered(key).length+'</small>' : ''}</a>`).join('');
  let shown; // 지금 그려진 분류(영상 목록은 페이지 번호까지)
  function render(animate) {
    const hash = gallery ? location.hash.slice(1).split('/')[0] : location.hash.slice(1);
    const product = gallery ? null : topics.find(topic => anchors[topic[1]] === hash);
    const key = product ? product[0] : keys.includes(hash) ? hash : keys[0];
    Array.from(tabs.children).forEach(link => {
      if (link.hash === '#'+key) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    });
    const state = gallery ? location.hash : key;
    const draw = () => {
      body.innerHTML = gallery ? grid(paginate(filtered(key), key)) : method(key);
      bind(body);
      shown = state;
      if (product) document.getElementById(hash).scrollIntoView();
    };
    if (state === shown) { if (product) document.getElementById(hash).scrollIntoView(); return; } // 같은 분류 안의 공법으로만 이동
    animate ? riseSwap(body, draw) : draw();
  }
  tabs.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const index = keys.indexOf(e.target.hash.slice(1));
    const next = tabs.children[(index + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length];
    next.focus();
    next.click();
  };
  window.addEventListener('hashchange',() => render(true));
  render();
})();
