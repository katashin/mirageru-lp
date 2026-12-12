import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/lib/ogCard";
import { loadGoogleFont } from "@/lib/ogFont";

// LP のトップ（lp.mirageru.com）を SNS に貼ったときの画像。
// 最初に開くタブ（カタリアイ）と同じ、生成り×紺×金・明朝の見出しにそろえる
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "カタリアイ｜一人で抱えるな。管理職・リーダーの本音の語り合い";

const C = { ivory: "#F7F5F0", ink: "#1E2A44", sub: "#5E6678", brass: "#9C7A3C", rule: "#E2DFD7" };

const LABEL_NAME = "カタリアイ";
const LABEL = "管理職・リーダーのための語り合い";
const HEAD = ["一人で、", "抱えるな。"];
const LEAD = "マネジメントの孤独と不安を、本音で語り合い、自信に変えていく場所";
const FOOT = "ミラゲル";
const CAREER = "ニトリ15年・最大120名をマネジメントした元店長";

export default async function Image() {
  const [mincho, sans] = await Promise.all([
    loadGoogleFont("Shippori Mincho B1", 800, `${LABEL_NAME}${HEAD.join("")}`),
    loadGoogleFont("Noto Sans JP", 700, `${LABEL}${LEAD}${FOOT}${CAREER}`),
  ]);
  const fonts = [
    ...(mincho ? [{ name: "Mincho", data: mincho, weight: 800 as const, style: "normal" as const }] : []),
    ...(sans ? [{ name: "Sans", data: sans, weight: 700 as const, style: "normal" as const }] : []),
  ];
  const serif = mincho ? "Mincho" : "serif";
  const gothic = sans ? "Sans" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 84px 56px",
          backgroundColor: C.ivory,
          borderTop: `12px solid ${C.brass}`,
          color: C.ink,
          fontFamily: gothic,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", fontFamily: serif, fontSize: 38, color: C.brass, letterSpacing: 6 }}>{LABEL_NAME}</div>
          <div style={{ display: "flex", width: 56, height: 2, backgroundColor: C.brass }} />
          <div style={{ display: "flex", fontSize: 28, color: C.sub }}>{LABEL}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: serif, fontSize: 128, lineHeight: 1.14, letterSpacing: 6 }}>
            {HEAD.map((line) => (
              <div key={line} style={{ display: "flex" }}>{line}</div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: C.ink }}>{LEAD}</div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `2px solid ${C.rule}`,
            paddingTop: 22,
            fontSize: 26,
            color: C.sub,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: C.ink, fontSize: 30 }}>
            <div style={{ display: "flex", width: 16, height: 16, borderRadius: 8, backgroundColor: C.brass }} />
            {FOOT}
          </div>
          <div style={{ display: "flex" }}>{CAREER}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
