import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteLayout } from './Layout.tsx';
import './app.css';

const installCommands = ['node ./bin/stealth-commander.js install', 'node ./bin/stealth-commander.js doctor'];
const pairingCommands = ['node ./bin/stealth-commander.js login', 'node ./bin/stealth-commander.js setup --enable-remote'];
const connectionSteps = [{ id: 'account', label: 'Account' }, { id: 'windows', label: 'Windows' }, { id: 'connect', label: 'Connect' }];

function CopyButton({ value, label = 'Copy', onActivity }) {
  const [feedback, setFeedback] = useState('');
  const timer = useRef();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setFeedback('Copied');
      onActivity(`${label} copied to clipboard.`);
    } catch {
      setFeedback('Copy unavailable - select the text');
      onActivity('Clipboard access was unavailable.');
    }
    timer.current = window.setTimeout(() => setFeedback(''), 4000);
  }
  return <span className="copy-control">
    <button type="button" className="button button-quiet" onClick={copy}>{feedback === 'Copied' ? 'Copied' : label}</button>
    <span className="copy-feedback" role="status">{feedback.startsWith('Copy unavailable') ? feedback : ''}</span>
  </span>;
}

function CommandBlock({ commands, onActivity, label }) {
  return <div className="command-block">
    <div className="command-label"><span>{label}</span><CopyButton value={commands.join('\n')} label="Copy commands" onActivity={onActivity} /></div>
    <pre tabIndex="0" aria-label={label}>{commands.join('\n')}</pre>
  </div>;
}

function SetupDialog({ open, onClose, onActivity }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);
  return <dialog ref={dialog} className="setup-dialog" aria-labelledby="setup-dialog-title" onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="dialog-heading"><h2 id="setup-dialog-title">Set up your Windows PC</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Close setup instructions">&times;</button></div>
    <p><a className="button button-primary" href="https://github.com/maplesyzzurp/Stealth-Commander-MCP/releases/download/v1.1.3-private.6/stealth-commander-1.1.3-private.6.zip">Download Windows client</a></p>
    <div className="requirement-strip"><span>Windows x64</span><span>Node.js 18+</span><span>Python 3.11+ x64</span></div>
    <p>Extract the archive. Open PowerShell in the folder containing <code>package.json</code>.</p>
    <CommandBlock commands={installCommands} label="1. Install and check" onActivity={onActivity} />
    <p className="small-note">Install adds dependencies and updates supported existing local client configurations. Read each readiness result before continuing.</p>
    <CommandBlock commands={pairingCommands} label="2. Sign in and pair" onActivity={onActivity} />
    <p className="small-note">Login prompts for your account key without echoing it. Setup pairs this PC and enables remote access using your Windows account's permissions.</p>
    <div className="dialog-bottom"><span>Pair only a PC you own or administer.</span><button type="button" className="button button-primary" onClick={onClose}>Done</button></div>
  </dialog>;
}

