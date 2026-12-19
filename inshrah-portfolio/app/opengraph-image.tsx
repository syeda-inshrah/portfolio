import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.fullName}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Simple branded card: no portrait or private details until the owner approves them. */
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
          background: "#F1EBE0",
          padding: "64px 72px",
          color: "#241C18",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#791D22", fontWeight: 700 }}>
          {profile.headline.toUpperCase()}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
          <div style={{ display: "flex", fontSize: 210, fontWeight: 800, letterSpacing: -8, lineHeight: 0.85 }}>
            {profile.brand}
          </div>
          <div
            style={{
              display: "flex",
              width: 120,
              height: 170,
              borderTopLeftRadius: 60,
              borderTopRightRadius: 60,
              background: "#791D22",
              opacity: 0.85,
            }}
          />
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#645A52" }}>
          {profile.fullName} · {profile.tagline}
        </div>
      </div>
    ),
    size,
  );
}
