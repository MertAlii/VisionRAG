import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VisionRAG — AI Video Search Engine",
  description: "Offline AI-powered video search engine. Analyze videos and ask questions in natural language.",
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
