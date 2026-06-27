import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0b",
          color: "#ededed",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#34d399",
            fontFamily: "monospace",
            marginBottom: 24,
          }}
        >
          Software Engineer · Backend · Microservices
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 32, color: "#a1a1aa", maxWidth: 800 }}>
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size },
  );
}
