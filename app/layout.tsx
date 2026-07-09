import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { createMetadata } from "@/lib/config";
import { siteConfig } from "@/lib/config/site";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar, Footer, ScrollProgress } from "@/components/layout";
import { WhatsAppButton } from "@/components/shared";
import { GridBackdrop } from "@/components/ui";
import { JsonLd } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...createMetadata(),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  publisher: siteConfig.legalName,
  formatDetection: { telephone: true, address: true, email: true },
  category: "finance",
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh bg-ink text-foreground">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />

        {/* Accessibility: skip directly to main content. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-royal-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <MotionProvider>
          {/* Global ambient backdrop shared by every page. */}
          <GridBackdrop className="fixed" />

          <ScrollProgress />
          <Navbar />

          <div className="flex min-h-dvh flex-col">
            <main id="main-content" className="flex-1 pt-16 lg:pt-[4.5rem]">
              {children}
            </main>
            <Footer />
          </div>

          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
