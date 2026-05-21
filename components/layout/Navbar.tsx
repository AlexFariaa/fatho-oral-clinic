'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const whatsappUrl =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.";

const navigation = [
  { label: "Início", href: "/" },
  { label: "A Clínica", href: "/a-clinica" },
  { label: "Tratamentos", href: "/tratamentos" },
  { label: "Resultados", href: "/resultados" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-champagne/90 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" aria-label="Fatho Oral Clinic">
          <div className="flex flex-col leading-none transition-colors duration-300 hover:text-gold">
            <span className="font-display text-xl font-semibold tracking-[0.15em] text-charcoal">
              FATHO
            </span>
            <span className="font-body text-[9px] font-light uppercase tracking-[0.3em] text-slate">
              Oral Clinic
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`gold-underline font-body text-sm transition-colors duration-300 ${
                  isActive ? "text-gold" : "text-charcoal hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href={whatsappUrl}
            className="border border-gold px-4 py-2 text-sm font-medium text-gold transition-colors duration-300 hover:bg-gold hover:text-white"
          >
            Agendar Consulta
          </Link>
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center text-charcoal transition-colors duration-300 hover:text-gold lg:hidden"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-gold/10 bg-champagne/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5">
              {navigation.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-none px-1 py-3 font-body text-base transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-charcoal hover:text-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href={whatsappUrl}
                className="mt-2 inline-flex items-center justify-center border border-gold px-4 py-3 font-body text-sm font-medium text-gold transition-colors duration-300 hover:bg-gold hover:text-white"
              >
                Agendar Consulta
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
