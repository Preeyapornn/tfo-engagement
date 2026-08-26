import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TFO Engagement Hub",
  description: "Support hub for Instagram and X engagement campaigns",
  icons: {
    icon: "/tfo-engagement-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
