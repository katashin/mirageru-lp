/** Google Fonts の CSS から、Satori が読める形式（truetype / opentype）のフォントの URL だけを取る */
export function pickFontUrl(css: string): string | null {
  const m = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"](truetype|opentype)['"]\)/);
  return m ? m[1] : null;
}

/** Google Fonts の CSS の住所（使う文字だけに絞る） */
export function googleFontCssUrl(family: string, weight: number, text: string): string {
  const q = new URLSearchParams({ family: `${family}:wght@${weight}`, text });
  return `https://fonts.googleapis.com/css2?${q.toString()}`;
}

/** 画像に出す文字だけを含む Google Fonts のフォントを取る。8秒で取れなければ諦める */
export async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(googleFontCssUrl(family, weight, text), { signal: AbortSignal.timeout(8000) })).text();
    const url = pickFontUrl(css);
    if (!url) return null;
    return await (await fetch(url, { signal: AbortSignal.timeout(8000) })).arrayBuffer();
  } catch {
    return null;
  }
}

/** 画像に出す文字だけを含む Noto Sans JP（太字）を取る */
export function loadOgFont(text: string): Promise<ArrayBuffer | null> {
  return loadGoogleFont("Noto Sans JP", 900, text);
}
