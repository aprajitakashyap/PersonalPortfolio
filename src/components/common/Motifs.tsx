import type { SVGProps } from "react";

type MotifProps = SVGProps<SVGSVGElement>;

export function BotanicalSprig({ className, ...props }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* A circuit trace that grows leaves — engineering meets botany. */}
      <path
        d="M60 172V146L48 134V108L62 94V66L52 56V34"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 134C34 130 28 120 30 108C42 110 48 120 48 134Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M62 108C76 104 82 94 80 82C68 84 62 94 62 108Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M52 82C38 78 32 68 34 56C46 58 52 68 52 82Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M66 66C78 62 84 52 82 42C70 44 65 54 66 66Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M52 56C42 52 37 44 39 34C49 37 54 45 52 56Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="146" r="2.4" fill="currentColor" />
      <circle cx="48" cy="134" r="2" fill="currentColor" />
      <circle cx="62" cy="94" r="2" fill="currentColor" />
      <circle cx="52" cy="56" r="2" fill="currentColor" />
      <circle cx="66" cy="30" r="7" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="66" cy="30" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function FlowerMark({ className, ...props }: MotifProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M32 32C26 22 28 12 34 10C40 12 41 22 32 32Z" />
        <path d="M32 32C42 27 51 30 52 37C50 44 41 45 32 32Z" />
        <path d="M32 32C38 42 35 52 28 54C21 52 21 43 32 32Z" />
        <path d="M32 32C22 36 13 33 12 26C14 19 23 19 32 32Z" />
      </g>
      <circle cx="32" cy="32" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function CoffeeRing({ className, ...props }: MotifProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="100"
        cy="100"
        r="76"
        stroke="currentColor"
        strokeWidth="9"
        strokeDasharray="18 10 42 8 24 14"
        opacity="0.7"
      />
      <circle
        cx="100"
        cy="100"
        r="60"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.4"
      />
    </svg>
  );
}

export function CatDoodle({ className, ...props }: MotifProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M28 78C23 66 23 51 29 41C33 34 40 30 48 30C56 30 63 34 67 41C73 51 73 66 68 78" />
        <path d="M29 41L24 24L38 32" />
        <path d="M67 41L72 24L58 32" />
        <path d="M67 74C79 74 84 63 80 53" />
        <path d="M38 50C40 52 43 52 45 50" />
        <path d="M51 50C53 52 56 52 58 50" />
        <path d="M45 58C47 60 49 60 51 58" />
        <path d="M36 56L27 54M36 60L27 62M60 56L69 54M60 60L69 62" />
      </g>
    </svg>
  );
}

export function Waveform({ className, ...props }: MotifProps) {
  return (
    <svg
      viewBox="0 0 52 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 12V12" />
        <path d="M10 8V16" />
        <path d="M16 4V20" />
        <path d="M22 9V15" />
        <path d="M28 2V22" />
        <path d="M34 7V17" />
        <path d="M40 10V14" />
        <path d="M46 6V18" />
      </g>
    </svg>
  );
}
