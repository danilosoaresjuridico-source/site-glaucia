import { services } from "@/content/services";

/** Textos da página inicial. Fatos vêm do site original: não acrescentar números, promessas ou depoimentos. */

export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Rua+Dr.+Presciliano+Pinto+1693+S%C3%A3o+Jos%C3%A9+do+Rio+Preto";

export const address = ["Rua Dr. Presciliano Pinto, 1693 — Boa Vista", "São José do Rio Preto/SP"];
export const addressUnderRenovation = ["Edifício Calil Buchala, Sala 122", "Rua Voluntários de São Paulo, 3180 — Centro (em reforma)"];
export const hours = "Tardes, mediante agendamento";

export const heroLead =
  "Cansaço que não passa, sono que não descansa, uma digestão que nunca se acerta. Quando os sinais se repetem, a resposta raramente está no sintoma. Com a Avaliação Biofísica Avançada e o mapeamento bioinformacional, a Glaucia identifica os desequilíbrios energéticos e bioinformacionais por trás do que você sente e mostra por onde começar.";

export const credentials = ["Terapeuta de Saúde Integrativa", "Especialista em PICS", "Biofísica Aplicada à Saúde", "COREN-SP 101464"];

export const about = [
  "Terapeuta de saúde integrativa, especialista em Práticas Integrativas e Complementares em Saúde e em Biofísica Aplicada à Saúde, Glaucia enxerga a pessoa por inteiro: corpo, mente e campo energético.",
  "Na clínica, em São José do Rio Preto, ela realiza a Avaliação Biofísica Avançada e o mapeamento bioinformacional, que revelam quais sistemas do seu organismo pedem mais atenção, e em que ordem. A partir disso, monta um protocolo de reequilíbrio feito para você, e não um roteiro igual para todo mundo.",
];

export const practice = {
  title: "Cuidar da origem, não só do sintoma.",
  cta: "Quero descobrir a origem do que sinto",
  paragraphs: [
    "Tratar só o sintoma é como desligar o alarme e deixar o incêndio. Na abordagem integrativa, a pergunta é outra: o que, no seu terreno biológico, está gerando esse sinal?",
    "A Avaliação Biofísica Avançada e o mapeamento bioinformacional mostram os padrões de desequilíbrio que estão por trás do que você sente. Cada leitura é cruzada com a sua história e o seu momento de vida. É assim que o cuidado deixa de ser tentativa e passa a ter direção.",
  ],
};

export const kitsIntro = {
  title: "Kits Frequenciais",
  question: "De que você precisa hoje?",
  text: "Sete territórios emocionais e recursos digitais de autocuidado simbólico e integrativo para apoiar pausa, presença e reorganização interna.",
};

export const legalNotice =
  "As práticas integrativas são complementares e não substituem diagnóstico, tratamento ou acompanhamento médico. Todo cuidado é conduzido dentro do escopo legal da Enfermagem e das PICS reconhecidas.";

export const steps = [
  {
    title: "Você manda uma mensagem",
    text: "Pelo WhatsApp, você escolhe um horário à tarde na clínica, em São José do Rio Preto. Simples assim.",
  },
  {
    title: "Você conta a sua história",
    text: "Antes do encontro, você responde uma anamnese sobre sua saúde, hábitos, sono, alimentação e objetivos. Quando você chega, a Glaucia já conhece o seu quadro.",
  },
  {
    title: "Você sai com um caminho",
    text: "Em 60 a 90 minutos só seus, a Glaucia identifica os eixos de maior sobrecarga do seu organismo e constrói a estratégia de cuidado para o seu momento.",
  },
];

const [consultaService, ...rest] = services;

export const consulta = {
  slug: consultaService.slug,
  title: consultaService.title,
  intro:
    "Você sente que o seu corpo vem dando sinais, mas nenhuma avaliação isolada parece enxergar o quadro completo? É aqui que tudo começa. Sua história, seus hábitos e seus sinais são lidos em conjunto, até ficar claro onde está a sobrecarga e por onde começar a cuidar.",
  whatsappUrl: consultaService.whatsappUrl,
};

export const otherServices = rest.map((service) => ({
  slug: service.slug,
  title: service.cardTitle ?? service.title,
  kind: service.eyebrow,
  description: service.cardDescription,
}));
