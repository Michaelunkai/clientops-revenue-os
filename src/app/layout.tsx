import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://clientops-revenue-os-michaelunkai.netlify.app"),
  title: "ClientOps Revenue OS | Client Operations And Revenue Control",
  description:
    "Run client retainers, approvals, delivery evidence, reports, portals, Stripe billing, and revenue risk from one professional B2B operations workspace.",
  openGraph: {
    title: "ClientOps Revenue OS",
    description:
      "A real client operations and revenue OS for agencies, consultants, retainers, approvals, billing, and client-ready proof of delivery.",
    url: "https://clientops-revenue-os-michaelunkai.netlify.app",
    siteName: "ClientOps Revenue OS",
    images: ["/og-image.svg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClientOps Revenue OS",
    description:
      "Client operations software for agencies and consultants who need proof, approvals, billing, reports, and revenue follow-through.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
