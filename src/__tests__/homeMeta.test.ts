/**
 * @jest-environment node
 */
import { HOME_META } from "@/lib/katariai";
import { googleFontCssUrl } from "@/lib/ogFont";

describe("LPのトップの題名とカード（カタリアイが主役）", () => {
  it("題名・説明・カードの文に、カタリアイを入れる", () => {
    expect(HOME_META.title).toMatch(/^カタリアイ｜/);
    expect(HOME_META.description).toContain("一人で抱えるな");
    expect(HOME_META.ogTitle).toContain("カタリアイ");
    expect(HOME_META.ogDescription).toContain("一人で抱えるな");
  });

  it("会社向けのお客さまにも分かるよう、説明に店舗の仕組みづくりも残す", () => {
    expect(HOME_META.description).toMatch(/店舗/);
  });

  it("経歴は決めた書き方だけ（ニトリ15年・最大120名）", () => {
    expect(HOME_META.description).toContain("ニトリ15年");
    expect(HOME_META.description).toContain("最大120名");
  });

  it("検索結果で切れにくい長さ（題名40字以内・説明120字以内）", () => {
    expect(HOME_META.title.length).toBeLessThanOrEqual(40);
    expect(HOME_META.description.length).toBeLessThanOrEqual(120);
  });
});

describe("SNS 用の画像のフォント", () => {
  it("フォントの名前・太さ・使う文字から Google Fonts の住所をつくる", () => {
    const u = new URL(googleFontCssUrl("Shippori Mincho B1", 800, "一人で"));
    expect(u.searchParams.get("family")).toBe("Shippori Mincho B1:wght@800");
    expect(u.searchParams.get("text")).toBe("一人で");
  });
});
