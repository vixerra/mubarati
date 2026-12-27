import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const alt = "Mubarati — préparation aux concours de la fonction publique au Maroc";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share preview (Facebook, WhatsApp, X, LinkedIn). Latin text only: the image renderer does not shape Arabic. */
export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public/brand/icon-512.png"));
  const src = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "#172554", color: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={120} height={120} style={{ borderRadius: 28 }} alt="" />
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>Mubarati</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 46, fontWeight: 600, lineHeight: 1.2 }}>Concours de la fonction publique au Maroc</div>
        <div style={{ marginTop: 18, fontSize: 32, color: "#bfdbfe" }}>QCM corrigés · Sujets réels · Cours · Concours enseignement</div>
        <div style={{ marginTop: 56, fontSize: 30, color: "#fbbf24", fontWeight: 600 }}>mubarati.com</div>
      </div>
    ),
    size,
  );
}
