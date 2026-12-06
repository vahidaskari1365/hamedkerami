import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPageView, landingOgImage } from "@/components/landing/landing-view";
import { getLanding, LANDING_URLS } from "@/lib/landing-data";
import { getPatientReviews } from "@/lib/reviews";
import { videosForPage } from "@/lib/videos";

/* ISR با stale-while-revalidate — TTFB ~۱.۳s → کش؛ ویرایش ادمین ≤۲ دقیقه.
   شل بیلدتایم با clean-swap دیپلوی + warm-up در step تأیید حذف می‌شود. */
export const revalidate = 120;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getLanding("dental-implant");
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: {
      canonical: "/dental-implant",
      languages: {
        fa: "/dental-implant",
        en: "/en/services",
        "x-default": "/dental-implant",
      },
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: LANDING_URLS["dental-implant"],
      images: landingOgImage(data),
    },
  };
}

export default async function DentalImplantPage() {
  const data = await getLanding("dental-implant");
  if (!data) notFound();

  const reviews = await getPatientReviews();

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "ایمپلنت دندان",
    alternateName: "Dental Implant",
    procedureType: "Surgical",
    bodyLocation: "فک بالا و پایین",
    description:
      "جایگزینی دندان از دست رفته با ریشه تیتانیومی و روکش سرامیکی؛ برندهای آلمانی، سوئیسی، آمریکایی و کره ای.",
    performer: {
      "@type": "Physician",
      name: "دکتر حامد کرمانی",
      medicalSpecialty: "OralAndMaxillofacialSurgery",
      telephone: "09382080270",
    },
  };

  return <LandingPageView data={data} url={LANDING_URLS["dental-implant"]} serviceLd={serviceLd} reviews={reviews} videos={videosForPage("dental-implant")} />;
}
