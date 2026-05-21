'use client';

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/lib/testimonials";

const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Fatho+Oral+Clinic+Moema+SP";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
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

function GoogleBadge() {
  return (
    <div className="flex items-center gap-1 opacity-60">
      <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
      <span className="font-body text-xs text-slate">Google</span>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream px-6 py-section">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle
          supertitle="O que dizem nossos pacientes"
          title="Experiências que falam por si"
          showDivider
          align="center"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.id}
              variants={cardVariants}
              className="rounded-none border border-gold/10 bg-white p-8 shadow-card"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-gold/10">
                    <span className="font-display text-sm font-semibold text-gold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-charcoal">{testimonial.name}</p>
                    <p className="font-body text-xs text-slate">{testimonial.date}</p>
                  </div>
                </div>

                <GoogleBadge />
              </div>

              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star key={index} size={14} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="font-body text-sm italic leading-relaxed text-slate">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-slate transition-colors duration-300 hover:text-gold"
          >
            4,9 ★ · Média de 56 avaliações no Google
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
