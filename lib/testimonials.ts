export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "01",
    name: "Camila R.",
    rating: 5,
    text: "Ambiente muito bom, profissionais super qualificados e um pós-consulta ótimo! Me senti acolhida desde a primeira visita. Com certeza voltarei.",
    date: "março de 2026",
    initials: "CR"
  },
  {
    id: "02",
    name: "Patricia M.",
    rating: 5,
    text: "Ótima localização, preço justo e atendimento impecável. Super recomendo a Fatho para quem busca qualidade e cuidado de verdade.",
    date: "fevereiro de 2026",
    initials: "PM"
  },
  {
    id: "03",
    name: "Fernanda L.",
    rating: 5,
    text: "Saí muito satisfeita com o serviço e com o resultado do meu tratamento. Profissionais atenciosos e ambiente muito agradável. Indico a todos!",
    date: "janeiro de 2026",
    initials: "FL"
  },
  {
    id: "04",
    name: "Roberto S.",
    rating: 5,
    text: "Excelente clínica! Fiz meu clareamento e o resultado superou minhas expectativas. Equipe muito profissional e atenciosa em todos os detalhes.",
    date: "dezembro de 2025",
    initials: "RS"
  }
];
