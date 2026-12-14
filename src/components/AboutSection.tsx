import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section
      id="quem-somos"
      className="border-y border-[#E6DFD3] bg-[#F7F3EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-3xl border border-[#E6DFD3] bg-white p-2.5 shadow-[0_16px_40px_rgba(45,36,28,0.08)]">
            <img
              src="/src/assets/images/bahia_equipe_solutec_1797261023483.jpg"
              alt="Equipe da Solutec produzindo vídeos, fotos e estratégia na Bahia"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 lg:col-span-7"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#4D7C3F]">
            Quem somos
          </p>
          <h2
            className="text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Feito na Bahia, de perto e sem complicação
          </h2>
          <p className="max-w-[600px] text-[17px] leading-[1.65] text-[#5A4A3A]">
            A Solutec junta criação de site, anúncios, Instagram, vídeo, foto e
            drone em uma equipe só. Atendemos empresas, propriedades rurais,
            pousadas, turismo e comércio em toda a Bahia, falando a sua língua e
            cuidando de tudo para você vender mais.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[14px] font-bold text-[#2D241C]">
            <span>Empresas</span>
            <span className="text-[#E07A2F]" aria-hidden="true">
              ·
            </span>
            <span>Fazendas e sítios</span>
            <span className="text-[#1F63E6]" aria-hidden="true">
              ·
            </span>
            <span>Pousadas e turismo</span>
            <span className="text-[#2E7D5B]" aria-hidden="true">
              ·
            </span>
            <span>Lojas e comércio</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
