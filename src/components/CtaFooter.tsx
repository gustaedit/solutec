import { ArrowRight } from "lucide-react";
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
    <section id="contato" className="bg-[#070B14] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#2A3B5E] bg-gradient-to-b from-[#0E1626] to-[#070B14] p-8 shadow-[0_0_48px_rgba(31,99,230,0.12)] sm:p-12 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[300px] w-[300px] rounded-full bg-[#1F63E6]/15 blur-3xl"
          />

          <div className="relative z-10 flex max-w-[720px] flex-col items-start gap-5">
            <h2
              className="text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#F8FAFC]"
              style={{ textWrap: "balance" }}
            >
              Vamos colocar sua empresa para crescer?
            </h2>
            <p className="max-w-[540px] text-[17px] leading-[1.6] text-[#94A3B8]">
              Fale diretamente com nossa equipe e receba um orçamento
              personalizado para a sua necessidade.
            </p>

            <div className="flex flex-col items-start gap-4 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1F63E6] px-8 py-3.5 text-[16px] font-semibold text-white transition-all duration-150 hover:bg-[#2A72FA] hover:shadow-[0_0_24px_rgba(31,99,230,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1626]"
              >
                Falar com a Solutec
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="text-[15px] font-medium tabular-nums text-[#F8FAFC]">
                WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#1D2A44] bg-[#070B14]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1.5">
          <Logo className="text-[20px]" />
          <p className="text-[14px] text-[#94A3B8]">{SLOGAN}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#F8FAFC] transition-colors duration-150 hover:text-[#5B9BFF]"
          >
            {INSTAGRAM_HANDLE}
          </a>
          <span className="text-[#1D2A44]" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums text-[#94A3B8]">
            {WHATSAPP_NUMBER_DISPLAY}
          </span>
        </div>
      </div>
    </footer>
  );
}
