import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Muhammad Moiz ul Haq | Gameplay & Unreal Engine Developer",
  description:
    "Portfolio of Muhammad Moiz ul Haq, a gameplay and Unreal Engine developer specializing in C++, multiplayer networking, and performance-focused systems. Available for remote opportunities worldwide.",
  keywords: [
    "Unreal Engine",
    "C++",
    "Game Developer",
    "Muhammad Moiz ul haq",
    "Multiplayer",
    "Gameplay Programming",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Moiz ul haq" }],
  openGraph: {
    title: "Muhammad Moiz ul Haq | Gameplay & Unreal Engine Developer",
    description:
      "Gameplay and Unreal Engine developer specializing in C++, multiplayer networking, and performance-focused systems. Available for remote opportunities worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased bg-background text-foreground"
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
