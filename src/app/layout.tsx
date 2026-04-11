import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "تلاوة القرآن الكريم - تطبيق شامل للقرآن",
  description: "تطبيق متكامل للقرآن الكريم يتضمن التلاوات المتعددة، الترجمة، الحفظ، والمزيد. تصميم أنيق وسهل الاستخدام.",
  keywords: ["القرآن", "تلاوة", "حفظ", "تطبيق قرآن", "تلاوات", "قرآن كريم"],
  authors: [{ name: "تطبيق تلاوة القرآن" }],
  openGraph: {
    title: "تلاوة القرآن الكريم",
    description: "تطبيق متكامل للقرآن الكريم يتضمن التلاوات المتعددة والترجمة والحفظ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "تلاوة القرآن الكريم",
    description: "تطبيق متكامل للقرآن الكريم يتضمن التلاوات المتعددة والترجمة والحفظ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
