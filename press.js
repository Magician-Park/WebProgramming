// 매체와 페이지를 주소에 남겨 기사에서 돌아와도 같은 목록을 보여 준다.
(() => {
  const cards = [...document.querySelectorAll('.press-card')];
  const buttons = [...document.querySelectorAll('.press-filters button')];
  const count = document.querySelector('#press-count');
  const group = button => button.dataset.source === '전체' ? 'all' : encodeURIComponent(button.dataset.source);
  function apply(animate) {
    const hash = location.hash.slice(1).split('/')[0];
    const active = buttons.find(button => group(button) === hash) || buttons[0];
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
    animate ? riseSwap(document.querySelector('.press-grid'), () => draw(active)) : draw(active);
  }
  function draw(active) {
    const source = active.dataset.source;
    const match = cards.filter(card => source === '전체' || card.dataset.source === source);
    cards.forEach(card => { card.hidden = true; });
    for (const card of paginate(match, group(active))) {
      card.hidden = false;
      const article = card.querySelector('a[href^="article.html"]');
      if (article) article.setAttribute('href', 'article.html' + article.search + location.hash);
    }
    count.textContent = match.length;
  }
  for (const button of buttons) {
    button.onclick = () => { location.hash = group(button); };
  }
  window.addEventListener('hashchange', () => apply(true));
  apply();
})();
