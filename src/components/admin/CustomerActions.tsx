"use client";

import { useOptimistic, useState, useTransition } from "react";
import { removeCustomer, rereadStore, setStatus } from "@/app/admin/actions";
import { STATUSES, isStatus, type Status } from "@/lib/crm/types";

export function CustomerActions({ id, status }: { id: string; status: Status }) {
  const [pending, start] = useTransition();
  const [shown, setShown] = useOptimistic(status);
  const [note, setNote] = useState("");
  return (
    <div className="ad-actions">
      <label className="ad-field">
        <span>Status</span>
        <select
          value={shown}
          onChange={(e) => {
            const next = e.target.value;
            if (!isStatus(next)) return;
            start(async () => {
              setShown(next);
              await setStatus(id, next);
            });
          }}
        >
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <button
        className="ad-btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Read the store's site again? What it finds replaces the details you have now. Contact name and notes stay.")) return;
          start(async () => setNote((await rereadStore(id)) ?? "Details updated."));
        }}
      >
        Read site again
      </button>
      <button
        className="ad-btn ad-danger"
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this store, its notes and its message?")) start(() => removeCustomer(id));
        }}
      >
        Delete
      </button>
      <span role="status" className="ad-muted">
        {pending ? "Working…" : note}
      </span>
    </div>
  );
}
