import type { Metadata } from "next";
import { SiteShell } from "@/components/site-chrome";
import { ContactPage } from "@/components/pages/contact";
import { JsonLdScript, breadcrumbLd } from "@/components/schema";
import { SITE } from "@/lib/data";

/* استاتیک کامل — فرم تماس کلاینت‌ساید است و به رندر سرور وابسته نیست. */

export const metadata: Metadata = {
  title: { absolute: "تماس و رزرو نوبت | مطب دکتر حامد کرمانی — تهران، کشاورز" },
  description:
    "رزرو نوبت مطب دکتر حامد کرمانی، متخصص جراحی فک و صورت: تهران، بلوار کشاورز، تقاطع جمالزاده، ساختمان پزشکان کوثر، طبقه ۳. تلفن ۰۹۳۸-۲۰۸۰۲۷۰ — شنبه تا چهارشنبه ۱۵ تا ۱۹.",
  alternates: {
    canonical: "/contact",
    languages: { fa: "/contact", en: "/en/contact", "x-default": "/contact" },
  },
  openGraph: {
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
    title: "تماس و رزرو نوبت مطب دکتر حامد کرمانی",
    description:
      "تهران، بلوار کشاورز، تقاطع جمالزاده، ساختمان پزشکان کوثر — تلفن ۰۹۳۸-۲۰۸۰۲۷۰.",
    url: `${SITE.url}/contact`,
    type: "website",
  },
};

export default function Page() {
  return (
    <SiteShell>
      <ContactPage />
      <JsonLdScript data={breadcrumbLd([{ name: "تماس با ما", path: "/contact" }])} />
    </SiteShell>
  );
}
