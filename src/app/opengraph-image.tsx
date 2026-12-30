import { ImageResponse } from "next/og";

export const alt = "Carlos Mansour, Software Developer and AI Expert";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 88% 86%, #6d28d9 0%, #24123e 24%, #0b0b0d 52%)",
          color: "#f7f7f8",
          padding: "72px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 28,
            color: "#b9b9c1",
            letterSpacing: "0.03em",
          }}
        >
          carlosmansour.com
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: "-0.045em",
            }}
          >
            Carlos Mansour
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 38,
              color: "#c4b5fd",
              letterSpacing: "-0.02em",
            }}
          >
            Software Developer and AI Expert
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 27, color: "#d4d4d8" }}>
          Websites, AI products, and mobile apps from Dubai
        </div>
      </div>
    ),
    size,
  );
}
