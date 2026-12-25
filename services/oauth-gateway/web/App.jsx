import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import AnimatedBeam from "./AnimatedBeam.tsx";
import { BorderBeam } from "./BorderBeam.tsx";
import {
  AccountLogo,
  AppleLogo,
  ArrowRightIcon,
  ConnectLogo,
  CopyLucideIcon,
  KeyLockIcon,
  LinuxTerminalIcon,
  NodeJsLogo,
  PythonLogo,
  ShieldCheckIcon,
  SignInIcon,
  TerminalLucideIcon,
  WindowsLogo,
} from "./BrandIcons.tsx";
import { GooeySvgFilter } from "./GooeySvgFilter.tsx";
import { GradualSpacingText } from "./GradualSpacingText.tsx";
import { SiteLayout } from "./Layout.tsx";
import ShinyText from "./ShinyText.tsx";
import { SparklesCore } from "./SparklesCore.tsx";
import SpotlightCard from "./SpotlightCard.tsx";
import Terminal, { AnimatedSpan, TypingAnimation } from "./Terminal.tsx";
import { TextAnimation } from "./TextAnimation.tsx";
import TextType from "./TextType.jsx";
import "./app.css";

const installCommands = [
  "node ./bin/stealth-commander.js install",
  "node ./bin/stealth-commander.js doctor",
];
const pairingCommands = [
  "node ./bin/stealth-commander.js login",
  "node ./bin/stealth-commander.js setup --enable-remote",
];
const connectionSteps = [
  { id: "account", label: "Account" },
  { id: "windows", label: "Windows" },
  { id: "connect", label: "Connect" },
];

function StepIcon({ id }) {
  if (id === "account") {
    return (
      <AccountLogo
        size={16}
        className="step-icon"
      />
    );
  }
  if (id === "windows") {
    return (
      <WindowsLogo
        size={15}
        className="step-icon"
      />
    );
  }
  return (
    <ConnectLogo
      size={16}
      className="step-icon"
    />
  );
}

function ArrowIcon() {
  return (
    <ArrowRightIcon
      size={15}
      className="btn-icon"
    />
  );
}

function TerminalIcon() {
  return (
    <TerminalLucideIcon
      size={15}
      className="btn-icon"
    />
  );
}

function CopyIcon({ copied }) {
  return (
    <CopyLucideIcon
      size={14}
      copied={copied}
      className={copied ? "btn-icon btn-icon-copied" : "btn-icon"}
    />
  );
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
    <div
      ref={containerRef}
      className="beam-stage gsap-stagger"
      aria-label={ariaLabel}>
      <div className="beam-row">
        <div className="beam-col-left">
          {leftNodes.map((node, index) => (
            <div
              key={node.id}
              ref={leftRefs[index]}
              className={`beam-node beam-node--${node.id}`}
              title={node.label}
              aria-label={node.label}>
              {node.icon}
            </div>
          ))}
        </div>
        <div
          ref={hubRef}
          className="beam-hub"
          title="Stealth Commander"
          aria-label="Stealth Commander">
          <img
            src="/icon.png"
            alt="Stealth Commander"
            width="32"
            height="32"
          />
        </div>
        <div
          ref={rightRef}
          className={`beam-node beam-node-right beam-node--${rightNode.id}`}
          title={rightNode.label}
          aria-label={rightNode.label}>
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
        pathColor="rgba(255, 255, 255, 0.18)"
        pathOpacity={0.38}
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
        pathColor="rgba(255, 255, 255, 0.18)"
        pathOpacity={0.38}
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
        pathColor="rgba(255, 255, 255, 0.18)"
        pathOpacity={0.38}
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
        pathColor="rgba(255, 255, 255, 0.22)"
        pathOpacity={0.42}
        pathWidth={2.4}
        gradientStartColor={outGradient.start}
        gradientStopColor={outGradient.stop}
      />
    </div>
  );
}

