import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ImageOff, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "A Clínica",
  description:
    "Conheça a Fatho Oral Clinic em Moema, SP. Ambiente sofisticado, equipe qualificada e atendimento humanizado. Alameda dos Nhambiquaras, 881.",
  openGraph: {
    url: "/a-clinica"
  }
};

const WHATSAPP_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20mais%20sobre%20a%20Fatho%20Oral%20Clinic.";

function SpacePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-[7/5] w-full flex-col items-center justify-center gap-2 rounded-none border border-gold/15 bg-gradient-to-br from-cream to-champagne">
      <ImageOff size={28} className="text-gold/35" aria-hidden="true" />
      <p className="font-body text-xs text-slate/65">{label}</p>
    </div>
  );
}

export default function AClinicaPage() {
  return (
    <>
      <section className="bg-charcoal px-6 py-24 text-center text-white">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">A Clínica</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Um espaço feito para acolher</h1>
        <p className="mx-auto mt-5 max-w-2xl font-body text-sm text-white/70 md:text-base">
          Sofisticação, conforto e cuidado humano em cada detalhe, no coração de Moema.
        </p>
      </section>

      <section className="bg-champagne px-6 py-section">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 overflow-hidden border border-gold/10 bg-white md:grid-cols-5">
          <div className="relative flex h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-cream to-champagne md:col-span-3 md:h-auto">
            <div className="flex flex-col items-center gap-3 text-center">
              <Building2 size={52} className="text-gold/40" aria-hidden="true" />
              <p className="font-body text-sm text-slate/60">Fatho Oral Clinic · Moema</p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-10 md:col-span-2 md:p-16">
            <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">Nossa essência</p>
            <h2 className="mt-4 font-display text-4xl text-charcoal">Experiência premium, cuidado real</h2>
            <p className="mt-6 font-body text-sm leading-relaxed text-slate">
              Localizada em Moema, nossa clínica foi planejada para oferecer uma experiência tranquila desde o primeiro
              passo. Iluminação aconchegante, ambiente sofisticado e atendimento atencioso criam o cenário ideal para
              cuidar da sua saúde bucal com confiança.
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-slate">
              Aqui, cada tratamento é personalizado e acompanhado de perto no pós-consulta. Acreditamos que excelência
              técnica e acolhimento caminham juntos para transformar sorrisos e vidas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-section">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="text-center font-display text-4xl text-charcoal">Nosso espaço</h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            <SpacePlaceholder label="/images/clinic/clinic-space-1.webp" />
            <SpacePlaceholder label="/images/clinic/clinic-space-2.webp" />
            <SpacePlaceholder label="/images/clinic/clinic-space-3.webp" />
          </div>
        </div>
      </section>

      <section className="bg-champagne px-6 py-section">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="flex aspect-[6/7] w-full flex-col items-center justify-center gap-2 rounded-none border border-gold/15 bg-white">
            <ImageOff size={34} className="text-gold/35" aria-hidden="true" />
            <p className="font-body text-xs text-slate/65">/images/team/team-main.webp</p>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">Equipe</p>
            <h2 className="mt-3 font-display text-4xl text-charcoal">Dra. [Nome]</h2>
            <p className="mt-2 font-body text-sm text-slate">CRO [número]</p>
            <p className="mt-5 font-body text-sm leading-relaxed text-slate">
              Profissional comprometida com excelência clínica, estética natural e atendimento humanizado para todas as
              fases do tratamento odontológico.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-body text-sm text-slate">
              <MapPin size={14} aria-hidden="true" />
              Moema, São Paulo
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-20 text-center text-white">
        <h2 className="font-display text-4xl">Quer viver a experiência Fatho?</h2>
        <p className="mx-auto mt-4 max-w-2xl font-body text-sm text-white/70">
          Agende sua consulta e descubra um cuidado odontológico sofisticado, humano e pensado para você.
        </p>
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-none border border-gold px-8 py-3 font-body text-sm text-gold transition-all duration-300 hover:bg-gold hover:text-white"
        >
          Agendar pelo WhatsApp
        </Link>
      </section>
    </>
  );
}
