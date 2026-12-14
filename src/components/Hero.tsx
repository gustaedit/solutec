import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { FUNNEL_STEPS, HERO_SLIDES, WHATSAPP_URL } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

export function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#F7F3EC] pt-8 pb-16 sm:pt-12 sm:pb-20"
    >
      {/* Split lively Bahia showcase inspired by warm editorial photography */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-8 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Living Photo Gallery Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[340px] overflow-hidden rounded-3xl border border-[#E6DFD3] bg-[#EFE9DF] shadow-[0_18px_45px_rgba(45,36,28,0.08)] sm:min-h-[440px] lg:col-span-7"
        >
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.caption}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === slideIdx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1710]/75 via-[#1E1710]/15 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
            <div className="max-w-[480px]">
              <p className="text-[12px] font-bold tracking-[0.04em] text-[#FDE68A] uppercase">
                {currentSlide.tag}
              </p>
              <p className="mt-1 text-[15px] leading-[1.45] font-medium text-white sm:text-[16px]">
                {currentSlide.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Foto anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2D241C] shadow transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Próxima foto"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2D241C] shadow transition-colors hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right: Warm Editorial Headline Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center rounded-3xl border border-[#E6DFD3] bg-[#FFFFFF] p-7 shadow-[0_18px_45px_rgba(45,36,28,0.06)] sm:p-10 lg:col-span-5"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#4D7C3F]">
            Bahia · Sites, Anúncios, Vídeos e Drone
          </p>

          <h1
            className="mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Fazemos sua empresa aparecer e vender mais.
          </h1>

          <p className="mt-4 text-[16px] leading-[1.6] text-[#5A4A3A]">
            Criamos seu site, colocamos anúncios na internet, cuidamos do seu
            Instagram e gravamos vídeos e fotos com drone para trazer clientes
            direto para o seu WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1F63E6] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#1652C7] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Pedir orçamento no WhatsApp
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#8B9A6B] bg-transparent px-6 py-3 text-[15px] font-semibold text-[#4D5E38] transition-colors duration-150 hover:bg-[#8B9A6B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A6B]"
            >
              Ver o que fazemos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Playful 3-step visual journey strip */}
      <div className="mx-auto mt-10 max-w-[1200px] px-6">
        <div className="rounded-3xl border border-[#E6DFD3] bg-[#FFFFFF] p-6 shadow-[0_10px_30px_rgba(45,36,28,0.04)] sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-6">
            <h2 className="font-display text-[20px] font-bold text-[#2D241C] sm:text-[22px]">
              Como trazemos novos clientes para você
            </h2>
            <p className="text-[14px] font-medium text-[#6B5B4E]">
              Simples de entender, do primeiro clique até a conversa
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FUNNEL_STEPS.map((step, idx) => (
              <Tilt3DCard
                key={step.id}
                intensity={4}
                className={`rounded-2xl border ${step.accentBorder} ${step.accentBg} p-5`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white font-display text-[17px] font-extrabold shadow-sm ${step.accentText}`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-[#2D241C]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#5A4A3A]">
                      {step.description}
                    </p>
                  </div>
                </div>
                {idx < FUNNEL_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-3 hidden text-[12px] font-semibold text-[#6B5B4E] md:block"
                  />
                )}
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
