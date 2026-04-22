import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NYMBIS AI — AI Receptionist for Home Service Contractors",
  description:
    "NYMBIS AI handles your inbound calls, books appointments, and qualifies leads 24/7 so your team can focus on the job.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
