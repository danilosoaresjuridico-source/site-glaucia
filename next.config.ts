import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Links de prévia já compartilhados durante a escolha do layout.
      { source: "/proposta-a", destination: "/", permanent: false },
      { source: "/proposta-b", destination: "/", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/servico-consulta-integrativa.html",
        destination: "/servicos/consulta-integrativa",
        permanent: true,
      },
      {
        source: "/servico-mapeamento-bioinformacional.html",
        destination: "/servicos/mapeamento-bioinformacional",
        permanent: true,
      },
      {
        source: "/servico-biorressonancia.html",
        destination: "/servicos/biorressonancia",
        permanent: true,
      },
      {
        source: "/servico-agua-vitalizada.html",
        destination: "/servicos/agua-vitalizada",
        permanent: true,
      },
      {
        source: "/servico-toque-bioeletroquantico.html",
        destination: "/servicos/toque-bioeletroquantico",
        permanent: true,
      },
      {
        source: "/servico-relaxamento-neurofuncional.html",
        destination: "/servicos/relaxamento-neurofuncional",
        permanent: true,
      },
      {
        source: "/servico-terreno-biologico.html",
        destination: "/servicos/terreno-biologico",
        permanent: true,
      },
      // Serviço suspenso (dez/2026): redirecionamento temporário, pois pode voltar.
      { source: "/servico-enfermagem-homecare.html", destination: "/#servicos", permanent: false },
      { source: "/servicos/enfermagem-homecare", destination: "/#servicos", permanent: false },
    ];
  },
};

export default nextConfig;
