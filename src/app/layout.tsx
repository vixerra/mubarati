import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import { Toaster } from "sonner";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
  title: { default: "مباراتي — التحضير لمباريات الوظيفة العمومية", template: "%s · مباراتي" },
  description: "امتحانات تجريبية مصححة فورا وملخصات للمراجعة، حسب الوزارة والدرجة والتخصص: تقنيون، مهندسو الدولة، متصرفون.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/brand/mark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: { type: "website", locale: "ar_MA", siteName: "مباراتي" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
  colorScheme: "light",
};

// Readex Pro: a clean, highly legible Arabic + Latin typeface (variable weight)
const font = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-main",
  display: "swap",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={font.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <TRPCReactProvider>{children}</TRPCReactProvider>
        <Toaster position="top-center" dir="rtl" richColors closeButton />
      </body>
    </html>
  );
}
