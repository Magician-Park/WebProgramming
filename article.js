// 언론보도 기사 상세: article.html?id=N 을 press-articles.js 데이터로 채움
(() => {
  const id = new URLSearchParams(location.search).get('id');
  document.querySelector('.art-back a').hash = location.hash;
  const a = (window.PRESS_ARTICLES || {})[id];
  const $ = (x) => document.getElementById(x);
  if (!a) { $('a-title').textContent = '기사를 찾을 수 없습니다.'; return; }
  document.title = a.title + ' | 펜테크';
  $('a-src').textContent = a.source;
  $('a-date').textContent = a.date;
  $('a-date').dateTime = a.date.replaceAll('.', '-');
  $('a-title').textContent = a.title;
  // 본문이 없는 기사는 목록 사진과 안내만 보여 줌
  $('a-body').innerHTML = a.html || `<img src="img/press/${id}.webp" alt=""><p>기사 본문은 준비 중입니다.</p>`;
})();
