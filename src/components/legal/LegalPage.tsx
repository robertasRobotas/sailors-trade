import Link from "next/link";
import type { ReactNode } from "react";
import { HomeFooter } from "@/components/home/HomeFooter";
import { siteFont } from "@/lib/font";
import { LEGAL_ADDRESS, LEGAL_NAME, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import "@/app/home.css";

/** Shared frame of the privacy policy and the terms. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className={`dl ${siteFont.className}`}>
      <header className="dl-blue">
        <div className="dl-wrap">
          <nav aria-label="Main" className="dl-nav">
            <Link href="/" className="dl-brand">
              {SITE_NAME}
            </Link>
            <div>
              <Link href="/#widgets">Widgets</Link>
              <Link href="/#setup">Setup</Link>
              <Link href="/#questions">Questions</Link>
            </div>
          </nav>
        </div>
      </header>
      <main className="dl-wrap">
        <article className="dl-legal">
          <h1>{title}</h1>
          <p>Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}

export function SupportEmail() {
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}

/** Who runs the app, once LEGAL_NAME is filled in. */
export function Operator() {
  return LEGAL_NAME ? (
    <>
      {SITE_NAME} is run by {LEGAL_NAME}
      {LEGAL_ADDRESS && `, ${LEGAL_ADDRESS}`}.{" "}
    </>
  ) : null;
}
