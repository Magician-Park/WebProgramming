// #roof 같은 기존 분류 주소 뒤에 페이지 번호를 붙인다. 예: #roof/2
function paginate(items, group) {
  const size = 9;
  const total = Math.ceil(items.length / size);
  const requested = Number(location.hash.split('/')[1]);
  const current = Number.isInteger(requested) && requested >= 1 && requested <= total ? requested : 1;
  const nav = document.querySelector('.pagination');
  const en = document.documentElement.lang === 'en';
  nav.setAttribute('aria-label', en ? 'Pagination' : '페이지 이동');
  nav.hidden = total <= 1;
  nav.replaceChildren();

  function addButton(number, label, direction) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', label);
    if (direction) button.className = direction;
    else button.textContent = number;
    if (number === current) button.setAttribute('aria-current', 'page');
    button.disabled = number < 1 || number > total;
    button.onclick = () => {
      if (number !== current) location.hash = group + '/' + number;
    };
    nav.append(button);
  }

  if (!nav.hidden) {
    addButton(current - 1, en ? 'Previous page' : '이전 페이지', 'prev');
    for (let i = 1; i <= total; i++) addButton(i, en ? 'Page ' + i : i + '페이지');
    addButton(current + 1, en ? 'Next page' : '다음 페이지', 'next');
  }
  const start = (current - 1) * size;
  return items.slice(start, start + size);
}

window.addEventListener('hashchange', () => {
  if (!location.hash.includes('/')) return;
  requestAnimationFrame(() => {
    const list = document.querySelector('.pagination').previousElementSibling;
    list.focus({preventScroll: true});
    list.scrollIntoView();
  });
});
