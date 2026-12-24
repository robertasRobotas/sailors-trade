"use client";

import { useState, useTransition } from "react";
import { saveDetails } from "@/app/admin/actions";
import type { Customer } from "@/lib/crm/types";

export function DetailsForm({ customer: c }: { customer: Customer }) {
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);
  // New values from "Read site again" need fresh inputs.
  const version = JSON.stringify([c.name, c.email, c.phone, c.contactPage, c.links, c.description, c.image]);
  return (
    <form
      key={version}
      className="ad-card ad-stack"
      onChange={() => setSaved(false)}
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        start(async () => {
          await saveDetails(c.id, form);
          setSaved(true);
        });
      }}
    >
      <h2>Details</h2>
      <label className="ad-field">
        <span>Store name</span>
        <input name="name" defaultValue={c.name} />
      </label>
      <label className="ad-field">
        <span>Contact name</span>
        <input name="contactName" defaultValue={c.contactName} />
      </label>
      <label className="ad-field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={c.email} />
      </label>
      <label className="ad-field">
        <span>Phone</span>
        <input name="phone" defaultValue={c.phone} />
      </label>
      <label className="ad-field">
        <span>Contact page</span>
        <input name="contactPage" defaultValue={c.contactPage} />
      </label>
      <label className="ad-field">
        <span>Other links</span>
        <textarea name="links" rows={3} defaultValue={c.links.join("\n")} spellCheck={false} />
        <small>Instagram, Facebook and so on. One per line.</small>
      </label>
      <label className="ad-field">
        <span>Notes</span>
        <textarea name="notes" rows={4} defaultValue={c.notes} />
      </label>
      <label className="ad-field">
        <span>About the store</span>
        <textarea name="description" rows={3} defaultValue={c.description} />
      </label>
      <label className="ad-field">
        <span>Picture link</span>
        <input name="image" defaultValue={c.image} />
      </label>
      <div className="ad-row">
        <button className="ad-btn" disabled={pending}>
          {pending ? "Saving…" : "Save details"}
        </button>
        <span role="status" className="ad-muted">
          {saved && !pending ? "Saved." : ""}
        </span>
      </div>
    </form>
  );
}
