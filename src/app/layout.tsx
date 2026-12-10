import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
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
  openGraph: {
    title: "Prime Axis Solutions",
    description: "Turning ambition into bankable, scalable enterprises.",
    images: [{ url: "/images/consulting.webp", width: 1440, height: 960 }],
  },
};
export const viewport: Viewport = { themeColor: "#f7f8fa" };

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
