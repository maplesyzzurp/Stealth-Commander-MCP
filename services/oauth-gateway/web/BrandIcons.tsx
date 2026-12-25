'use client';

import { useEffect, useRef, type SVGProps } from 'react';
import gsap from 'gsap';

type LucideAnimatedProps = SVGProps<SVGSVGElement> & {
  size?: number;
  animateOnHover?: boolean;
};

function useHoverTarget(
  svgRef: React.RefObject<SVGSVGElement | null>,
  animateOnHover: boolean,
  runAnimation: (svg: SVGSVGElement) => gsap.core.Timeline | gsap.core.Tween | void
) {
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !animateOnHover) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return undefined;

    const target = svg.closest('button, a, .beam-node, .endpoint-box') ?? svg;
    let active: gsap.core.Timeline | gsap.core.Tween | void;

    const onEnter = () => {
      active?.kill();
      active = runAnimation(svg);
    };

    target.addEventListener('pointerenter', onEnter);
    return () => {
      target.removeEventListener('pointerenter', onEnter);
      active?.kill();
    };
  }, [svgRef, animateOnHover, runAnimation]);
}

export function AccountLogo({ size = 16, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const head = svg.querySelector('.lucide-user-head');
    const body = svg.querySelector('.lucide-user-body');
    const tl = gsap.timeline();
    if (head) tl.to(head, { y: -1.6, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
    if (body) tl.to(body, { scaleX: 1.06, transformOrigin: '50% 100%', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
    return tl;
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path className="lucide-user-body" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle className="lucide-user-head" cx="12" cy="7" r="4" />
    </svg>
  );
}

export function ConnectLogo({ size = 16, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const a = svg.querySelector('.lucide-link-a');
    const b = svg.querySelector('.lucide-link-b');
    const tl = gsap.timeline();
    if (a) tl.to(a, { x: 1.2, y: -1.2, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
    if (b) tl.to(b, { x: -1.2, y: 1.2, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
    return tl;
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path className="lucide-link-a" d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path className="lucide-link-b" d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 15, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const check = svg.querySelector('.lucide-shield-check');
    if (!check) return undefined;
    return gsap.fromTo(
      check,
      { scale: 0.7, transformOrigin: '50% 50%' },
      { scale: 1, duration: 0.32, ease: 'back.out(2)' }
    );
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path className="lucide-shield-check" d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function KeyLockIcon({ size = 15, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const shackle = svg.querySelector('.lucide-lock-shackle');
    if (!shackle) return undefined;
    return gsap.to(shackle, { y: -2, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path className="lucide-lock-shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function SignInIcon({ size = 15, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const arrow = svg.querySelector('.lucide-login-arrow');
    if (!arrow) return undefined;
    return gsap.to(arrow, { x: 2.2, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <g className="lucide-login-arrow">
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" x2="3" y1="12" y2="12" />
      </g>
    </svg>
  );
}

export function ArrowRightIcon({ size = 15, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    return gsap.to(svg, { x: 2.5, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function TerminalLucideIcon({ size = 15, animateOnHover = true, className = '', ...props }: LucideAnimatedProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover, svg => {
    const line = svg.querySelector('.lucide-terminal-line');
    if (!line) return undefined;
    return gsap.to(line, { opacity: 0.25, duration: 0.16, yoyo: true, repeat: 3, ease: 'power1.inOut' });
  });

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="4 17 10 11 4 5" />
      <line className="lucide-terminal-line" x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
}

export function CopyLucideIcon({
  size = 14,
  copied = false,
  animateOnHover = true,
  className = '',
  ...props
}: LucideAnimatedProps & { copied?: boolean }) {
  const ref = useRef<SVGSVGElement | null>(null);
  useHoverTarget(ref, animateOnHover && !copied, svg => {
    const front = svg.querySelector('.lucide-copy-front');
    if (!front) return undefined;
    return gsap.to(front, { x: 1, y: -1, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' });
  });

  if (copied) {
    return (
      <svg
        ref={ref}
        className={className}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  }

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect className="lucide-copy-front" width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function WindowsLogo({ size = 16, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 4.6 11.2 3.4v8.1H3V4.6Z" fill="#38bdf8" />
      <path d="M12.4 3.2 21 2v9.5h-8.6V3.2Z" fill="#00adef" />
      <path d="M3 12.7h8.2v8.1L3 19.6v-6.9Z" fill="#0ea5e9" />
      <path d="M12.4 12.7H21V22l-8.6-1.2v-8.1Z" fill="#0284c7" />
    </svg>
  );
}

export function NodeJsLogo({ size = 18, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z" fill="#43853d" />
      <path d="M12 2 3.34 7v10L12 12V2Z" fill="#68a063" fillOpacity="0.85" />
      <path d="M12 2 20.66 7 12 12 3.34 7 12 2Z" fill="#83cd29" fillOpacity="0.72" />
      <path
        d="M8.8 15.2V8.8l6.4 6.4V8.8"
        stroke="#f8fafc"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PythonLogo({ size = 18, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1H12v.7H5.7s-3.2-.4-3.2 4.4c0 4.8 2.8 4.6 2.8 4.6H7v-2.2s-.1-2.8 2.7-2.8h4.6s2.6 0 2.6-2.5V5.1s.4-2.6-5-2.6Z"
        fill="#3776ab"
      />
      <path
        d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.7h6.3s3.2.4 3.2-4.4c0-4.8-2.8-4.6-2.8-4.6H17v2.2s.1 2.8-2.7 2.8H9.7s-2.6 0-2.6 2.5v3.7s-.4 2.6 5 2.6Z"
        fill="#ffd43b"
      />
      <circle cx="9.6" cy="5.1" r="0.9" fill="#ffffff" />
      <circle cx="14.4" cy="18.9" r="0.9" fill="#ffffff" />
    </svg>
  );
}

export function AppleLogo({ size = 15, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.89-1.02 3.02 1.1.09 2.2-.55 2.88-1.37" />
    </svg>
  );
}

export function LinuxTerminalIcon({ size = 15, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}
