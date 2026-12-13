import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#f7f5f0",
        color: "#14130f",
      }}
    >
      <div
        style={{
          width: 96,
          height: 8,
          background: "#b83a0b",
          marginBottom: 40,
        }}
      />
      <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.1 }}>
        {site.name}
      </div>
      <div style={{ fontSize: 40, color: "#5b574e", marginTop: 24 }}>
        {site.role}
      </div>
      <div
        style={{
          height: 1,
          background: "#ddd8cc",
          marginTop: 48,
          width: "100%",
        }}
      />
    </div>,
    size,
  );
}
