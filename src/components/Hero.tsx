import { useRef, useState, type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FUNNEL_STEPS, WHATSAPP_URL } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightPos, setLightPos] = useState({ x: 65, y: 35 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    setLightPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="topo"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#070B14] py-16 sm:py-22 lg:py-28"
    >
      {/* Architectural technical grid with radial edge fade */}
      <div
        aria-hidden="true"
        className="hero-tech-grid pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Cursor-reactive volumetric blue light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at ${lightPos.x}% ${lightPos.y}%, rgba(31, 99, 230, 0.16), transparent 65%)`,
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:col-span-7"
        >
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#5B9BFF]">
            Marketing Digital e Produção Audiovisual · Bahia
          </p>

          <h1
            className="text-[clamp(2.375rem,4.6vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Sua empresa pronta para crescer.
          </h1>

          <p className="max-w-[560px] text-[17px] leading-[1.6] text-[#94A3B8] sm:text-[18px]">
            Unimos criação de sites, tráfego pago, gestão de redes sociais,
            vídeos profissionais e captação com drone para posicionar e gerar
            vendas para empresas na Bahia.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1F63E6] px-7 py-3.5 text-[16px] font-semibold text-white transition-all duration-150 hover:bg-[#2A72FA] hover:shadow-[0_0_24px_rgba(31,99,230,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
            >
              Pedir orçamento
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-[#1D2A44] bg-transparent px-7 py-3.5 text-[16px] font-semibold text-[#F8FAFC] transition-colors duration-150 hover:border-[#5B9BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF]"
            >
              Ver serviços
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <Tilt3DCard
            intensity={7}
            className="rounded-2xl border border-[#1D2A44] p-7 shadow-2xl sm:p-8"
          >
            <aside
              aria-label="O caminho até a venda"
              style={{ transform: "translateZ(20px)" }}
            >
              <p className="font-display text-[14px] font-semibold tracking-[0.02em] text-[#5B9BFF]">
                O caminho até a venda
              </p>

              <div className="relative mt-7 flex flex-col gap-7">
                {/* Vertical animated luminous connector */}
                <div
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[11px] w-px overflow-hidden bg-[#1D2A44]"
                >
                  <motion.div
                    className="h-1/2 w-full bg-gradient-to-b from-transparent via-[#5B9BFF] to-transparent"
                    animate={{ y: ["-100%", "220%"] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>

                {FUNNEL_STEPS.map((step, index) => (
                  <div
                    key={step.id}
                    className="relative flex items-start gap-4 pl-9"
                    style={{ transform: `translateZ(${12 + index * 6}px)` }}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[11px] font-semibold tabular-nums ${
                        index === FUNNEL_STEPS.length - 1
                          ? "border-[#5B9BFF] bg-[#1F63E6] text-white"
                          : "border-[#2A3B5E] bg-[#0E1626] text-[#5B9BFF]"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div className="flex flex-col gap-1">
                      <h2
                        className={`font-display text-[20px] font-semibold leading-[1.2] ${
                          index === FUNNEL_STEPS.length - 1
                            ? "text-[#5B9BFF]"
                            : "text-[#F8FAFC]"
                        }`}
                      >
                        {step.title}
                      </h2>
                      <p className="text-[14px] leading-[1.55] text-[#94A3B8]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </Tilt3DCard>
        </motion.div>
      </div>
    </section>
  );
}
