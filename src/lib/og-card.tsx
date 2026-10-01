import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  badge?: string;
};

export function renderOgCard({ eyebrow, title, subtitle, badge }: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(140deg, #1a0b0b 0%, #120808 55%, #0a0a0b 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg, #ef4444, #7f1d1d)",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            AG
          </div>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#fca5a5",
            }}
          >
            {eyebrow}
          </div>
          {badge ? (
            <div
              style={{
                marginLeft: "auto",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.08)",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.08 }}>{title}</div>
          {subtitle ? (
            <div style={{ fontSize: 34, color: "#d4d4d8", marginTop: 22, lineHeight: 1.35 }}>
              {subtitle}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 26,
            color: "#a1a1aa",
          }}
        >
          <div>{site.fullName}</div>
          <div>{site.contacts[0].phone} · arjangillsounds.com</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
