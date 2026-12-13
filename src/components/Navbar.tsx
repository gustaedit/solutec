import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { Logo } from "./Logo";
import { NAV_LINKS, WHATSAPP_URL } from "../content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#1D2A44] backdrop-blur-md"
      style={{ backgroundColor: "rgba(7, 11, 20, 0.82)" }}
    >
      {/* Top reading progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#1F63E6]"
      />

      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#topo"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF]"
          aria-label="Solutec — início"
        >
          <Logo className="text-[22px] sm:text-[24px]" />
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 rounded text-[15px] font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center shrink-0 md:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 rounded-lg bg-[#1F63E6] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-150 hover:bg-[#2A72FA] hover:shadow-[0_0_22px_rgba(31,99,230,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
          >
            Orçamento no WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1D2A44] text-[#F8FAFC] transition-colors duration-150 hover:border-[#5B9BFF] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF]"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-[#1D2A44] bg-[#070B14]/95 px-6 py-5 backdrop-blur-md md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-[16px] font-medium text-[#94A3B8] transition-colors hover:bg-[#0E1626] hover:text-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#1F63E6] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#2A72FA]"
            >
              Orçamento no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
