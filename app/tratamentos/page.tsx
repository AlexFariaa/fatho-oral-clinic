import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { treatments } from "@/lib/treatments";

export const metadata: Metadata = {
  title: "Tratamentos",
  description:
    "Limpeza, restauração, canal, clareamento, implantes, botox, próteses e odontopediatria. Conheça todos os tratamentos da Fatho Oral Clinic em Moema, SP.",
  openGraph: {
    url: "/tratamentos"
  }
};

export default function TratamentosPage() {
  return (
    <section className="bg-champagne py-section">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionTitle
          supertitle="Especialidades"
          title="Todos os tratamentos da Fatho Oral Clinic"
          subtitle="Conheça os procedimentos que unem estética, saúde e acolhimento em Moema."
          align="center"
          showDivider
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;

            return (
              <article
                key={treatment.id}
                className={`rounded-none border border-gold/20 bg-white p-8 shadow-card ${
                  index === treatments.length - 1 && treatments.length % 3 !== 0 ? "lg:col-start-2" : ""
                }`}
              >
                <Icon size={28} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl text-charcoal">{treatment.name}</h2>
                <p className="mt-4 font-body text-sm leading-relaxed text-slate">{treatment.fullDescription}</p>
                <Link
                  href={`/tratamentos/${treatment.slug}`}
                  className="group mt-6 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-widest text-gold transition-colors hover:text-gold-light"
                >
                  Saiba mais
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
