import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Glaucia Soares — Saúde Integrativa",
    short_name: "Glaucia Soares",
    description: "Saúde Integrativa e Kits Frequenciais em São José do Rio Preto.",
    start_url: "/",
    display: "standalone",
    background_color: "#1a1216",
    theme_color: "#1a1216",
    lang: "pt-BR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
