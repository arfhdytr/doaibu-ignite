export function initSectionReveals(gsap, { isMobile = false } = {}) {
  const yOffset = isMobile ? 10 : 18;

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: yOffset,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true,
      },
    });
  });

  document.querySelectorAll('[data-reveal-stagger]').forEach((container) => {
    const items = Array.from(container.children);
    if (!items.length) return;
    gsap.from(items, {
      y: yOffset,
      opacity: 0,
      duration: 0.48,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        once: true,
      },
    });
  });

  // Pipeline SVG connectors draw once on enter
  const pipelineSvg = document.querySelector('[data-pipeline-svg]');
  if (pipelineSvg) {
    const lines = Array.from(pipelineSvg.querySelectorAll('[data-pipeline-line]'));
    lines.forEach((line) => {
      if (typeof line.getTotalLength !== 'function') return;
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    });

    gsap.to(lines, {
      strokeDashoffset: 0,
      duration: 0.75,
      stagger: 0.06,
      ease: 'power2.inOut',
      clearProps: 'strokeDasharray,strokeDashoffset',
      scrollTrigger: {
        trigger: pipelineSvg,
        start: 'top 80%',
        once: true,
      },
    });
  }
}

