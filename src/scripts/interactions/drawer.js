export function initDrawer() {
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const panel = document.querySelector('[data-drawer-panel]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');

  if (!openBtn || !closeBtn || !panel || !backdrop) return () => {};

  const links = panel.querySelectorAll('[data-drawer-link]');

  const open = () => {
    panel.hidden = false;
    backdrop.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = ({ restoreFocus = true } = {}) => {
    if (panel.hidden) return;
    panel.hidden = true;
    backdrop.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) openBtn.focus();
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      close({ restoreFocus: true });
    }
  };

  const onLinkClick = () => {
    close({ restoreFocus: false });
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close({ restoreFocus: true }));
  backdrop.addEventListener('click', () => close({ restoreFocus: true }));
  document.addEventListener('keydown', onKeyDown);
  links.forEach((link) => link.addEventListener('click', onLinkClick));

  return () => {
    openBtn.removeEventListener('click', open);
    document.removeEventListener('keydown', onKeyDown);
    links.forEach((link) => link.removeEventListener('click', onLinkClick));
  };
}

