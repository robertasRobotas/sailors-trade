"use client";

import Link from "next/link";
import { useState } from "react";
import { STATUSES, hostOf, type Customer, type Status } from "@/lib/crm/types";
import { StatusSelect } from "./StatusSelect";
import { StoreImage } from "./StoreImage";

export function CustomerList({ customers }: { customers: Customer[] }) {
  const [status, setStatus] = useState<Status | "all">("all");
  const [search, setSearch] = useState("");

  if (!customers.length) return <p className="ad-empty">No stores yet. Paste a store link above to add the first one.</p>;

  const q = search.trim().toLowerCase();
  const shown = customers.filter(
    (c) => (status === "all" || c.status === status) && (!q || [c.name, c.url, c.email, c.contactName, c.notes].join(" ").toLowerCase().includes(q)),
  );
  const count = (id: Status) => customers.filter((c) => c.status === id).length;

  return (
    <section aria-label="Stores">
      <div className="ad-filters">
        <div className="ad-chips">
          <button aria-pressed={status === "all"} onClick={() => setStatus("all")}>
            All {customers.length}
          </button>
          {STATUSES.map((s) => (
            <button key={s.id} aria-pressed={status === s.id} onClick={() => setStatus(s.id)}>
              {s.label} {count(s.id)}
            </button>
          ))}
        </div>
        <input type="search" aria-label="Search stores" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {shown.length === 0 && <p className="ad-empty">No stores match.</p>}
      <ul className="ad-grid">
        {shown.map((c) => (
          <li key={c.id} className="ad-store">
            <StoreImage src={c.image} name={c.name} />
            <div className="ad-store-body">
              <div className="ad-store-top">
                <h2>
                  <Link href={`/admin/customers/${c.id}`}>{c.name}</Link>
                </h2>
                <StatusSelect id={c.id} status={c.status} label={`Status of ${c.name}`} />
              </div>
              <a href={c.url} target="_blank" rel="noreferrer">
                {hostOf(c.url)}
              </a>
              {c.description && <p className="ad-desc">{c.description}</p>}
              {c.notes && <p className="ad-note">{c.notes}</p>}
              <Contacts customer={c} />
            </div>
            <Link href={`/admin/customers/${c.id}`} className="ad-btn">
              {c.sentAt ? "See message" : c.message ? "Continue message" : "Write message"}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contacts({ customer: c }: { customer: Customer }) {
  const other = [...(c.contactPage ? [{ href: c.contactPage, label: "Contact page" }] : []), ...c.links.map((href) => ({ href, label: hostOf(href).replace(/\.com$/, "") }))];
  return (
    <div className="ad-contacts">
      {c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : <span className="ad-muted">No email</span>}
      {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>}
      {other.length > 0 && (
        <div className="ad-links">
          {other.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
