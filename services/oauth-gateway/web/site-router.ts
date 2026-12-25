const SOFT_ROUTES = new Set(['/', '/about', '/support', '/sign-in', '/sign-up']);
const PREFETCH_TTL_MS = 10_000;

type RouteLifecycle = {
  mount?: () => void;
  unmount?: () => void;
};

declare global {
  interface Window {
    __stealthRoutes?: Record<string, RouteLifecycle>;
  }
}

type PrefetchEntry = {
  html: string;
  finalUrl: string;
  ts: number;
};

const prefetchCache = new Map<string, PrefetchEntry>();
const pendingPrefetches = new Map<string, Promise<PrefetchEntry | null>>();
let activeNavigationId = 0;

function clearPrefetchCache(): void {
  prefetchCache.clear();
  pendingPrefetches.clear();
}

function isSameOriginUrl(url: URL): boolean {
  return url.origin === window.location.origin;
}

function canSoftNavigate(targetUrl: URL): boolean {
  return (
    isSameOriginUrl(targetUrl) &&
    SOFT_ROUTES.has(window.location.pathname) &&
    SOFT_ROUTES.has(targetUrl.pathname)
  );
}

async function fetchRouteHtml(pathWithSearch: string, bypassCache = false): Promise<PrefetchEntry | null> {
  if (!bypassCache) {
    const cached = prefetchCache.get(pathWithSearch);
    if (cached && Date.now() - cached.ts < PREFETCH_TTL_MS) {
      return cached;
    }
    const inflight = pendingPrefetches.get(pathWithSearch);
    if (inflight) return inflight;
  }

  const task = (async (): Promise<PrefetchEntry | null> => {
    try {
      const response = await fetch(pathWithSearch, {
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { Accept: 'text/html' }
      });
      if (!response.ok) return null;
      const contentType = (response.headers.get('Content-Type') || '').toLowerCase();
      if (!contentType.includes('text/html')) return null;
      const html = await response.text();
      const entry: PrefetchEntry = {
        html,
        finalUrl: response.url || new URL(pathWithSearch, window.location.origin).href,
        ts: Date.now()
      };
      prefetchCache.set(pathWithSearch, entry);
      return entry;
    } catch {
      return null;
    } finally {
      pendingPrefetches.delete(pathWithSearch);
    }
  })();

  pendingPrefetches.set(pathWithSearch, task);
  return task;
}

function tagInitialRouteAssets(): void {
  for (const el of Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]'))) {
    if (el.hasAttribute('data-site-navbar')) continue;
    if (el instanceof HTMLLinkElement && new URL(el.href, window.location.origin).pathname === '/site-bg.css') {
      continue;
    }
    el.setAttribute('data-route-style', 'true');
  }
  for (const script of Array.from(document.querySelectorAll('script[src]'))) {
    const srcPath = new URL((script as HTMLScriptElement).src, window.location.origin).pathname;
    if (srcPath === '/site-bg.js' || srcPath === '/app.js') {
      script.setAttribute('data-persistent-script', 'true');
    }
  }
}

async function syncRouteStyles(nextDoc: Document): Promise<void> {
  const previousStyles = Array.from(document.head.querySelectorAll('[data-route-style="true"]'));
  const incomingNodes: HTMLElement[] = [];
  const loadPromises: Promise<void>[] = [];

  for (const el of Array.from(nextDoc.head.querySelectorAll('style, link[rel="stylesheet"]'))) {
    if (el.hasAttribute('data-site-navbar')) continue;
    if (el instanceof HTMLLinkElement) {
      const hrefPath = new URL(el.getAttribute('href') || '', window.location.origin).pathname;
      if (hrefPath === '/site-bg.css') continue;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = hrefPath;
      link.setAttribute('data-route-style', 'true');
      loadPromises.push(
        new Promise<void>(resolve => {
          link.addEventListener('load', () => resolve(), { once: true });
          link.addEventListener('error', () => resolve(), { once: true });
          window.setTimeout(resolve, 1500);
        })
      );
      incomingNodes.push(link);
    } else if (el instanceof HTMLStyleElement) {
      const style = document.createElement('style');
      style.textContent = el.textContent;
      style.setAttribute('data-route-style', 'true');
      incomingNodes.push(style);
    }
  }

  for (const node of incomingNodes) {
    document.head.appendChild(node);
  }
  if (loadPromises.length) {
    await Promise.all(loadPromises);
  }
  for (const oldStyle of previousStyles) {
    oldStyle.remove();
  }
}

