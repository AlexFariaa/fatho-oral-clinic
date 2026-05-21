import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfterGallery from "@/components/home/BeforeAfterGallery";

export const metadata: Metadata = {
  title: "Resultados",
  description:
    "Galeria de resultados reais da Fatho Oral Clinic. Casos de clareamento, facetas, implantes e reabilitação oral em Moema, SP.",
  openGraph: {
    url: "/resultados"
  }
};

const WHATSAPP_RESULTS_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Fatho%20Oral%20Clinic.";

export default function ResultadosPage() {
  return (
    <>
      <section className="bg-charcoal px-6 py-24 text-center text-white">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">Resultados Reais</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Antes & Depois</h1>
        <p className="mx-auto mt-5 max-w-2xl font-body text-sm text-white/70 md:text-base">
          Casos selecionados para demonstrar naturalidade, harmonia e excelência técnica em cada tratamento.
        </p>
        <p className="mt-6 font-body text-xs text-slate">Imagens publicadas com autorização dos pacientes.</p>
      </section>

      <BeforeAfterGallery showCTA={false} showHeader={false} />

      <section className="bg-charcoal px-6 pb-20 text-center text-white">
        <Link
          href={WHATSAPP_RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-none border border-gold px-8 py-3 font-body text-sm text-gold transition-all duration-300 hover:bg-gold hover:text-white"
        >
          Agende sua avaliação
        </Link>
      </section>
    </>
  );
}
