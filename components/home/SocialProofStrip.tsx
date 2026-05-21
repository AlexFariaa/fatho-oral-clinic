'use client';

import { motion } from "framer-motion";

const metrics = [
  { value: "4,9 ★", label: "no Google" },
  { value: "+56", label: "Avaliações" },
  { value: "Moema", label: "São Paulo" }
];

export default function SocialProofStrip() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-charcoal py-4"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
        {metrics.map((metric) => (
          <div key={metric.value} className="flex flex-col items-center justify-center py-4 text-center sm:py-2">
            <span className="font-display text-2xl text-gold">{metric.value}</span>
            <span className="font-body text-xs uppercase tracking-[0.28em] text-white/60">{metric.label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
