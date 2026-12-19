(() => {
  const form = document.querySelector('#filters');
  const query = document.querySelector('#query');
  const type = document.querySelector('#type');
  const year = document.querySelector('#year');
  const count = document.querySelector('#count');
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  const papers = Array.from(document.querySelectorAll('.paper'), item => ({
    item, text: normalize(item.dataset.venue + ' ' + item.textContent + ' ' + Array.from(item.querySelectorAll('a'), a => a.href).join(' '))
  }));

  function filter() {
    const words = normalize(query.value).trim().split(/\s+/);
    let visible = 0;
    for (const { item, text } of papers) {
      item.hidden = (year.value && item.dataset.year !== year.value)
        || (type.value && item.dataset.type !== type.value)
        || !words.every(word => text.includes(word));
      if (!item.hidden) visible++;
    }
    count.textContent = visible ? visible + ' of ' + papers.length + ' results' : 'No matches. Try another term or clear the filters.';
  }

  form.hidden = false;
  form.addEventListener('input', filter);
  form.addEventListener('reset', () => requestAnimationFrame(filter));
  form.addEventListener('submit', event => event.preventDefault());
  filter();
})();
