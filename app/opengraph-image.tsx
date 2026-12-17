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
          background: "#090b0d",
          color: "#f4f2ec",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#8eefe6" }}>
          ELADESOR
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 74,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          <div style={{ display: "flex" }}>Turning opportunity into</div>
          <div style={{ display: "flex", color: "#8eefe6" }}>enterprise.</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#c8c4b8" }}>
          Digital · Property · Commercial · Intelligence
        </div>
      </div>
    ),
    { ...size },
  );
}
