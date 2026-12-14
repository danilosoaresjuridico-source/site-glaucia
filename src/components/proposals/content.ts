import type { Metadata } from "next";
import { services } from "@/content/services";

/** Text below is taken from the live site. Nothing here is new information. */

export const proposalMetadata: Metadata = {
  robots: { index: false, follow: false },
};

export const whatsappBooking =
  "https://wa.me/5517996823466?text=Ol%C3%A1%2C%20Glaucia!%20Gostaria%20de%20agendar%20uma%20consulta%20integrativa.";

export const phone = "(17) 99682-3466";
export const instagramHandle = "@terapiaglau";
export const instagramUrl = "https://instagram.com/terapiaglau";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Rua+Volunt%C3%A1rios+de+S%C3%A3o+Paulo+3180+S%C3%A3o+Jos%C3%A9+do+Rio+Preto";

export const address = ["Edifício Calil Buchala, Sala 122", "Rua Voluntários de São Paulo, 3180 — Centro", "São José do Rio Preto/SP"];
export const hours = "Tardes, mediante agendamento";

export const heroTitle = "O cuidado que escuta o corpo além dos sintomas";
export const heroLead =
  "Consulta integrativa personalizada que une a Enfermagem clássica às Práticas Integrativas e Complementares em Saúde — com análise bioinformacional, biorressonância e modulação do terreno biológico para promover equilíbrio e bem‑estar.";

export const credentials = ["Enfermeira · COREN-SP 101464", "Especialista em PICS", "Biofísica Aplicada à Saúde"];

export const about = [
  "Enfermeira com atuação clínica consolidada e especialização em Práticas Integrativas e Complementares em Saúde (PICS), Glaucia dedica‑se a um modelo de cuidado que enxerga a pessoa por inteiro, considerando corpo, mente e campo energético.",
  "Em sua clínica no centro de São José do Rio Preto, integra a escuta atenta da Enfermagem clássica a tecnologias de análise biofísica e bioenergética, construindo protocolos personalizados de reequilíbrio e promoção da saúde.",
];

export const practice = {
  title: "Tecnologia a serviço da escuta",
  paragraphs: [
    "Os equipamentos de análise biofísica — da biorressonância eletrônica à leitura bioinformacional — não substituem o olhar clínico: ampliam a capacidade de compreender padrões de desequilíbrio e de acompanhar a evolução de cada protocolo.",
    "Cada leitura é interpretada à luz da anamnese e do contexto de vida de quem está sendo cuidado.",
  ],
};

export const kitsIntro = {
  title: "Kits Frequenciais",
  question: "De que você precisa hoje?",
  text: "Sete territórios emocionais e recursos digitais de autocuidado simbólico e integrativo para apoiar pausa, presença e reorganização interna.",
};

export const legalNotice =
  "As práticas integrativas são complementares e não substituem diagnóstico, tratamento ou acompanhamento médico. Todo cuidado é conduzido dentro do escopo legal da Enfermagem e das PICS reconhecidas.";

/** Steps rewritten from the Consulta Integrativa page (same facts, shorter form). */
export const steps = [
  {
    title: "Agende pelo WhatsApp",
    text: "Você escolhe um horário à tarde, mediante agendamento, na clínica no centro de São José do Rio Preto.",
  },
  {
    title: "Preencha a anamnese",
    text: "Antes do encontro, você responde uma anamnese estruturada sobre sua história de saúde, hábitos, sono, alimentação e objetivos.",
  },
  {
    title: "Consulta e plano sob medida",
    text: "Em 60 a 90 minutos dedicados só a você, os eixos de maior sobrecarga são identificados e uma estratégia de cuidado é construída para o seu momento.",
  },
];

const [consultaService, ...rest] = services;

export const consulta = {
  slug: consultaService.slug,
  title: consultaService.title,
  intro:
    "Você sente que seu corpo vem dando sinais — cansaço que não passa, sono irregular, digestão alterada — mas nenhuma avaliação isolada parece enxergar o quadro completo? A Consulta Integrativa Personalizada existe exatamente para isso: olhar para você por inteiro.",
  facts: ["60 a 90 minutos dedicados só a você", "Anamnese estruturada antes do encontro", "Estratégia de cuidado sob medida"],
  whatsappUrl: consultaService.whatsappUrl,
};

export const otherServices = rest.map((service) => ({
  slug: service.slug,
  title: service.cardTitle ?? service.title,
  kind: service.eyebrow,
  description: service.cardDescription,
}));
