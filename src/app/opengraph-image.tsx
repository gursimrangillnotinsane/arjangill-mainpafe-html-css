import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.fullName} — live sound, DJ and equipment since 1960`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BARS = [58, 96, 150, 210, 150, 108, 170, 122, 72];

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
          background:
            "linear-gradient(140deg, #1a0b0b 0%, #120808 55%, #0a0a0b 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 20,
              background: "linear-gradient(135deg, #ef4444, #7f1d1d)",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            AG
          </div>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#fca5a5",
            }}
          >
            Since 1960 · Khamanon, Punjab
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05 }}>
            ARJAN GILL
          </div>
          <div style={{ fontSize: 52, fontWeight: 600, color: "#f87171", marginTop: 6 }}>
            Sounds and Light
          </div>
          <div style={{ fontSize: 30, color: "#d4d4d8", marginTop: 22 }}>
            Live sound · DJ · Retail · Installation · Custom manufacturing
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 150 }}>
          {BARS.map((height, index) => (
            <div
              key={index}
              style={{
                width: 26,
                height,
                borderRadius: 13,
                background: "linear-gradient(180deg, #f87171, #b91c1c)",
              }}
            />
          ))}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 6,
            }}
          >
            <div style={{ fontSize: 28, color: "#ffffff", fontWeight: 700 }}>
              arjangillsounds.com
            </div>
            <div style={{ fontSize: 24, color: "#a1a1aa" }}>+91 98553 27591</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
