"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="ad-stack">
      <label className="ad-field">
        <span>API key</span>
        <input name="key" type="password" autoComplete="current-password" required autoFocus />
      </label>
      {error && (
        <p role="alert" className="ad-warn">
          {error}
        </p>
      )}
      <button className="ad-btn ad-primary" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
