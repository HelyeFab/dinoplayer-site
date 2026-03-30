import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F56C57",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#F7F2E8",
            border: "4px solid #111111",
            borderRadius: "32px",
            boxShadow: "6px 6px 0 #111111",
            padding: "48px 64px",
            maxWidth: "900px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#111111",
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            DinoPlayer
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "rgba(17,17,17,0.7)",
              textAlign: "center",
              marginTop: 16,
            }}
          >
            Learn languages with real podcasts
          </div>
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 32,
            }}
          >
            {["🎧 Real Audio", "📝 Line-by-Line", "✨ AI Explanations"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    backgroundColor: "#6C63C9",
                    color: "#F7F2E8",
                    padding: "8px 20px",
                    borderRadius: "14px",
                    border: "3px solid #111111",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
