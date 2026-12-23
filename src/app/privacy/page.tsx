import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Operator, SupportEmail } from "@/components/legal/LegalPage";
import { SITE_NAME } from "@/lib/site";

const TITLE = "Privacy policy";
const DESCRIPTION = `What data ${SITE_NAME} collects from Shopify stores, why, who it is shared with and when it is deleted.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/privacy", title: TITLE, description: DESCRIPTION },
};

// Written from what the app's code stores and loads. Update it when that changes.
export default function PrivacyPage() {
  return (
    <LegalPage title={TITLE} updated="December 23, 2026">
      <p>
        This policy covers the {SITE_NAME} app for Shopify and this website. <Operator />
        “We” means {SITE_NAME}, and “you” means the merchant who installs the app or a visitor to this site.
      </p>

      <h2>In short</h2>
      <ul>
        <li>We don’t store the names, emails, addresses or payment details of your shoppers.</li>
        <li>We store your store’s settings, order totals and how the app is used.</li>
        <li>We don’t sell data.</li>
        <li>When you uninstall, your store’s data is deleted from our database after Shopify tells us to, which is normally 48 hours later.</li>
      </ul>

      <h2>What we store about your store</h2>
      <ul>
        <li>
          <b>Store and access:</b> your .myshopify.com address, plan, install date, and the access token Shopify gives us so the app can work.
        </li>
        <li>
          <b>Settings:</b> your discount tiers, the widget you picked and whether discounts are on.
        </li>
        <li>
          <b>Orders:</b> for each order, its Shopify ID, date, currency, subtotal, total discount and whether our discount was used. This starts with up to 60 days of orders from before we first read them. We don’t request who placed the order or what they bought.
        </li>
        <li>
          <b>App use:</b> which app pages are opened, for how long, and a count of actions such as saving tiers.
        </li>
        <li>
          <b>Errors:</b> what went wrong, on which page and in which store.
        </li>
        <li>
          <b>Support:</b> what you send us by email or chat.
        </li>
      </ul>

      <h2>What happens in your storefront</h2>
      <p>The widget reads the cart total in the shopper’s browser to show their progress. It doesn’t send the cart to us.</p>
      <p>
        It saves one item in the browser’s local storage, to remember whether the shopper closed the widget. It sets no cookies. Many widgets load their fonts from Google Fonts, so Google receives the shopper’s IP address and browser details.
      </p>
      <p>Please mention this in your store’s own privacy policy where your local law requires it.</p>

      <h2>Why we use this data</h2>
      <ul>
        <li>To run the app and give you support. The legal basis is our contract with you.</li>
        <li>To fix errors, keep the app secure, and see how it is used and how it affects order values. The legal basis is our legitimate interest in running and improving the app.</li>
        <li>To meet legal duties, where a law requires it.</li>
      </ul>

      <h2>Who else handles it</h2>
      <ul>
        <li>
          <b>Shopify</b> provides the platform, and handles any payments for the app.
        </li>
        <li>
          <b>Vercel</b> hosts the app.
        </li>
        <li>
          <b>MongoDB</b> is the database we use.
        </li>
        <li>
          <b>Crisp</b> runs the support chat inside the app. It loads when you open the app, may use cookies, and receives your IP address, browser details and messages.
        </li>
        <li>
          <b>Google Fonts</b> delivers fonts, as described above.
        </li>
      </ul>
      <p>We may also share data if the law requires it. Some of these companies may handle data outside your country, including outside the European Economic Area.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep your store’s data while the app is installed. When you uninstall, the app loses access to your store. Shopify normally asks us to delete your data 48 hours later, and we then delete your settings, order totals, app use and error records from our database.
      </p>
      <p>Support messages, and short-lived technical logs at our hosting provider, are kept separately. You can ask us to delete your support messages at any time.</p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you can ask to see, correct, delete or receive a copy of your personal data, and object to or limit how we use it. Write to <SupportEmail />. You can also complain to your local data protection authority.
      </p>
      <p>If you are a shopper, please contact the store you bought from first. We hold no data that tells us who you are.</p>

      <h2>This website</h2>
      <p>This site has no analytics, no advertising and sets no cookies. It loads some fonts from Google Fonts, so Google receives your IP address and browser details. Our hosting provider may keep short-lived technical logs.</p>

      <h2>Security</h2>
      <p>Data is sent over encrypted connections, and the app only accepts requests that Shopify has verified. No system is perfectly secure, so we can’t promise absolute security.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Write to <SupportEmail />. See also our <Link href="/terms">terms and conditions</Link>.
      </p>
    </LegalPage>
  );
}
