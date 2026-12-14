import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-[#E6DFD3] bg-[#FBF9F5]/92 backdrop-blur-md">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[3px] w-full origin-left bg-gradient-to-r from-[#1F63E6] via-[#E07A2F] to-[#2E7D5B]"
      />

      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#topo"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6]"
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
              className="whitespace-nowrap shrink-0 rounded text-[15px] font-semibold text-[#5A4A3A] transition-colors duration-150 hover:text-[#1F63E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6]"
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
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#1F63E6] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#1652C7] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD6C7] bg-white text-[#2D241C] transition-colors duration-150 hover:border-[#1F63E6] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6]"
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
          className="border-t border-[#E6DFD3] bg-[#FBF9F5] px-6 py-5 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-[16px] font-semibold text-[#5A4A3A] transition-colors hover:bg-[#EFE9DF] hover:text-[#1F63E6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#1F63E6] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1652C7]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chamar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
