import { ImageResponse } from "next/og";

export const alt = "Eladesor. Turning opportunity into enterprise.";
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
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#03090c",
          color: "#f4f7f7",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", width: 56 }}>
            <div style={{ width: 56, height: 9, background: "#77fbe1", marginBottom: 8, transform: "skewX(-32deg)" }} />
            <div style={{ width: 44, height: 9, background: "#77fbe1", marginBottom: 8, transform: "skewX(-32deg)" }} />
            <div style={{ width: 56, height: 9, background: "#77fbe1", transform: "skewX(-32deg)" }} />
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#77fbe1" }}>ELADESOR</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.02, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>Turning opportunity into</div>
          <div style={{ display: "flex", color: "#77fbe1" }}>enterprise.</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#bacace" }}>
          Digital · Property · Commercial · Intelligence
        </div>
      </div>
    ),
    { ...size },
  );
}
