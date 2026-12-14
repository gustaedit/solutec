import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { PortfolioCategory } from "../content";
import {
  AnunciosIllustration,
  DroneIllustration,
  FotoIllustration,
  InstagramIllustration,
  SiteIllustration,
  VideoIllustration,
} from "./PlayfulIllustrations";
import { Tilt3DCard } from "./Tilt3DCard";

const SERVICES = [
  {
    title: "Site da sua empresa",
    summary:
      "Criamos uma página bonita, rápida no celular e com botão direto para o seu WhatsApp.",
    benefit: "Para quem pesquisa seu nome no Google te encontrar na hora.",
    category: "Sites que criamos" as PortfolioCategory,
    accentBorder: "hover:border-[#1F63E6]",
    accentText: "text-[#1F63E6]",
    pillBg: "bg-[#EFF6FF]",
    Illustration: SiteIllustration,
  },
  {
    title: "Anúncios na internet",
    summary:
      "Fazemos sua empresa aparecer no Instagram e no Google só para quem mora perto e quer comprar.",
    benefit: "Para parar de gastar dinheiro à toa e receber mensagens reais.",
    category: "Anúncios e Instagram" as PortfolioCategory,
    accentBorder: "hover:border-[#EA580C]",
    accentText: "text-[#C2540A]",
    pillBg: "bg-[#FFF7ED]",
    Illustration: AnunciosIllustration,
  },
  {
    title: "Cuidar do seu Instagram",
    summary:
      "Organizamos seu perfil e fazemos postagens bonitas e vídeos curtos toda semana.",
    benefit: "Para quem visita seu perfil sentir firmeza e confiar em você.",
    category: "Anúncios e Instagram" as PortfolioCategory,
    accentBorder: "hover:border-[#E11D48]",
    accentText: "text-[#BE123C]",
    pillBg: "bg-[#FFF1F2]",
    Illustration: InstagramIllustration,
  },
  {
    title: "Vídeos da sua empresa",
    summary:
      "Gravamos e editamos vídeos mostrando seu espaço, sua equipe e o que você vende de melhor.",
    benefit: "Para chamar atenção logo nos primeiros segundos no celular.",
    category: "Vídeos" as PortfolioCategory,
    accentBorder: "hover:border-[#7C3AED]",
    accentText: "text-[#6D28D9]",
    pillBg: "bg-[#F5F3FF]",
    Illustration: VideoIllustration,
  },
  {
    title: "Filmagens e fotos com drone",
    summary:
      "Mostramos fazendas, pousadas, lojas e obras lá do alto, com imagens de tirar o fôlego.",
    benefit: "Para revelar o tamanho real do seu negócio e impressionar.",
    category: "Drone" as PortfolioCategory,
    accentBorder: "hover:border-[#059669]",
    accentText: "text-[#047857]",
    pillBg: "bg-[#ECFDF5]",
    Illustration: DroneIllustration,
  },
  {
    title: "Fotos profissionais",
    summary:
      "Fotografamos seus produtos, o ambiente e sua equipe com iluminação cuidada.",
    benefit: "Para substituir fotos escuras por imagens que dão orgulho.",
    category: "Fotos" as PortfolioCategory,
    accentBorder: "hover:border-[#D97706]",
    accentText: "text-[#B45309]",
    pillBg: "bg-[#FFFBEB]",
    Illustration: FotoIllustration,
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
    <section id="servicos" className="bg-[#F7F3EC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <p className="text-[13px] font-bold tracking-[0.03em] text-[#1F63E6]">
            O que fazemos
          </p>
          <h2
            className="mt-2 text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2D241C]"
            style={{ textWrap: "balance" }}
          >
            Tudo o que fazemos pela sua empresa
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-[#5A4A3A]">
            Sem siglas e sem palavras difíceis. Clique em qualquer serviço para
            ver exemplos prontos logo abaixo.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(
            (
              {
                title,
                summary,
                benefit,
                category,
                accentBorder,
                accentText,
                pillBg,
                Illustration,
              },
              idx
            ) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <Tilt3DCard
                  onClick={() => handleCardClick(category)}
                  className={`group flex w-full cursor-pointer flex-col gap-4 rounded-2xl border border-[#E6DFD3] bg-white p-7 shadow-[0_6px_24px_rgba(45,36,28,0.04)] transition-colors ${accentBorder}`}
                >
                  <div
                    className={`flex h-20 w-24 items-center justify-center rounded-2xl ${pillBg} transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2`}
                  >
                    <Illustration />
                  </div>

                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-display text-[21px] font-bold leading-[1.25] text-[#2D241C]">
                      {title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#5A4A3A]">
                      {summary}
                    </p>
                    <p className="mt-1 rounded-xl bg-[#F7F3EC] px-3.5 py-2.5 text-[13px] font-medium leading-[1.45] text-[#4A3D31]">
                      {benefit}
                    </p>
                  </div>

                  <span
                    className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold ${accentText}`}
                  >
                    Ver exemplos prontos
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Tilt3DCard>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
