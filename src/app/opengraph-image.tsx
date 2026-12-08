import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sedef Ağız ve Diş Sağlığı Merkezi — Antalya";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#f8f8fb 0%,#eeebff 60%,#ffe5ea 100%)" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#5d5c74", letterSpacing: 4, textTransform: "uppercase" }}>Sedef · Konyaaltı, Antalya</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95, color: "#14132b" }}>
          <span>Size ait bir gülüş,</span>
          <span style={{ color: "#5b4cf0" }}>milimetrik planla.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#14132b", opacity: 0.65 }}>Gülüş tasarımı · Lamina · İmplant · Şeffaf plak · TR / EN / DE / RU</div>
      </div>
    ),
    size
  );
}
