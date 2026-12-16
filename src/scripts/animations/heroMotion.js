export function initHeroMotion(gsap, { isMobile = false } = {}) {
  const heroItems = document.querySelectorAll('[data-hero-anim]');
  const heroLines = document.querySelectorAll('[data-hero-line]');
  if (!heroItems.length && !heroLines.length) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (heroItems.length) {
    tl.from(heroItems, {
      y: isMobile ? 12 : 20,
      opacity: 0,
      duration: isMobile ? 0.45 : 0.65,
      stagger: 0.08,
      clearProps: 'transform,opacity',
    });
  }

  heroLines.forEach((path, index) => {
    if (typeof path.getTotalLength !== 'function') return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(
      path,
      {
        strokeDashoffset: 0,
        duration: isMobile ? 0.55 : 0.85,
        ease: 'power2.out',
        clearProps: 'strokeDasharray,strokeDashoffset',
      },
      0.18 + index * 0.06
    );
  });
}

