import type { Metadata } from "next";
import "./globals.css";
import { getActiveEdition } from "@/data/siteEditions";
import { ORBIT_BRAND } from "@/data/orbitMasterData";

const edition = getActiveEdition();

export const metadata: Metadata = {
  title: edition.siteTitle,
  description:
    "Orbit Lifescience Pvt. Ltd. — Pioneer in Delivering Health Outcomes. WHO-GMP Active Pharmaceutical Ingredients (APIs), 300+ Finished Formulations, Novel Drug Delivery Systems (NDDS), Principal-to-Principal (P2P) manufacturing, and cross-border In-Licensing across 44 countries.",
  icons: {
    icon: [{ url: ORBIT_BRAND.favicon, type: "image/png" }],
    apple: [{ url: ORBIT_BRAND.favicon }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link
          rel="preload"
          href="/fonts/Sohne.cb178166.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SourceCodePro-Medium.f5ba3e6a.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-white text-[#061b31] selection:bg-[#533afd]/15 selection:text-[#533afd] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
