import type { CSSProperties } from "react";

const cache = new Map<string, CSSProperties>();

/**
 * Turns an inline CSS string ("left: 4px; font-size: 9px") into a React style object.
 * The widget math builds many style strings, so results are memoised by string.
 */
export function css(str: string | undefined | null): CSSProperties {
  if (!str) return {};
  const hit = cache.get(str);
  if (hit) return hit;
  const out: Record<string, string> = {};
  // Split on semicolons that are not inside parentheses (e.g. url(data;...) or rgba()).
  let depth = 0;
  let start = 0;
  const parts: string[] = [];
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === ";" && depth === 0) {
      parts.push(str.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(str.slice(start));
  for (const part of parts) {
    const idx = part.indexOf(":");
    if (idx < 0) continue;
    const rawKey = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (!rawKey || value === "") continue;
    const key = rawKey.startsWith("--")
      ? rawKey
      : rawKey
          .replace(/^-webkit-/, "Webkit-")
          .replace(/^-moz-/, "Moz-")
          .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = value;
  }
  if (cache.size > 20000) cache.clear();
  cache.set(str, out as CSSProperties);
  return out as CSSProperties;
}
