import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        background: "#09090b",
        color: "#fafafa",
        border: "22px solid #111113",
        padding: 64,
        gap: 52,
      }}
    >
      <div
        style={{
          display: "flex",
          background: "#10271f",
          border: "2px solid #214b3c",
          color: "#6ee7b7",
          width: 238,
          height: 238,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 38,
          fontSize: 115,
          letterSpacing: -12,
          fontWeight: 700,
        }}
      >
        {profile.monogram}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <div
          style={{
            display: "flex",
            fontSize: 74,
            fontWeight: 700,
            letterSpacing: -5,
          }}
        >
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 31, color: "#6ee7b7" }}>
          {profile.title}
        </div>
      </div>
    </div>,
    size,
  );
}
