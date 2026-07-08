import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { AppToaster } from "@/components/shared/app-toaster";
import { AuthExpiredHandler } from "@/components/shared/auth-expired-handler";
import { getPublicSettings } from "@/features/settings/api";
import {
  getSettingsThemeStyle,
  getSystemDisplayName,
} from "@/features/settings/settings-ui";
import {
  absoluteUrl,
  defaultOgImage,
  defaultSeoDescription,
  siteName,
  siteUrl,
} from "@/lib/seo";
import { Providers } from "./providers";
import "./globals.css";
import "sileo/styles.css";
import "./sileo-toast.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSettings().catch(() => null);
  const brandName = getSystemDisplayName(settings);
  const description =
    settings?.storeDescription?.trim() || defaultSeoDescription;
  const title = `${brandName} - Hệ thống bán hàng và đặt món trực tuyến`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${brandName}`,
    },
    description,
    keywords: [
      brandName,
      settings?.storeName,
      "đặt món trực tuyến",
      "thanh toán QR",
      "quản lý đơn hàng",
      "bán hàng nhà hàng",
    ].filter(Boolean) as string[],
    authors: [{ name: brandName, url: siteUrl }],
    creator: brandName,
    publisher: brandName,
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: brandName || siteName,
      images: [
        {
          url: absoluteUrl(defaultOgImage),
          width: 1200,
          height: 630,
          alt: brandName || siteName,
        },
      ],
      locale: "vi_VN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(defaultOgImage)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getPublicSettings().catch(() => null);

  return (
    <html lang="vi" className={`${geistMono.variable} h-full antialiased`}>
      <body
        className={`${plusJakartaSans.variable} min-h-full flex flex-col font-sans`}
        style={getSettingsThemeStyle(settings)}
      >
        <NextTopLoader
          color="#f97316"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #f97316,0 0 5px #f97316"
        />
        <Providers>{children}</Providers>
        <AuthExpiredHandler />
        <AppToaster />
      </body>
    </html>
  );
}
