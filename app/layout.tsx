import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IndiaMART Automation System",
  description: "Automatic product adding and management system for IndiaMART",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
