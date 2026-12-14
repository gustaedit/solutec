interface LogoProps {
  className?: string;
}

export function Logo({ className = "text-2xl" }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="24" height="24" rx="7" fill="#1F63E6" />
        <circle cx="10.5" cy="10.5" r="3" fill="#FBBF24" />
        <path
          d="M7 20C9.5 16.5 12.5 15 15.5 16.5C18 17.7 19.5 16.5 21 13.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-[-0.02em] text-[#2D241C] ${className}`}
      >
        SOLU<span className="text-[#1F63E6]">TEC</span>
      </span>
    </span>
  );
}
