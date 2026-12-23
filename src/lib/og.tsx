import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
const heat = "linear-gradient(90deg, #4A8CFF 0%, #9660F0 35%, #F0508A 65%, #F05032 85%, #E22E22 100%)";

/** Branded 1200×630 social card: eyebrow, headline, tier ladder. */
export async function ogCard({ eyebrow, title }: { eyebrow: string; title: string }) {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "src/app/icon.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#1B1530", color: "#FFF8EE" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={52} height={52} />
          <div style={{ fontSize: 34, fontWeight: 800 }}>Discount Widgets</div>
          <div style={{ marginLeft: "auto", fontSize: 24, color: "#CFC6E6" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ height: 18, borderRadius: 9, background: heat, display: "flex" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#CFC6E6" }}>
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} style={{ display: "flex" }}>{`${i}%`}</div>
            ))}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
