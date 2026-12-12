"use client";

import { useEffect, type ReactNode } from "react";
import { AUDIENCE_TABS_ID, useAudience, type Audience } from "@/components/audience/AudienceContext";

const TABS: { id: Audience; label: string; service: string; accent: string; bg: string }[] = [
  // Xのプロフィールから来る個人がまず見るよう、カタリアイを左（最初に開くタブ）に置く。生成りの地に金の文字
  { id: "katariai", label: "管理職・個人の方", service: "カタリアイ", accent: "#9C7A3C", bg: "#F7F5F0" },
  { id: "business", label: "店舗・会社の方", service: "仕組みづくり", accent: "#169db2", bg: "#FFFFFF" },
];

/**
 * ページの一番上で、会社向けと個人向け（カタリアイ）を切り替えるタブ。
 * 2つの中身はどちらも HTML に出し、見えない方は hidden で隠すだけ（検索エンジンが会社向けの文章を読めるように）
 */
export function AudienceTabs({ business, katariai }: { business: ReactNode; katariai: ReactNode }) {
  const { audience, select } = useAudience();
  const panels: Record<Audience, ReactNode> = { business, katariai };

  // #pain など会社向けの欄を指す住所で来たときは、会社向けのタブが開いてから、その欄まで動く。
  // 最初は会社向けの中身が隠れていて、欄もあとから読み込まれるので、欄ができるまで少し待つ（最大3秒）。
  // 固定のヘッダーとタブに欄の頭が隠れないよう、その高さの分だけ上で止める
  useEffect(() => {
    if (audience !== "business") return;
    const hash = window.location.hash;
    if (!hash || hash === "#business") return;
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(id);
      if (!target && ++tries < 30) return;
      window.clearInterval(timer);
      if (!target) return;
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const tabs = document.getElementById(AUDIENCE_TABS_ID)?.getBoundingClientRect().height ?? 0;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header - tabs });
    }, 100);
    return () => window.clearInterval(timer);
  }, [audience]);

  return (
    <>
      {/* 固定ヘッダーの高さの分のすきま */}
      <div aria-hidden className="h-14 md:h-[68px]" />
      {/* /#katariai で来たとき、ブラウザがタブの位置まで動くための目印 */}
      <div id="katariai" aria-hidden className="scroll-mt-14 md:scroll-mt-[68px]" />
      <div
        id={AUDIENCE_TABS_ID}
        className="sticky top-14 z-40 scroll-mt-14 border-b border-[#E2E8F0] bg-white md:top-[68px] md:scroll-mt-[68px]"
      >
        <div role="tablist" aria-label="サービスの切り替え" className="mx-auto flex max-w-5xl">
          {TABS.map((t) => {
            const on = audience === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls={`panel-${t.id}`}
                onClick={() => select(t.id)}
                className="flex-1 border-b-[3px] px-2 pb-2 pt-2.5 text-center transition-colors md:pb-3 md:pt-3.5"
                style={{ backgroundColor: t.bg, borderBottomColor: on ? t.accent : "transparent" }}
              >
                <span className={`block text-[15px] font-bold leading-tight md:text-lg ${on ? "text-[#0F172A]" : "text-[#64748B]"}`}>
                  {t.label}
                </span>
                <span className="mt-0.5 block text-xs font-bold md:text-sm" style={{ color: t.accent }}>
                  {t.service}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {TABS.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={audience !== t.id}
        >
          {panels[t.id]}
        </div>
      ))}
    </>
  );
}
