import Script from "next/script";
import { LeadSource } from "@/components/site/lead-source";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { fontVariables } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";

/** <html> shell shared by the English and Arabic root layouts and the 404. */
export function RootDocument({ locale, className = "", children }: { locale: Locale; className?: string; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`h-full antialiased ${fontVariables} ${className}`}>
      <body className="min-h-full flex flex-col">
        {children}
        <LeadSource />
        {/* GA4 — afterInteractive so it doesn't block first paint/LCP */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            window.gtag = gtag;
          `}
        </Script>
      </body>
    </html>
  );
}