function bindAuthFormIfPresent(pathname: string): void {
  if (pathname === '/sign-in') {
    const form = document.getElementById('signin') as HTMLFormElement | null;
    const result = document.getElementById('result');
    const submit = document.getElementById('submit') as HTMLButtonElement | null;
    if (!form || !result || !submit || form.dataset.softBound === 'true') return;
    form.dataset.softBound = 'true';
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled) return;
      clearPrefetchCache();
      const values = new FormData(form);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      submit.disabled = true;
      result.textContent = 'Signing in…';
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          redirect: 'error',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: values.get('email'), password: values.get('password') })
        });
        if (response.ok) {
          window.location.assign('/dashboard');
          return;
        }
        if (response.status === 429) {
          result.textContent = 'Too many sign-in attempts. Wait one minute, then try again.';
        } else if (response.status >= 500) {
          result.textContent =
            'Sign-in is temporarily unavailable. Try again shortly. If it continues, visit Support.';
        } else if (response.status === 401 || response.status === 403) {
          result.textContent =
            'Email or password could not be verified. Check your details, or create an account using the link below.';
        } else {
          result.textContent = 'Sign-in could not be completed. Check your details and try again.';
        }
      } catch {
        result.textContent = controller.signal.aborted
          ? 'The sign-in request timed out. Check your connection and try again.'
          : 'Could not reach sign-in. Check your connection and try again.';
      } finally {
        window.clearTimeout(timeout);
        submit.disabled = false;
      }
    });
    return;
  }

  if (pathname === '/sign-up') {
    const form = document.getElementById('signup') as HTMLFormElement | null;
    const result = document.getElementById('result');
    const submit = document.getElementById('submit') as HTMLButtonElement | null;
    const signInLink = document.getElementById('sign-in-link');
    if (!form || !result || !submit || !signInLink || form.dataset.softBound === 'true') return;
    form.dataset.softBound = 'true';
    let inFlight = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (inFlight) return;
      clearPrefetchCache();
      signInLink.hidden = true;
      const values = new FormData(form);
      const rawEmail = values.get('email');
      const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';
      const password = values.get('password');
      if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        result.textContent = 'Enter a valid email address of no more than 254 characters.';
        return;
      }
      if (typeof password !== 'string' || password.length < 12 || password.length > 1024) {
        result.textContent = 'Use a password of 12 to 1,024 characters.';
        return;
      }
      if (password !== values.get('confirm')) {
        result.textContent = 'Passwords do not match. Enter the same password in both fields.';
        return;
      }
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      inFlight = true;
      submit.disabled = true;
      result.textContent = 'Creating your account.';
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          redirect: 'error',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        if (response.ok) {
          window.location.assign('/dashboard');
          return;
        }
        if (response.status === 409) {
          result.textContent = 'An account with this email already exists. Sign in using the link below.';
          signInLink.hidden = false;
        } else if (response.status === 400) {
          result.textContent = 'Check your email and use a password of 12 to 1,024 characters, then try again.';
        } else if (response.status === 429) {
          result.textContent = 'Too many account creation attempts. Please wait before trying again.';
        } else if (response.status >= 500) {
          result.textContent =
            'Account creation is temporarily unavailable. Try again shortly. If it continues, visit Support.';
        } else {
          result.textContent = 'Your account could not be created. Check your details and try again.';
        }
      } catch {
        result.textContent = controller.signal.aborted
          ? 'The account creation request timed out. Check your connection and try again.'
          : 'Could not reach account creation. Check your connection and try again.';
      } finally {
        window.clearTimeout(timeout);
        inFlight = false;
        submit.disabled = false;
      }
    });
  }
}

function mountRouteScript(pathname: string): void {
  if (pathname === '/') {
    const lifecycle = window.__stealthRoutes?.['/'];
    if (lifecycle?.mount) {
      lifecycle.mount();
      return;
    }
    const existing = document.querySelector('script[src="/app.js"]');
    if (!existing) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = '/app.js';
      script.setAttribute('data-persistent-script', 'true');
      document.body.appendChild(script);
    }
    return;
  }
  bindAuthFormIfPresent(pathname);
}

