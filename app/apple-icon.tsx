import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#03090c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 108 }}>
          <div style={{ width: 108, height: 16, background: "#77fbe1", marginBottom: 14, transform: "skewX(-32deg)" }} />
          <div style={{ width: 86, height: 16, background: "#77fbe1", marginBottom: 14, transform: "skewX(-32deg)" }} />
          <div style={{ width: 108, height: 16, background: "#77fbe1", transform: "skewX(-32deg)" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
