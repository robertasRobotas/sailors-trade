import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

const COOKIE = "dw_admin";
const MAX_AGE = 60 * 60 * 24 * 30;

const hash = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));
/** The cookie holds a value derived from the key, never the key. Changing API_KEY signs everyone out. */
const token = (key: string) => createHmac("sha256", key).update("dw-admin-session").digest("hex");

export async function isAdmin(): Promise<boolean> {
  const cookie = (await cookies()).get(COOKIE)?.value;
  const key = process.env.API_KEY;
  return Boolean(key && cookie && same(cookie, token(key)));
}

/** Call first in every admin page and server action. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
  // Customer data is read on a real visit only, never while a link is prefetched.
  await connection();
}

/** Returns an error to show, or null when signed in. */
export async function signIn(input: string): Promise<string | null> {
  const key = process.env.API_KEY;
  if (!key) return "API_KEY is not set on the server, so nobody can sign in yet.";
  // Slows down guessing.
  await new Promise((r) => setTimeout(r, 600));
  if (!same(input, key)) return "That key is not right.";
  (await cookies()).set(COOKIE, token(key), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: MAX_AGE,
  });
  return null;
}

export async function signOut(): Promise<void> {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
