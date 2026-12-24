import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { SiteLayout } from './Layout.tsx';
import { TextAnimation } from './TextAnimation.tsx';
import { GooeySvgFilter } from './GooeySvgFilter.tsx';
import GradientText from './GradientText.tsx';
import ShinyText from './ShinyText.tsx';
import SpotlightCard from './SpotlightCard.tsx';
import AnimatedBeam from './AnimatedBeam.tsx';
import {
  AccountLogo,
  ConnectLogo,
  KeyLockIcon,
  NodeJsLogo,
  PythonLogo,
  ShieldCheckIcon,
  SignInIcon,
  WindowsLogo
} from './BrandIcons.tsx';
import './app.css';

const installCommands = ['node ./bin/stealth-commander.js install', 'node ./bin/stealth-commander.js doctor'];
const pairingCommands = ['node ./bin/stealth-commander.js login', 'node ./bin/stealth-commander.js setup --enable-remote'];
const connectionSteps = [{ id: 'account', label: 'Account' }, { id: 'windows', label: 'Windows' }, { id: 'connect', label: 'Connect' }];

function StepIcon({ id }) {
  if (id === 'account') {
    return <AccountLogo size={16} className="step-icon" />;
  }
  if (id === 'windows') {
    return <WindowsLogo size={15} className="step-icon" />;
  }
  return <ConnectLogo size={16} className="step-icon" />;
}

function ArrowIcon() {
  return <svg className="btn-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>;
}

function TerminalIcon() {
  return <svg className="btn-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5" stroke="#bae6fd" /><line x1="12" y1="19" x2="20" y2="19" stroke="#f5d0fe" /></svg>;
}

function CopyIcon({ copied }) {
  if (copied) {
    return <svg className="btn-icon btn-icon-copied" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>;
  }
  return <svg className="btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#d8b4fe" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;
}

