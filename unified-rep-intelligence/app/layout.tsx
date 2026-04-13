import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BBB Command | Rep Intelligence Profile",
  description: "Executive Intelligence - Unified Rep Profile",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface font-body text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}