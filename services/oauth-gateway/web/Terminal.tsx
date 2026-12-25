'use client';

import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react';
import gsap from 'gsap';

interface SequenceContextValue {
  completeItem: (index: number) => void;
  activeIndex: number;
  sequenceStarted: boolean;
}

const SequenceContext = createContext<SequenceContextValue | null>(null);
const useSequence = () => useContext(SequenceContext);

const ItemIndexContext = createContext<number | null>(null);
const useItemIndex = () => useContext(ItemIndexContext);

interface AnimatedSpanProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  startOnView?: boolean;
}

export function AnimatedSpan({
  children,
  delay = 0,
  className = '',
  startOnView = false
}: AnimatedSpanProps) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const sequence = useSequence();
  const itemIndex = useItemIndex();
  const [hasStarted, setHasStarted] = useState(false);
  const [inView, setInView] = useState(!startOnView);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!startOnView || sequence) return undefined;
    const node = elementRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView, sequence]);

  useEffect(() => {
    if (!sequence || itemIndex === null) return;
    if (!sequence.sequenceStarted || hasStarted) return;
    if (sequence.activeIndex === itemIndex) {
      setHasStarted(true);
    }
  }, [sequence, hasStarted, itemIndex]);

  const shouldAnimate = sequence ? hasStarted : inView;

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!shouldAnimate) {
      gsap.set(node, { opacity: reduce ? 1 : 0, y: reduce ? 0 : -4 });
      return undefined;
    }
    if (reduce) {
      gsap.set(node, { opacity: 1, y: 0 });
      if (sequence && itemIndex !== null && !completedRef.current) {
        completedRef.current = true;
        sequence.completeItem(itemIndex);
      }
      return undefined;
    }
    const tween = gsap.to(node, {
      opacity: 1,
      y: 0,
      duration: 0.28,
      delay: sequence ? 0 : delay / 1000,
      ease: 'power2.out',
      onComplete: () => {
        if (sequence && itemIndex !== null && !completedRef.current) {
          completedRef.current = true;
          sequence.completeItem(itemIndex);
        }
      }
    });
    return () => {
      tween.kill();
    };
  }, [shouldAnimate, delay, sequence, itemIndex]);

  return (
    <div
      ref={elementRef}
      className={['terminal-line', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

interface TypingAnimationProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  startOnView?: boolean;
}

export function TypingAnimation({
  children,
  className = '',
  duration = 28,
  delay = 0,
  startOnView = true
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(!startOnView);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  const sequence = useSequence();
  const itemIndex = useItemIndex();
  const hasSequence = sequence !== null;
  const sequenceStarted = sequence?.sequenceStarted ?? false;
  const sequenceActiveIndex = sequence?.activeIndex ?? null;
  const completeRef = useRef<SequenceContextValue['completeItem'] | null>(null);
  const itemIndexRef = useRef<number | null>(null);

  useEffect(() => {
    completeRef.current = sequence?.completeItem ?? null;
    itemIndexRef.current = itemIndex;
  }, [sequence?.completeItem, itemIndex]);

  useEffect(() => {
    if (!startOnView || hasSequence) return undefined;
    const node = elementRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView, hasSequence]);

  useEffect(() => {
    if (hasSequence && itemIndex !== null) {
      if (sequenceStarted && !started && sequenceActiveIndex === itemIndex) {
        setStarted(true);
      }
      return undefined;
    }
    if (!inView) return undefined;
    const timer = window.setTimeout(() => setStarted(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay, inView, started, hasSequence, sequenceActiveIndex, sequenceStarted, itemIndex]);

  useEffect(() => {
    if (!started) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) {
      setDisplayedText(children);
      if (completeRef.current && itemIndexRef.current !== null) {
        completeRef.current(itemIndexRef.current);
      }
      return undefined;
    }
    let i = 0;
    const interval = window.setInterval(() => {
      if (i < children.length) {
        i += 1;
        setDisplayedText(children.slice(0, i));
      } else {
        window.clearInterval(interval);
        if (completeRef.current && itemIndexRef.current !== null) {
          completeRef.current(itemIndexRef.current);
        }
      }
    }, duration);
    return () => window.clearInterval(interval);
  }, [children, duration, started]);

  return (
    <span ref={elementRef} className={['terminal-line terminal-typing', className].filter(Boolean).join(' ')}>
      {displayedText}
    </span>
  );
}

interface TerminalProps {
  children: ReactNode;
  className?: string;
  title?: string;
  sequence?: boolean;
  startOnView?: boolean;
}

export function Terminal({
  children,
  className = '',
  title = 'mcp-connect',
  sequence = true,
  startOnView = false
}: TerminalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(!startOnView);

  useEffect(() => {
    if (!startOnView) return undefined;
    const node = containerRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView]);

  const sequenceHasStarted = sequence ? inView : false;

  const contextValue = useMemo<SequenceContextValue | null>(() => {
    if (!sequence) return null;
    return {
      completeItem: (index: number) => {
        setActiveIndex(current => (index === current ? current + 1 : current));
      },
      activeIndex,
      sequenceStarted: sequenceHasStarted
    };
  }, [sequence, activeIndex, sequenceHasStarted]);

  const wrappedChildren = useMemo(() => {
    if (!sequence) return children;
    return Children.toArray(children).map((child, index) => (
      <ItemIndexContext.Provider key={index} value={index}>
        {child}
      </ItemIndexContext.Provider>
    ));
  }, [children, sequence]);

  const content = (
    <div ref={containerRef} className={['terminal-window', className].filter(Boolean).join(' ')}>
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span className="terminal-dot terminal-dot--red" />
          <span className="terminal-dot terminal-dot--yellow" />
          <span className="terminal-dot terminal-dot--green" />
        </div>
        <span className="terminal-title">{title}</span>
      </div>
      <pre className="terminal-body">
        <code className="terminal-code">{wrappedChildren}</code>
      </pre>
    </div>
  );

  if (!sequence) return content;

  return <SequenceContext.Provider value={contextValue}>{content}</SequenceContext.Provider>;
}

export default Terminal;
