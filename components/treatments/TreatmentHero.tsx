import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type TreatmentHeroProps = {
  treatmentName: string;
  title: string;
  subtitle: string;
  Icon: LucideIcon;
};

export default function TreatmentHero({ treatmentName, title, subtitle, Icon }: TreatmentHeroProps) {
  return (
    <section className="grain-overlay bg-charcoal px-6 py-24 text-white">
      <div className="mx-auto w-full max-w-5xl">
        <nav aria-label="Breadcrumb" className="font-body text-xs text-white/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition-colors duration-300 hover:text-gold">
                Início
              </Link>
            </li>
            <li className="text-gold/60">&gt;</li>
            <li>
              <Link href="/tratamentos" className="transition-colors duration-300 hover:text-gold">
                Tratamentos
              </Link>
            </li>
            <li className="text-gold/60">&gt;</li>
            <li className="text-gold">{treatmentName}</li>
          </ol>
        </nav>

        <div className="mt-10 flex flex-col items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-none border border-gold/30 bg-gold/10">
            <Icon size={30} className="text-gold" aria-hidden="true" />
          </div>
          <h1 className="font-display text-display-lg text-white">{title}</h1>
          <p className="max-w-2xl font-body text-base text-white/60">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
