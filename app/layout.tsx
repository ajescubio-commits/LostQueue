
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LostQueue",
  description: "Campus Lost and Found System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
