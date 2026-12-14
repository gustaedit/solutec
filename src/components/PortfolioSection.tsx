import { useEffect, useState } from "react";
import { ArrowRight, Check, ExternalLink, Eye, Monitor, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  PORTFOLIO_ITEMS,
  PORTFOLIO_TABS,
  WHATSAPP_URL,
  type PortfolioCategory,
  type PortfolioItem,
} from "../content";
import { Tilt3DCard } from "./Tilt3DCard";

interface PortfolioSectionProps {
  activeCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
}

const CATEGORY_BADGE_COLORS: Record<
  Exclude<PortfolioCategory, "Todos">,
  string
> = {
  "Sites que criamos": "text-[#1F63E6] bg-[#EFF6FF]",
  "Anúncios e Instagram": "text-[#C2540A] bg-[#FFF7ED]",
  Vídeos: "text-[#6D28D9] bg-[#F5F3FF]",
  Drone: "text-[#047857] bg-[#ECFDF5]",
  Fotos: "text-[#B45309] bg-[#FFFBEB]",
};

export function PortfolioSection({
  activeCategory,
  onSelectCategory,
}: PortfolioSectionProps) {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [modalMode, setModalMode] = useState<"thumbnail" | "live">("thumbnail");

  const filteredItems =
    activeCategory === "Todos"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openModal = (item: PortfolioItem) => {
    setModalMode("thumbnail");
    setSelectedItem(item);
  };

  return (
    <section
      id="portfolio"
      className="border-t border-[#E6DFD3] bg-[#EFE9DF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-[680px]">
            <p className="text-[13px] font-bold tracking-[0.03em] text-[#4D7C3F]">
              Trabalhos feitos
            </p>
            <h2
              className="mt-2 text-[clamp(1.875rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2D241C]"
              style={{ textWrap: "balance" }}
            >
              Veja exemplos do nosso trabalho
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#5A4A3A]">
              Escolha um tema abaixo para conhecer sites que já estão no ar e
              materiais feitos pela nossa equipe.
            </p>
          </div>

          {/* Animated Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar trabalhos por área"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#DFD6C7] bg-white p-1.5 shadow-sm"
          >
            {PORTFOLIO_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(tab)}
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 text-[13px] font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F63E6] ${
                    isActive
                      ? "text-white"
                      : "text-[#5A4A3A] hover:text-[#2D241C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#1F63E6]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <Tilt3DCard
                  enableTilt={false}
                  className="group flex w-full flex-col rounded-2xl border border-[#E6DFD3] bg-white shadow-[0_8px_28px_rgba(45,36,28,0.05)] transition-colors hover:border-[#1F63E6]/60"
                >
                  {/* 16:9 Thumbnail */}
                  <div
                    onClick={() => openModal(item)}
                    className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-[#E6DFD3] bg-[#F7F3EC]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {item.liveUrl && (
                      <span className="absolute top-3 right-3 rounded-lg bg-white/92 px-2.5 py-1 text-[11px] font-bold text-[#1F63E6] shadow-sm">
                        No ar
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <span
                      className={`inline-block w-fit rounded-lg px-2.5 py-1 text-[12px] font-bold ${
                        CATEGORY_BADGE_COLORS[item.category]
                      }`}
                    >
                      {item.category}
                    </span>

                    <h3 className="font-display text-[20px] font-bold leading-[1.25] text-[#2D241C]">
                      {item.title}
                    </h3>

                    <p className="text-[14px] leading-[1.6] text-[#5A4A3A]">
                      {item.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => openModal(item)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#2D241C] transition-colors hover:text-[#1F63E6]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#1F63E6]" aria-hidden="true" />
                        Ver detalhes
                      </button>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1F63E6] transition-colors hover:text-[#1652C7]"
                        >
                          Abrir site
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1710]/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-[900px] overflow-y-auto rounded-3xl border border-[#E6DFD3] bg-[#FBF9F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6DFD3] bg-white px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-bold text-[#1F63E6]">
                  {selectedItem.category}
                </span>
                <span className="text-[#D6CCBC]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[13px] font-medium text-[#5A4A3A]">
                  {selectedItem.format}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedItem.liveUrl && (
                  <div className="hidden items-center gap-1 rounded-xl border border-[#E6DFD3] bg-[#F7F3EC] p-1 sm:flex">
                    <button
                      type="button"
                      onClick={() => setModalMode("thumbnail")}
                      className={`rounded-lg px-3 py-1 text-[12px] font-bold transition-colors ${
                        modalMode === "thumbnail"
                          ? "bg-[#1F63E6] text-white"
                          : "text-[#5A4A3A] hover:text-[#2D241C]"
                      }`}
                    >
                      Foto da tela
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode("live")}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-[12px] font-bold transition-colors ${
                        modalMode === "live"
                          ? "bg-[#1F63E6] text-white"
                          : "text-[#5A4A3A] hover:text-[#2D241C]"
                      }`}
                    >
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                      Ver site funcionando
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar janela de detalhes"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DFD3] text-[#2D241C] transition-colors hover:border-[#1F63E6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E6DFD3] bg-white">
              {modalMode === "live" && selectedItem.liveUrl ? (
                <iframe
                  src={selectedItem.liveUrl}
                  title={`Site ao vivo — ${selectedItem.title}`}
                  className="h-full w-full border-0 bg-white"
                  loading="lazy"
                />
              ) : (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>

            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <h3
                  id="portfolio-modal-title"
                  className="font-display text-[24px] font-extrabold leading-[1.2] text-[#2D241C]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#5A4A3A]">
                  {selectedItem.summary}
                </p>
              </div>

              <div className="border-t border-[#E6DFD3] pt-5">
                <p className="text-[13px] font-bold text-[#2D241C]">
                  O que foi feito neste trabalho
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedItem.scope.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#4A3D31]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] pt-5">
                {selectedItem.liveUrl ? (
                  <a
                    href={selectedItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DFD6C7] bg-white px-5 py-2.5 text-[14px] font-bold text-[#2D241C] transition-colors hover:border-[#1F63E6] hover:text-[#1F63E6]"
                  >
                    Abrir site em nova aba
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[13px] font-medium text-[#6B5B4E]">
                    Solutec · {selectedItem.category}
                  </span>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1F63E6] px-6 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1652C7]"
                >
                  Quero algo assim no WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
