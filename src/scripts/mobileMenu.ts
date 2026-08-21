export function initMobileMenu() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const siteRoot = document.querySelector<HTMLElement>('[data-site-root]');
  const body = document.body;

  if (!header || !toggle || !menu || !siteRoot || toggle.dataset.initialized === 'true') return;

  toggle.dataset.initialized = 'true';
  const label = toggle.querySelector<HTMLElement>('.visually-hidden');

  const setMenuState = (isOpen: boolean) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));
    menu.classList.toggle('is-open', isOpen);
    header.classList.toggle('is-menu-open', isOpen);
    siteRoot.classList.toggle('is-menu-open', isOpen);
    body.classList.toggle('is-menu-open', isOpen);
    if (label) label.textContent = isOpen ? 'メニューを閉じる' : 'メニューを開く';
  };

  toggle.addEventListener('click', () => {
    setMenuState(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll<HTMLElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040) setMenuState(false);
  });

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}
