import type { Metadata } from "next";

import "./globals.css";



export const metadata: Metadata = {
  title: "Raivan Software - Modern Animated Website",
  description: "Raivan Software",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       
      >
        {children}
      </body>
    </html>
  );
}