export function App() {
  const [setupOpen, setSetupOpen] = useState(window.location.hash === '#setup');
  const [selectedStep, setSelectedStep] = useState(window.location.hash === '#setup' ? 'windows' : 'account');
  const tabRefs = useRef([]);
  const hasServerSession = typeof document !== 'undefined' && Boolean(document.getElementById('profileMenu'));
  const [sessionState, setSessionState] = useState(hasServerSession ? 'authenticated' : 'checking');
  const [announcement, setAnnouncement] = useState('');
  const activeCheck = useRef(null);
  const endpoint = new URL('/mcp', window.location.origin).href;
  const record = useCallback(message => setAnnouncement(message), []);
  const checkSession = useCallback(async () => {
    activeCheck.current?.abort();
    if (navigator.onLine === false) {
      activeCheck.current = null;
      setSessionState('unavailable');
      record('Browser is offline. Account status unavailable.');
      return;
    }
    const controller = new AbortController(); activeCheck.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    setSessionState('checking'); record('Account session check requested.');
    try {
      const response = await fetch('/api/account/session', { credentials: 'same-origin', cache: 'no-store', redirect: 'error', signal: controller.signal, headers: { Accept: 'application/json' } });
      if (activeCheck.current !== controller) return;
      // Only the HTTP status is used. The response body is never read or stored.
      const state = response.status === 200 ? 'authenticated' : [401, 403].includes(response.status) ? 'signed-out' : 'unavailable';
      setSessionState(state);
      record(state === 'authenticated' ? 'Account session confirmed.' : state === 'signed-out' ? 'No current account session.' : 'Account session check unavailable.');
    } catch { if (activeCheck.current === controller) { setSessionState('unavailable'); record('Account session check unavailable.'); } }
    finally { window.clearTimeout(timeout); if (activeCheck.current === controller) activeCheck.current = null; }
  }, [record]);
  useEffect(() => {
    const refreshWhenVisible = () => { if (document.visibilityState === 'visible') checkSession(); };
    const markOffline = () => {
      activeCheck.current?.abort(); activeCheck.current = null;
      setSessionState('unavailable'); record('Browser went offline. Account status unavailable.');
    };
    checkSession();
    window.addEventListener('online', checkSession);
    window.addEventListener('offline', markOffline);
    window.addEventListener('focus', refreshWhenVisible);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      window.removeEventListener('online', checkSession);
      window.removeEventListener('offline', markOffline);
      window.removeEventListener('focus', refreshWhenVisible);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      activeCheck.current?.abort(); activeCheck.current = null;
    };
  }, [checkSession, record]);
  useEffect(() => {
    const handleHash = () => { if (window.location.hash === '#setup') { setSelectedStep('windows'); setSetupOpen(true); } };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);
  useEffect(() => {
    const closeMenu = event => {
      const menu = document.getElementById('profileMenu');
      if (!menu?.hasAttribute('open')) return;
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'click' && menu.contains(event.target)) return;
      menu.removeAttribute('open');
    };
    document.addEventListener('click', closeMenu);
    document.addEventListener('keydown', closeMenu);
    return () => {
      document.removeEventListener('click', closeMenu);
      document.removeEventListener('keydown', closeMenu);
    };
  }, []);
  function navigateSteps(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % connectionSteps.length;
    else if (event.key === 'ArrowLeft') next = (index + connectionSteps.length - 1) % connectionSteps.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = connectionSteps.length - 1;
    else return;
    event.preventDefault();
    setSelectedStep(connectionSteps[next].id);
    tabRefs.current[next]?.focus();
  }
  const signedIn = sessionState === 'authenticated';
  const primaryHref = signedIn ? '/dashboard' : '/sign-up';
  const primaryLabel = signedIn ? 'Open dashboard' : 'Get started';
  return <SiteLayout className="command-app">
    <main className="landing-main">
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Delegate work to your <span>Windows desktop.</span></h1>
        <p>Connect your PC to your AI assistant.</p>
      </section>
      <section className="setup-section" aria-label="Connection setup">
        <div className="setup-tabs" role="tablist" aria-label="Connection steps">
          {connectionSteps.map((step, index) => <button key={step.id} ref={element => { tabRefs.current[index] = element; }} type="button" role="tab" id={`step-${step.id}`} aria-selected={selectedStep === step.id} aria-controls={`panel-${step.id}`} tabIndex={selectedStep === step.id ? 0 : -1} onClick={() => setSelectedStep(step.id)} onKeyDown={event => navigateSteps(event, index)}><span aria-hidden="true">{index + 1}.</span> {step.label}</button>)}
        </div>
        <div className="setup-cards">
          <article className="setup-card" id="panel-account" role="tabpanel" aria-labelledby="step-account" tabIndex="0" hidden={selectedStep !== 'account'}>
            <h3>Your account</h3>
            <p>{signedIn ? 'Manage your PCs and choose which device your assistant can access.' : 'Create an account to manage your PCs and authorize connections.'}</p>
            <div className="card-actions"><a className="button" href={primaryHref}>{primaryLabel}</a>{!signedIn && <a className="text-link" href="/sign-in">Already have an account? Sign in</a>}</div>
          </article>
          <article className="setup-card" id="panel-windows" role="tabpanel" aria-labelledby="step-windows" tabIndex="0" hidden={selectedStep !== 'windows'}>
            <h3>Prepare your PC</h3>
            <p>Install the Windows client, then sign in and pair your PC.</p>
            <p className="requirements">Windows x64, Node.js 18+, Python 3.11+ x64.</p>
            <div className="card-actions"><button type="button" className="button" onClick={() => setSetupOpen(true)}>Open setup instructions</button></div>
          </article>
          <article className="setup-card" id="panel-connect" role="tabpanel" aria-labelledby="step-connect" tabIndex="0" hidden={selectedStep !== 'connect'}>
            <h3>Connect your assistant</h3>
            <p>Add this endpoint to your MCP client. Sign in with OAuth and select your PC.</p>
            <div className="endpoint-box"><code tabIndex="0" aria-label="MCP endpoint">{endpoint}</code><CopyButton value={endpoint} label="Copy endpoint" onActivity={record} /></div>
            <p className="small-note">Keep your PC online with the client running.</p>
          </article>
        </div>
      </section>
      <p className="roadmap">Mac, Linux, and more stealth tools coming soon.</p>
    </main>
    <SetupDialog open={setupOpen} onClose={() => setSetupOpen(false)} onActivity={record} />
    <span className="sr-only" aria-live="polite">{announcement}</span>
  </SiteLayout>;
}

let activeRoot = null;
function mountApp() {
  const root = document.getElementById('root');
  if (!root) return;
  activeRoot?.unmount();
  activeRoot = createRoot(root);
  activeRoot.render(<App />);
}
function unmountApp() {
  activeRoot?.unmount();
  activeRoot = null;
}
window.__stealthRoutes = window.__stealthRoutes || {};
window.__stealthRoutes['/'] = { mount: mountApp, unmount: unmountApp };
mountApp();
