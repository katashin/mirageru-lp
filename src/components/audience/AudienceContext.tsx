"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

/** だれ向けのタブを見ているか */
export type Audience = "business" | "katariai";

export const AUDIENCE_TABS_ID = "audience-tabs";
const KATARIAI_HASH = "#katariai";
const BUSINESS_HASH = "#business";
// replaceState では hashchange が起きないので、自分で知らせる
const CHANGE_EVENT = "audiencechange";

type AudienceValue = {
  audience: Audience;
  select: (audience: Audience) => void;
};

// provider が無いページ（現場ノートなど）では、いつも会社向け
const AudienceCtx = createContext<AudienceValue>({ audience: "business", select: () => {} });

// タブの状態は住所の末尾が決める。
// 何もない・#katariai なら個人向け（Xのプロフィールから来る人に、まずカタリアイを見せる）。
// #business や #pain・#services など会社向けの欄を指すものは会社向け
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
export function audienceFromHash(hash: string): Audience {
  return hash === "" || hash === "#" || hash === KATARIAI_HASH ? "katariai" : "business";
}
const getSnapshot = (): Audience => audienceFromHash(window.location.hash);
// サーバーでつくる HTML は個人向け（住所の末尾はサーバーに届かないので、いちばん多い入口に合わせる）
const getServerSnapshot = (): Audience => "katariai";

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const audience = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const select = useCallback((next: Audience) => {
    const url = window.location.pathname + window.location.search + (next === "business" ? BUSINESS_HASH : "");
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return <AudienceCtx.Provider value={{ audience, select }}>{children}</AudienceCtx.Provider>;
}

export function useAudience(): AudienceValue {
  return useContext(AudienceCtx);
}
