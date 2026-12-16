export function initFeatureExplorer() {
  const root = document.querySelector('[data-feature-explorer]');
  if (!root) return () => {};

  const buttons = Array.from(root.querySelectorAll('[data-feature-filter]'));
  const cards = Array.from(root.querySelectorAll('[data-feature-card]'));
  const counter = root.querySelector('[data-feature-count]');
  const total = cards.length;

  const applyFilter = (cluster) => {
    let visible = 0;
    cards.forEach((card) => {
      const matches = cluster === 'all' || card.dataset.cluster === cluster;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    buttons.forEach((btn) => {
      const isSelected = btn.dataset.featureFilter === cluster;
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (counter) {
      counter.textContent = `Menampilkan ${visible} dari ${total} fitur`;
    }
  };

  const onClick = (event) => {
    const btn = event.currentTarget;
    applyFilter(btn.dataset.featureFilter || 'all');
  };

  const onKeyDown = (event) => {
    const idx = buttons.indexOf(event.currentTarget);
    if (idx === -1) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (idx + 1) % buttons.length;
    else if (event.key === 'ArrowLeft') next = (idx - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = buttons.length - 1;

    if (next !== -1) {
      event.preventDefault();
      buttons[next].focus();
      applyFilter(buttons[next].dataset.featureFilter || 'all');
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', onClick);
    btn.addEventListener('keydown', onKeyDown);
  });

  return () => {
    buttons.forEach((btn) => {
      btn.removeEventListener('click', onClick);
      btn.removeEventListener('keydown', onKeyDown);
    });
  };
}

