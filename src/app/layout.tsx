import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import "./interior.css";
import { Header, Footer } from "@/components/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://primeaxisbiz.com"),
  title: {
    default: "Prime Axis Solutions | Build with clarity. Grow with confidence.",
    template: "%s | Prime Axis Solutions",
  },
  description:
    "Strategic MSME and agricultural project advisory, DPRs, business setup and practical entrepreneurship training in Edappally, Kochi.",
  robots: { index: false, follow: false },
  icons: {
    apple: "/icon.png",
  },
  openGraph: {
    title: "Prime Axis Solutions",
    description: "Turning ambition into bankable, scalable enterprises.",
    images: [{ url: "/brand/prime-axis-logo.png", width: 1600, height: 1600 }],
  },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
