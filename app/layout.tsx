import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samson Q6 Dynamic Microphone | Eden Music",
  description: "Order the Samson Q6 3-in-1 Dynamic Microphone Pack with Cash On Delivery.",
  icons: {
    icon: "/Favicon.png",
    shortcut: "/Favicon.png",
    apple: "/Favicon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
