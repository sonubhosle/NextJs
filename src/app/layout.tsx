import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Snapcart | 10 minutes grocery delivery ",
  description: "Indian Grocery Market ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
