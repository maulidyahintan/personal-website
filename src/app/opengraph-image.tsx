import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = SITE_CONFIG.title;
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
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 15% 20%, rgba(14,165,233,0.28), #000 55%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#0ea5e9", marginBottom: 24 }}>{SITE_CONFIG.jobTitle}</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: "-0.03em" }}>{SITE_CONFIG.name}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#b0b0b0", marginTop: 28, maxWidth: 900, lineHeight: 1.4 }}>
          {SITE_CONFIG.shortDescription}
        </div>
      </div>
    ),
    size,
  );
}
