import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoctorCard from "@/components/treatments/DoctorCard";
import TreatmentCTA from "@/components/treatments/TreatmentCTA";
import TreatmentGallery from "@/components/treatments/TreatmentGallery";
import TreatmentHero from "@/components/treatments/TreatmentHero";
import TreatmentOverview from "@/components/treatments/TreatmentOverview";
import { treatments } from "@/lib/treatments";

const heroContentBySlug: Record<string, { title: string; subtitle: string }> = {
  limpeza: {
    title: "Limpeza Dental",
    subtitle: "Prevenção que transforma. Saúde que aparece."
  },
  restauracao: {
    title: "Restauração Dental",
    subtitle: "Naturalidade e harmonia em cada detalhe."
  },
  canal: {
    title: "Tratamento de Canal",
    subtitle: "Salve seu dente. Elimine a dor."
  },
  extracao: {
    title: "Extração Dental",
    subtitle: "Cuidado e conforto em cada etapa."
  },
  clareamento: {
    title: "Clareamento Dental",
    subtitle: "Até 8 tons mais claro. Com segurança e resultado duradouro."
  },
  implantes: {
    title: "Implante Dental",
    subtitle: "A solução mais próxima de um dente natural."
  },
  botox: {
    title: "Botox Odontológico",
    subtitle: "Harmonização facial com precisão e naturalidade."
  },
  "proteses-fixas": {
    title: "Próteses Fixas",
    subtitle: "Estética e função que você não precisa remover."
  },
  "proteses-moveis": {
    title: "Próteses Móveis",
    subtitle: "Conforto, estética e qualidade de vida."
  },
  odontopediatria: {
    title: "Odontopediatria",
    subtitle: "Cuidado especializado para o sorriso das crianças."
  }
};

const ctaHeadlineBySlug: Record<string, string> = {
  limpeza: "Pronto para cuidar da sua saúde bucal?",
  restauracao: "Pronto para recuperar seu sorriso?",
  canal: "Está com dor? A gente resolve.",
  extracao: "Precisando de uma extração? Estamos aqui.",
  clareamento: "Pronto para um sorriso mais iluminado?",
  implantes: "Pronto para recuperar seu dente definitivamente?",
  botox: "Pronto para harmonizar seu sorriso?",
  "proteses-fixas": "Pronto para um sorriso fixo e natural?",
  "proteses-moveis": "Pronto para reabilitar seu sorriso?",
  odontopediatria: "Seu filho merece o melhor cuidado desde o início."
};

const whatsappMessageBySlug: Record<string, string> = {
  limpeza: "Olá! Tenho interesse no tratamento de Limpeza da Fatho Oral Clinic.",
  restauracao: "Olá! Tenho interesse no tratamento de Restauração da Fatho Oral Clinic.",
  canal: "Olá! Tenho interesse no tratamento de Canal da Fatho Oral Clinic.",
  extracao: "Olá! Tenho interesse no tratamento de Extração da Fatho Oral Clinic.",
  clareamento: "Olá! Tenho interesse no tratamento de Clareamento Dental da Fatho Oral Clinic.",
  implantes: "Olá! Tenho interesse no tratamento de Implantes da Fatho Oral Clinic.",
  botox: "Olá! Tenho interesse no tratamento de Botox Odontológico da Fatho Oral Clinic.",
  "proteses-fixas": "Olá! Tenho interesse no tratamento de Próteses Fixas da Fatho Oral Clinic.",
  "proteses-moveis": "Olá! Tenho interesse no tratamento de Próteses Móveis da Fatho Oral Clinic.",
  odontopediatria: "Olá! Gostaria de agendar uma consulta de Odontopediatria na Fatho Oral Clinic."
};

type TreatmentPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }));
}

export function generateMetadata({ params }: TreatmentPageProps): Metadata {
  const treatment = treatments.find((item) => item.slug === params.slug);

  if (!treatment) {
    return {};
  }

  const path = `/tratamentos/${treatment.slug}`;

  return {
    title: treatment.name,
    description: treatment.fullDescription.slice(0, 160),
    alternates: {
      canonical: path
    },
    openGraph: {
      url: path
    }
  };
}

export default function TreatmentPage({ params }: TreatmentPageProps) {
  const treatment = treatments.find((item) => item.slug === params.slug);

  if (!treatment) {
    notFound();
  }

  const heroContent = heroContentBySlug[treatment.slug] ?? {
    title: treatment.name,
    subtitle: "Cuidado personalizado para recuperar função, estética e conforto no seu sorriso."
  };

  const overviewTitle =
    treatment.slug === "limpeza"
      ? "O que é a Limpeza Dental?"
      : treatment.slug === "restauracao"
        ? "O que é a Restauração Dental?"
        : treatment.slug === "canal"
          ? "O que é o Tratamento de Canal?"
          : treatment.slug === "extracao"
            ? "O que é a Extração Dental?"
            : treatment.slug === "clareamento"
              ? "O que é o Clareamento Dental?"
              : treatment.slug === "implantes"
                ? "O que é o Implante Dental?"
                : treatment.slug === "botox"
                  ? "O que é o Botox Odontológico?"
                  : treatment.slug === "proteses-fixas"
                    ? "O que são Próteses Fixas?"
                    : treatment.slug === "proteses-moveis"
                      ? "O que são Próteses Móveis?"
                      : treatment.slug === "odontopediatria"
                        ? "O que é a Odontopediatria?"
              : `O que é o tratamento de ${treatment.name}?`;

  const indicationTitle = "Para quem é indicado?";

  return (
    <>
      <TreatmentHero
        treatmentName={treatment.name}
        title={heroContent.title}
        subtitle={heroContent.subtitle}
        Icon={treatment.icon}
      />

      <TreatmentOverview
        title={overviewTitle}
        description={treatment.fullDescription}
        indicationTitle={indicationTitle}
        indications={treatment.indication}
        Icon={treatment.icon}
      />

      <TreatmentGallery category={treatment.slug} />
      <DoctorCard />

      <TreatmentCTA
        treatmentName={treatment.name}
        headline={ctaHeadlineBySlug[treatment.slug]}
        whatsappMessage={
          whatsappMessageBySlug[treatment.slug] ??
          `Olá! Tenho interesse no tratamento de ${treatment.name} da Fatho Oral Clinic.`
        }
      />
    </>
  );
}
