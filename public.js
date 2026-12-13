// 관급 현장마다 시공 영상을 붙인다. 처음엔 썸네일만, 누르면 그 자리에서 재생된다.
(() => {
  const { player, external, bind, find } = fieldMedia;
  for (const slot of document.querySelectorAll('[data-case-film]')) {
    const film = find(slot.dataset.caseFilm);
    if (!film) continue;
    slot.innerHTML = `${player(film)}<figcaption><span>${slot.dataset.place}</span>${external(film[0])}</figcaption>`;
  }
  bind(document.querySelector('main'));
})();
