import type { Metadata } from "next";
import Script from 'next/script'
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/app.context";
import { PostContextProvider } from "@/context/post.context";
import { GoogleAnalytics } from "@/components/app/google.analytics";
import AppHeader from "@/components/app/header/app.header";
import AppFooter from "@/components/app/app.footer";
import ContactButtons from "@/components/button/contact.button";
import BackToTopButton from "@/components/button/back.totop.button";
import { ProductContextProvider } from "@/context/product.context";
import { HomeContextProvider } from "@/context/home.context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://detuoihaihau.com'),
  title: "Dê tươi Hải Hậu - Dê tươi Khương Hải Linh",
  description: "Khương Hải Linh chuyên cung cấp thịt dê tươi sạch, đảm bảo chất lượng tại Hải Hậu. Thịt dê được chọn lọc kỹ lưỡng, tươi ngon mỗi ngày, giao hàng nhanh chóng tận nơi.",
  keywords: "dê tươi, dê tươi hải hậu, dê tươi khương hải linh, thịt dê tươi, thịt dê tươi hải hậu, thịt dê tươi khương hải linh",
  openGraph: {
    title: "Dê tươi Hải Hậu - Khương Hải Linh",
    description: "Thịt dê tươi sạch, chất lượng cao, giao hàng tận nơi.",
    url: "https://detuoihaihau.com",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  "name": "Dê tươi Hải Hậu - Khương Hải Linh",
  "description": "Khương Hải Linh chuyên cung cấp thịt dê tươi sạch, đảm bảo chất lượng tại Hải Hậu. Thịt dê được chọn lọc kỹ lưỡng, tươi ngon mỗi ngày, giao hàng nhanh chóng tận nơi.",
  "image": {
    "@type": "ImageObject",
    // "url": "https://salt.tikicdn.com/cache/w500/ts/upload/c0/8b/46/c3f0dc850dd93bfa7af7ada0cbd75dc0.png",
    "width": 1080,
    "height": 1080
  },
  "telephone": "0388700628",
  "url": "https://detuoihaihai.com/",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Xóm 2, Hai Xuan - Hai Hau - Nam Dinh",
    "addressLocality": "Nam Dinh",
    "postalCode": "07000",
    "addressRegion": "Nam Dinh",
    "addressCountry": "VN"
  },
  "priceRange": "1000 - 1000000000",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "21:00"
    }
  ],
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "10.79664498748942",
    "longitude": "106.65856519879867"
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-6ZYZLST5H9" />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-6ZYZLST5H9');
            `
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppContextProvider>
          <HomeContextProvider>
            <PostContextProvider>
              <ProductContextProvider>
                <div className="">
                  <AppHeader />
                  {children}
                  <AppFooter />
                  <ContactButtons />
                  <BackToTopButton />
                </div>
              </ProductContextProvider>
            </PostContextProvider>
          </HomeContextProvider>
        </AppContextProvider>
        <Script
          id="json-ld-script"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="lazyOnload"
        />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