function CopyButton({ value, label = "Copy", onActivity }) {
  const [feedback, setFeedback] = useState("");
  const timer = useRef();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("Copied");
      onActivity(`${label} copied to clipboard.`);
    } catch {
      setFeedback("Copy unavailable - select the text");
      onActivity("Clipboard access was unavailable.");
    }
    timer.current = window.setTimeout(() => setFeedback(""), 4000);
  }
  return (
    <span className="copy-control">
      <button
        type="button"
        className="button button-quiet"
        onClick={copy}>
        <CopyIcon copied={feedback === "Copied"} />
        <span>{feedback === "Copied" ? "Copied" : label}</span>
      </button>
      <span
        className="copy-feedback"
        role="status">
        {feedback.startsWith("Copy unavailable") ? feedback : ""}
      </span>
    </span>
  );
}

function CommandBlock({ commands, onActivity, label }) {
  return (
    <div className="command-block">
      <div className="command-label">
        <span>{label}</span>
        <CopyButton
          value={commands.join("\n")}
          label="Copy commands"
          onActivity={onActivity}
        />
      </div>
      <pre
        tabIndex="0"
        aria-label={label}>
        {commands.join("\n")}
      </pre>
    </div>
  );
}

function SetupDialog({ open, onClose, onActivity }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className="setup-dialog"
      aria-labelledby="setup-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}>
      <div className="dialog-heading">
        <h2 id="setup-dialog-title">Set up your Windows PC</h2>
        <button
          type="button"
          className="icon-button"
          onClick={onClose}
          aria-label="Close setup instructions">
          &times;
        </button>
      </div>
      <p>
        <a
          className="button button-primary"
          href="https://github.com/maplesyzzurp/Stealth-Commander-MCP/releases/download/v1.1.3-private.6/stealth-commander-1.1.3-private.6.zip">
          Download Windows client
        </a>
      </p>
      <div className="requirement-strip">
        <span>
          <WindowsLogo size={15} />
          <span>Windows x64</span>
        </span>
        <span>
          <NodeJsLogo size={15} />
          <span>Node.js 18+</span>
        </span>
        <span>
          <PythonLogo size={15} />
          <span>Python 3.11+ x64</span>
        </span>
      </div>
      <p>
        Extract the archive. Open PowerShell in the folder containing{" "}
        <code>package.json</code>.
      </p>
      <CommandBlock
        commands={installCommands}
        label="1. Install and check"
        onActivity={onActivity}
      />
      <p className="small-note">
        Install adds dependencies and updates supported existing local client
        configurations. Read each readiness result before continuing.
      </p>
      <CommandBlock
        commands={pairingCommands}
        label="2. Sign in and pair"
        onActivity={onActivity}
      />
      <p className="small-note">
        Login prompts for your account key without echoing it. Setup pairs this
        PC and enables remote access using your Windows account's permissions.
      </p>
      <div className="dialog-bottom">
        <span>Pair only a PC you own or administer.</span>
        <button
          type="button"
          className="button button-primary"
          onClick={onClose}>
          Done
        </button>
      </div>
    </dialog>
  );
}

