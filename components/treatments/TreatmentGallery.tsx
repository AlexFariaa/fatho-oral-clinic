'use client';

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ImageOff, X } from "lucide-react";
import { cases, type BeforeAfterCase } from "@/lib/before-after";

type TreatmentGalleryProps = {
  category: string;
};

function SafeImage({
  src,
  alt,
  sizes,
  className = "",
  fallbackLabel = "Imagem em breve"
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  fallbackLabel?: string;
}) {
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

export default function TreatmentGallery({ category }: TreatmentGalleryProps) {
  const filteredCases = useMemo(() => cases.filter((item) => item.category === category), [category]);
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

  if (filteredCases.length === 0) {
    return null;
  }

  return (
    <section className="bg-charcoal px-6 py-section">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-center font-display text-5xl text-white">Resultados</h2>
        <p className="mt-3 text-center font-body text-sm text-white/60">Antes e depois de casos reais relacionados a este tratamento.</p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCases.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedCase(item)}
              className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-none border border-white/10 text-left"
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
          ))}
        </div>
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
