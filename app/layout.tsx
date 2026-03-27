import type { Metadata } from "next";
import { Geist_Mono, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://notehub.vercel.app";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "NoteHub",
  description:
    "NoteHub is a simple and efficient app for creating, browsing, and organizing your personal notes.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "NoteHub",
    description:
      "Manage your notes effortlessly with NoteHub. Create, filter, and revisit your ideas anytime.",
    url: siteUrl,
    images: ["https://ac.goit.global/fullstack/react/notehub-og-meta.jpg"],
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal?: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} ${roboto.variable} ${geistMono.variable}`}>
        <TanStackProvider>
          <Header />
          {children}
          {modal ?? null}
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
}
