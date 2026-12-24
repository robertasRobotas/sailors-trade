"use client";

export default function PanelError() {
  return (
    <div className="ad-head">
      <h1>This page could not load</h1>
      <p>The database may be unreachable. Check MONGODB_URI, then try again.</p>
      <button className="ad-btn" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  );
}
