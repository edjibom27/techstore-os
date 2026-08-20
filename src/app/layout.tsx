import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechStoreOS",
  description:
    "Business management platform for phone, computer, electronics and gadget shops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
