import { useRef, useState, type MouseEvent, type ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  enableTilt?: boolean;
  onClick?: () => void;
}

export function Tilt3DCard({
  children,
  className = "",
  intensity = 6,
  enableTilt = true,
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const canAnimatePointer = () => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    if (window.matchMedia("(pointer: coarse)").matches) return false;
    return true;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !canAnimatePointer()) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = enableTilt ? (px - 0.5) * intensity * 2 : 0;
    const rx = enableTilt ? (0.5 - py) * intensity * 2 : 0;

    setTilt({ rx, ry, hovered: true });
    setSpotlight({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const transformStyle = tilt.hovered
    ? enableTilt
      ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
      : `translateY(-4px)`
    : enableTilt
      ? "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)"
      : "translateY(0px)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: transformStyle,
        transition: tilt.hovered
          ? "transform 110ms ease-out"
          : "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
        transformStyle: enableTilt ? "preserve-3d" : undefined,
      }}
      className={`relative overflow-hidden backdrop-blur-md bg-gradient-to-b from-[#111B30]/90 to-[#0E1626]/95 ${className}`}
    >
      {/* Dynamic spotlight border overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: spotlight.opacity,
          padding: "1px",
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(91, 155, 255, 0.65), transparent 65%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Subtle internal radial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(31, 99, 230, 0.12), transparent 60%)`,
        }}
      />

      {children}
    </div>
  );
}
