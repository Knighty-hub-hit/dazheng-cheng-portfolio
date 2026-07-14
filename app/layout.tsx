import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const description =
    "Portfolio of Dazheng Cheng (Musk), a finance student focused on market analysis, international business, and data-driven execution.";

  return {
    metadataBase,
    title: "Dazheng Cheng — Finance, Research & International Business",
    description,
    openGraph: {
      type: "website",
      title: "Dazheng Cheng — Finance, Research & International Business",
      description,
      images: [{ url: "/og.png", width: 1536, height: 896 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Dazheng Cheng — Finance, Research & International Business",
      description,
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
