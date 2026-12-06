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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFF8E7",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 128,
            height: 116,
            background: "#F5C842",
            border: "6px solid #1E1B16",
            boxShadow: "8px 8px 0 #1E1B16",
            transform: "rotate(-6deg)",
          }}
        >
          <div style={{ position: "absolute", top: -18, left: 34, width: 60, height: 24, background: "#E8318A", opacity: 0.9, transform: "rotate(5deg)" }} />
          <span style={{ fontSize: 62, fontWeight: 900, color: "#1E1B16", letterSpacing: -2 }}>MK</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
