(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  function label() { button?.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'); }
  label();
  button?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('zv-theme', root.dataset.theme); } catch {}
    label();
  });

  const input = document.querySelector('#search');
  if (input) {
    const rows = [...document.querySelectorAll('[data-search-item]')];
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      let count = 0;
      rows.forEach(row => { row.hidden = !row.textContent.toLowerCase().includes(query); if (!row.hidden) count++; });
      document.querySelector('#search-status').textContent = count ? `${count} ${count === 1 ? 'result' : 'results'}` : 'No matches. Try “homelab”, “AI”, or “apps”.';
    });
  }

  // Mark post tiles from the last 7 days as New. The pages are static, so this runs on each visit.
  for (const time of document.querySelectorAll('.tile time[datetime]')) {
    const days = (Date.now() - new Date(time.dateTime).getTime()) / 86400000;
    // A post dated today can read as slightly in the future west of UTC, so allow a day's slack.
    if (days > -1 && days < 7) time.append(Object.assign(document.createElement('span'), { className: 'tag new', textContent: 'New' }));
  }
})();
