import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  onLight?: boolean;
};

export function AccountLogo({ size = 16, onLight = false, className = '', ...props }: IconProps) {
  const strokeMain = onLight ? '#6d28d9' : '#d8b4fe';
  const strokeBody = onLight ? '#7c3aed' : '#c084fc';
  const fillOpacity = onLight ? 0.16 : 0.25;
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
      <circle cx="12" cy="8" r="4" fill="#7c3aed" fillOpacity={fillOpacity} stroke={strokeMain} strokeWidth="2" />
      <path
        d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6"
        fill="#8b5cf6"
        fillOpacity={fillOpacity}
        stroke={strokeBody}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WindowsLogo({ size = 16, className = '', ...props }: IconProps) {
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

export function NodeJsLogo({ size = 18, className = '', ...props }: IconProps) {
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

export function PythonLogo({ size = 18, className = '', ...props }: IconProps) {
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

export function ConnectLogo({ size = 16, className = '', ...props }: IconProps) {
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
        d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
        stroke="#34d399"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
        stroke="#22d3ee"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 15, onLight = false, className = '', ...props }: IconProps) {
  const strokeShield = onLight ? '#059669' : '#34d399';
  const strokeCheck = onLight ? '#047857' : '#6ee7b7';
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
        d="M12 2.5 4.5 5.8v5.5c0 4.9 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.8 7.5-10.7V5.8L12 2.5Z"
        fill={strokeShield}
        fillOpacity={onLight ? 0.16 : 0.2}
        stroke={strokeShield}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="m9 12.2 2 2 4-4.2"
        stroke={strokeCheck}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KeyLockIcon({ size = 15, onLight = false, className = '', ...props }: IconProps) {
  const strokeBody = onLight ? '#7c3aed' : '#c084fc';
  const strokeArc = onLight ? '#5b21b6' : '#e9d5ff';
  const dotFill = onLight ? '#db2777' : '#f472b6';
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
      <rect
        x="4.5"
        y="10.5"
        width="15"
        height="10"
        rx="2.5"
        fill={strokeBody}
        fillOpacity={onLight ? 0.16 : 0.22}
        stroke={strokeBody}
        strokeWidth="1.9"
      />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke={strokeArc} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.45" fill={dotFill} />
    </svg>
  );
}

export function SignInIcon({ size = 15, className = '', ...props }: IconProps) {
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
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" stroke="#c084fc" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M3 12h12m0 0-4-4m4 4-4 4" stroke="#f0abfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
