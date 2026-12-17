import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "AI Rock Identifier - identify rocks, minerals, crystals, and gemstones from a photo";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public", "Rock-Identifier-logo.png"),
  "base64",
);
const logoSource = `data:image/png;base64,${logoData}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #fff9ec 0%, #f3f3f3 55%, #ecd4ac 100%)",
          color: "#1e1e1e",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-90px",
            top: "-120px",
            display: "flex",
            width: "430px",
            height: "430px",
            borderRadius: "999px",
            background: "rgba(192, 138, 62, 0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "140px",
            bottom: "-180px",
            display: "flex",
            width: "480px",
            height: "480px",
            borderRadius: "999px",
            background: "rgba(177, 107, 9, 0.13)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              border: "2px solid rgba(177, 107, 9, 0.28)",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.72)",
              color: "#8a5208",
              padding: "12px 22px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            AI-POWERED ROCK DISCOVERY
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                maxWidth: "880px",
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
              }}
            >
              Discover what your rock really is.
            </div>
            <div
              style={{
                display: "flex",
                maxWidth: "850px",
                marginTop: 24,
                color: "#4a4033",
                fontSize: 30,
                lineHeight: 1.35,
              }}
            >
              Snap a photo and explore a likely rock, mineral, crystal, or
              gemstone match in seconds.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            {/* ImageResponse renders this image into the generated social card. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSource}
              alt=""
              width={66}
              height={66}
              style={{ objectFit: "contain" }}
            />
            <div
              style={{
                display: "flex",
                marginLeft: 16,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              Rock Identifier
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
