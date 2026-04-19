import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Frontdesk AI | 24/7 AI Receptionist for Home Service Businesses",
  description: "Frontdesk AI installs a 24/7 AI receptionist on your website in minutes. Capture leads, answer questions, and book appointments while you sleep.",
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
      <body className="min-h-full flex flex-col">
        {children}
        <script src="https://frontdesk-ai-admin.netlify.app/widget.js" data-bot="801b047b-9526-4344-b5ee-a58282ad20d4" async></script>
      </body>
    </html>
  );
}
