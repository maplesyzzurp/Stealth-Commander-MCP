export const SITE_BRAND = {
  name: "Stealth Commander",
  href: "/",
  icon: "/icon.png",
};

export const SITE_NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
];

export const GITHUB_REPO_URL =
  "https://github.com/maplesyzzurp/Stealth-Commander-MCP";
export const GITHUB_ICON_PATH =
  "M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.78 10.78 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z";
export const PROFILE_ICON_PATHS =
  '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/>';
export const GEAR_ICON_PATHS =
  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>';
export const SIGNOUT_ICON_PATHS =
  '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>';

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );

export const NAVBAR_CSS = `
html { background: #09060f; scrollbar-gutter: stable; }
.site-header {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 76px;
  min-height: 76px;
  max-height: 76px;
  flex: 0 0 76px;
  margin: 0;
  padding: 12px 16px;
  box-sizing: border-box;
  background: transparent;
  font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  position: sticky;
  top: 0;
  z-index: 40;
  pointer-events: none;
}
.site-header *, .site-header *::before, .site-header *::after { box-sizing: border-box; }

/* ONE single floating pill navbar — no bar behind it, no nested pill inside it */
.pill-nav {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  max-width: 960px;
  height: 52px;
  min-height: 52px;
  max-height: 52px;
  margin: 0 auto;
  padding: 0 8px 0 10px;
  border-radius: 9999px;
  background: rgba(18, 12, 28, 0.78);
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 10px 30px rgba(0, 0, 0, 0.45);
  flex-wrap: nowrap;
}
.pill-nav-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  min-width: 0;
  flex-shrink: 0;
}
.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 34px;
  color: #f8f5ff;
  text-decoration: none;
  font-family: 'Space Grotesk', 'Inter', ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: -.03em;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color .2s ease;
}
.site-brand:hover { color: #e9d5ff; }
.site-brand-icon {
  display: block;
  width: 32px;
  height: 32px;
  padding: 4px;
  border-radius: 9999px;
  background: #f3eff8;
  object-fit: contain;
  flex-shrink: 0;
}
.site-nav-github {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  min-width: 34px;
  min-height: 34px;
  max-height: 34px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  color: rgba(232, 222, 245, 0.78);
  background: transparent;
  text-decoration: none;
  flex-shrink: 0;
  transition: background .2s cubic-bezier(0.22, 1, 0.36, 1), color .2s ease, box-shadow .2s ease;
}
.site-nav-github:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.09);
}
.site-nav-github svg { display: block; width: 16px; height: 16px; }

.pill-nav-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  flex-wrap: nowrap;
  flex-shrink: 0;
}
.pill-nav-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  min-height: 34px;
  max-height: 34px;
  margin: 0;
  padding: 0 14px;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: rgba(236, 228, 248, 0.82);
  font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -.01em;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
  transition: background .2s cubic-bezier(0.22, 1, 0.36, 1), color .2s ease, box-shadow .2s ease, transform .2s ease;
}
.pill-nav-item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.09);
}
.pill-nav-item[aria-current="page"] {
  color: #0d0913;
  background: #f4effa;
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.pill-nav-cta {
  color: #ffffff;
  background: linear-gradient(135deg, #a855f7 0%, #7e22ce 100%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-weight: 600;
  letter-spacing: -.01em;
  padding: 0 17px;
  margin-left: 2px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 4px 14px rgba(147, 51, 234, 0.4);
}
.pill-nav-cta:hover {
  color: #09060f;
  background: #ffffff;
  border-color: #ffffff;
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.28);
  transform: translateY(-1px);
}
.pill-nav-cta[aria-current="page"] {
  color: #09060f;
  background: #ffffff;
  border-color: #ffffff;
  box-shadow: 0 4px 16px rgba(255, 255, 255, 0.22);
}
.profile-menu {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin: 0 0 0 2px;
  flex-shrink: 0;
}
.profile-menu > summary { list-style: none; }
.profile-menu > summary::-webkit-details-marker { display: none; }
.pill-nav-profile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  min-width: 34px;
  min-height: 34px;
  max-height: 34px;
  margin: 0;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.08);
  color: #f4effa;
  text-decoration: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: background .18s ease, color .18s ease, border-color .18s ease, box-shadow .18s ease;
}
.pill-nav-profile:hover,
.profile-menu[open] > .pill-nav-profile {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(216, 180, 254, 0.6);
  color: #fff;
  box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.22);
}
.pill-nav-profile svg { display: block; width: 16px; height: 16px; }

.profile-card {
  position: absolute;
  top: calc(100% + 14px);
  right: 0;
  width: 304px;
  max-width: calc(100vw - 24px);
  padding: 24px 18px 18px;
  border-radius: 28px;
  background: linear-gradient(180deg, rgba(30, 25, 42, 0.96), rgba(18, 15, 26, 0.97));
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 60;
}
.profile-avatar {
  width: 66px;
  height: 66px;
  border-radius: 9999px;
  display: grid;
  place-items: center;
  margin-bottom: 14px;
  background: linear-gradient(135deg, #4b4560, #2f2a40);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #e9d5ff;
  font-family: 'Space Grotesk', 'Inter', ui-sans-serif, system-ui, sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
}
.profile-name {
  margin: 0 0 4px;
  color: #ffffff;
  font-family: 'Space Grotesk', 'Inter', ui-sans-serif, system-ui, sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.profile-email {
  margin: 0 0 18px;
  color: rgba(214, 204, 228, 0.72);
  font-size: 12.5px;
  font-weight: 400;
  line-height: 1.3;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.profile-grid {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
}
.profile-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  height: 44px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.08);
  color: #f4effa;
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: background .18s ease, border-color .18s ease, color .18s ease, transform .18s ease;
}
.profile-action:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(216, 180, 254, 0.45);
  color: #fff;
  transform: translateY(-1px);
}
.profile-action svg { display: block; width: 15px; height: 15px; flex-shrink: 0; }
.profile-signout-form {
  width: 100%;
  margin: 0;
  padding: 0;
}
.profile-signout {
  width: 100%;
  height: 44px;
  min-height: 44px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.07);
  color: #f4effa;
}
.profile-signout:hover {
  background: rgba(239, 68, 68, 0.24);
  border-color: rgba(248, 113, 113, 0.72);
  color: #fecaca;
}
.profile-support {
  display: inline-block;
  margin-top: 14px;
  color: rgba(214, 204, 228, 0.74);
  font-size: 12px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color .18s ease;
}
.profile-support:hover { color: #ffffff; }
.site-header a:focus-visible, .site-header button:focus-visible {
  outline: 2px solid #c084fc;
  outline-offset: 2px;
}
@media (max-width: 700px) {
  .site-header { height: 64px; min-height: 64px; max-height: 64px; flex: 0 0 64px; padding: 9px 10px; }
  .pill-nav { height: 46px; min-height: 46px; max-height: 46px; gap: 8px; padding: 0 6px 0 8px; }
  .site-brand-icon { width: 30px; height: 30px; }
  .site-brand-name { display: none; }
  .site-nav-github { width: 30px; height: 30px; min-width: 30px; min-height: 30px; max-height: 30px; }
  .pill-nav-right { gap: 4px; }
  .pill-nav-item { height: 30px; min-height: 30px; max-height: 30px; padding: 0 10px; font-size: 12px; }
  .pill-nav-profile { width: 30px; height: 30px; min-width: 30px; min-height: 30px; max-height: 30px; }
}
@media (max-width: 390px) {
  .pill-nav { gap: 4px; padding: 0 5px 0 6px; }
  .pill-nav-right { gap: 3px; }
  .pill-nav-item { padding: 0 8px; font-size: 11.5px; }
  .pill-nav-cta { padding: 0 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .site-header a, .site-header button { transition: none !important; }
}
`;

