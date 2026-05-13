import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/styles/index.css";

export const metadata: Metadata = {
  title: "Dashboard Demo",
  description: "Standalone dashboard demo for client review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
