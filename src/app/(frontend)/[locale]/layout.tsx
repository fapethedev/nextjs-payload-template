import React from "react";

import { notFound } from "next/navigation";
import {setRequestLocale} from "next-intl/server";
import { hasLocale, NextIntlClientProvider} from "next-intl";
import { Toaster } from "sonner"
import NextTopLoader from "nextjs-toploader"
import ReactLenis from "lenis/react"
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { routing } from "@/i18n/routing";
import { orbitron, outfit, oxaniumHeading } from "@/app/(frontend)/[locale]/font"
import CookieConsentBanner from "@/components/seo/cookie-consent-banner"
import { IS_GTM_ENABLED } from "@/lib/tracking/config.tracking"
import { GoogleTagManager } from "@/components/seo/google/google-tag-manager"
import { WebVitals } from "@/components/web-vitals"
import { UseNetworkStatus } from "@/hooks/use-network-status"

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode,
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", outfit.variable, oxaniumHeading.variable, orbitron.variable)}
    >
      <body className="w-full h-full min-h-screen selection:bg-muted-foreground selection:text-secondary">
      <NextIntlClientProvider>
        <WebVitals />
        <UseNetworkStatus/>
        <ThemeProvider>
         <ReactLenis root>
            <NextTopLoader
              color="#733e0aff"
              initialPosition={0.08}
              crawlSpeed={200}
              height={2}
              crawl={true}
              showSpinner={true}
              easing="ease"
              speed={200}
              shadow="0 0 10px #a89ea9ff,0 0 5px #a89ea9ff"
            />
            <main>
              {children}
            </main>
            <div>
              <CookieConsentBanner/>
            </div>
            <Toaster/>
          </ReactLenis>
        </ThemeProvider>
      </NextIntlClientProvider>
      {IS_GTM_ENABLED && <GoogleTagManager />}
      </body>
    </html>
  );
}
