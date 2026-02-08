import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ladysmith Search and Rescue",
  description:
    "Ladysmith Search and Rescue Society: emergency response, community education, joining information, and donations.",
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
