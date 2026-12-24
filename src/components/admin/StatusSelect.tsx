"use client";

import { useOptimistic, useTransition } from "react";
import { setStatus } from "@/app/admin/actions";
import { STATUSES, isStatus, type Status } from "@/lib/crm/types";

/** Saves as soon as another status is picked. */
export function StatusSelect({ id, status, label }: { id: string; status: Status; label?: string }) {
  const [, start] = useTransition();
  const [shown, setShown] = useOptimistic(status);
  return (
    <select
      className={`ad-status ad-status-${shown}`}
      aria-label={label}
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
  );
}
