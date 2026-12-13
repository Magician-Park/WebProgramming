// 언론보도: 매체 버튼으로 거르고, 12건씩 더 보여 준다.
(() => {
  const cards = [...document.querySelectorAll('.press-card')];
  const buttons = document.querySelectorAll('.press-filters button');
  const more = document.querySelector('.press-more');
  const count = document.querySelector('#press-count');
  const step = 12;
  let source = '전체';
  let limit = step;
  function apply() {
    const match = cards.filter(card => source === '전체' || card.dataset.source === source);
    cards.forEach(card => { card.hidden = true; });
    match.forEach((card, i) => { card.hidden = i >= limit; });
    count.textContent = match.length;
    more.hidden = match.length <= limit;
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      source = button.dataset.source;
      limit = step;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      apply();
    });
  }
  more.addEventListener('click', () => {
    const first = cards.filter(card => card.hidden && (source === '전체' || card.dataset.source === source))[0];
    limit += step;
    apply();
    first?.querySelector('a').focus({ preventScroll: true });
  });
  apply();
})();
