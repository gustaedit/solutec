import { MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Logo } from "./Logo";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SLOGAN,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
} from "../content";

export function CtaSection() {
  return (
    <section id="contato" className="bg-[#F7F3EC] py-16 sm:py-22">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#1F63E6] p-8 text-white shadow-[0_20px_50px_rgba(31,99,230,0.25)] sm:p-12 lg:p-14"
        >
          {/* Playful subtle warm decorative circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-[#60A5FA]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-[#FBBF24]/25"
          />

          <div className="relative z-10 flex max-w-[720px] flex-col items-start gap-5">
            <h2
              className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white"
              style={{ textWrap: "balance" }}
            >
              Vamos colocar sua empresa para crescer?
            </h2>
            <p className="max-w-[540px] text-[17px] leading-[1.6] text-white/90">
              Mande um oi no WhatsApp, conte como é o seu negócio e receba uma
              proposta feita sob medida para você.
            </p>

            <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-white px-7 py-3.5 text-[16px] font-bold text-[#1F63E6] shadow-md transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Falar com a Solutec no WhatsApp
              </a>

              <div className="inline-flex items-center gap-2 text-[16px] font-bold tabular-nums text-white">
                <Phone className="h-4 w-4 text-[#FDE68A]" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#E6DFD3] bg-[#FBF9F5]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1.5">
          <Logo className="text-[20px]" />
          <p className="text-[14px] text-[#5A4A3A]">{SLOGAN}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1F63E6] transition-colors duration-150 hover:text-[#1652C7]"
          >
            {INSTAGRAM_HANDLE}
          </a>
          <span className="text-[#D6CCBC]" aria-hidden="true">
            ·
          </span>
          <span className="font-semibold tabular-nums text-[#2D241C]">
            {WHATSAPP_NUMBER_DISPLAY}
          </span>
        </div>
      </div>
    </footer>
  );
}
