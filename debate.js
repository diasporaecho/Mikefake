(() => {
  const articles = [...document.querySelectorAll('.chapter')];
  const links = [...document.querySelectorAll('[data-chapter]')];
  const first = articles[0];
  function panelFor(hash) {
    return articles.find(article => '#' + article.id === hash);
  }
  function show(article, focus = false) {
    articles.forEach(item => { item.hidden = item !== article; });
    links.forEach(link => {
      if (link.dataset.chapter === article.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (focus) {
      article.querySelector('h3').focus({preventScroll:true});
      article.scrollIntoView({block:'start'});
    }
  }
  const initial = panelFor(location.hash);
  show(initial || first, Boolean(initial));
  document.querySelectorAll('[data-open], [data-chapter]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const article = panelFor(link.hash);
      if (!article) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      show(article, true);
    });
  });
  window.addEventListener('hashchange', () => {
    const article = panelFor(location.hash);
    if (article) show(article, true);
    else if (!location.hash) show(first);
  });
  // Each answer stays with its chapter as readers move around the page.
  document.querySelectorAll('.shot').forEach(shot => {
    const choices = shot.querySelector('.shot-choices');
    const buttons = [...choices.querySelectorAll('button')];
    const answer = choices.querySelector('[data-answer]');
    const status = shot.querySelector('.shot-status');
    const receipt = shot.querySelector('.shot-receipt');
    buttons.forEach(button => button.addEventListener('click', () => {
      for (const choice of buttons) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
      shot.classList.add('answered');
      status.textContent = button === answer
        ? 'You called it. ' + answer.textContent + '.'
        : 'The answer is ' + answer.textContent + '.';
      receipt.hidden = false;
    }));
    choices.hidden = false;
  });
  const dialog = document.getElementById('lightbox');
  const picture = document.getElementById('large-image');
  document.querySelectorAll('.zoom').forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    const figure = link.closest('figure');
    document.getElementById('dialog-title').textContent = figure.querySelector('b').textContent;
    document.getElementById('dialog-caption').textContent = figure.querySelector('figcaption span').textContent;
    picture.src = link.href; picture.alt = figure.querySelector('img').alt;
    dialog.showModal();
  }));
  document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }});
})();
