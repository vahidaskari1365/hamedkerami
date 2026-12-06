import type { Metadata } from "next";
import { SiteShell } from "@/components/site-chrome";
import { HomePage } from "@/components/pages/home";
import { JsonLdScript, videoLd } from "@/components/schema";
import { KEY_ANSWERS } from "@/lib/data";
import { HIGHLIGHT_VIDEOS } from "@/lib/videos";
import { getSiteContent } from "@/lib/site-content";

/* ------------------------------------------------------------
   ISR با بازهٔ کوتاه (stale-while-revalidate توکار Next) — دلایل:
   ۱) سرعت: نسخهٔ force-dynamic هر بار از دیتابیس رندر می‌کرد
      (TTFB ~۱.۳s) — اکنون پاسخ از کش درون‌پردازشی سرو می‌شود و
      رندر تازه در پس‌زمینه انجام می‌گیرد.
   ۲) دغدغهٔ قدیمی «شل کهنهٔ ISR روی دیسک» با clean-swap بوت‌استرپ
      دیپلوی (server.js) حل شده است: هر دیپلوی کل کش را یکجا
      تعویض می‌کند و فایل کهنه باقی نمی‌ماند.
   ۳) پنل ادمین: ویرایش‌ها حداکثر ۶۰ ثانیه بعد در سایت ظاهر
      می‌شوند؛ step «Verify live build» در دیپلوی هم پس از تأیید
      بیلد هوم و لندینگ‌ها را گرم می‌کند تا شل بیلدتایم (دیتابیس
      خالی رانر) زود با نسخهٔ واقعی جایگزین شود.
   ------------------------------------------------------------ */
export const revalidate = 60;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { fa: "/", en: "/en", "x-default": "/" },
  },
};

export default async function Page() {
  /* FAQPage فقط همین‌جا — دستورالعمل گوگل: سوال‌های FAQPage باید مرئی
     در همان صفحه باشند. آکاردئون FAQ در HomePage رندر می‌شود و منبع
     داده (getSiteContent) هم همین است — schema و متن مرئی همیشه یکی‌اند (AEO) */
  const { faq } = await getSiteContent();
  /* FAQPage = سوال‌های پنل ادمین + KEY_ANSWERS دوزبانه (هر دو مرئی
     در همین صفحه‌اند — شرط گوگل). بخش دوزبانه هستهٔ AEO/GEO است:
     تیتر سؤالی با «؟» انگلیسی + پاسخ مستقیم + جملهٔ تعریفی. */
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ...faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
      ...KEY_ANSWERS.map((f) => ({
        "@type": "Question",
        name: `${f.q} (${f.en})`,
        acceptedAnswer: { "@type": "Answer", text: `${f.a}\n\n${f.enA}` },
      })),
    ],
  };

  return (
    <SiteShell>
      {/* اسکیمای ویدئو — فقط ویدئوهایی که واقعاً در همین صفحه رندر می‌شوند
          (VideosSection در home.tsx). قبلاً همه‌ی ۷ ویدیو مارک‌آپ می‌شدند
          ولی هیچ‌کدام در صفحه نبود → گوگل خطای
          «Video not detected on page / Affected pages were found» می‌داد.
          قانون: مارک‌آپ ↔ محتوای صفحه ↔ video-sitemap همیشه یکی (AIO/GEO) */}
      {HIGHLIGHT_VIDEOS.map((v) => (
        <JsonLdScript key={v.id} data={videoLd(v)} />
      ))}
      {faq.length ? <JsonLdScript data={faqLd} /> : null}
      <HomePage />
    </SiteShell>
  );
}
