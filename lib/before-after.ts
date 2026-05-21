export interface BeforeAfterCase {
  id: string;
  label: string;
  category: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

export const cases: BeforeAfterCase[] = [
  {
    id: "01",
    label: "Faceta de Resina Estratificada",
    category: "restauracao",
    beforeSrc: "/images/before-after/case-01-before.webp",
    afterSrc: "/images/before-after/case-01-after.webp",
    beforeAlt: "Antes: caso 1 de faceta de resina",
    afterAlt: "Depois: resultado de faceta de resina estratificada"
  },
  {
    id: "02",
    label: "Clareamento Dental",
    category: "clareamento",
    beforeSrc: "/images/before-after/case-02-before.webp",
    afterSrc: "/images/before-after/case-02-after.webp",
    beforeAlt: "Antes: caso 2 de clareamento dental",
    afterAlt: "Depois: resultado de clareamento dental"
  },
  {
    id: "03",
    label: "Implante com Prótese",
    category: "implantes",
    beforeSrc: "/images/before-after/case-03-before.webp",
    afterSrc: "/images/before-after/case-03-after.webp",
    beforeAlt: "Antes: caso 3 de implante",
    afterAlt: "Depois: resultado de implante com prótese"
  },
  {
    id: "04",
    label: "Restauração Estética",
    category: "restauracao",
    beforeSrc: "/images/before-after/case-04-before.webp",
    afterSrc: "/images/before-after/case-04-after.webp",
    beforeAlt: "Antes: caso 4 de restauração",
    afterAlt: "Depois: resultado de restauração estética"
  },
  {
    id: "05",
    label: "Reabilitação Oral",
    category: "proteses-fixas",
    beforeSrc: "/images/before-after/case-05-before.webp",
    afterSrc: "/images/before-after/case-05-after.webp",
    beforeAlt: "Antes: caso 5 de reabilitação",
    afterAlt: "Depois: resultado de reabilitação oral"
  },
  {
    id: "06",
    label: "Prótese com Implante",
    category: "proteses-fixas",
    beforeSrc: "/images/before-after/case-06-before.webp",
    afterSrc: "/images/before-after/case-06-after.webp",
    beforeAlt: "Antes: caso 6 de prótese",
    afterAlt: "Depois: resultado de prótese com implante"
  }
];
