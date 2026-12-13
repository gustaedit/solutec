import { Check } from "lucide-react";
import { motion } from "motion/react";
import { PACKAGES, WHATSAPP_URL } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

export function PackagesSection() {
  return (
    <section
      id="pacotes"
      className="border-y border-[#1D2A44] bg-[#070B14] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#5B9BFF]">
            Pacotes
          </p>
          <h2
            className="mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Formatos pensados para o seu momento
          </h2>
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
                className={`flex w-full flex-col rounded-xl p-8 ${
                  pkg.featured
                    ? "border-2 border-[#1F63E6] shadow-[0_0_32px_rgba(31,99,230,0.16)]"
                    : "border border-[#1D2A44]"
                }`}
              >
                <article className="flex h-full flex-col">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[24px] font-semibold leading-[1.2] text-[#F8FAFC]">
                        {pkg.name}
                      </h3>
                      {pkg.featured && "badge" in pkg && (
                        <span className="whitespace-nowrap shrink-0 text-[12px] font-semibold tracking-[0.03em] text-[#5B9BFF]">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <p className="pt-1 font-display text-[15px] font-semibold text-[#5B9BFF]">
                      Sob orçamento
                    </p>
                  </div>

                  <div className="my-6 h-px bg-[#1D2A44]" aria-hidden="true" />

                  <ul className="flex flex-col gap-3.5 text-[15px] leading-[1.5] text-[#F8FAFC]">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5B9BFF]"
                          strokeWidth={2.25}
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
                      className={`inline-flex min-h-[46px] w-full items-center justify-center whitespace-nowrap rounded-lg px-6 py-3 text-[15px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF] ${
                        pkg.featured
                          ? "bg-[#1F63E6] text-white hover:bg-[#2A72FA] hover:shadow-[0_0_22px_rgba(31,99,230,0.42)]"
                          : "border border-[#1D2A44] text-[#F8FAFC] hover:border-[#5B9BFF] hover:text-white"
                      }`}
                    >
                      Solicitar proposta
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
