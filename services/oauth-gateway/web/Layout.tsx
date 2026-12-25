import type { ReactNode } from 'react';
import GradientASCII, { type GradientASCIIProps } from './GradientASCII.tsx';

export const SITE_BACKGROUND_PROPS: GradientASCIIProps = {
  colors: ['#18181b', '#3f3f46', '#71717a', '#d4d4d8', '#fafafa'],
  shape: 'horizon',
  characters: ' =+xX0S8#@',
  cellSize: 18,
  density: 0.8,
  glyphOpacity: 0.72,
  gradientOpacity: 0.78,
  glow: 0.2,
  grain: 0.06,
  mouseInteraction: true,
  clickEffect: 'wave'
};

export interface SiteBackgroundProps {
  className?: string;
}

export function SiteBackground({ className = '' }: SiteBackgroundProps) {
  return (
    <div
      className={['fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#09090b]', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <GradientASCII {...SITE_BACKGROUND_PROPS} />
      <div className="site-bg-scrim absolute inset-0 pointer-events-none" />
    </div>
  );
}

export interface SiteLayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared page layout wrapper for React pages.
 * Automatically mounts the global GradientASCII background once unless the
 * server layout already mounted #site-bg for the document.
 */
export function SiteLayout({ children, className = '' }: SiteLayoutProps) {
  const hasGlobalBackground = typeof document !== 'undefined' && Boolean(document.getElementById('site-bg'));
  return (
    <>
      {!hasGlobalBackground && <SiteBackground />}
      {className ? <div className={className}>{children}</div> : children}
    </>
  );
}
