import React from "react";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className = "h-9 w-9", showWordmark = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#070B12" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="#10B981"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path
          d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
          stroke="url(#logo-grad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="10" r="3" fill="#10B981" />
        <circle cx="51" cy="21" r="3" fill="#06B6D4" />
        <circle cx="51" cy="43" r="3" fill="#10B981" />
        <circle cx="32" cy="54" r="3" fill="#F59E0B" />
        <circle cx="13" cy="43" r="3" fill="#06B6D4" />
        <circle cx="13" cy="21" r="3" fill="#10B981" />
        <path
          d="M34 18L23 33H31L29 46L41 30H33L34 18Z"
          fill="url(#logo-bolt)"
        />
        <defs>
          <linearGradient
            id="logo-grad"
            x1="13"
            y1="10"
            x2="51"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#10B981" />
            <stop offset="0.5" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient
            id="logo-bolt"
            x1="23"
            y1="18"
            x2="41"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F59E0B" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Grid<span className="text-emerald-500">Agri</span>
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            DER + Agri AI
          </span>
        </div>
      )}
    </div>
  );
}
