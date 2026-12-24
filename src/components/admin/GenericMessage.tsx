"use client";

import { useRef, useState, useTransition } from "react";
import { saveGeneric } from "@/app/admin/actions";
import { PLACEHOLDERS, fillMessage, messageProblems, type Customer, type Message } from "@/lib/crm/types";

type Store = Pick<Customer, "id" | "name" | "url" | "contactName">;
const EXAMPLE: Store = { id: "", name: "Example Store", url: "https://example.com", contactName: "" };

export function GenericMessage({ saved, stores, appUrl }: { saved: Message; stores: Store[]; appUrl: string }) {
  const [message, setMessage] = useState(saved);
  const [storeId, setStoreId] = useState(stores[0]?.id ?? "");
  const [justSaved, setJustSaved] = useState(false);
  const [pending, start] = useTransition();
  const body = useRef<HTMLTextAreaElement>(null);

  const changed = message.subject !== saved.subject || message.body !== saved.body;
  const preview = fillMessage(message, stores.find((s) => s.id === storeId) ?? EXAMPLE, appUrl);
  const edit = (patch: Partial<Message>) => {
    setMessage({ ...message, ...patch });
    setJustSaved(false);
  };
  const insert = (key: string) => {
    const el = body.current;
    if (!el) return;
    el.focus();
    el.setRangeText(`{{${key}}}`, el.selectionStart, el.selectionEnd, "end");
    edit({ body: el.value });
  };

  return (
    <div className="ad-columns ad-even">
      <section className="ad-card ad-stack">
        <h2>Write</h2>
        <label className="ad-field">
          <span>Subject</span>
          <input value={message.subject} onChange={(e) => edit({ subject: e.target.value })} />
        </label>
        <label className="ad-field">
          <span>Text</span>
          <textarea ref={body} rows={18} value={message.body} onChange={(e) => edit({ body: e.target.value })} />
        </label>
        <div className="ad-stack ad-tight">
          <span className="ad-muted">Insert a detail that is filled in for each store:</span>
          <div className="ad-chips">
            {PLACEHOLDERS.map((p) => (
              <button key={p.key} type="button" onClick={() => insert(p.key)}>
                {p.hint}
              </button>
            ))}
          </div>
        </div>
        <div className="ad-row">
          <button
            className="ad-btn ad-primary"
            disabled={pending || !changed}
            onClick={() =>
              start(async () => {
                await saveGeneric(message);
                setJustSaved(true);
              })
            }
          >
            Save message
          </button>
          <span role="status" className="ad-muted">
            {pending ? "Saving…" : justSaved ? "Saved." : changed ? "Not saved yet." : ""}
          </span>
        </div>
      </section>
      <section className="ad-card ad-stack">
        <h2>Preview</h2>
        {stores.length > 0 && (
          <label className="ad-field">
            <span>Store</span>
            <select value={storeId} onChange={(e) => setStoreId(e.target.value)}>
              {stores.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="ad-preview">
          <strong>{preview.subject}</strong>
          <p>{preview.body}</p>
        </div>
        {messageProblems(preview).map((p) => (
          <p key={p} className="ad-warn">
            {p}
          </p>
        ))}
      </section>
    </div>
  );
}
