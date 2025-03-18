import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dê tươi Khương Hải Linh - Thịt dê tươi ngon, chất lượng",
    short_name: "Dê tươi KHL",
    description: "Dê tươi Khương Hải Linh chuyên cung cấp thịt dê tươi ngon, sạch, đảm bảo chất lượng từ trang trại đến bàn ăn.",
    icons: [
      // {
      //   src: "/icons/icon-192x192.png",
      //   sizes: "192x192",
      //   type: "image/png",
      // },
      // {
      //   src: "/icons/icon-512x512.png",
      //   sizes: "512x512",
      //   type: "image/png",
      // }
    ],

    theme_color: "#fff",
    background_color: "#fff",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    related_applications: [
      {
        platform: "play",
        url: "https://fresh-goat.vercel.app",
        id: "fresh-goat"
      },
      {
        platform: "webapp",
        url: "https://fresh-goat.vercel.app/manifest.json"
      }
    ],
    scope: "/"
  }
}