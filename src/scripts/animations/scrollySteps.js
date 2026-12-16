export function initScrollyManualControls() {
  const cleanups = [];
  const groups = document.querySelectorAll('[data-scrolly-group]');

  groups.forEach((group) => {
    const steps = Array.from(group.querySelectorAll('[data-scrolly-step]'));
    const visuals = Array.from(group.querySelectorAll('[data-scrolly-visual]'));
    const jumpBtns = Array.from(group.querySelectorAll('[data-scrolly-jump]'));

    const activateStep = (stepNumber) => {
      const target = String(stepNumber);
      steps.forEach((el) => {
        el.classList.toggle('is-active', el.dataset.scrollyStep === target);
      });
      visuals.forEach((el) => {
        const match = el.dataset.scrollyVisual === target;
        el.hidden = !match;
        el.classList.toggle('is-active', match);
      });
      jumpBtns.forEach((btn) => {
        const match = btn.dataset.scrollyJump === target;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-pressed', String(match));
      });
    };

    group._activateScrollyStep = activateStep;

    const onJumpClick = (event) => {
      const stepNumber = event.currentTarget.dataset.scrollyJump;
      if (stepNumber) activateStep(stepNumber);
    };

    jumpBtns.forEach((btn) => btn.addEventListener('click', onJumpClick));
    cleanups.push(() => {
      jumpBtns.forEach((btn) => btn.removeEventListener('click', onJumpClick));
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initScrollyScrollTriggers(ScrollTrigger) {
  const groups = document.querySelectorAll('[data-scrolly-group]');

  groups.forEach((group) => {
    const activate = group._activateScrollyStep;
    if (typeof activate !== 'function') return;

    const steps = Array.from(group.querySelectorAll('[data-scrolly-step]'));
    steps.forEach((stepEl) => {
      const stepNumber = stepEl.dataset.scrollyStep;
      if (!stepNumber) return;

      ScrollTrigger.create({
        trigger: stepEl,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => activate(stepNumber),
        onEnterBack: () => activate(stepNumber),
      });
    });
  });
}

