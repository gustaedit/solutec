import { motion } from "motion/react";
import { PROCESS_STEPS } from "../content";

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="bg-[#0A1020] py-16 sm:py-20 lg:py-24"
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
            Como funciona
          </p>
          <h2
            className="mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Como funciona na prática
          </h2>
        </motion.div>

        <div className="relative mt-12">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-12 left-5 hidden h-px bg-[#1D2A44] lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col gap-3 pl-12 lg:pl-0"
              >
                {/* Vertical mobile connector */}
                {idx < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-10 bottom-[-2rem] left-[19px] w-px bg-[#1D2A44] lg:hidden"
                  />
                )}

                <span className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-lg border border-[#1D2A44] bg-[#0E1626] font-display text-[15px] font-bold tabular-nums text-[#5B9BFF] lg:static">
                  {step.number}
                </span>

                <h3 className="font-display text-[20px] font-semibold leading-[1.25] text-[#F8FAFC] lg:pt-2">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#94A3B8]">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
