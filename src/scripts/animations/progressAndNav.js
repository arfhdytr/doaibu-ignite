export function initProgressAndNav(gsap, ScrollTrigger, { reduceMotion = false } = {}) {
  const progressBar = document.querySelector('[data-reading-progress]');
  const activeNumEl = document.querySelector('[data-active-chapter-num]');
  const activeTitleEl = document.querySelector('[data-active-chapter-title]');
  const sections = Array.from(document.querySelectorAll('section[data-chapter]'));

  const setActiveChapter = (chapterId, chapterNum, chapterLabel) => {
    if (activeNumEl) activeNumEl.textContent = chapterNum;
    if (activeTitleEl) activeTitleEl.textContent = chapterLabel;

    document.querySelectorAll('[data-nav-link]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.navLink === chapterId);
    });
    document.querySelectorAll('[data-rail-link]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.railLink === chapterId);
    });
    document.querySelectorAll('[data-drawer-link]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.drawerLink === chapterId);
    });
  };

  if (progressBar) {
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reduceMotion ? false : 0.15,
      onUpdate: (self) => {
        progressBar.style.transform = `scaleX(${self.progress})`;
      },
    });
  }

  sections.forEach((sec) => {
    const id = sec.dataset.chapter || '';
    const num = sec.dataset.chapterNum || '01';
    const label = sec.dataset.chapterLabel || '';

    ScrollTrigger.create({
      trigger: sec,
      start: 'top 45%',
      end: 'bottom 45%',
      onEnter: () => setActiveChapter(id, num, label),
      onEnterBack: () => setActiveChapter(id, num, label),
    });
  });
}

