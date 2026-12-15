import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY, pageMetadata, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility",
  description: "How MakeQR Pro aims to meet WCAG 2.2 AA, what we have checked, known limits, and how to reach us.",
  path: "/accessibility",
});

const LAST_UPDATED = "December 14, 2026";

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/" className="text-indigo-700 underline text-sm font-medium">
          ← Back to MakeQR Pro
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-3">Accessibility</h1>
        <p className="text-gray-600 text-sm">Effective date: {LAST_UPDATED}. Last reviewed: {LAST_UPDATED}.</p>

        <div className="space-y-7 text-gray-700 leading-relaxed mt-8">
          <p>
            {COMPANY} wants everyone to be able to use this site, including people who use screen readers,
            keyboard-only navigation, zoom or voice control.
          </p>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Our goal</h2>
            <p>
              We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA, published by the World Wide
              Web Consortium (W3C). This is a goal, not a claim that the site fully meets it.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">What we&apos;ve checked</h2>
            <p>
              We test this site with automated tools (axe-core and Lighthouse) and fix what they find. Automated tools
              catch only some problems, so we also check pages by hand with a keyboard as we can.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Known limits</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>We have added labels for screen readers to the color swatch buttons, the color pickers, the size slider and the homepage inputs, darkened the footer text, and underlined links inside text. We have not re-run a full audit since, so other problems may remain, including a skip-to-content link we have not added yet and the contrast of the small &quot;PRO&quot; labels.</li>
              <li>A QR code is a visual image. The text description says what it encodes, but a person who cannot see it cannot scan it. Download the PNG or SVG for a helper or device to scan, or share the original link or text directly.</li>
              <li>Checkout and billing screens are run by Stripe, and their accessibility is Stripe&apos;s responsibility.</li>
              <li>Ads on free pages come from Google and are outside our control.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Tell us about a problem</h2>
            <p>
              If anything on this site is hard to use, email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-indigo-700 underline">{SUPPORT_EMAIL}</a> or write to
              {" "}{COMPANY}, PO Box 172, Wheelersburg, OH 45694. Tell us the page address and what happened. We aim to
              reply within 5 business days. If you can&apos;t use a feature, we&apos;ll work with you to find another way,
              for example by email, while we work on a fix.
            </p>
          </section>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
