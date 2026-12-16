import type { Metadata } from "next";
import Link from "next/link";
import { MonogramMark } from "@/components/ui/monogram-mark";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Moamen Kazamel",
  description: "This page doesn't exist.",
  robots: { index: false, follow: true },
};

/** 404 for any unmatched URL, in both languages (it can't know which). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`h-full antialiased ${fontVariables}`}>
      <body className="min-h-full">
        <main className="bg-charcoal text-cream">
          <div className="shell flex min-h-svh flex-col justify-center py-20">
          <MonogramMark className="h-12 w-10 text-cream" />
          <p className="timecode mt-10 text-[0.8rem] text-cream/55">404</p>
          <h1 className="font-display mt-3 text-[clamp(2.6rem,7vw,5.5rem)] uppercase leading-[0.95]">This cut doesn&apos;t exist.</h1>
          <p className="mt-6 text-cream/72">The link may be old or mistyped.</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <li><Link href="/" className="text-link">Home</Link></li>
            <li><Link href="/services" className="text-link">Services</Link></li>
            <li><Link href="/hire" className="text-link">Hire me</Link></li>
          </ul>
          <div lang="ar" dir="rtl" className="mt-14 border-t border-cream/15 pt-8">
            <p className="text-[1.15rem]">الصفحة غير موجودة.</p>
            <p className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/ar" className="text-link">الرئيسية</Link>
              <Link href="/ar/services" className="text-link">الخدمات</Link>
            </p>
          </div>
          </div>
        </main>
      </body>
    </html>
  );
}
