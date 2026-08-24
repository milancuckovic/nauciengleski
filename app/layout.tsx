import type { Metadata } from "next";
import Script from "next/script";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SITE_NAME, SITE_URL, withBasePath } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — besplatan portal`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Besplatne lekcije engleskog od Pre-A1 do C2, kvizovi sa čuvanjem rezultata i rečnik od 20.000 unosa, jasno objašnjeni na srpskom.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "Engleski, jasno objašnjen na srpskom.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sr" suppressHydrationWarning>
      <head>
        <Script src={withBasePath("/theme.js")} strategy="beforeInteractive" />
      </head>
      <body className="font-sans">
        <a
          href="#glavni-sadrzaj"
          className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Preskoči na sadržaj
        </a>
        <Header />
        <main id="glavni-sadrzaj">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
