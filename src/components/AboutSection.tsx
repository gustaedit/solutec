import { Camera } from "lucide-react";
import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section
      id="quem-somos"
      className="border-y border-[#1D2A44] bg-[#070B14] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div
            className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#1D2A44] bg-gradient-to-b from-[#111B30]/80 to-[#0E1626]/95 p-8 text-center"
            role="img"
            aria-label="Espaço reservado para foto da equipe e operação da Solutec"
          >
            {/* Technical corner brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#5B9BFF]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#5B9BFF]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#5B9BFF]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#5B9BFF]"
            />

            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#1D2A44] bg-[#11203D] text-[#5B9BFF]">
              <Camera className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="font-display text-[15px] font-semibold text-[#F8FAFC]">
              Espaço para foto da equipe ou operação
            </p>
            <p className="text-[13px] text-[#94A3B8]">
              Substitua por imagem oficial da Solutec (4:3)
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 lg:col-span-7"
        >
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#5B9BFF]">
            Quem somos
          </p>
          <h2
            className="text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Tecnologia e produção visual feitas na Bahia
          </h2>
          <p className="max-w-[600px] text-[17px] leading-[1.65] text-[#94A3B8]">
            A Solutec nasceu para conectar estratégia digital, desenvolvimento
            web e produção audiovisual de alto nível em uma única operação.
            Atendemos empresas, comércio local, turismo e propriedades rurais na
            Bahia e região, entregando estrutura profissional para marcas que
            querem se destacar e vender mais.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
