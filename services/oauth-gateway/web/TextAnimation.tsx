'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type Ref } from 'react';

const effectClasses = {
  'slide-in': 'animate-text-rise',
  'scale-in': 'animate-text-scale-in',
  'blur-in': 'animate-text-blur-in',
  bounce: 'animate-text-bounce-in',
  'pop-in': 'animate-text-pop-in',
  wave: 'animate-text-wave'
} as const;

export type TextAnimationEffect = keyof typeof effectClasses;

export interface TextAnimationProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  text: string;
  effect?: TextAnimationEffect;
  by?: 'character' | 'word';
  stagger?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function TextAnimation({
  text,
  effect = 'slide-in',
  by = 'character',
  stagger,
  duration,
  delay = 0,
  once = true,
  as: Tag = 'p',
  className,
  style,
  ...props
}: TextAnimationProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const loops = effect === 'wave';

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              setVisible(true);
              if (once) observer.disconnect();
            }
          }, 150);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [once]);

  const step = stagger ?? (by === 'character' ? 40 : 120);
  const unitClass = [
    'inline-block',
    visible || loops ? effectClasses[effect] : 'opacity-0',
    'motion-reduce:animate-none motion-reduce:opacity-100'
  ].join(' ');

  const unitStyle = (i: number): CSSProperties => ({
    animationDelay: `${delay + i * step}ms`,
    ...(duration !== undefined ? ({ '--ta-duration': `${duration}s` } as CSSProperties) : null)
  });

  const words = text.split(' ');
  let index = 0;

  return (
    <Tag
      ref={ref as Ref<never>}
      data-slot="text-animation"
      className={className}
      style={style}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            {by === 'word' ? (
              <span className={unitClass} style={unitStyle(index++)}>
                {word}
              </span>
            ) : (
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, c) => (
                  <span key={c} className={unitClass} style={unitStyle(index++)}>
                    {char}
                  </span>
                ))}
              </span>
            )}
            {w < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}

export default TextAnimation;
