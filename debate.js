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
  const notice = document.querySelector('.toast');
  const fallback = document.getElementById('copy-fallback');
  const textarea = document.getElementById('copy-text');
  let timer;
  let copyTrigger;
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const href = new URL(location.href);
    href.hash = button.dataset.copy;
    const value = button.parentElement.querySelector('p').textContent + '\n' + href.href;
    try {
      await navigator.clipboard.writeText(value);
      notice.textContent = 'Comeback and section link copied.';
      clearTimeout(timer);
      timer = setTimeout(() => { notice.textContent = ''; }, 2500);
    } catch {
      copyTrigger = button;
      fallback.hidden = false;
      textarea.value = value;
      textarea.focus(); textarea.select();
    }
  }));
  document.getElementById('dismiss-copy').addEventListener('click', () => {
    fallback.hidden = true;
    if (copyTrigger) copyTrigger.focus();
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
