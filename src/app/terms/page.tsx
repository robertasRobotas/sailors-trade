import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Operator, SupportEmail } from "@/components/legal/LegalPage";
import { SITE_NAME } from "@/lib/site";

const TITLE = "Terms and conditions";
const DESCRIPTION = `The terms for installing and using the ${SITE_NAME} app for Shopify.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/terms", title: TITLE, description: DESCRIPTION },
};

// Based on the terms inside the app (app/routes/terms.tsx there). Keep the two in step.
export default function TermsPage() {
  return (
    <LegalPage title={TITLE} updated="December 23, 2026">
      <p>
        These terms apply when you install or use the {SITE_NAME} app for Shopify. <Operator />
        By installing the app you agree to them. If you don’t agree, please don’t use the app.
      </p>

      <h2>What the app does</h2>
      <p>{SITE_NAME} lets you set spend tiers with percentage discounts. It shows shoppers their progress in a widget, and Shopify applies the discount at checkout.</p>
      <p>We may change, add or remove features and widget designs, or stop offering the app.</p>

      <h2>Your store and account</h2>
      <p>You use the app through your Shopify account. You must be allowed to act for the store, and you are responsible for who has access to it. Shopify’s own terms apply too.</p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Check your tiers before you save them. You decide the amounts and percentages, and discounts apply to real orders.</li>
        <li>Test the widget and the checkout after setup, and again when you change your theme, discounts or other apps.</li>
        <li>Follow the laws that apply to your store, including those on prices, promotions, taxes, consumers and privacy.</li>
        <li>Don’t misuse the app, try to break its security, or copy or resell it.</li>
      </ul>

      <h2>Discounts and other apps</h2>
      <p>The app may not combine with other discounts, apps or Shopify features in the way you expect. We don’t promise that a discount will apply correctly in every case, and we are not responsible for revenue lost because of how discounts interact.</p>

      <h2>Price and payment</h2>
      <p>If a plan or widget costs money, you will see the price and approve it in Shopify first. Shopify handles all charges, and we never receive or store your payment details.</p>

      <h2>Ownership</h2>
      <p>The app, its code and its widget designs belong to us or our licensors. You may use them in your store while the app is installed. Your store’s content and data stay yours.</p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy">privacy policy</Link> explains what data we handle and why.
      </p>

      <h2>Ending your use</h2>
      <p>You can stop at any time by uninstalling the app. We may suspend or end access if the app is misused or these terms or Shopify’s policies are broken.</p>

      <h2>No warranty</h2>
      <p>The app is provided “as is” and “as available”. As far as the law allows, we give no warranties, including that it will always be available, free of errors, or raise your sales.</p>

      <h2>Limits on our liability</h2>
      <p>As far as the law allows, we are not liable for indirect or consequential losses, or for lost profit, revenue, data or goodwill, that come from using the app or being unable to use it. We are also not liable for failures caused by events outside our reasonable control.</p>
      <p>Nothing in these terms limits liability that can’t be limited by law.</p>

      <h2>Claims from others</h2>
      <p>If someone makes a claim against us because of how your store used the app, or because you broke these terms or the law, you agree to cover the resulting losses and reasonable costs.</p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of the Republic of Lithuania.</p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version. If you keep using the app after a change, the new terms apply.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Write to <SupportEmail />.
      </p>
    </LegalPage>
  );
}
