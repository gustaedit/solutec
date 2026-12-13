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
      className="border-t border-[#1D2A44] bg-[#0A1020] py-16 sm:py-20 lg:py-24"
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
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#5B9BFF]">
              Portfólio
            </p>
            <h2
              className="mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F8FAFC]"
              style={{ textWrap: "balance" }}
            >
              Portfólio por área
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#94A3B8]">
              Explore exemplos de entregas organizadas por especialidade.
            </p>
          </div>

          {/* Animated Tabs with sliding indicator */}
          <div
            role="tablist"
            aria-label="Filtrar portfólio por especialidade"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#1D2A44] bg-[#070B14] p-1.5"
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
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9BFF] ${
                    isActive
                      ? "text-white"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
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
                      className="absolute inset-0 rounded-lg bg-[#1F63E6]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid 3 columns */}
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
                  className="group flex w-full flex-col rounded-xl border border-[#1D2A44]"
                >
                  {/* 16:9 Thumbnail */}
                  <div
                    onClick={() => openModal(item)}
                    className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-[#1D2A44] bg-[#070B14]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/45 via-transparent to-transparent" />
                    {item.liveUrl && (
                      <span className="absolute top-3 right-3 rounded-md border border-[#2A3B5E] bg-[#070B14]/85 px-2.5 py-1 text-[11px] font-medium text-[#5B9BFF]">
                        Site no ar
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <span className="text-[12px] font-semibold tracking-[0.03em] text-[#5B9BFF]">
                      {item.category}
                    </span>

                    <h3 className="font-display text-[20px] font-semibold leading-[1.25] text-[#F8FAFC]">
                      {item.title}
                    </h3>

                    <p className="text-[14px] leading-[1.6] text-[#94A3B8]">
                      {item.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => openModal(item)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#F8FAFC] transition-colors hover:text-[#5B9BFF]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#5B9BFF]" aria-hidden="true" />
                        Ver detalhes
                      </button>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B9BFF] transition-colors hover:text-white"
                        >
                          Visitar site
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

      {/* Clean Details & Live Preview Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-[900px] overflow-y-auto rounded-2xl border border-[#1D2A44] bg-[#0E1626]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1D2A44] bg-[#070B14] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-[#5B9BFF]">
                  {selectedItem.category}
                </span>
                <span className="text-[#2A3B5E]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[13px] text-[#94A3B8]">
                  {selectedItem.format}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedItem.liveUrl && (
                  <div className="hidden items-center gap-1 rounded-lg border border-[#1D2A44] bg-[#0E1626] p-1 sm:flex">
                    <button
                      type="button"
                      onClick={() => setModalMode("thumbnail")}
                      className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                        modalMode === "thumbnail"
                          ? "bg-[#1F63E6] text-white"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      Miniatura
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode("live")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                        modalMode === "live"
                          ? "bg-[#1F63E6] text-white"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                      Prévia ao vivo
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar janela de detalhes"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1D2A44] text-[#F8FAFC] transition-colors hover:border-[#5B9BFF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#1D2A44] bg-[#070B14]">
              {modalMode === "live" && selectedItem.liveUrl ? (
                <iframe
                  src={selectedItem.liveUrl}
                  title={`Prévia ao vivo — ${selectedItem.title}`}
                  className="h-full w-full border-0 bg-white"
                  loading="lazy"
                />
              ) : (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <h3
                  id="portfolio-modal-title"
                  className="font-display text-[24px] font-bold leading-[1.2] text-[#F8FAFC]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#94A3B8]">
                  {selectedItem.summary}
                </p>
              </div>

              <div className="border-t border-[#1D2A44] pt-5">
                <p className="text-[13px] font-semibold text-[#F8FAFC]">
                  Escopo da entrega
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedItem.scope.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#CBD5E1]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5B9BFF]"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1D2A44] pt-5">
                {selectedItem.liveUrl ? (
                  <a
                    href={selectedItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1D2A44] px-5 py-2.5 text-[14px] font-semibold text-[#F8FAFC] transition-colors hover:border-[#5B9BFF]"
                  >
                    Abrir site publicado
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[13px] text-[#94A3B8]">
                    Solutec · {selectedItem.category}
                  </span>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F63E6] px-6 py-2.5 text-[14px] font-semibold text-white transition-all duration-150 hover:bg-[#2A72FA] hover:shadow-[0_0_20px_rgba(31,99,230,0.4)]"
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
