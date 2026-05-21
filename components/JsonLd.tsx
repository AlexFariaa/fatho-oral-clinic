export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Fatho Oral Clinic",
    image: "https://fatho.com.br/images/og-image.webp",
    url: "https://fatho.com.br",
    telephone: "+55 11 96618-1448",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alameda dos Nhambiquaras, 881",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      postalCode: "04090-011",
      addressCountry: "BR"
    },
    areaServed: "São Paulo",
    priceRange: "$$",
    sameAs: ["https://instagram.com/fathooralclinic"]
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
