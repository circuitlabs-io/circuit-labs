import type { Metadata } from "next";
import { Inter, Orbitron, Lora } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { StructuredData } from "./components/StructuredData";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-orbitron" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

const siteUrl = "https://circuitlabs.io";

const title = "Circuit Labs | Quantum Security, Cryptography & Systems Engineering";
const description =
  "Circuit Labs develops quantum-security technologies, cryptographic protocols, confidential computing solutions and high-performance distributed systems for enterprises and financial institutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Circuit Labs",
  },
  description,

  icons: {
    icon: [
      { url: "/circuit-labs-logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [
      {
        rel: "icon",
        url: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title,
    description,
    images: [
      {
        url: "/og-preview-v2.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    type: "website",
    siteName: "Circuit Labs",
    url: siteUrl,
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    creator: "@circuitlabs",
    title,
    description,
    images: ["/og-preview-v2.png"],
  },

  other: {
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": title,
  },

  keywords: [
    "quantum security",
    "quantum key distribution",
    "post-quantum cryptography",
    "confidential computing",
    "cryptographic protocols",
    "distributed systems",
    "financial infrastructure",
    "Rust engineering",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${lora.variable}`}
    >
      <head>
        <StructuredData />

        <meta name="theme-color" content="#0a0c16" />
        <meta name="msapplication-TileColor" content="#0a0c16" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />

        <link rel="canonical" href={siteUrl} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