async function navigateSoft(targetUrl: URL, { pushState = true }: { pushState?: boolean } = {}): Promise<void> {
  const navId = ++activeNavigationId;
  const previousPath = window.location.pathname;
  const fetchTarget = targetUrl.pathname + targetUrl.search;
  const entry = await fetchRouteHtml(fetchTarget, !pushState);
  if (navId !== activeNavigationId) return;

  if (!entry) {
    window.location.assign(targetUrl.href);
    return;
  }

  const finalUrl = new URL(entry.finalUrl, window.location.origin);
  if (targetUrl.hash && !finalUrl.hash) {
    finalUrl.hash = targetUrl.hash;
  }
  if (!SOFT_ROUTES.has(finalUrl.pathname)) {
    window.location.assign(finalUrl.href);
    return;
  }

  const nextDoc = new DOMParser().parseFromString(entry.html, 'text/html');
  await syncRouteStyles(nextDoc);
  if (navId !== activeNavigationId) return;

  window.__stealthRoutes?.[previousPath]?.unmount?.();

  document.title = nextDoc.title || document.title;

  const nextHeader = nextDoc.querySelector('header.site-header');
  const currentHeader = document.querySelector('header.site-header');
  if (nextHeader && currentHeader) {
    currentHeader.replaceWith(document.importNode(nextHeader, true));
  }

  for (const child of Array.from(document.body.children)) {
    if (child.id === 'site-bg' || child.id === 'sm-nav-root' || child.classList.contains('site-header')) continue;
    if (child.tagName === 'SCRIPT' && child.hasAttribute('data-persistent-script')) continue;
    child.remove();
  }

  for (const child of Array.from(nextDoc.body.children)) {
    if (child.id === 'site-bg' || child.classList.contains('site-header') || child.tagName === 'SCRIPT') continue;
    document.body.appendChild(document.importNode(child, true));
  }

  if (pushState) {
    const nextHref = finalUrl.pathname + finalUrl.search + finalUrl.hash;
    if (nextHref !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.pushState({ path: finalUrl.pathname }, '', nextHref);
    }
  }

  mountRouteScript(finalUrl.pathname);
  window.dispatchEvent(new CustomEvent('stealth-route-changed', { detail: { pathname: finalUrl.pathname } }));

  if (finalUrl.hash) {
    const anchor = document.getElementById(finalUrl.hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView();
      return;
    }
  }
  window.scrollTo(0, 0);
}

function resolveNavLink(target: EventTarget | null): HTMLAnchorElement | null {
  if (!(target instanceof Element)) return null;
  const anchor = target.closest('a[href]');
  if (!(anchor instanceof HTMLAnchorElement)) return null;
  if (anchor.target && anchor.target !== '_self') return null;
  if (anchor.hasAttribute('download')) return null;
  return anchor;
}

export function initSiteRouter(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if ((window as unknown as { __stealthRouterInit?: boolean }).__stealthRouterInit) return;
  (window as unknown as { __stealthRouterInit?: boolean }).__stealthRouterInit = true;

  tagInitialRouteAssets();

  // Close header dropdowns (profile + mobile nav) across every page on outside click or Escape.
  const closeHeaderMenus = (event: Event) => {
    if (event instanceof KeyboardEvent && event.key !== 'Escape') return;
    for (const id of ['profileMenu', 'mobileNavMenu']) {
      const menu = document.getElementById(id);
      if (!menu?.hasAttribute('open')) continue;
      if (event.type === 'click' && event.target instanceof Node && menu.contains(event.target)) continue;
      menu.removeAttribute('open');
    }
  };
  document.addEventListener('click', closeHeaderMenus);
  document.addEventListener('keydown', closeHeaderMenus);

  // Clear prefetch cache before logout or form submissions so signed-in header state never lags.
  document.addEventListener(
    'submit',
    () => {
      clearPrefetchCache();
    },
    true
  );

  const maybePrefetch = (event: Event) => {
    const anchor = resolveNavLink(event.target);
    if (!anchor) return;
    const url = new URL(anchor.href, window.location.origin);
    if (!canSoftNavigate(url)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    void fetchRouteHtml(url.pathname + url.search);
  };
  document.addEventListener('pointerenter', maybePrefetch, true);
  document.addEventListener('focusin', maybePrefetch, true);

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = resolveNavLink(event.target);
    if (!anchor) return;

    const url = new URL(anchor.href, window.location.origin);
    if (!isSameOriginUrl(url)) return;
    if (!canSoftNavigate(url)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) {
      return;
    }

    event.preventDefault();
    document.getElementById('profileMenu')?.removeAttribute('open');
    document.getElementById('mobileNavMenu')?.removeAttribute('open');
    void navigateSoft(url, { pushState: true });
  });

  window.addEventListener('popstate', () => {
    const url = new URL(window.location.href);
    if (!SOFT_ROUTES.has(url.pathname)) {
      window.location.reload();
      return;
    }
    void navigateSoft(url, { pushState: false });
  });

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    clearPrefetchCache();
    if (SOFT_ROUTES.has(window.location.pathname)) {
      void navigateSoft(new URL(window.location.href), { pushState: false });
    }
  });
}
