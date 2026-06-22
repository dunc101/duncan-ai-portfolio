import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Duncan AI Consulting | AI Automation for Businesses",
  description:
    "We help businesses build custom AI agents, automations, and intelligent systems. Cut costs, save time, scale operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100">
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-800 py-12 px-6 text-center text-neutral-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Duncan AI Consulting. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
