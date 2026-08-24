import { ImageResponse } from "next/og";

export const alt = "EZComp Componentes Elétricos e Industriais";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          background: "linear-gradient(125deg, #081c35 0%, #0f3158 55%, #17518c 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ width: 1020, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 92, height: 92, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 24, color: "#0b2342", background: "white", fontSize: 58, fontWeight: 800 }}>E</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 62, fontWeight: 800, letterSpacing: 2 }}>EZCOMP</span>
              <span style={{ color: "#a9c9ee", fontSize: 22, letterSpacing: 4, textTransform: "uppercase" }}>Componentes elétricos</span>
            </div>
          </div>
          <div style={{ width: 110, height: 7, marginTop: 45, borderRadius: 99, background: "#f47b20" }} />
          <h1 style={{ maxWidth: 920, margin: "24px 0 0", fontSize: 48, lineHeight: 1.15, letterSpacing: -1.5 }}>Componentes industriais para painéis, máquinas e instalações</h1>
          <p style={{ margin: "22px 0 0", color: "#c9d8e9", fontSize: 25 }}>Catálogo técnico e orçamento personalizado pelo WhatsApp</p>
        </div>
      </div>
    ),
    size,
  );
}
