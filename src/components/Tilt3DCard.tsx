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
  intensity = 5,
  enableTilt = true,
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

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
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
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
          ? "transform 120ms ease-out, box-shadow 200ms ease-out"
          : "transform 300ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease-out",
        transformStyle: enableTilt ? "preserve-3d" : undefined,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
