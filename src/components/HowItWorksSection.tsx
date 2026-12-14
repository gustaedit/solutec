import { motion } from "motion/react";
import { PROCESS_STEPS } from "../content";

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="bg-[#EFE9DF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#6D28D9]">
            Passo a passo
          </p>
          <h2
            className="mt-2 text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Como funciona do começo ao fim
          </h2>
        </motion.div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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
              className="flex flex-col gap-3 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-sm"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-[17px] font-extrabold text-white ${step.color}`}
              >
                {step.number}
              </span>

              <h3 className="font-display text-[19px] font-bold leading-[1.25] text-[#2D241C]">
                {step.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#5A4A3A]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
