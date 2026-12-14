import { Heart, Megaphone, Search } from "lucide-react";
import { motion } from "motion/react";
import { PAIN_POINTS } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

const PAIN_ICONS = [Heart, Megaphone, Search] as const;

export function ProblemSection() {
  return (
    <section className="border-y border-[#E6DFD3] bg-[#EFE9DF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#C2540A]">
            O problema mais comum
          </p>
          <h2
            className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Você posta no Instagram todo dia, mas o celular não toca?
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#5A4A3A]">
            Isso acontece quando falta um caminho claro ligando o que você
            mostra até o cliente chamar para comprar.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((point, idx) => {
            const Icon = PAIN_ICONS[idx];
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 16 }}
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
                  className={`flex w-full flex-col gap-4 rounded-2xl border ${point.border} ${point.bg} p-7 shadow-sm`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ${point.badge}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <article className="flex flex-col gap-2">
                    <h3 className="font-display text-[20px] font-bold leading-[1.25] text-[#2D241C]">
                      {point.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#5A4A3A]">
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
