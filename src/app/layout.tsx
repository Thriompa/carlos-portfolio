import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const templateFont = localFont({
  src: "../../public/fonts/template.woff2",
  variable: "--font-template",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carlosmansour.com"),
  title: {
    default: "Carlos Mansour | Software Developer & AI Expert",
    template: "%s | Carlos Mansour",
  },
  description:
    "Carlos Mansour is a software developer and AI expert based in Dubai, building modern websites, mobile apps, and AI-powered products.",
  keywords: [
    "Carlos Mansour",
    "software developer Dubai",
    "AI expert Dubai",
    "Next.js developer",
    "AI automation developer",
  ],
  applicationName: "Carlos Mansour Portfolio",
  authors: [{ name: "Carlos Mansour", url: "https://carlosmansour.com" }],
  creator: "Carlos Mansour",
  publisher: "Carlos Mansour",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/Carlos-Brand-Logo.png?v=20260803-2",
        type: "image/png",
        sizes: "128x128",
      },
    ],
    shortcut: ["/Carlos-Brand-Logo.png?v=20260803-2"],
    apple: [
      {
        url: "/Carlos-Brand-Logo.png?v=20260803-2",
        type: "image/png",
        sizes: "128x128",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Carlos Mansour | Software Developer & AI Expert",
    description:
      "Software development, AI products, and mobile apps from Dubai.",
    url: "/",
    siteName: "Carlos Mansour",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos Mansour | Software Developer & AI Expert",
    description:
      "Software development, AI products, and mobile apps from Dubai.",
  },
  category: "technology",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${templateFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
