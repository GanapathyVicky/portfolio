import { ImageResponse } from "next/og";

export const alt =
  "Ganapathy Sundaram G — Full Stack Developer portfolio";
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
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #05070f 0%, #0a1020 55%, #0f172a 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-120px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            background: "rgba(34, 211, 238, 0.16)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-220px",
            left: "-80px",
            width: "560px",
            height: "560px",
            borderRadius: "999px",
            background: "rgba(129, 140, 248, 0.18)",
            filter: "blur(90px)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                border: "1px solid rgba(34, 211, 238, 0.35)",
                background: "rgba(34, 211, 238, 0.1)",
                color: "#a5f3fc",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              GS
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "18px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#67e8f9",
              }}
            >
              Portfolio
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "16px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#64748b",
            }}
          >
            React · Next.js · NestJS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
              lineHeight: 1.05,
            }}
          >
            Ganapathy
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#67e8f9",
              lineHeight: 1.05,
            }}
          >
            Sundaram G
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "22px",
              fontSize: "26px",
              color: "#94a3b8",
            }}
          >
            Full Stack Developer — building production platforms end to end.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["TypeScript", "Next.js", "PostgreSQL", "Prisma"].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  borderRadius: "999px",
                  padding: "8px 18px",
                  fontSize: "16px",
                  color: "#cbd5e1",
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: "18px", color: "#64748b" }}>
            Tirunelveli, India
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
