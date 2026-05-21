import { CheckCircle2, Sparkles, type LucideIcon } from "lucide-react";

type TreatmentOverviewProps = {
  title: string;
  description: string;
  indicationTitle: string;
  indications: string[];
  Icon?: LucideIcon;
};

export default function TreatmentOverview({
  title,
  description,
  indicationTitle,
  indications,
  Icon = Sparkles
}: TreatmentOverviewProps) {
  return (
    <section className="bg-champagne px-6 py-section">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-4xl text-charcoal">{title}</h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-slate">{description}</p>

          <h3 className="mt-10 font-display text-3xl text-charcoal">{indicationTitle}</h3>
          <ul className="mt-5 space-y-3">
            {indications.map((item) => (
              <li key={item} className="flex items-start gap-3 font-body text-sm text-slate">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-h-[320px] items-center justify-center rounded-none border border-gold/15 bg-white p-10 shadow-card">
          <div className="text-center">
            <Icon size={52} className="mx-auto text-gold/55" aria-hidden="true" />
            <p className="mt-4 font-display text-3xl text-charcoal">Cuidado com propósito</p>
            <p className="mt-2 font-body text-sm text-slate">
              Tratamento personalizado com foco em saúde, conforto e resultado natural.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
