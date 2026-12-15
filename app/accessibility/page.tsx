import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY, pageMetadata, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility Statement",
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
        <h1 className="text-4xl font-bold text-gray-900 mt-3 mb-3">Accessibility Statement</h1>
        <p className="text-gray-600 text-sm">Last updated: {LAST_UPDATED}</p>

        <div className="space-y-7 text-gray-700 leading-relaxed mt-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Our goal</h2>
            <p>
              {COMPANY} wants MakeQR Pro to be usable by as many people as possible. We aim to meet the Web Content
              Accessibility Guidelines (WCAG) 2.2 at level AA. We are a small team and have not had an outside audit,
              so we cannot say the site fully conforms yet.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">What we have done</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Form fields, the color swatches, the custom color pickers and the size slider have accessible names.</li>
              <li>Footer text and in-text links meet the 4.5:1 contrast target and links are underlined.</li>
              <li>The generated QR image has a text description.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Known limits</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>A QR code is a visual image. The text description says what it encodes, but a person who cannot see it cannot scan it. Download the PNG or SVG and place it where a sighted helper or device can scan it, or share the original link or text directly.</li>
              <li>We have tested mostly with automated tools and keyboard checks, not with a full range of screen readers and devices.</li>
              <li>The checkout and billing screens are run by Stripe. Their accessibility is Stripe&apos;s responsibility.</li>
              <li>Color choices are yours. A low-contrast QR color pair may not scan, and we do not block it.</li>
              <li>Ads on free pages come from Google and are outside our control.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Tell us about a problem</h2>
            <p>
              If something on the site does not work for you, email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-indigo-700 underline">{SUPPORT_EMAIL}</a> with the page
              and what went wrong. We will reply and try to fix it or offer another way to get what you need.
            </p>
          </section>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
