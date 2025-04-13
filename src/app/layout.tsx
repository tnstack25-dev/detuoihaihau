import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/app.context";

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
  keywords: "dê tươi, dê tươi hải hậu, dê tươi khương hải linh, thịt dê tươi, thịt dê tươi hải hậu, thịt dê tươi khương hải linh",
  openGraph: {
    title: "Dê tươi Hải Hậu - Khương Hải Linh",
    description: "Thịt dê tươi sạch, chất lượng cao, giao hàng tận nơi.",
    url: "https://fresh-goat.vercel.app",
    siteName: "Khương Hải Linh",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/hero.webp`,
        width: 800,
        height: 600,
        alt: "Dê tươi Hải Hậu - Khương Hải Linh",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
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
        <AppContextProvider>
          {children}
        </AppContextProvider>
      </body>
    </html>
  );
}
