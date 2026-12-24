import { createRoot } from 'react-dom/client';
import { SiteBackground } from './Layout.tsx';
import { initSiteRouter } from './site-router.ts';

function mountSiteBackground(): void {
  let host = document.getElementById('site-bg');
  if (!host) {
    host = document.createElement('div');
    host.id = 'site-bg';
    host.setAttribute('aria-hidden', 'true');
    document.body.prepend(host);
  }
  if (host.dataset.mounted === 'true') return;
  host.dataset.mounted = 'true';
  createRoot(host).render(<SiteBackground />);
  initSiteRouter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountSiteBackground, { once: true });
} else {
  mountSiteBackground();
}
