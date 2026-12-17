// 협약사 리스트: 지역 버튼과 검색어로 표의 줄을 골라 보여 준다.
(() => {
  const rows = [...document.querySelectorAll('.partner-table tbody tr')];
  const buttons = document.querySelectorAll('.partner-filters button');
  const input = document.querySelector('#partner-search');
  const count = document.querySelector('#partner-count');
  const empty = document.querySelector('.partner-empty');
  if (!rows.length) return;
  // 협약사 이름과 주소는 고유명사라 영어 화면에서도 한국어 그대로 둔다.
  rows.forEach(row => row.querySelectorAll('th, .addr').forEach(cell => { cell.translate = false; }));
  let region = '전체';
  function apply() {
    const words = input.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const ok = (region === '전체' || row.dataset.region === region) && (!words || row.textContent.toLowerCase().includes(words));
      row.hidden = !ok;
      if (ok) shown++;
    }
    count.textContent = shown;
    empty.hidden = shown > 0;
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      region = button.dataset.region;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      fadeSwap([document.querySelector('.partner-table'), empty], apply);
    });
  }
  input.addEventListener('input', apply);
})();
