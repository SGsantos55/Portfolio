import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f5f0",
        color: "#b83a0b",
        fontSize: 104,
        fontWeight: 800,
      }}
    >
      SG
    </div>,
    size,
  );
}
