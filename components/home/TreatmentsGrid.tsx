'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GoldDivider from "@/components/ui/GoldDivider";
import SectionTitle from "@/components/ui/SectionTitle";
import { treatments } from "@/lib/treatments";

const WHATSAPP_TREATMENTS_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20tratamentos%20da%20Fatho%20Oral%20Clinic.";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function TreatmentsGrid() {
  return (
    <section id="tratamentos" className="bg-champagne py-section">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionTitle
          supertitle="Nossos Serviços"
          title="Cuidado completo para o seu sorriso"
          align="center"
          showDivider
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;

            return (
              <motion.article
                key={treatment.id}
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: "0 4px 24px rgba(184, 151, 62, 0.2)" }}
                transition={{ duration: 0.2 }}
                className={`rounded-none border border-transparent bg-white p-8 shadow-card transition-all duration-300 hover:border-gold/30 hover:shadow-gold-sm ${
                  index === treatments.length - 1 && treatments.length % 3 !== 0 ? "lg:col-start-2" : ""
                }`}
              >
                <Icon size={28} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <GoldDivider variant="centered" width={40} animated={false} className="my-5 !mx-0" />
                <h3 className="font-display text-xl text-charcoal">{treatment.name}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate">{treatment.shortDescription}</p>
                <Link
                  href={`/tratamentos/${treatment.slug}`}
                  className="group mt-6 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-widest text-gold transition-colors hover:text-gold-light"
                >
                  Saiba mais
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="font-body text-slate">Quer saber mais sobre algum tratamento?</p>
          <a
            href={WHATSAPP_TREATMENTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-gold px-8 py-3 font-body text-sm font-medium tracking-wide text-gold transition-all duration-300 hover:bg-gold hover:text-white"
          >
            Fale pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
