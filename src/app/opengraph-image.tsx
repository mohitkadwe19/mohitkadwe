import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const alt = `${siteConfig.name} — ${siteConfig.title}, payments and fraud systems`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stats = [
  { value: "1,000+", label: "fraud rules per transaction", bg: "#FFF4A8", rot: "-3deg" },
  { value: "< 1 s", label: "decision time", bg: "#FFD6E0", rot: "2deg" },
  { value: "5+", label: "years in fintech", bg: "#D6E6FF", rot: "-1.5deg" },
  { value: "100+", label: "developers mentored", bg: "#D4F2DC", rot: "2.5deg" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 64px",
          background: "#B48A5C",
          color: "#1E1B16",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#FFF8E7", letterSpacing: 4 }}>
            NYMCARD · INDIA · REMOTE
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              padding: "10px 34px",
              fontSize: 92,
              fontWeight: 900,
              background: "#F5C842",
              border: "6px solid #1E1B16",
              boxShadow: "10px 10px 0 #1E1B16",
              transform: "rotate(-2deg)",
            }}
          >
            {siteConfig.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 30, padding: "6px 18px", fontSize: 36, fontWeight: 700, background: "#E8318A", color: "#fff", transform: "rotate(1deg)" }}>
            {`${siteConfig.title} · Payments & Fraud Systems`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: "22px 24px",
                background: s.bg,
                boxShadow: "6px 8px 0 rgba(0,0,0,.25)",
                transform: `rotate(${s.rot})`,
              }}
            >
              <div style={{ fontSize: 46, fontWeight: 900 }}>{s.value}</div>
              <div style={{ fontSize: 21, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
