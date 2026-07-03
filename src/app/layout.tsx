import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MBG Sonics | Music Distribution Intake",
  description:
    "Submit your music for distribution with MBG Sonics and discover SoundBridge, the professional platform for audio creators.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  );
}
