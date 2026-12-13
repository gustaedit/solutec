interface LogoProps {
  className?: string;
}

export function Logo({ className = "text-2xl" }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#5B9BFF] shrink-0"
        aria-hidden="true"
      >
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <path d="M12 22V12" />
        <path d="M21 7l-9 5-9-5" />
      </svg>
      <span
        className={`font-display font-bold tracking-[0.02em] text-white ${className}`}
      >
        SOLU<span className="text-[#1F63E6]">TEC</span>
      </span>
    </span>
  );
}
