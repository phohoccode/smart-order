import type { Metadata } from "next";

export const siteName = "SmartOrder";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";
export const defaultSeoTitle =
  "SmartOrder - Hệ thống bán hàng và đặt món trực tuyến";
export const defaultSeoDescription =
  "Đặt món, thanh toán và theo dõi đơn hàng trực tuyến nhanh chóng, tiện lợi.";
export const defaultOgImage = "/logo.png";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return new URL(path, siteUrl).toString();
}

export function buildMetadata({
  absoluteTitle = false,
  canonical,
  description = defaultSeoDescription,
  image = defaultOgImage,
  noIndex = false,
  title,
  type = "website",
}: {
  absoluteTitle?: boolean;
  canonical: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  title: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(canonical);
  const imageUrl = absoluteUrl(image);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "vi_VN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
  };
}

export function noIndexMetadata(title: string, description?: string): Metadata {
  return buildMetadata({
    canonical: "/",
    description:
      description ?? "Trang cá nhân yêu cầu đăng nhập trong hệ thống SmartOrder.",
    noIndex: true,
    title,
  });
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
