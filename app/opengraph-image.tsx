import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamically-generated OpenGraph / Twitter card image. */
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
          padding: "80px",
          background:
            "radial-gradient(1200px 600px at 20% 0%, #152c74 0%, #05060a 55%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #3b6cff, #1b3db4)",
              color: "#fff",
              fontSize: "40px",
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#fff", fontSize: "30px", fontWeight: 700 }}>
              Siri Tax Consultancy
            </span>
            <span style={{ color: "#8faaff", fontSize: "20px", letterSpacing: "4px" }}>
              SRIKAKULAM · ANDHRA PRADESH
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              color: "#fff",
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: "900px",
            }}
          >
            Tax &amp; compliance, engineered simple.
          </span>
          <span style={{ color: "#aab2cc", fontSize: "30px", maxWidth: "820px" }}>
            GST · Income Tax · Company Registration · Compliance
          </span>
        </div>

        {/* Footer chip */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              padding: "12px 24px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#dbe5ff",
              fontSize: "24px",
            }}
          >
            Book a free consultation →
          </div>
        </div>
      </div>
    ),
    size,
  );
}
