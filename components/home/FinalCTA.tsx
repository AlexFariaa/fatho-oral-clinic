'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.";

export default function FinalCTA() {
  return (
    <section className="bg-charcoal px-6 py-24 text-center text-white grain-overlay">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="mx-auto mb-8 h-px w-16 bg-gold" />
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-gold">Pronto para transformar seu sorriso?</p>
          <h2 className="font-display text-display-lg font-light text-white">Agende sua avaliação hoje.</h2>
          <p className="mx-auto mt-4 mb-10 max-w-2xl font-body text-lg text-white/60">
            Atendemos em Moema, SP. Sem fila de espera, com o cuidado que você merece.
          </p>

          <div className="flex flex-col items-center justify-center gap-4">
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-gold px-10 py-4 font-body text-sm font-medium text-white shadow-gold-md transition-all duration-300 hover:bg-gold-light"
            >
              Agendar pelo WhatsApp
            </Link>

            <Link href="tel:+5511966181448" className="inline-flex items-center gap-2 font-body text-sm text-white/60 transition-colors duration-300 hover:text-white">
              <Phone size={14} aria-hidden="true" />
              (11) 96618-1448
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
