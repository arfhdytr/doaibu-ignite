export function initPipelineSelector() {
  const root = document.querySelector('[data-pipeline-selector]');
  if (!root) return () => {};

  const buttons = Array.from(root.querySelectorAll('[data-pipeline-btn]'));
  const svg = root.querySelector('[data-pipeline-svg]');
  const cards = Array.from(root.querySelectorAll('[data-branch-card]'));

  const selectBranch = (branch) => {
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pipelineBtn === branch));
    });

    if (svg) {
      if (branch === 'all') {
        svg.removeAttribute('data-active-branch');
      } else {
        svg.setAttribute('data-active-branch', branch);
      }
    }

    cards.forEach((card) => {
      const isDimmed = branch !== 'all' && card.dataset.branchCard !== branch;
      card.classList.toggle('is-dimmed', isDimmed);
    });
  };

  const onClick = (event) => {
    selectBranch(event.currentTarget.dataset.pipelineBtn || 'all');
  };

  buttons.forEach((btn) => btn.addEventListener('click', onClick));

  return () => {
    buttons.forEach((btn) => btn.removeEventListener('click', onClick));
  };
}

