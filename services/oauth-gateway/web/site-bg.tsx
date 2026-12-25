import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteBackground } from './Layout.tsx';
import { StaggeredMenu } from './StaggeredMenu.tsx';
import { initSiteRouter } from './site-router.ts';

function readSignedInState(): boolean {
  return typeof document !== 'undefined' && Boolean(document.getElementById('profileMenu'));
}

function MobileNavHost() {
  const [signedIn, setSignedIn] = useState(readSignedInState);

  useEffect(() => {
    const sync = () => setSignedIn(readSignedInState());
    window.addEventListener('stealth-route-changed', sync);
    window.addEventListener('popstate', sync);
    window.addEventListener('stealth-site-session-changed', sync);
    window.addEventListener('stealth-site-session-ended', sync);
    return () => {
      window.removeEventListener('stealth-route-changed', sync);
      window.removeEventListener('popstate', sync);
      window.removeEventListener('stealth-site-session-changed', sync);
      window.removeEventListener('stealth-site-session-ended', sync);
    };
  }, []);

  const items = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'About', ariaLabel: 'Learn about Stealth Commander', link: '/about' },
    { label: 'Support', ariaLabel: 'Get help and support', link: '/support' },
    ...(signedIn
      ? [
          { label: 'Dashboard', ariaLabel: 'Open your dashboard', link: '/dashboard' },
          { label: 'Account', ariaLabel: 'Open account settings', link: '/dashboard#account' },
          { label: 'Settings', ariaLabel: 'Open workspace settings', link: '/dashboard#settings' },
        ]
      : [{ label: 'Get started', ariaLabel: 'Create an account', link: '/sign-up' }]),
  ];

  const socialItems = [
    { label: 'GitHub', link: 'https://github.com/maplesyzzurp/Stealth-Commander-MCP' },
  ];

  const handleSignOut = async () => {
    const win = window as unknown as { logoutAccount?: () => Promise<void> };
    if (typeof win.logoutAccount === 'function') {
      await win.logoutAccount();
      return;
    }
    try {
      await fetch('/logout', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
      });
    } catch {
      // Navigate home regardless of transient network error.
    }
    window.location.assign('/');
  };

  return (
    <StaggeredMenu
      position="right"
      items={items}
      socialItems={socialItems}
      displaySocials={true}
      displayItemNumbering={true}
      showLogo={true}
      brandName="Stealth Commander"
      logoUrl="/icon.png"
      menuButtonColor="#fafafa"
      openMenuButtonColor="#fafafa"
      changeMenuColorOnOpen={true}
      colors={['#27272a', '#a855f7']}
      accentColor="#c084fc"
      showSignOut={signedIn}
      onSignOut={handleSignOut}
    />
  );
}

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

function mountMobileNav(): void {
  if (document.getElementById('sm-nav-root')) return;
  const host = document.createElement('div');
  host.id = 'sm-nav-root';
  host.className = 'sm-mobile-host';
  document.body.appendChild(host);
  createRoot(host).render(<MobileNavHost />);
}

function attachSignOutHandler(): void {
  document.addEventListener('submit', async event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.classList.contains('profile-signout-form')) return;
    event.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn instanceof HTMLButtonElement) submitBtn.disabled = true;
    try {
      await fetch(form.action || '/logout', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store'
      });
    } catch {
      // Navigate home regardless so the UI never hangs on transient network errors.
    }
    window.location.assign('/');
  });
}

function boot(): void {
  mountSiteBackground();
  mountMobileNav();
  attachSignOutHandler();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
