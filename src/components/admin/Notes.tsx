"use client";

import { useState, useTransition } from "react";
import { saveNotes } from "@/app/admin/actions";

export function Notes({ id, saved }: { id: string; saved: string }) {
  const [notes, setNotes] = useState(saved);
  const [justSaved, setJustSaved] = useState(false);
  const [pending, start] = useTransition();
  const changed = notes.trim() !== saved;
  return (
    <section className="ad-card ad-stack">
      <h2 id="notes-title">Notes</h2>
      <textarea
        aria-labelledby="notes-title"
        rows={5}
        placeholder="Who you talked to, what they said, when to write again"
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
          setJustSaved(false);
        }}
      />
      <div className="ad-row">
        <button
          className="ad-btn ad-primary"
          disabled={pending || !changed}
          onClick={() =>
            start(async () => {
              await saveNotes(id, notes);
              setJustSaved(true);
            })
          }
        >
          Save notes
        </button>
        <span role="status" className="ad-muted">
          {pending ? "Saving…" : changed ? "Not saved yet." : justSaved ? "Notes saved." : ""}
        </span>
      </div>
    </section>
  );
}