function BeamFlowDiagram({ leftNodes, rightNode, outGradient, ariaLabel }) {
  const containerRef = useRef(null);
  const left0Ref = useRef(null);
  const left1Ref = useRef(null);
  const left2Ref = useRef(null);
  const hubRef = useRef(null);
  const rightRef = useRef(null);
  const leftRefs = [left0Ref, left1Ref, left2Ref];

  return (
    <div ref={containerRef} className="beam-stage gsap-stagger" aria-label={ariaLabel}>
      <div className="beam-row">
        <div className="beam-col-left">
          {leftNodes.map((node, index) => (
            <div key={node.id} ref={leftRefs[index]} className={`beam-node beam-node--${node.id}`} title={node.label} aria-label={node.label}>
              {node.icon}
            </div>
          ))}
        </div>
        <div ref={hubRef} className="beam-hub" title="Stealth Commander" aria-label="Stealth Commander">
          <img src="/icon.png" alt="Stealth Commander" width="32" height="32" />
        </div>
        <div ref={rightRef} className={`beam-node beam-node-right beam-node--${rightNode.id}`} title={rightNode.label} aria-label={rightNode.label}>
          {rightNode.icon}
        </div>
      </div>
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left0Ref}
        toRef={hubRef}
        curvature={22}
        duration={2.8}
        delay={0}
        gradientStartColor={leftNodes[0].startColor}
        gradientStopColor={leftNodes[0].stopColor}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left1Ref}
        toRef={hubRef}
        curvature={0}
        duration={2.8}
        delay={0.35}
        gradientStartColor={leftNodes[1].startColor}
        gradientStopColor={leftNodes[1].stopColor}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left2Ref}
        toRef={hubRef}
        curvature={-22}
        duration={2.8}
        delay={0.7}
        gradientStartColor={leftNodes[2].startColor}
        gradientStopColor={leftNodes[2].stopColor}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hubRef}
        toRef={rightRef}
        curvature={0}
        duration={2.3}
        delay={0.2}
        pathWidth={2.4}
        gradientStartColor={outGradient.start}
        gradientStopColor={outGradient.stop}
      />
    </div>
  );
}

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
    <button type="button" className="button button-quiet" onClick={copy}>
      <CopyIcon copied={feedback === 'Copied'} />
      <span>{feedback === 'Copied' ? 'Copied' : label}</span>
    </button>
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
    <div className="requirement-strip">
      <span><WindowsLogo size={15} /><span>Windows x64</span></span>
      <span><NodeJsLogo size={15} /><span>Node.js 18+</span></span>
      <span><PythonLogo size={15} /><span>Python 3.11+ x64</span></span>
    </div>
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
  const setupRef = useRef(null);
  const activePillRef = useRef(null);
  const panelRef = useRef(null);
  const roadmapRef = useRef(null);
  const hasMountedPill = useRef(false);
  const hasServerSession = typeof document !== 'undefined' && Boolean(document.getElementById('profileMenu'));
  const [sessionState, setSessionState] = useState(hasServerSession ? 'authenticated' : 'checking');
  const [announcement, setAnnouncement] = useState('');
  const [gooeyStrength, setGooeyStrength] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(max-width: 760px)').matches ? 8 : 13
  );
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
    const mq = window.matchMedia?.('(max-width: 760px)');
    if (!mq) return undefined;
    const syncStrength = () => setGooeyStrength(mq.matches ? 8 : 13);
    syncStrength();
    mq.addEventListener('change', syncStrength);
    return () => mq.removeEventListener('change', syncStrength);
  }, []);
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
  const activeStepIndex = Math.max(0, connectionSteps.findIndex(step => step.id === selectedStep));

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      if (setupRef.current) {
        gsap.fromTo(
          setupRef.current,
          { opacity: 0, y: 18, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.58, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (roadmapRef.current) {
        gsap.fromTo(
          roadmapRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.48, delay: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
        const dot = roadmapRef.current.querySelector('.roadmap-dot');
        if (dot) {
          gsap.to(dot, { scale: 1.35, opacity: 0.65, duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        }
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const pill = activePillRef.current;
    if (!pill) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!hasMountedPill.current || reduce) {
      hasMountedPill.current = true;
      gsap.set(pill, { xPercent: activeStepIndex * 100 });
      return undefined;
    }
    const tween = gsap.to(pill, { xPercent: activeStepIndex * 100, duration: 0.48, ease: 'expo.out' });
    return () => tween.kill();
  }, [activeStepIndex]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      const items = panel.querySelectorAll('.gsap-stagger');
      const pills = panel.querySelectorAll('.req-pill');
      const logos = panel.querySelectorAll('.req-pill-logo');
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 13 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.055, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (pills.length) {
        gsap.fromTo(
          pills,
          { opacity: 0, y: 10, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.46, stagger: 0.075, delay: 0.08, ease: 'back.out(1.65)', clearProps: 'transform,opacity' }
        );
      }
      if (logos.length) {
        gsap.fromTo(
          logos,
          { scale: 0.65, rotate: -10 },
          { scale: 1, rotate: 0, duration: 0.5, stagger: 0.08, delay: 0.12, ease: 'back.out(2)', clearProps: 'transform' }
        );
      }
    }, panel);
    return () => ctx.revert();
  }, [selectedStep, signedIn]);

  return <SiteLayout className="command-app">
    <main className="landing-main">
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">
          <TextAnimation text="Delegate work to your" as="span" effect="blur-in" by="character" stagger={28} />{' '}
          <GradientText className="hero-highlight" colors={['#f3e8ff', '#c084fc', '#f472b6', '#a855f7']} animationSpeed={6} glow={0.22}>
            Windows desktop.
          </GradientText>
        </h1>
        <p><ShinyText text="Connect your PC to your AI assistant." color="#c0b5c7" shineColor="#f8f5ff" speed={3.2} /></p>
      </section>
      <section ref={setupRef} className="gooey-setup" aria-label="Connection setup">
        <GooeySvgFilter id="gooey-setup-filter" strength={gooeyStrength} />
        <div className="gooey-stage">
          <div className="gooey-backdrop" aria-hidden="true">
            <div className="gooey-tabs-track">
              <div ref={activePillRef} className="gooey-active-pill" />
            </div>
            <div className="gooey-panel-bg" />
          </div>
          <div className="gooey-foreground">
            <div className="gooey-tabs" role="tablist" aria-label="Connection steps">
              {connectionSteps.map((step, index) => (
                <button
                  key={step.id}
                  ref={element => { tabRefs.current[index] = element; }}
                  type="button"
                  role="tab"
                  id={`step-${step.id}`}
                  aria-selected={selectedStep === step.id}
                  aria-controls={`panel-${step.id}`}
                  tabIndex={selectedStep === step.id ? 0 : -1}
                  onClick={() => setSelectedStep(step.id)}
                  onKeyDown={event => navigateSteps(event, index)}
                >
                  <StepIcon id={step.id} />
                  <span className="tab-step-num" aria-hidden="true">{index + 1}.</span>
                  <span>{step.label}</span>
                </button>
              ))}
            </div>
            <SpotlightCard className="gooey-panels" spotlightColor="#a855f7" intensity={0.14} spotlightSize={300} borderGlow={0} ambient={true}>
              {selectedStep === 'account' && (
                <article key="account" ref={panelRef} className="gooey-panel" id="panel-account" role="tabpanel" aria-labelledby="step-account" tabIndex="0">
                  <span className="panel-badge panel-badge--account gsap-stagger"><AccountLogo size={14} /><span>Account access</span></span>
                  <h3 className="gsap-stagger"><ShinyText text="Your account" color="#f6f0ff" shineColor="#d8b4fe" speed={3.5} /></h3>
                  <p className="panel-copy gsap-stagger">{signedIn ? 'Manage your paired Windows PCs and authorize which device your assistant can control.' : 'Create an account to manage your paired Windows PCs and authorize AI connections.'}</p>
                  <BeamFlowDiagram
                    ariaLabel="Account access flow from security and paired PCs through Stealth Commander to your account"
                    leftNodes={[
                      { id: 'key', label: 'Key-based login', icon: <KeyLockIcon size={17} onLight />, startColor: '#a855f7', stopColor: '#f472b6' },
                      { id: 'windows', label: 'Paired Windows PCs', icon: <WindowsLogo size={17} />, startColor: '#38bdf8', stopColor: '#a855f7' },
                      { id: 'oauth', label: 'OAuth 2.1 security', icon: <ShieldCheckIcon size={17} onLight />, startColor: '#34d399', stopColor: '#c084fc' }
                    ]}
                    rightNode={{ id: 'account', label: 'Your account', icon: <AccountLogo size={20} onLight /> }}
                    outGradient={{ start: '#a855f7', stop: '#f472b6' }}
                  />
                  <div className="card-actions gsap-stagger">
                    <a className="button button-primary" href={primaryHref}><span>{primaryLabel}</span><ArrowIcon /></a>
                    {!signedIn && <a className="button button-quiet" href="/sign-in"><SignInIcon size={15} /><span>Already have an account? Sign in</span></a>}
                  </div>
                </article>
              )}
              {selectedStep === 'windows' && (
                <article key="windows" ref={panelRef} className="gooey-panel" id="panel-windows" role="tabpanel" aria-labelledby="step-windows" tabIndex="0">
                  <span className="panel-badge panel-badge--windows gsap-stagger"><WindowsLogo size={14} /><span>Local PC client</span></span>
                  <h3 className="gsap-stagger"><ShinyText text="Prepare your PC" color="#f6f0ff" shineColor="#7dd3fc" speed={3.5} /></h3>
                  <p className="panel-copy gsap-stagger">Install the lightweight Windows client, then sign in and pair your machine in PowerShell.</p>
                  <div className="req-pills req-pills--runtime gsap-stagger" aria-label="Requirements">
                    <span className="req-pill req-pill--windows"><span className="req-pill-logo"><WindowsLogo size={18} /></span><span className="req-pill-text"><strong>Windows x64</strong><small>Desktop OS</small></span></span>
                    <span className="req-pill req-pill--node"><span className="req-pill-logo"><NodeJsLogo size={18} /></span><span className="req-pill-text"><strong>Node.js 18+</strong><small>CLI Runtime</small></span></span>
                    <span className="req-pill req-pill--python"><span className="req-pill-logo"><PythonLogo size={18} /></span><span className="req-pill-text"><strong>Python 3.11+ x64</strong><small>Automation</small></span></span>
                  </div>
                  <div className="card-actions gsap-stagger">
                    <button type="button" className="button button-primary button-windows" onClick={() => setSetupOpen(true)}><TerminalIcon /><span>Open setup instructions</span></button>
                  </div>
                </article>
              )}
              {selectedStep === 'connect' && (
                <article key="connect" ref={panelRef} className="gooey-panel" id="panel-connect" role="tabpanel" aria-labelledby="step-connect" tabIndex="0">
                  <span className="panel-badge panel-badge--connect gsap-stagger"><ConnectLogo size={14} /><span>Universal OAuth MCP</span></span>
                  <h3 className="gsap-stagger"><ShinyText text="Connect your assistant" color="#f6f0ff" shineColor="#6ee7b7" speed={3.5} /></h3>
                  <p className="panel-copy gsap-stagger">Add this MCP endpoint to your AI client, sign in with OAuth, and select your paired PC.</p>
                  <div className="endpoint-box gsap-stagger">
                    <ConnectLogo size={16} className="endpoint-icon" />
                    <code tabIndex="0" aria-label="MCP endpoint">{endpoint}</code>
                    <CopyButton value={endpoint} label="Copy endpoint" onActivity={record} />
                  </div>
                  <p className="small-note note-with-icon gsap-stagger"><ShieldCheckIcon size={14} /><span>Keep your PC online with the local client running.</span></p>
                </article>
              )}
            </SpotlightCard>
          </div>
        </div>
      </section>
      <p ref={roadmapRef} className="roadmap"><span className="roadmap-dot" aria-hidden="true" /><ShinyText text="Mac, Linux, and more stealth tools coming soon." color="#c0b5c7" shineColor="#f4effa" speed={4} /></p>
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
