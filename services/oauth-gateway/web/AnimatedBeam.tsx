'use client';

import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';

export interface AnimatedBeamProps {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  delay?: number;
  duration?: number;
  repeat?: number;
  repeatDelay?: number;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
}

export function AnimatedBeam({
  className = '',
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  pathColor = 'rgba(216, 180, 254, 0.42)',
  pathWidth = 2.4,
  pathOpacity = 0.36,
  gradientStartColor = '#ffaa40',
  gradientStopColor = '#9c40ff',
  delay = 0,
  duration = 2.4,
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0
}: AnimatedBeamProps) {
  const rawId = useId();
  const id = `beam-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const gradientRef = useRef<SVGLinearGradientElement>(null);
  const [pathD, setPathD] = useState('');
  const [coords, setCoords] = useState({ width: 0, height: 0, startX: 0, endX: 0 });
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const svgWidth = Math.max(1, Math.round(containerRect.width));
      const svgHeight = Math.max(1, Math.round(containerRect.height));
      const startX = rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
      const startY = rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
      const endX = rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
      const endY = rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

      setCoords(prev =>
        prev.width === svgWidth && prev.height === svgHeight && prev.startX === startX && prev.endX === endX
          ? prev
          : { width: svgWidth, height: svgHeight, startX, endX }
      );

      const controlY = startY - curvature;
      setPathD(`M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`);
    };

    const resizeObserver = new ResizeObserver(updatePath);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    updatePath();
    const raf = window.requestAnimationFrame(updatePath);

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset]);

  useEffect(() => {
    const gradient = gradientRef.current;
    if (!gradient || coords.width === 0 || coords.startX === coords.endX) return undefined;

    const minX = Math.min(coords.startX, coords.endX);
    const maxX = Math.max(coords.startX, coords.endX);
    const span = maxX - minX;
    const pulseWidth = Math.max(58, span * 0.42);

    if (reducedMotion) {
      gsap.set(gradient, {
        attr: reverse
          ? { x1: maxX, x2: minX, y1: 0, y2: 0 }
          : { x1: minX, x2: maxX, y1: 0, y2: 0 }
      });
      return undefined;
    }

    const fromAttrs = reverse
      ? { x1: maxX + pulseWidth, x2: maxX, y1: 0, y2: 0 }
      : { x1: minX - pulseWidth, x2: minX, y1: 0, y2: 0 };
    const toAttrs = reverse
      ? { x1: minX, x2: minX - pulseWidth, y1: 0, y2: 0 }
      : { x1: maxX, x2: maxX + pulseWidth, y1: 0, y2: 0 };

    const tween = gsap.fromTo(
      gradient,
      { attr: fromAttrs },
      {
        attr: toAttrs,
        delay,
        duration,
        ease: 'power1.inOut',
        repeat: repeat === Infinity ? -1 : repeat,
        repeatDelay
      }
    );

    return () => {
      tween.kill();
    };
  }, [reverse, delay, duration, repeat, repeatDelay, reducedMotion, coords.width, coords.startX, coords.endX]);

  return (
    <svg
      aria-hidden="true"
      fill="none"
      width={coords.width}
      height={coords.height}
      xmlns="http://www.w3.org/2000/svg"
      className={['pointer-events-none absolute top-0 left-0 transform-gpu stroke-2', className]
        .filter(Boolean)
        .join(' ')}
      viewBox={`0 0 ${Math.max(1, coords.width)} ${Math.max(1, coords.height)}`}
    >
      <path d={pathD} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} strokeLinecap="round" />
      <path d={pathD} strokeWidth={pathWidth} stroke={`url(#${id})`} strokeOpacity="1" strokeLinecap="round" />
      <defs>
        <linearGradient
          ref={gradientRef}
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="0"
          x2="0"
          y1="0"
          y2="0"
        >
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="30%" stopColor={gradientStartColor} stopOpacity="0.95" />
          <stop offset="72%" stopColor={gradientStopColor} stopOpacity="1" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default AnimatedBeam;
