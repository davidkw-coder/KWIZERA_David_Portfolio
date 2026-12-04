import { ImageResponse } from "next/og";

export const alt = "Kwizera David — Full Stack Software Developer in Kigali, Rwanda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "72px", color: "#f4f1eb",
      background: "linear-gradient(135deg, #111 0%, #242424 58%, #171717 100%)",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{ color: "#b4ff39", fontSize: 24, letterSpacing: 5 }}>PORTFOLIO · KIGALI, RWANDA</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>Kwizera David</div>
        <div style={{ fontSize: 35, color: "#c8c5be" }}>Full Stack Software Developer</div>
      </div>
      <div style={{ display: "flex", fontSize: 21, color: "#b4ff39" }}>React.js · Next.js · Node.js · Express.js · MySQL</div>
    </div>,
    size,
  );
}
