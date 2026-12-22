import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFab } from "@/components/shared/whatsapp-fab";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pakistansurveillance.com"),
  title: {
    default: "Pakistan Surveillance | Security Solutions",
    template: "%s | Pakistan Surveillance",
  },
  description: "CCTV, access control, intercom, and integrated security solutions in Pakistan.",
  applicationName: "Pakistan Surveillance",
  keywords: ["CCTV Karachi", "security systems Pakistan", "CCTV installation", "access control", "intercom systems"],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Pakistan Surveillance",
    title: "Pakistan Surveillance | Security Solutions",
    description: "CCTV, access control, intercom, and integrated security solutions in Pakistan.",
    images: [{ url: "/reference/pakistan-surveillance-horizontal.png", alt: "Pakistan Surveillance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakistan Surveillance | Security Solutions",
    description: "CCTV, access control, intercom, and integrated security solutions in Pakistan.",
    images: ["/reference/pakistan-surveillance-horizontal.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <div id="main-content" className="site-main">{children}</div>
        <SiteFooter />
        <WhatsAppFab />
      </body>
    </html>
  );
}
