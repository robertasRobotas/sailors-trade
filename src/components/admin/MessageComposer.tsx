"use client";

import { useState, useTransition } from "react";
import { markSent, saveCustomerMessage } from "@/app/admin/actions";
import { messageProblems, type Message } from "@/lib/crm/types";

type Props = {
  id: string;
  email: string;
  contactPage: string;
  saved: Message | null;
  /** The generic message with this store's details filled in. */
  generic: Message;
  sentAt: string | null;
};

export function MessageComposer({ id, email, contactPage, saved, generic, sentAt }: Props) {
  const [draft, setDraft] = useState<Message | null>(null);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();

  const stored = saved ?? generic;
  const message = draft ?? stored;
  const changed = message.subject !== stored.subject || message.body !== stored.body;
  const problems = messageProblems(message);

  const edit = (patch: Partial<Message>) => {
    setDraft({ ...message, ...patch });
    setNote("");
  };
  const copy = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNote(`${what} copied.`);
    } catch {
      setNote("Copying was blocked by the browser. Select the text and copy it by hand.");
    }
  };
  const run = (work: () => Promise<void>, done: string) =>
    start(async () => {
      await work();
      setNote(done);
    });

  const mailto = `mailto:${email}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.body.replace(/\r?\n/g, "\r\n"))}`;

  return (
    <section className="ad-card ad-stack">
      <div className="ad-row ad-between">
        <h2>Message</h2>
        <span className="ad-muted">
          {sentAt ? `Sent ${new Date(sentAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}` : saved ? "Edited for this store" : "From the generic message"}
        </span>
      </div>
      <label className="ad-field">
        <span>Subject</span>
        <input value={message.subject} onChange={(e) => edit({ subject: e.target.value })} />
      </label>
      <label className="ad-field">
        <span>Text</span>
        <textarea rows={18} value={message.body} onChange={(e) => edit({ body: e.target.value })} />
      </label>
      {problems.map((p) => (
        <p key={p} className="ad-warn">
          {p}
        </p>
      ))}
      <div className="ad-row">
        <button className="ad-btn ad-primary" disabled={pending || !changed} onClick={() => run(() => saveCustomerMessage(id, message), "Saved.")}>
          Save message
        </button>
        {email && (
          <a className="ad-btn" href={mailto}>
            Open in email
          </a>
        )}
        <button className="ad-btn" onClick={() => copy(message.body, "Text")}>
          Copy text
        </button>
        <button className="ad-btn" onClick={() => copy(message.subject, "Subject")}>
          Copy subject
        </button>
        <button className="ad-btn" disabled={pending} onClick={() => run(() => markSent(id, message), "Marked as sent.")}>
          {sentAt ? "Mark as sent again" : "Mark as sent"}
        </button>
        {(saved || changed) && (
          <button
            className="ad-btn"
            disabled={pending}
            onClick={() => {
              if (!confirm("Replace this text with the generic message?")) return;
              run(async () => {
                await saveCustomerMessage(id, null);
                setDraft(null);
              }, "Back to the generic message.");
            }}
          >
            Use generic message
          </button>
        )}
      </div>
      <p role="status" className="ad-muted">
        {pending ? "Saving…" : note || (changed ? "Not saved yet." : "")}
      </p>
      {!email && (
        <p className="ad-muted">
          No email for this store.{" "}
          {contactPage ? (
            <>
              Copy the text into its{" "}
              <a href={contactPage} target="_blank" rel="noreferrer">
                contact page
              </a>
              .
            </>
          ) : (
            "Add one under Details, or use one of its social links."
          )}
        </p>
      )}
    </section>
  );
}
