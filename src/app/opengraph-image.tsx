import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Glaucia Soares — Saúde Integrativa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/site/glaucia-poltrona.jpg"), "base64");

  return new ImageResponse(
    (
      <div style={{ background: "#1a1216", color: "#f4ece4", display: "flex", height: "100%", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 730 }}>
          <span style={{ fontSize: 34 }}>Glaucia Soares</span>
          <strong style={{ fontSize: 62, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05, marginTop: 28 }}>O sintoma é o sinal.</strong>
          <span style={{ color: "#c9bbb3", fontSize: 40, lineHeight: 1.15, marginTop: 20 }}>O cuidado começa pela origem.</span>
          <span style={{ color: "#f08a5d", fontSize: 28, marginTop: 44 }}>Saúde Integrativa · São José do Rio Preto</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/jpeg;base64,${photo}`} style={{ height: 630, objectFit: "cover", objectPosition: "center 15%", width: 470 }} />
      </div>
    ),
    size,
  );
}
