import { Camera, Globe, Share2, TrendingUp, Video } from "lucide-react";
import { motion } from "motion/react";
import type { PortfolioCategory } from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

function DroneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.5" />
      <path d="M10 10L6.5 6.5M14 10l3.5-3.5M10 14l-3.5 3.5M14 14l3.5 3.5" />
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
    </svg>
  );
}

const SERVICES = [
  {
    title: "Criação de sites",
    description:
      "Sites rápidos, modernos e pensados para transformar visitantes em contatos no WhatsApp.",
    category: "Sites" as PortfolioCategory,
    Icon: Globe,
  },
  {
    title: "Tráfego pago",
    description:
      "Campanhas estratégicas no Meta Ads e Google Ads para atrair clientes prontos para comprar.",
    category: "Tráfego & Social" as PortfolioCategory,
    Icon: TrendingUp,
  },
  {
    title: "Social media",
    description:
      "Planejamento, design e posicionamento profissional para fortalecer sua marca nas redes.",
    category: "Tráfego & Social" as PortfolioCategory,
    Icon: Share2,
  },
  {
    title: "Vídeos e criação de conteúdo",
    description:
      "Roteiro, gravação e edição dinâmica para anúncios, Reels e apresentações institucionais.",
    category: "Vídeos" as PortfolioCategory,
    Icon: Video,
  },
  {
    title: "Imagens aéreas com drone",
    description:
      "Captação aérea em alta definição que valoriza fachadas, obras, eventos e propriedades.",
    category: "Drone" as PortfolioCategory,
    Icon: DroneIcon,
  },
  {
    title: "Captação de imagens",
    description:
      "Fotografia comercial de produtos, equipes e ambientes para transmitir profissionalismo real.",
    category: "Fotografia" as PortfolioCategory,
    Icon: Camera,
  },
] as const;

interface ServicesSectionProps {
  onSelectPortfolioCategory: (category: PortfolioCategory) => void;
}

export function ServicesSection({
  onSelectPortfolioCategory,
}: ServicesSectionProps) {
  const handleCardClick = (category: PortfolioCategory) => {
    onSelectPortfolioCategory(category);
    const el = document.getElementById("portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servicos" className="bg-[#070B14] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#5B9BFF]">
            Serviços
          </p>
          <h2
            className="mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
            style={{ textWrap: "balance" }}
          >
            Soluções completas em um só lugar
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, description, category, Icon }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <Tilt3DCard
                enableTilt={false}
                onClick={() => handleCardClick(category)}
                className="group flex w-full cursor-pointer flex-col gap-4 rounded-xl border border-[#1D2A44] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#1D2A44] bg-[#11203D] text-[#5B9BFF] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="font-display text-[20px] font-semibold leading-[1.25] text-[#F8FAFC]">
                    {title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#94A3B8]">
                    {description}
                  </p>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
