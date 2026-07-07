import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Kogi State Ministry of Innovation, Science & Technology",
    template: "%s | KGMIST",
  },
  description:
    "Official website of the Kogi State Ministry of Innovation, Science and Technology — driving technology-led development, innovation ecosystems, and digital public services across Kogi State.",
  keywords: ["Kogi State", "innovation", "science", "technology", "ministry", "Nigeria", "KGMIST"],
  metadataBase: new URL("https://kgmist.kg.gov.ng"),
  openGraph: {
    type: "website",
    siteName: "KGMIST",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
