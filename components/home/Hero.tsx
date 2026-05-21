'use client';

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [hasImageError, setHasImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById("tratamentos");

    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-[#2a2a2a] to-charcoal" />

        {!hasImageError ? (
          <Image
            src="/images/hero/hero-main.webp"
            alt="Fatho Oral Clinic - Odontologia Premium em Moema"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            onError={() => setHasImageError(true)}
          />
        ) : null}
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 text-center md:text-left lg:px-8"
      >
        <motion.p
          variants={itemVariants}
          className="font-body text-xs uppercase tracking-[0.36em] text-gold md:text-sm"
        >
          FATHO ORAL CLINIC
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="mt-6 max-w-3xl font-display text-display-xl font-light text-white"
        >
          Sorrisos que Transformam Vidas.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-5 max-w-2xl font-body text-base text-white/80 sm:text-lg"
        >
          Cuidados de verdade em Moema, SP.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[230px] items-center justify-center bg-gold px-8 py-4 font-body text-sm font-medium tracking-wide text-white shadow-gold-md transition-all duration-300 hover:bg-gold-light"
          >
            Agendar Consulta
          </a>

          <Link
            href="/a-clinica"
            className="inline-flex min-w-[230px] items-center justify-center border border-white/60 px-8 py-4 font-body text-sm font-medium tracking-wide text-white transition-all duration-300 hover:border-white hover:bg-white/10"
          >
            Conheça a Clínica
          </Link>
        </motion.div>

        <motion.button
          type="button"
          variants={itemVariants}
          onClick={scrollToNextSection}
          aria-label="Rolar para a próxima seção"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 transition-colors duration-300 hover:text-white"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  );
}
