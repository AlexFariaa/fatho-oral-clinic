import Link from "next/link";

const navigation = [
  { label: "Início", href: "/" },
  { label: "A Clínica", href: "/a-clinica" },
  { label: "Tratamentos", href: "/tratamentos" },
  { label: "Resultados", href: "/resultados" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" }
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3 lg:px-8">
        <div className="space-y-5">
          <Link href="/" aria-label="Fatho Oral Clinic">
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-[0.15em] text-white">
                FATHO
              </span>
              <span className="font-body text-[9px] font-light uppercase tracking-[0.3em] text-slate-300">
                Oral Clinic
              </span>
            </div>
          </Link>

          <p className="max-w-sm font-display text-lg italic text-cream/90">
            Sorrisos autênticos, cuidados de verdade.
          </p>

          <Link
            href="https://instagram.com/fathooralclinic"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-sm text-slate-300 transition-colors duration-300 hover:text-gold"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.75 1.8a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7.1A4.9 4.9 0 1 1 7.1 12 4.91 4.91 0 0 1 12 7.1Zm0 1.5A3.4 3.4 0 1 0 15.4 12 3.4 3.4 0 0 0 12 8.6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            Instagram
          </Link>
        </div>

        <div>
          <h2 className="font-display text-2xl text-gold">Navegação</h2>
          <ul className="mt-6 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-body text-sm text-slate-300 transition-colors duration-300 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl text-gold">Onde Estamos</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>Alameda dos Nhambiquaras, 881 — Moema, SP</p>
            <p>(11) 96618-1448</p>
            <div className="space-y-2">
              <p>Seg e Ter: 09:30 – 18:30</p>
              <p>Qua, Qui e Sex: 08:30 – 19:30</p>
              <p>Sábado: 09:30 – 14:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-slate-300 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Fatho Oral Clinic. Todos os direitos reservados. · CRO/CL 036.610</p>
          <p>Moema, São Paulo</p>
        </div>
      </div>
    </footer>
  );
}
