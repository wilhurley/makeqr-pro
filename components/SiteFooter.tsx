import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-gray-100 dark:border-gray-800 py-8 px-4 text-center text-xs text-gray-600 dark:text-gray-400">
      <p>© 2026 Ridgeline Apps LLC · Wheelersburg, Ohio</p>
      <p className="mt-2">
        Also from us:{" "}
        <a href="https://snap.vin/" className="text-indigo-700 dark:text-indigo-400 underline">
          Snap.VIN
        </a>{" "}
        (free VIN decoder)
        {" · "}
        <Link href="/about" className="text-indigo-700 dark:text-indigo-400 underline">
          About
        </Link>
        {" · "}
        <Link href="/best-practices" className="text-indigo-700 dark:text-indigo-400 underline">
          Best practices
        </Link>
        {" · "}
        <Link href="/privacy" className="text-indigo-700 dark:text-indigo-400 underline">
          Privacy
        </Link>
        {" · "}
        <Link href="/accessibility" className="text-indigo-700 dark:text-indigo-400 underline">
          Accessibility
        </Link>
        {" · "}
        <Link href="/pricing" className="text-indigo-700 dark:text-indigo-400 underline">
          Pricing
        </Link>
        {" · "}
        <Link href="/terms" className="text-indigo-700 dark:text-indigo-400 underline">
          Terms
        </Link>
        {" · "}
        <Link href="/refund" className="text-indigo-700 dark:text-indigo-400 underline">
          Refunds
        </Link>
        {" · "}
        <Link href="/contact" className="text-indigo-700 dark:text-indigo-400 underline">
          Contact
        </Link>
      </p>
      <p className="mt-2">QR Code is a registered trademark of DENSO WAVE INCORPORATED.</p>
    </footer>
  );
}
