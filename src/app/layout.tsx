import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dê tươi Hải Hậu - Dê tươi Khương Hải Linh",
  description: "Khương Hải Linh chuyên cung cấp thịt dê tươi sạch, đảm bảo chất lượng tại Hải Hậu. Thịt dê được chọn lọc kỹ lưỡng, tươi ngon mỗi ngày, giao hàng nhanh chóng tận nơi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
