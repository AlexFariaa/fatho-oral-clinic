import { ImageOff, MapPin } from "lucide-react";

export default function DoctorCard() {
  return (
    <section className="bg-cream px-6 py-section">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="flex aspect-[6/7] w-full flex-col items-center justify-center gap-2 rounded-none border border-gold/15 bg-white">
          <ImageOff size={34} className="text-gold/35" aria-hidden="true" />
          <p className="font-body text-xs text-slate/65">/images/team/team-main.webp</p>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">EQUIPE</p>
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
  );
}
