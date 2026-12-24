import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="ad-login">
      <div className="ad-card">
        <h1>{SITE_NAME} admin</h1>
        <LoginForm />
      </div>
    </main>
  );
}
