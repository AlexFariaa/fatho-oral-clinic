import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Fatho Oral Clinic em Moema, SP. Agende sua consulta pelo WhatsApp ou ligue: (11) 96618-1448.",
  openGraph: {
    url: "/contato"
  }
};

const WHATSAPP_URL =
  "https://wa.me/5511966181448?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Fatho%20Oral%20Clinic.";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Alameda+dos+Nhambiquaras+881+Moema+SP";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5!2d-46.663!3d-23.598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM1JzUyLjgiUyA0NsKwMzknNDYuOCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#25D366"
        d="M20.52 3.48A11.78 11.78 0 0012.03 0C5.43 0 .07 5.36.07 11.96c0 2.1.55 4.14 1.6 5.94L0 24l6.3-1.65a11.9 11.9 0 005.73 1.46h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.48-8.37zm-8.49 18.34h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.22-3.74.98 1-3.65-.23-.37a9.85 9.85 0 01-1.51-5.2c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.15 1.03 7.03 2.91a9.86 9.86 0 012.9 7 9.89 9.89 0 01-9.97 9.84zm5.8-7.93c-.32-.16-1.92-.94-2.22-1.04-.3-.11-.52-.16-.74.16-.22.32-.85 1.04-1.04 1.25-.19.21-.39.24-.72.08-.32-.16-1.35-.5-2.58-1.59-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.39.48-.58.16-.19.21-.32.32-.53.11-.21.05-.39-.02-.55-.08-.16-.74-1.78-1.02-2.43-.27-.66-.55-.57-.74-.58h-.64c-.21 0-.55.08-.84.39-.29.32-1.1 1.07-1.1 2.61 0 1.54 1.13 3.02 1.29 3.23.16.21 2.21 3.37 5.35 4.72.75.32 1.33.51 1.78.65.75.24 1.43.21 1.97.13.6-.09 1.92-.78 2.19-1.53.27-.74.27-1.39.19-1.53-.08-.14-.3-.21-.63-.36z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="currentColor"
        d="M7.5 2A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2h-9Zm0 1.5h9A4 4 0 0 1 20.5 7.5v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4Zm9.75 1.75a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-5.25 1.25A4.5 4.5 0 1 0 16.5 11a4.5 4.5 0 0 0-4.5-4.5Zm0 1.5A3 3 0 1 1 9 11a3 3 0 0 1 2.25-2.91Z"
      />
    </svg>
  );
}

export default function ContatoPage() {
  return (
    <>
      <section className="bg-charcoal px-6 py-32 text-center text-white">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">Contato</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Fale Conosco</h1>
        <p className="mx-auto mt-5 max-w-2xl font-body text-sm text-white/70 md:text-base">
          Estamos em Moema, prontos para atender você com cuidado, atenção e excelência.
        </p>
      </section>

      <section className="bg-champagne px-6 py-section">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-none border border-gold/10 bg-white p-8 shadow-card">
              <div className="space-y-5">
                <div>
                  <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Endereço</p>
                  <Link href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-start gap-3 font-body text-sm text-charcoal transition-colors duration-300 hover:text-gold">
                    <MapPin size={16} className="mt-0.5 text-gold" aria-hidden="true" />
                    <span>Alameda dos Nhambiquaras, 881 — Moema, SP, 04090-011</span>
                  </Link>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Telefone</p>
                  <Link href="tel:+5511966181448" className="mt-2 flex items-center gap-3 font-body text-sm text-charcoal transition-colors duration-300 hover:text-gold">
                    <Phone size={16} className="text-gold" aria-hidden="true" />
                    (11) 96618-1448
                  </Link>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">WhatsApp</p>
                  <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-3 font-body text-sm text-charcoal transition-colors duration-300 hover:text-gold">
                    <WhatsAppIcon />
                    (11) 96618-1448
                  </Link>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Instagram</p>
                  <Link href="https://instagram.com/fathooralclinic" target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-3 font-body text-sm text-charcoal transition-colors duration-300 hover:text-gold">
                    <InstagramIcon />
                    @fathooralclinic
                  </Link>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-none border border-gold/10">
                <table className="w-full border-collapse text-left font-body text-sm">
                  <tbody>
                    <tr className="bg-cream/60">
                      <td className="px-4 py-3">Segunda e Terça</td>
                      <td className="px-4 py-3 text-right text-slate">09:30 – 18:30</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Quarta, Quinta, Sexta</td>
                      <td className="px-4 py-3 text-right text-slate">08:30 – 19:30</td>
                    </tr>
                    <tr className="bg-cream/60">
                      <td className="px-4 py-3">Sábado</td>
                      <td className="px-4 py-3 text-right text-slate">09:30 – 14:00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="rounded-none border border-gold/10 bg-white p-10 shadow-card">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Agendamento</p>
            <h2 className="mt-4 font-display text-4xl text-charcoal">Agende sua Consulta</h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-slate">
              Clique abaixo e fale diretamente com nossa equipe pelo WhatsApp.
            </p>

            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center bg-gold px-8 py-5 font-body text-sm font-medium text-white transition-all duration-300 hover:bg-gold-light"
            >
              Agendar pelo WhatsApp
            </Link>

            <p className="my-4 text-center font-body text-sm text-slate">ou</p>

            <Link
              href="tel:+5511966181448"
              className="inline-flex w-full items-center justify-center border border-charcoal px-8 py-4 font-body text-sm font-medium text-charcoal transition-all duration-300 hover:bg-charcoal hover:text-white"
            >
              Ligar: (11) 96618-1448
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-champagne px-6 pb-section">
        <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-none border border-gold/10 bg-white shadow-card">
          <iframe
            title="Localização Fatho Oral Clinic"
            src={MAP_EMBED_URL}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