export function App() {
  const [setupOpen, setSetupOpen] = useState(window.location.hash === "#setup");
  const [selectedStep, setSelectedStep] = useState(
    window.location.hash === "#setup" ? "windows" : "account",
  );
  const tabRefs = useRef([]);
  const setupRef = useRef(null);
  const activePillRef = useRef(null);
  const panelRef = useRef(null);
  const roadmapRef = useRef(null);
  const hasMountedPill = useRef(false);
  const hasServerSession =
    typeof document !== "undefined" &&
    Boolean(document.getElementById("profileMenu"));
  const [sessionState, setSessionState] = useState(
    hasServerSession ? "authenticated" : "checking",
  );
  const [announcement, setAnnouncement] = useState("");
  const [gooeyStrength, setGooeyStrength] = useState(() =>
    (
      typeof window !== "undefined" &&
      window.matchMedia?.("(max-width: 760px)").matches
    ) ?
      8
    : 13,
  );
  const activeCheck = useRef(null);
  const endpoint = new URL("/mcp", window.location.origin).href;
  const record = useCallback((message) => setAnnouncement(message), []);
  const checkSession = useCallback(async () => {
    activeCheck.current?.abort();
    if (navigator.onLine === false) {
      activeCheck.current = null;
      setSessionState("unavailable");
      record("Browser is offline. Account status unavailable.");
      return;
    }
    const controller = new AbortController();
    activeCheck.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    setSessionState("checking");
    record("Account session check requested.");
    try {
      const response = await fetch("/api/account/session", {
        credentials: "same-origin",
        cache: "no-store",
        redirect: "error",
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      if (activeCheck.current !== controller) return;
      // Only the HTTP status is used. The response body is never read or stored.
      const state =
        response.status === 200 ? "authenticated"
        : [401, 403].includes(response.status) ? "signed-out"
        : "unavailable";
      setSessionState(state);
      record(
        state === "authenticated" ? "Account session confirmed."
        : state === "signed-out" ? "No current account session."
        : "Account session check unavailable.",
      );
    } catch {
      if (activeCheck.current === controller) {
        setSessionState("unavailable");
        record("Account session check unavailable.");
      }
    } finally {
      window.clearTimeout(timeout);
      if (activeCheck.current === controller) activeCheck.current = null;
    }
  }, [record]);
  useEffect(() => {
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") checkSession();
    };
    const markOffline = () => {
      activeCheck.current?.abort();
      activeCheck.current = null;
      setSessionState("unavailable");
      record("Browser went offline. Account status unavailable.");
    };
    checkSession();
    window.addEventListener("online", checkSession);
    window.addEventListener("offline", markOffline);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.removeEventListener("online", checkSession);
      window.removeEventListener("offline", markOffline);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      activeCheck.current?.abort();
      activeCheck.current = null;
    };
  }, [checkSession, record]);
  useEffect(() => {
    const mq = window.matchMedia?.("(max-width: 760px)");
    if (!mq) return undefined;
    const syncStrength = () => setGooeyStrength(mq.matches ? 8 : 13);
    syncStrength();
    mq.addEventListener("change", syncStrength);
    return () => mq.removeEventListener("change", syncStrength);
  }, []);
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#setup") {
        setSelectedStep("windows");
        setSetupOpen(true);
      }
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);
  function navigateSteps(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % connectionSteps.length;
    else if (event.key === "ArrowLeft")
      next = (index + connectionSteps.length - 1) % connectionSteps.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = connectionSteps.length - 1;
    else return;
    event.preventDefault();
    setSelectedStep(connectionSteps[next].id);
    tabRefs.current[next]?.focus();
  }
  const signedIn = sessionState === "authenticated";
  const primaryHref = signedIn ? "/dashboard" : "/sign-up";
  const primaryLabel = signedIn ? "Open dashboard" : "Get started";
  const activeStepIndex = Math.max(
    0,
    connectionSteps.findIndex((step) => step.id === selectedStep),
  );

  useEffect(() => {
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      if (setupRef.current) {
        gsap.fromTo(
          setupRef.current,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.58,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }
      if (roadmapRef.current) {
        gsap.fromTo(
          roadmapRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            delay: 0.22,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
        const dot = roadmapRef.current.querySelector(".roadmap-dot");
        if (dot) {
          gsap.to(dot, {
            scale: 1.35,
            opacity: 0.65,
            duration: 1.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const pill = activePillRef.current;
    if (!pill) return undefined;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (!hasMountedPill.current || reduce) {
      hasMountedPill.current = true;
      gsap.set(pill, { xPercent: activeStepIndex * 100 });
      return undefined;
    }
    const tween = gsap.to(pill, {
      xPercent: activeStepIndex * 100,
      duration: 0.48,
      ease: "expo.out",
    });
    return () => tween.kill();
  }, [activeStepIndex]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      const items = panel.querySelectorAll(".gsap-stagger");
      const pills = panel.querySelectorAll(".req-pill");
      const logos = panel.querySelectorAll(".req-pill-logo");
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 13 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }
      if (pills.length) {
        gsap.fromTo(
          pills,
          { opacity: 0, y: 10, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.46,
            stagger: 0.075,
            delay: 0.08,
            ease: "back.out(1.65)",
            clearProps: "transform,opacity",
          },
        );
      }
      if (logos.length) {
        gsap.fromTo(
          logos,
          { scale: 0.65, rotate: -10 },
          {
            scale: 1,
            rotate: 0,
            duration: 0.5,
            stagger: 0.08,
            delay: 0.12,
            ease: "back.out(2)",
            clearProps: "transform",
          },
        );
      }
    }, panel);
    return () => ctx.revert();
  }, [selectedStep, signedIn]);

  return (
    <SiteLayout className="command-app">
      <main className="landing-main">
        <section
          className="hero"
          aria-labelledby="hero-title">
          <h1 id="hero-title">
            <TextAnimation
              text="Delegate work to your"
              as="span"
              effect="blur-in"
              by="character"
              stagger={28}
            />{" "}
            <span className="hero-highlight text-white">Windows desktop.</span>
          </h1>
          <div className="hero-sparkles w-full flex flex-col items-center justify-center overflow-hidden rounded-md -mt-1 -mb-6">
            <div className="hero-sparkles-inner w-[40rem] max-w-full relative pointer-events-none" aria-hidden="true">
              {/* Gradients matching the exact indigo / sky-blue glow */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

              {/* Core Sparkles component with radial fade mask directly on particles */}
              <div className="w-full h-full [mask-image:radial-gradient(300px_76px_at_top,white_25%,transparent_100%)]">
                <SparklesCore
                  background="transparent"
                  minSize={0.4}
                  maxSize={1}
                  particleDensity={1200}
                  className="w-full h-full"
                  particleColor="#FFFFFF"
                />
              </div>
            </div>
          </div>
        </section>
        <section
          ref={setupRef}
          className="gooey-setup -mt-4"
          aria-label="Connection setup">
          <GooeySvgFilter
            id="gooey-setup-filter"
            strength={gooeyStrength}
          />
          <div className="gooey-stage">
            <div
              className="gooey-backdrop"
              aria-hidden="true">
              <div className="gooey-tabs-track">
                <div
                  ref={activePillRef}
                  className="gooey-active-pill"
                />
              </div>
              <div className="gooey-panel-bg" />
            </div>
            <div className="gooey-foreground">
              <div
                className="gooey-tabs"
                role="tablist"
                aria-label="Connection steps">
                {connectionSteps.map((step, index) => (
                  <button
                    key={step.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`step-${step.id}`}
                    aria-selected={selectedStep === step.id}
                    aria-controls={`panel-${step.id}`}
                    tabIndex={selectedStep === step.id ? 0 : -1}
                    onClick={() => setSelectedStep(step.id)}
                    onKeyDown={(event) => navigateSteps(event, index)}>
                    <StepIcon id={step.id} />
                    <span
                      className="tab-step-num"
                      aria-hidden="true">
                      {index + 1}.
                    </span>
                    <span>{step.label}</span>
                  </button>
                ))}
              </div>
              <SpotlightCard
                className="gooey-panels"
                spotlightColor="#ffffff"
                intensity={0.075}
                spotlightSize={300}
                borderGlow={0}
                ambient={true}>
                {selectedStep === "account" && (
                  <article
                    key="account"
                    ref={panelRef}
                    className="gooey-panel"
                    id="panel-account"
                    role="tabpanel"
                    aria-labelledby="step-account"
                    tabIndex="0">
                    <div className="flex flex-col items-center mb-6">
                      <h3 className="gsap-stagger">
                        <ShinyText
                          text="Your account"
                          color="#fafafa"
                          shineColor="#a1a1aa"
                          speed={3.5}
                        />
                      </h3>
                      <GradualSpacingText
                        text="Connect your PC to your AI assistant."
                        className="gsap-stagger text-zinc-200 max-w-2xl"
                        charClassName="text-lg sm:text-xl md:text-2xl leading-tight"
                      />
                    </div>
                    <BeamFlowDiagram
                      ariaLabel="Account access flow from security and paired PCs through Stealth Commander to your account"
                      leftNodes={[
                        {
                          id: "key",
                          label: "Key-based login",
                          icon: <KeyLockIcon size={17} />,
                          startColor: "#a1a1aa",
                          stopColor: "#ffffff",
                        },
                        {
                          id: "windows",
                          label: "Paired Windows PCs",
                          icon: <WindowsLogo size={17} />,
                          startColor: "#38bdf8",
                          stopColor: "#e0f2fe",
                        },
                        {
                          id: "oauth",
                          label: "OAuth 2.1 security",
                          icon: <ShieldCheckIcon size={17} />,
                          startColor: "#34d399",
                          stopColor: "#a7f3d0",
                        },
                      ]}
                      rightNode={{
                        id: "account",
                        label: "Your account",
                        icon: <AccountLogo size={20} />,
                      }}
                      outGradient={{ start: "#a1a1aa", stop: "#ffffff" }}
                    />
                    <div className="card-actions gsap-stagger mt-6">
                      <a
                        className="button button-primary"
                        href={primaryHref}>
                        <span>{primaryLabel}</span>
                        <ArrowIcon />
                      </a>
                      {!signedIn && (
                        <a
                          className="button button-quiet"
                          href="/sign-in">
                          <SignInIcon size={15} />
                          <span>Already have an account? Sign in</span>
                        </a>
                      )}
                    </div>
                  </article>
                )}
                {selectedStep === "windows" && (
                  <article
                    key="windows"
                    ref={panelRef}
                    className="gooey-panel"
                    id="panel-windows"
                    role="tabpanel"
                    aria-labelledby="step-windows"
                    tabIndex="0">
                    <span className="panel-badge panel-badge--windows gsap-stagger">
                      <WindowsLogo size={14} />
                      <span>Local PC client</span>
                    </span>
                    <h3 className="gsap-stagger">
                      <ShinyText
                        text="Prepare your PC"
                        color="#fafafa"
                        shineColor="#7dd3fc"
                        speed={3.5}
                      />
                    </h3>
                    <p className="panel-copy gsap-stagger">
                      Install the lightweight Windows client, then sign in and
                      pair your machine in PowerShell.
                    </p>
                    <div
                      className="req-pills req-pills--runtime gsap-stagger"
                      aria-label="Requirements">
                      <span className="req-pill req-pill--windows">
                        <span className="req-pill-logo">
                          <WindowsLogo size={18} />
                        </span>
                        <span className="req-pill-text">
                          <strong>Windows x64</strong>
                          <small>Desktop OS</small>
                        </span>
                      </span>
                      <span className="req-pill req-pill--node">
                        <span className="req-pill-logo">
                          <NodeJsLogo size={18} />
                        </span>
                        <span className="req-pill-text">
                          <strong>Node.js 18+</strong>
                          <small>CLI Runtime</small>
                        </span>
                      </span>
                      <span className="req-pill req-pill--python">
                        <span className="req-pill-logo">
                          <PythonLogo size={18} />
                        </span>
                        <span className="req-pill-text">
                          <strong>Python 3.11+ x64</strong>
                          <small>Automation</small>
                        </span>
                      </span>
                    </div>
                    <div className="card-actions gsap-stagger">
                      <button
                        type="button"
                        className="button button-primary button-windows"
                        onClick={() => setSetupOpen(true)}>
                        <TerminalIcon />
                        <TextType
                          as="span"
                          text={["Open setup instructions", "Install & pair your PC", "Connect in minutes"]}
                          typingSpeed={75}
                          pauseDuration={1500}
                          deletingSpeed={50}
                          deleteMode="backspace"
                          typeEffect="none"
                          mistakes={0}
                          cursorStyle="underscore"
                          cursorGlide
                          showCursor
                          cursorColor="currentColor"
                          prefixColor="currentColor"
                          cursorBlinkDuration={0.5}
                          cursorCharacter="_"
                          prefix=""
                        />
                      </button>
                    </div>
                  </article>
                )}
                {selectedStep === "connect" && (
                  <article
                    key="connect"
                    ref={panelRef}
                    className="gooey-panel"
                    id="panel-connect"
                    role="tabpanel"
                    aria-labelledby="step-connect"
                    tabIndex="0">
                    <h3 className="gsap-stagger">
                      <ShinyText
                        text="Connect your assistant"
                        color="#fafafa"
                        shineColor="#a7f3d0"
                        speed={3.5}
                      />
                    </h3>
                    <p className="panel-copy gsap-stagger">
                      Copy your MCP endpoint and authorize your AI client via
                      OAuth.
                    </p>
                    <div className="endpoint-box gsap-stagger">
                      <ConnectLogo
                        size={16}
                        className="endpoint-icon"
                      />
                      <code
                        tabIndex="0"
                        aria-label="MCP endpoint">
                        {endpoint}
                      </code>
                      <CopyButton
                        value={endpoint}
                        label="Copy endpoint"
                        onActivity={record}
                      />
                    </div>
                    <Terminal
                      className="gsap-stagger"
                      title="mcp-connect"
                      startOnView={false}>
                      <TypingAnimation
                        duration={
                          20
                        }>{`$ npx stealth-commander connect ${endpoint}`}</TypingAnimation>
                      <AnimatedSpan className="terminal-line--ok">
                        ✔ OAuth 2.1 metadata verified.
                      </AnimatedSpan>
                      <AnimatedSpan className="terminal-line--info">
                        ✔ Paired Windows PC ready (pc:control).
                      </AnimatedSpan>
                      <AnimatedSpan className="terminal-line--muted">
                        Connected — assistant ready for desktop tasks.
                      </AnimatedSpan>
                    </Terminal>
                    <p className="small-note note-with-icon gsap-stagger">
                      <ShieldCheckIcon size={14} />
                      <span>
                        Keep your PC online with the local client running.
                      </span>
                    </p>
                  </article>
                )}
              </SpotlightCard>
            </div>
          </div>
        </section>
        <div
          ref={roadmapRef}
          className="roadmap relative overflow-hidden inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-zinc-950/75 px-5 py-2.5 backdrop-blur-md">
          <BorderBeam
            duration={5}
            colorFrom="#a855f7"
            colorTo="#38bdf8"
          />
          <span
            className="roadmap-dot"
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-1.5 text-zinc-200" aria-hidden="true">
            <AppleLogo size={15} />
            <LinuxTerminalIcon size={15} />
          </span>
          <ShinyText
            text="Mac, Linux, and more stealth tools coming soon."
            color="#d4d4d8"
            shineColor="#ffffff"
            speed={4}
          />
        </div>
      </main>
      <SetupDialog
        open={setupOpen}
        onClose={() => setSetupOpen(false)}
        onActivity={record}
      />
      <span
        className="sr-only"
        aria-live="polite">
        {announcement}
      </span>
    </SiteLayout>
  );
}

let activeRoot = null;
function mountApp() {
  const root = document.getElementById("root");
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
window.__stealthRoutes["/"] = { mount: mountApp, unmount: unmountApp };
mountApp();
