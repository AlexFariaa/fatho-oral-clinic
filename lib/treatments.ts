import {
  Activity,
  Anchor,
  Baby,
  CircleDot,
  Crown,
  Scissors,
  Sparkles,
  Sun,
  Syringe,
  Wand2,
  type LucideIcon
} from "lucide-react";

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  indication: string[];
  icon: LucideIcon;
  category: "estetica" | "reabilitacao" | "saude" | "infantil";
}

export const treatments: Treatment[] = [
  {
    id: "01",
    slug: "limpeza",
    name: "Limpeza",
    shortDescription: "Remoção de tártaro e placa bacteriana para saúde e brilho do seu sorriso.",
    fullDescription:
      "A limpeza profissional (profilaxia) remove o tártaro e a placa bacteriana que a escovação diária não alcança. Realizada com ultrassom e instrumentos manuais, previne cáries, gengivite e mau hálito, deixando os dentes polidos e o sorriso mais luminoso.",
    indication: [
      "Pessoas com acúmulo de tártaro visível",
      "Quem sente sangramento na gengiva ao escovar",
      "Pacientes com mau hálito persistente",
      "Prevenção - recomendado a cada 6 meses para todos"
    ],
    icon: Sparkles,
    category: "saude"
  },
  {
    id: "02",
    slug: "restauracao",
    name: "Restauração",
    shortDescription: "Recuperação de dentes danificados por cárie com materiais de alta estética.",
    fullDescription:
      "As restaurações em resina composta devolvem forma, função e estética ao dente afetado por cárie ou fratura. Com técnica de estratificação, o resultado é praticamente indistinguível do dente natural: naturalidade e harmonia em cada detalhe.",
    indication: [
      "Dentes com cárie em estágio inicial ou moderado",
      "Dentes fraturados ou lascados",
      "Quem deseja melhorar a estética de dentes manchados",
      "Substituição de restaurações antigas ou escurecidas"
    ],
    icon: Wand2,
    category: "saude"
  },
  {
    id: "03",
    slug: "canal",
    name: "Canal",
    shortDescription: "Tratamento endodôntico moderno para salvar o dente sem dor.",
    fullDescription:
      "O tratamento de canal (endodontia) remove a polpa infectada do interior do dente, eliminando a dor e preservando o elemento dental. Com anestesia eficiente e técnicas modernas, o procedimento é muito mais confortável do que se imagina.",
    indication: [
      "Dor de dente intensa ou espontânea",
      "Dente com infecção ou abscesso",
      "Sensibilidade extrema ao quente e frio que não passa",
      "Dente escurecido sem motivo aparente"
    ],
    icon: Activity,
    category: "saude"
  },
  {
    id: "04",
    slug: "extracao",
    name: "Extração",
    shortDescription: "Extração humanizada com o menor desconforto possível para você.",
    fullDescription:
      "Quando necessário, realizamos extrações simples e cirúrgicas com máximo cuidado e conforto. Utilizamos anestesia adequada e técnicas atraumáticas para garantir uma recuperação tranquila e rápida.",
    indication: [
      "Dente com destruição extensa que não tem salvação",
      "Dente do siso impactado ou em posição incorreta",
      "Preparação para tratamento ortodôntico",
      "Infecção severa sem resposta ao tratamento"
    ],
    icon: Scissors,
    category: "saude"
  },
  {
    id: "05",
    slug: "clareamento",
    name: "Clareamento",
    shortDescription: "Sorriso até 8 tons mais claro com segurança e resultado duradouro.",
    fullDescription:
      "Oferecemos clareamento dental de consultório (com luz LED) e caseiro (com moldeiras personalizadas), ou a combinação dos dois para resultados mais expressivos. O protocolo é seguro, supervisionado e respeita a saúde do esmalte.",
    indication: [
      "Dentes amarelados ou manchados por café, chá ou cigarro",
      "Quem deseja um sorriso mais luminoso e confiante",
      "Pessoas que se preparando para eventos importantes",
      "Pacientes com dentes saudáveis sem sensibilidade severa"
    ],
    icon: Sun,
    category: "estetica"
  },
  {
    id: "06",
    slug: "implantes",
    name: "Implantes",
    shortDescription: "Substituição permanente de dentes perdidos com aparência e função naturais.",
    fullDescription:
      "O implante dentário é a solução mais próxima de um dente natural. Feito em titânio biocompatível, integra-se ao osso e suporta uma coroa que imita perfeitamente o dente original em estética e função. Realizamos também carga imediata quando indicado.",
    indication: [
      "Perda de um ou mais dentes por cárie, fratura ou doença periodontal",
      "Quem usa prótese móvel e busca mais conforto e estabilidade",
      "Pacientes com osso suficiente para receber o implante",
      "Pessoas que desejam reabilitar o sorriso com resultado definitivo"
    ],
    icon: Anchor,
    category: "reabilitacao"
  },
  {
    id: "07",
    slug: "botox",
    name: "Botox",
    shortDescription: "Harmonização orofacial para um sorriso mais harmonioso e jovial.",
    fullDescription:
      "O Botox odontológico trata o sorriso gengival, o bruxismo e assimetrias faciais relacionadas à musculatura. Aplicado com precisão pelo dentista, garante resultados naturais que harmonizam o sorriso com o restante do rosto.",
    indication: [
      "Sorriso gengival (gengiva aparece muito ao sorrir)",
      "Bruxismo - ranger ou apertar os dentes involuntariamente",
      "Assimetrias faciais relacionadas à musculatura",
      "Quem busca harmonização orofacial com resultado natural"
    ],
    icon: Syringe,
    category: "estetica"
  },
  {
    id: "08",
    slug: "proteses-fixas",
    name: "Próteses Fixas",
    shortDescription: "Coroas e pontes fixas que devolvem estética e função com naturalidade.",
    fullDescription:
      "As próteses fixas (coroas unitárias, pontes e próteses sobre implante) são cimentadas ou aparafusadas, sem necessidade de remoção. Confeccionadas em porcelana ou zircônia, reproduzem com fidelidade a cor, forma e translucidez dos dentes naturais.",
    indication: [
      "Dentes com destruição extensa que precisam de coroa",
      "Ausência de dentes com implantes já osseointegrados",
      "Quem deseja substituir próteses removíveis por fixas",
      "Pacientes que buscam resultado estético de alta qualidade"
    ],
    icon: Crown,
    category: "reabilitacao"
  },
  {
    id: "09",
    slug: "proteses-moveis",
    name: "Próteses Móveis",
    shortDescription: "Próteses removíveis confortáveis e estéticas para reabilitar seu sorriso.",
    fullDescription:
      "As próteses removíveis (totais ou parciais) são uma solução acessível e eficaz para reabilitar múltiplos dentes ausentes. Confeccionamos com materiais de alta qualidade para garantir conforto, boa adaptação e estética satisfatória.",
    indication: [
      "Perda de múltiplos dentes sem condição para implantes",
      "Pacientes que buscam solução acessível e funcional",
      "Quem usa prótese antiga deteriorada e precisa de nova",
      "Reabilitação oral completa (prótese total)"
    ],
    icon: CircleDot,
    category: "reabilitacao"
  },
  {
    id: "10",
    slug: "odontopediatria",
    name: "Odontopediatria",
    shortDescription: "Cuidado especializado e acolhedor para a saúde bucal das crianças.",
    fullDescription:
      "A odontopediatria oferece cuidado especializado para bebês, crianças e adolescentes, com foco em segurança, confiança e acolhimento para toda a família. Acompanhamos cada fase do desenvolvimento bucal para prevenir cáries, tratar desconfortos com delicadeza e construir uma relação positiva da criança com o dentista.",
    indication: [
      "Bebês a partir da erupção do primeiro dente",
      "Crianças com cárie ou dor de dente",
      "Adolescentes em acompanhamento preventivo",
      "Pais que querem criar uma relação positiva da criança com o dentista"
    ],
    icon: Baby,
    category: "infantil"
  }
];
