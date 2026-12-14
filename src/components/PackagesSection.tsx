import { Check, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { PACKAGES, WHATSAPP_URL } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

export function PackagesSection() {
  return (
    <section
      id="pacotes"
      className="border-y border-[#E6DFD3] bg-[#F7F3EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#C2540A]">
            Pacotes
          </p>
          <h2
            className="mt-2 text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Escolha o melhor caminho para o seu momento
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-[#5A4A3A]">
            Não trabalhamos com valor fechado igual para todo mundo. Você
            escolhe o formato e combinamos um orçamento justo pelo WhatsApp.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <Tilt3DCard
                enableTilt={false}
                className={`flex w-full flex-col rounded-2xl bg-white p-8 shadow-[0_8px_28px_rgba(45,36,28,0.05)] ${
                  pkg.featured
                    ? "border-2 border-[#1F63E6]"
                    : "border border-[#E6DFD3]"
                }`}
              >
                <article className="flex h-full flex-col">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[23px] font-bold leading-[1.2] text-[#2D241C]">
                        {pkg.name}
                      </h3>
                      {pkg.featured && "badge" in pkg && (
                        <span className="whitespace-nowrap shrink-0 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[12px] font-bold text-[#1F63E6]">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[14px] leading-[1.55] text-[#5A4A3A]">
                      {pkg.subtitle}
                    </p>
                    <p
                      className="pt-1 font-display text-[15px] font-bold"
                      style={{ color: pkg.accent }}
                    >
                      Sob orçamento
                    </p>
                  </div>

                  <div className="my-6 h-px bg-[#EFE9DF]" aria-hidden="true" />

                  <ul className="flex flex-col gap-3.5 text-[15px] leading-[1.5] text-[#2D241C]">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-[15px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6] ${
                        pkg.featured
                          ? "bg-[#1F63E6] text-white shadow-sm hover:bg-[#1652C7]"
                          : "border border-[#DFD6C7] bg-[#FBF9F5] text-[#2D241C] hover:border-[#1F63E6] hover:text-[#1F63E6]"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Pedir orçamento
                    </a>
                  </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
