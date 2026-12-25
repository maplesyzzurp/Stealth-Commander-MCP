import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { injectSiteHeader, renderSiteHeader } from '../src/site-navbar.js';

test('signed-out navbar marks the active route and exposes public navigation', () => {
  const html = renderSiteHeader({ currentPath: '/about', signedIn: false });
  assert.match(html, /href="\/about" aria-current="page">About<\/a>/);
  assert.match(html, /href="\/support">Support<\/a>/);
  assert.match(html, /href="\/sign-up">Get started<\/a>/);
  assert.doesNotMatch(html, /id="profileMenu"/);
});

test('signed-in link navbar escapes user identity and posts to /logout', () => {
  const html = renderSiteHeader({
    currentPath: '/support',
    signedIn: true,
    user: { name: '<script>alert(1)</script>', email: 'member+1@example.test' }
  });
  assert.match(html, /href="\/dashboard">Dashboard<\/a>/);
  assert.match(html, /id="profileMenu"/);
  assert.match(html, /href="\/dashboard#account"/);
  assert.match(html, /href="\/dashboard#settings"/);
  assert.match(html, /<form class="profile-signout-form" method="post" action="\/logout">/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('dashboard navbar wires tab actions, status dot, and logout handler', () => {
  const html = renderSiteHeader({
    currentPath: '/dashboard',
    signedIn: true,
    showStatusDot: true,
    profileMode: 'dashboard',
    user: { name: 'Operator', email: 'operator@example.test' }
  });
  assert.match(html, /id="hdot"/);
  assert.match(html, /id="navProfileInitial"[^>]*>O</);
  assert.match(html, /href="\/dashboard" aria-current="page">Dashboard<\/a>/);
  assert.match(html, /onclick="openProfileTab\('account'\)"/);
  assert.match(html, /onclick="openProfileTab\('settings'\)"/);
  assert.match(html, /onclick="logoutAccount\(\)"/);
});

test('injectSiteHeader injects navbar styles once and leaves non-page payloads unchanged', async () => {
  assert.equal(injectSiteHeader('PUBLIC_ASSET:/landing', '/'), 'PUBLIC_ASSET:/landing');

  for (const file of ['../assets/landing.html', '../assets/about.html', '../assets/support.html', '../assets/index.html']) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    const rendered = injectSiteHeader(source, '/about');
    assert.ok(rendered.includes('data-site-navbar'), `${file} must receive navbar CSS`);
    assert.ok(rendered.includes('id="site-bg"'), `${file} must receive global layout background host`);
    assert.ok(rendered.includes('/site-bg.css'), `${file} must receive global layout background CSS`);
    assert.ok(rendered.includes('/site-bg.js'), `${file} must receive global layout background script`);
    assert.equal(rendered.includes('<!-- SITE_HEADER -->'), false, `${file} must replace header marker`);
  }
});
