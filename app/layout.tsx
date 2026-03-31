import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindGuard AI",
  description:
    "A privacy-first AI platform for mental health assessment, emotional support, risk detection, and safe guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}