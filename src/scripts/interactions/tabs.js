export function initTabs() {
  const cleanups = [];

  // Generic ARIA tab groups (Section 03 EDA & Section 06 Evaluation)
  const groups = document.querySelectorAll('[data-tab-group]');
  groups.forEach((group) => {
    const triggers = Array.from(group.querySelectorAll('[data-tab-trigger]'));
    const panels = Array.from(group.querySelectorAll('[data-tab-panel]'));

    const activate = (id) => {
      triggers.forEach((trigger) => {
        trigger.setAttribute('aria-selected', String(trigger.dataset.tabTrigger === id));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.tabPanel !== id;
      });
    };

    const onClick = (event) => {
      activate(event.currentTarget.dataset.tabTrigger);
    };

    const onKeyDown = (event) => {
      const idx = triggers.indexOf(event.currentTarget);
      if (idx === -1) return;
      let next = -1;
      if (event.key === 'ArrowRight') next = (idx + 1) % triggers.length;
      else if (event.key === 'ArrowLeft') next = (idx - 1 + triggers.length) % triggers.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = triggers.length - 1;

      if (next !== -1) {
        event.preventDefault();
        triggers[next].focus();
        activate(triggers[next].dataset.tabTrigger);
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', onClick);
      trigger.addEventListener('keydown', onKeyDown);
    });

    cleanups.push(() => {
      triggers.forEach((trigger) => {
        trigger.removeEventListener('click', onClick);
        trigger.removeEventListener('keydown', onKeyDown);
      });
    });
  });

  // Model Battle paradigm filter (Section 05)
  const modelGroup = document.querySelector('[data-model-filter-group]');
  if (modelGroup) {
    const triggers = Array.from(modelGroup.querySelectorAll('[data-model-filter]'));
    const cards = Array.from(modelGroup.querySelectorAll('[data-model-card]'));

    const apply = (id) => {
      triggers.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.modelFilter === id)));
      cards.forEach((c) => {
        c.hidden = id !== 'all' && c.dataset.modelCard !== id;
      });
    };

    const onClick = (event) => apply(event.currentTarget.dataset.modelFilter || 'all');
    const onKeyDown = (event) => {
      const idx = triggers.indexOf(event.currentTarget);
      if (idx === -1) return;
      let next = -1;
      if (event.key === 'ArrowRight') next = (idx + 1) % triggers.length;
      else if (event.key === 'ArrowLeft') next = (idx - 1 + triggers.length) % triggers.length;
      if (next !== -1) {
        event.preventDefault();
        triggers[next].focus();
        apply(triggers[next].dataset.modelFilter || 'all');
      }
    };

    triggers.forEach((t) => {
      t.addEventListener('click', onClick);
      t.addEventListener('keydown', onKeyDown);
    });

    cleanups.push(() => {
      triggers.forEach((t) => {
        t.removeEventListener('click', onClick);
        t.removeEventListener('keydown', onKeyDown);
      });
    });
  }

  return () => cleanups.forEach((fn) => fn());
}