export function renderSiteHeader({
  currentPath = "/",
  signedIn = false,
  showStatusDot = false,
  profileMode = "link",
  user = null,
} = {}) {
  const navLinks = SITE_NAV_LINKS.map((link) => {
    const current = currentPath === link.href ? ' aria-current="page"' : "";
    return `<a class="pill-nav-item" href="${link.href}"${current}>${link.label}</a>`;
  }).join("");

  const dotHtml =
    showStatusDot ?
      `<span class="dot" id="hdot" data-state="disconnected" role="status" aria-label="Site connection not confirmed" title="Site connection not confirmed"></span>`
    : "";

  const renderIcon = (paths, size) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const signUpCurrent =
    currentPath === "/sign-up" || currentPath === "/sign-in" ?
      ' aria-current="page"'
    : "";
  const dashboardCurrent =
    currentPath === "/dashboard" ? ' aria-current="page"' : "";

  let authControls;
  if (signedIn) {
    const profileSvg = renderIcon(PROFILE_ICON_PATHS, 16);
    const accountBtnSvg = renderIcon(PROFILE_ICON_PATHS, 15);
    const gearBtnSvg = renderIcon(GEAR_ICON_PATHS, 15);
    const signOutSvg = renderIcon(SIGNOUT_ICON_PATHS, 15);
    const displayEmail =
      typeof user?.email === "string" && user.email ? user.email : "";
    const displayName =
      typeof user?.name === "string" && user.name.trim() ? user.name.trim()
      : displayEmail ? displayEmail.split("@")[0]
      : "Account";
    const initial = (displayName[0] || "A").toUpperCase();

    const accountAction =
      profileMode === "dashboard" ?
        `<button type="button" class="profile-action" onclick="openProfileTab('account')">${accountBtnSvg}<span>Account</span></button>`
      : `<a class="profile-action" href="/dashboard#account">${accountBtnSvg}<span>Account</span></a>`;
    const settingsAction =
      profileMode === "dashboard" ?
        `<button type="button" class="profile-action" onclick="openProfileTab('settings')">${gearBtnSvg}<span>Settings</span></button>`
      : `<a class="profile-action" href="/dashboard#settings">${gearBtnSvg}<span>Settings</span></a>`;
    const signOutAction =
      profileMode === "dashboard" ?
        `<button type="button" class="profile-action profile-signout" id="navLogoutBtn" onclick="logoutAccount()">${signOutSvg}<span>Sign Out</span></button>`
      : `<form class="profile-signout-form" method="post" action="/logout"><button type="submit" class="profile-action profile-signout">${signOutSvg}<span>Sign Out</span></button></form>`;

    const profileDropdown = `<details class="profile-menu" id="profileMenu">
      <summary class="pill-nav-profile" id="acctBtn" aria-label="Account menu" title="${escapeHtml(displayName)}">${profileSvg}</summary>
      <div class="profile-card" role="menu" aria-label="Account options">
        <div class="profile-avatar" id="profileAvatarInitial" aria-hidden="true">${escapeHtml(initial)}</div>
        <p class="profile-name" id="profileMenuName">${escapeHtml(displayName)}</p>
        <p class="profile-email" id="profileMenuEmail">${escapeHtml(displayEmail)}</p>
        <div class="profile-grid">${accountAction}${settingsAction}</div>
        ${signOutAction}
        <a class="profile-support" href="/support">Support &amp; Feedback</a>
      </div>
    </details>`;

    authControls = `<a class="pill-nav-item pill-nav-cta" href="/dashboard"${dashboardCurrent}>Dashboard</a>${profileDropdown}`;
  } else {
    authControls = `<a class="pill-nav-item pill-nav-cta" href="/sign-up"${signUpCurrent}>Get started</a>`;
  }

  const githubLink = `<a class="site-nav-github" href="${GITHUB_REPO_URL}" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" title="Open GitHub repository"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="${GITHUB_ICON_PATH}"/></svg></a>`;

  return `<header class="site-header">
  <nav class="pill-nav" aria-label="Main navigation">
    <div class="pill-nav-left">
      <a class="site-brand" id="brandHome" href="${SITE_BRAND.href}" aria-label="${SITE_BRAND.name} home"><img class="site-brand-icon" src="${SITE_BRAND.icon}" width="32" height="32" alt=""><span class="site-brand-name">${SITE_BRAND.name}</span></a>
      ${dotHtml}
    </div>
    <div class="pill-nav-right">${githubLink}${navLinks}${authControls}</div>
  </nav>
</header>`;
}

export function injectSiteHeader(html, currentPath, options = {}) {
  if (!html.includes("<!-- SITE_HEADER -->") && !/<header\b/i.test(html))
    return html;
  const header = renderSiteHeader({ currentPath, ...options });
  const styleTag = `<style data-site-navbar>${NAVBAR_CSS}</style>`;
  const bgStyleTag = `<link rel="stylesheet" href="/site-bg.css">`;
  const bgMount = `<div id="site-bg" aria-hidden="true"></div>`;
  const bgScript = `<script type="module" src="/site-bg.js"></script>`;
  const layoutShell = `${bgMount}\n${header}`;
  let result =
    html.includes("<!-- SITE_HEADER -->") ?
      html.replace("<!-- SITE_HEADER -->", layoutShell)
    : html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, layoutShell);
  if (!result.includes("data-site-navbar") && result.includes("</head>")) {
    result = result.replace("</head>", `${bgStyleTag}\n${styleTag}\n</head>`);
  }
  if (!result.includes("/site-bg.js") && result.includes("</body>")) {
    result = result.replace("</body>", `${bgScript}\n</body>`);
  }
  return result;
}
