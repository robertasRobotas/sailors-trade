"use client";

import { useState } from "react";

/** The store's own picture, or its first letter when there is none or it fails to load. */
export function StoreImage({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState("");
  return (
    <div className="ad-image">
      {src && failed !== src ? (
        // eslint-disable-next-line @next/next/no-img-element -- pictures come from any store's domain
        <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(src)} />
      ) : (
        <span aria-hidden>{name.slice(0, 1).toUpperCase()}</span>
      )}
    </div>
  );
}
