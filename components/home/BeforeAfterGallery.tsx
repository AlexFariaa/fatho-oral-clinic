'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ImageOff, X } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { cases, type BeforeAfterCase } from "@/lib/before-after";

type BeforeAfterGalleryProps = {
  showCTA?: boolean;
  showHeader?: boolean;
};

type SafeImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  sizes: string;
};

function SafeImage({ src, alt, className = "", fallbackLabel = "Imagem em breve", sizes }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-white/10 bg-slate/30">
        <ImageOff size={30} className="text-white/20" aria-hidden="true" />
        <p className="font-body text-xs text-white/30">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loading="lazy"
      sizes={sizes}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}

function BeforeAfterCard({ item, onOpen }: { item: BeforeAfterCase; onOpen: (item: BeforeAfterCase) => void }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={() => onOpen(item)}
      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-none border border-white/10 text-left"
    >
      <SafeImage
        src={item.afterSrc}
        alt={item.afterAlt}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="h-full w-full object-cover"
      />

      <div className="absolute left-3 bottom-3 rounded-none bg-charcoal/70 px-3 py-1 backdrop-blur-sm">
        <p className="font-body text-xs text-white">{item.label}</p>
      </div>

      <div className="absolute right-3 top-3 rounded-none bg-gold px-2 py-1">
        <p className="font-body text-[10px] uppercase tracking-[0.2em] text-white">Antes & Depois</p>
      </div>
    </motion.button>
  );
}

export default function BeforeAfterGallery({ showCTA = true, showHeader = true }: BeforeAfterGalleryProps) {
  const [selectedCase, setSelectedCase] = useState<BeforeAfterCase | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCase(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedCase ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCase]);

  return (
    <section className="bg-charcoal px-6 py-section">
      <div className="mx-auto w-full max-w-6xl">
        {showHeader ? (
          <SectionTitle
            supertitle="Resultados Reais"
            title="Antes & Depois"
            subtitle="O resultado que você merece: naturalidade e harmonia."
            align="center"
            showDivider
            titleClassName="!text-white"
            subtitleClassName="!text-white/60"
          />
        ) : null}

        <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${showHeader ? "mt-12" : "mt-2"}`}>
          {cases.map((item) => (
            <BeforeAfterCard key={item.id} item={item} onOpen={setSelectedCase} />
          ))}
        </div>

        {showCTA ? (
          <div className="mt-10 text-center">
            <Link
              href="/resultados"
              className="inline-flex items-center justify-center rounded-none border border-white/40 px-8 py-3 font-body text-sm text-white transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              Veja mais resultados
            </Link>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {selectedCase ? (
          <motion.div
            className="fixed inset-0 z-50 bg-charcoal/95 px-4 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="mx-auto flex w-full max-w-4xl flex-col gap-4 rounded-none border border-white/10 bg-charcoal p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-3xl text-gold">{selectedCase.label}</h3>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="rounded-none border border-white/20 p-2 text-white transition-colors duration-300 hover:border-white"
                  aria-label="Fechar modal"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-white/10">
                    <SafeImage
                      src={selectedCase.beforeSrc}
                      alt={selectedCase.beforeAlt}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="font-body text-xs uppercase tracking-[0.25em] text-white/60">ANTES</p>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-none border border-white/10">
                    <SafeImage
                      src={selectedCase.afterSrc}
                      alt={selectedCase.afterAlt}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="font-body text-xs uppercase tracking-[0.25em] text-white/60">DEPOIS</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
