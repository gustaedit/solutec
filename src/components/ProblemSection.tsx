import { Compass, Globe, MessageSquareOff } from "lucide-react";
import { motion } from "motion/react";
import { PAIN_POINTS } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

const PAIN_ICONS = [MessageSquareOff, Compass, Globe] as const;

export function ProblemSection() {
  return (
    <section className="border-y border-[#1D2A44] bg-[#0A1020] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px]"
        >
          <h2
            className="text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Seu Instagram posta, mas não vende?
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((point, idx) => {
            const Icon = PAIN_ICONS[idx];
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <Tilt3DCard
                  enableTilt={false}
                  className="flex w-full flex-col gap-4 rounded-xl border border-[#1D2A44] p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1D2A44] bg-[#11203D] text-[#5B9BFF]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <article className="flex flex-col gap-2">
                    <h3 className="font-display text-[20px] font-semibold leading-[1.25] text-[#F8FAFC]">
                      {point.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#94A3B8]">
                      {point.description}
                    </p>
                  </article>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
