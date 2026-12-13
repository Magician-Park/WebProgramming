// 연혁: 화면에 보이는 연대를 왼쪽 메뉴에 표시한다.
(() => {
  const links = [...document.querySelectorAll('.hist-nav a')];
  const nav = document.querySelector('.hist-nav');
  const mark = id => links.forEach(a => {
    a.toggleAttribute('aria-current', a.hash === '#' + id);
    // 모바일 가로 메뉴에서 현재 연대가 가려지지 않게 옆으로만 민다.
    if (a.hash === '#' + id) nav.scrollTo({left: a.offsetLeft - 20, behavior: 'smooth'});
  });
  const seen = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting && mark(e.target.id));
  }, {rootMargin: '-45% 0px -50% 0px'});
  document.querySelectorAll('.hist-era').forEach(era => seen.observe(era));
  mark(links[0].hash.slice(1));
})();
