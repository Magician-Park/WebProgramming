// 시공단면도: 화면에 들어오면 층을 아래부터 쌓고, 번호를 가리키면 해당 층만 강조한다.
(() => {
  const stack = document.querySelector('.stack');
  if (!stack) return;
  const layers = stack.querySelectorAll('.layer');
  const legend = document.querySelectorAll('.stack-legend li');
  const pack = document.querySelector('[data-action=pack]');
  stack.classList.add('ready');
  function setPack(on) {
    stack.classList.toggle('packed', on);
    pack.setAttribute('aria-pressed', String(on));
    pack.textContent = on ? '펼쳐 보기' : '겹쳐 보기';
  }
  function play() {
    stack.classList.add('reset');
    stack.classList.remove('built');
    setPack(false);
    stack.getBoundingClientRect();
    stack.classList.remove('reset');
    requestAnimationFrame(() => stack.classList.add('built'));
  }
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    play();
    observer.disconnect();
  }, { threshold: 0.35 }).observe(stack);
  document.querySelector('[data-action=replay]').onclick = play;
  pack.onclick = () => { stack.classList.add('built'); setPack(!stack.classList.contains('packed')); };
  function focus(k) {
    layers.forEach(g => { g.classList.toggle('dim', !!k && g.dataset.k !== k); g.classList.toggle('lit', g.dataset.k === k); });
    legend.forEach(li => li.classList.toggle('on', li.dataset.k === k));
  }
  for (const item of [...legend, ...layers]) {
    item.addEventListener('mouseenter', () => focus(item.dataset.k));
    item.addEventListener('mouseleave', () => focus(null));
    item.addEventListener('focus', () => focus(item.dataset.k));
    item.addEventListener('blur', () => focus(null));
  }
})();
