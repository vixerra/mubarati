import type { MetadataRoute } from "next";

/** Lets phones install the site on the home screen with the Mubarati icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "مباراتي — التحضير لمباريات الوظيفة العمومية",
    short_name: "مباراتي",
    description: "امتحانات تجريبية مصححة فورا وملخصات للمراجعة لمباريات الوظيفة العمومية بالمغرب.",
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#172554",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/brand/mark.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
