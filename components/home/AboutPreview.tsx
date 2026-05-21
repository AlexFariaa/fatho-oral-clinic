'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import GoldDivider from "@/components/ui/GoldDivider";

const paragraph1 =
  "Localizada no coração de Moema, a Fatho Oral Clinic foi projetada para ser um espaço de acolhimento - onde cada detalhe do ambiente transmite tranquilidade e sofisticação.";

const paragraph2 =
  "Nossa equipe acredita que a odontologia vai além do tratamento: é sobre cuidar de pessoas. Por isso, oferecemos um atendimento humanizado do primeiro contato ao pós-consulta.";

export default function AboutPreview() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="bg-champagne py-section">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 overflow-hidden border border-gold/10 bg-white md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative h-[500px] overflow-hidden md:col-span-3 md:h-auto"
        >
          {!imageFailed ? (
            <Image
              src="/images/clinic/clinic-preview.webp"
              alt="Ambiente da Fatho Oral Clinic em Moema"
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
              onError={() => setImageFailed(true)}
            />
          ) : null}

          {imageFailed ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-cream to-champagne text-center">
              <Building2 size={48} className="text-gold/40" aria-hidden="true" />
              <p className="font-body text-sm text-slate/60">Fatho Oral Clinic · Moema</p>
            </div>
          ) : null}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col justify-center p-10 md:col-span-2 md:p-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">A Clínica</p>
          <h2 className="mt-4 font-display text-display-lg text-charcoal">Um espaço pensado para você</h2>
          <GoldDivider variant="centered" animated={false} width={60} className="my-6 !mx-0" />

          <p className="font-body text-sm leading-relaxed text-slate">{paragraph1}</p>
          <p className="mt-4 font-body text-sm leading-relaxed text-slate">{paragraph2}</p>

          <Link
            href="/a-clinica"
            className="mt-7 inline-flex w-fit items-center gap-2 border-b border-gold pb-1 font-body text-sm text-charcoal transition-colors duration-300 hover:text-gold"
          >
            Conheça Nossa Clínica
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
