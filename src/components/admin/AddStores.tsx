"use client";

import Link from "next/link";
import { useActionState } from "react";
import { addStores } from "@/app/admin/actions";

export function AddStores() {
  const [result, action, pending] = useActionState(addStores, null);
  return (
    <form action={action} className="ad-card ad-add">
      <label className="ad-field">
        <span>Add stores</span>
        <textarea name="links" rows={2} required placeholder={"example-store.com\nanother-store.com"} spellCheck={false} />
        <small>One link per line, up to 20. The name, picture, email and social links are read from each site.</small>
      </label>
      <button className="ad-btn ad-primary" disabled={pending}>
        {pending ? "Reading sites…" : "Add"}
      </button>
      {result && !pending && (
        <div role="status" className="ad-result">
          {result.added.length > 0 && (
            <p className="ad-row">
              Added:
              {result.added.map((s) => (
                <Link key={s.id} href={`/admin/customers/${s.id}`}>
                  {s.name}
                </Link>
              ))}
            </p>
          )}
          {result.notes.map((n, i) => (
            <p key={i} className="ad-warn">
              {n}
            </p>
          ))}
        </div>
      )}
    </form>
  );
}
