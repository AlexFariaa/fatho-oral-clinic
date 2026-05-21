'use client';

import Link from "next/link";
import { motion } from "framer-motion";

type TreatmentCTAProps = {
  treatmentName: string;
  whatsappMessage: string;
  headline?: string;
};

export default function TreatmentCTA({ treatmentName, whatsappMessage, headline }: TreatmentCTAProps) {
  const whatsappUrl = `https://wa.me/5511966181448?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="border-t border-gold/30 bg-charcoal px-6 py-24 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h2 className="font-display text-display-lg text-white">
            {headline ?? `Pronto para cuidar do seu ${treatmentName.toLowerCase()}?`}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-white/60">
            Agende sua avaliação e descubra o tratamento ideal para você.
          </p>

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center bg-gold px-10 py-4 font-body text-sm font-medium text-white shadow-gold-md transition-all duration-300 hover:bg-gold-light"
          >
            Agendar pelo WhatsApp
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
