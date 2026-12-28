"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { SITE_NAME } from "@/lib/site";

const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const PeopleIcon = () => (
  <svg {...icon}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.6c2.1.8 3.5 2.7 3.5 5.4" />
  </svg>
);
const MailIcon = () => (
  <svg {...icon}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

const WidgetIcon = () => (
  <svg {...icon}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M7 13v3M11 13v3" />
  </svg>
);

/** Lets the menu highlight a page as soon as it is clicked, before it has loaded. */
const Pending = () => (useLinkStatus().pending ? <i data-pending hidden /> : null);

export function Sidebar({ waiting }: { waiting: number }) {
  const path = usePathname();
  const onMessage = path.startsWith("/admin/message");
  const onWidgets = path.startsWith("/admin/widgets");
  return (
    <aside className="ad-side">
      <div className="ad-brand">
        {SITE_NAME} <span>Admin</span>
      </div>
      <nav aria-label="Admin">
        <h2>CRM</h2>
        <Link href="/admin" aria-current={onMessage || onWidgets ? undefined : "page"}>
          <Pending />
          <PeopleIcon />
          Customers
          {waiting > 0 && (
            <span className="ad-count" title="Not contacted yet">
              {waiting}
            </span>
          )}
        </Link>
        <Link href="/admin/message" aria-current={onMessage ? "page" : undefined}>
          <Pending />
          <MailIcon />
          Generic message
        </Link>
        <Link href="/admin/widgets" aria-current={onWidgets ? "page" : undefined}>
          <Pending />
          <WidgetIcon />
          Widgets
        </Link>
      </nav>
      <div className="ad-side-foot">
        <a href="/" target="_blank">
          View site
        </a>
        <form action={logout}>
          <button>Sign out</button>
        </form>
      </div>
    </aside>
  );
}
